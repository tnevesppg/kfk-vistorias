"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { montarConfirmacao, podeResponder } from "@/lib/confirmacao";
import { fotosDe, pareceFoto } from "@/lib/fotos";
import { marcarEnviado, salvarLead } from "@/lib/leads";
import { BRAND } from "@/lib/seo";
import { rotulos, validar, type Erros, type Tipo } from "@/lib/validacao";

/**
 * Sends the Contato and Orçamento forms by e-mail over SMTP.
 *
 * Environment (set on the host, never committed):
 *   SMTP_HOST, SMTP_PORT (465 = SSL, 587 = STARTTLS), SMTP_USER, SMTP_PASS
 *   MAIL_TO            where the Contato messages arrive (contato@kfkvistorias.com.br)
 *   MAIL_TO_ORCAMENTO  where the Orçamento requests arrive (comercial@kfkvistorias.com.br); defaults to MAIL_TO
 *   MAIL_FROM sender shown in the inbox, defaults to SMTP_USER
 *
 * Every request is also saved in MySQL (lib/leads.ts) when DB_* are set, before the e-mail is sent.
 *
 * After the team's e-mail goes out, the visitor gets an automatic confirmation (fixed text, see
 * lib/confirmacao.ts). It never blocks or fails the form, and it is rate limited per address and IP.
 */

/**
 * `erros` holds one message per failing field; `valores` echoes what was sent so the form can
 * be filled back in when the page re-renders after a submission made without JavaScript.
 */
export type Estado = {
  ok: boolean;
  mensagem: string;
  erros?: Erros;
  valores?: Record<string, string>;
  /** true only when the e-mail really went out (not for the honeypot), so the page can report a lead */
  lead?: boolean;
} | null;

const CAMPOS: Record<Tipo, { assunto: string; campos: [string, string][] }> = {
  contato: {
    assunto: "Nova mensagem pelo site",
    campos: [
      ["nome", "Nome"],
      ["email", "E-mail"],
      ["telefone", "Telefone"],
      ["assunto", "Assunto"],
      ["mensagem", "Mensagem"],
    ],
  },
  orcamento: {
    assunto: "Novo pedido de orçamento pelo site",
    campos: [
      ["nome", "Nome"],
      ["telefone", "Telefone / WhatsApp"],
      ["email", "E-mail"],
      ["local", "Bairro / cidade do imóvel"],
      ["servico", "Serviço"],
      ["imovel", "Tipo de imóvel"],
      ["mensagem", "O que está acontecendo"],
    ],
  },
};

const ERRO = "Não foi possível enviar agora. Tente de novo em instantes ou fale com a gente pelo WhatsApp.";

const texto = (fd: FormData, k: string, max = 200) => String(fd.get(k) ?? "").trim().slice(0, max);
const escapar = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function enviarMensagem(tipo: Tipo, _anterior: Estado, fd: FormData): Promise<Estado> {
  const def = CAMPOS[tipo];
  if (!def) return { ok: false, mensagem: ERRO };

  // honeypot: people never see this field, bots fill it in; pretend it worked
  if (texto(fd, "site")) return { ok: true, mensagem: "Mensagem enviada. Retornamos em breve." };

  const dados = def.campos.map(([k, rotulo]) => [rotulo, texto(fd, k, k === "mensagem" ? 5000 : 200)] as const);
  const nome = texto(fd, "nome");
  const email = texto(fd, "email");

  // same rules as the browser, enforced here so a submission that skips the JavaScript is still refused
  const erros = validar(tipo, fd);
  if (Object.keys(erros).length) {
    const valores = Object.fromEntries(
      [...def.campos.map(([k]) => k), "aceite"].map((k) => [k, texto(fd, k, k === "mensagem" ? 5000 : 200)]),
    );
    return { ok: false, mensagem: `Preencha corretamente: ${rotulos(tipo, erros).join(", ")}.`, erros, valores };
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM } = process.env;
  const MAIL_TO = tipo === "orcamento" ? process.env.MAIL_TO_ORCAMENTO || process.env.MAIL_TO : process.env.MAIL_TO;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO) {
    console.error("[mensagem] SMTP não configurado: defina SMTP_HOST, SMTP_USER, SMTP_PASS e MAIL_TO (e MAIL_TO_ORCAMENTO para os orçamentos)");
    return { ok: false, mensagem: ERRO };
  }

  const porta = Number(SMTP_PORT) || 465;
  const transporte = nodemailer.createTransport({
    host: SMTP_HOST,
    port: porta,
    secure: porta === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const linhas = dados.filter(([, v]) => v);

  // photos (Orçamento only): the declared type is checked in `validar`, the content here
  const anexos: { filename: string; content: Buffer; contentType: string }[] = [];
  if (tipo === "orcamento") {
    for (const [i, f] of fotosDe(fd).entries()) {
      const bytes = Buffer.from(await f.arrayBuffer());
      if (!pareceFoto(bytes)) {
        return { ok: false, mensagem: "Preencha corretamente: Fotos.", erros: { fotos: "Um dos arquivos não é uma foto válida." } };
      }
      const base = f.name.replace(/\.[^.]+$/, "").replace(/[^\w.-]+/g, "-").slice(0, 60) || "foto";
      const ext = f.type === "image/jpeg" ? "jpg" : f.type.split("/")[1];
      anexos.push({ filename: `foto-${String(i + 1).padStart(2, "0")}-${base}.${ext}`, content: bytes, contentType: f.type });
    }
    if (anexos.length) linhas.push(["Fotos", `${anexos.length} anexada${anexos.length > 1 ? "s" : ""} a este e-mail`]);
  }

  // saved before the e-mail so the request survives an SMTP failure (no-op when the database is not configured)
  const leadId = await salvarLead({
    tipo,
    nome,
    email,
    telefone: texto(fd, "telefone"),
    assunto: texto(fd, "assunto"),
    servico: texto(fd, "servico"),
    local: texto(fd, "local"),
    imovel: texto(fd, "imovel"),
    mensagem: texto(fd, "mensagem", 5000),
    fotos: anexos.length,
  });

  try {
    await transporte.sendMail({
      from: `"Site KFK Vistorias" <${MAIL_FROM || SMTP_USER}>`,
      to: MAIL_TO,
      replyTo: `"${nome.replace(/"/g, "")}" <${email}>`,
      subject: `${def.assunto}: ${nome}`,
      attachments: anexos,
      text: linhas.map(([r, v]) => `${r}: ${v}`).join("\n\n"),
      html: linhas
        .map(([r, v]) => `<p><strong>${escapar(r)}</strong><br>${escapar(v).replace(/\n/g, "<br>")}</p>`)
        .join(""),
    });
  } catch (e) {
    console.error("[mensagem] falha no envio:", e);
    return { ok: false, mensagem: ERRO };
  }
  await marcarEnviado(leadId);

  // automatic confirmation to the visitor; a failure here is logged and never reaches the visitor
  try {
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || null;
    if (podeResponder(email, ip)) {
      const { assunto, text, html } = montarConfirmacao(tipo, nome);
      await transporte.sendMail({
        from: `"${BRAND}" <${MAIL_FROM || SMTP_USER}>`,
        to: { name: nome.replace(/[\r\n"<>]/g, " "), address: email },
        replyTo: MAIL_TO,
        subject: assunto,
        text,
        html,
        headers: { "Auto-Submitted": "auto-replied", "X-Auto-Response-Suppress": "All" },
      });
    } else {
      console.warn("[mensagem] confirmação não enviada: limite por e-mail/IP atingido");
    }
  } catch (e) {
    console.error("[mensagem] falha na confirmação ao visitante:", e);
  }

  return {
    ok: true,
    lead: true,
    mensagem:
      tipo === "orcamento"
        ? "Solicitação enviada. Um engenheiro retorna com a proposta em breve."
        : "Mensagem enviada. Retornamos em breve.",
  };
}
