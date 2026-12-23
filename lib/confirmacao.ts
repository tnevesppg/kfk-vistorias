import { BRAND, EMPRESA, SITE_URL } from "./seo";
import type { Tipo } from "./validacao";

/**
 * The automatic reply sent to whoever fills in a form ("recebemos seu contato").
 *
 * The text is fixed on purpose: only the visitor's first name is inserted. The address is typed by the
 * visitor, so anything else they wrote would let the form be used to send arbitrary text to a third party.
 */

const escapar = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** "Maria da Silva" → "Maria"; keeps it short and free of line breaks. */
export const primeiroNome = (nome: string) =>
  nome.replace(/[\r\n<>]/g, " ").trim().split(/\s+/)[0]?.slice(0, 30) ?? "";

const TELEFONE = "(21) 2160-0974";
const ENDERECO = `${EMPRESA.endereco.rua} · ${EMPRESA.endereco.bairro}, ${EMPRESA.endereco.cidade}/${EMPRESA.endereco.uf}`;

const TEXTOS: Record<Tipo, { assunto: string; titulo: string; paragrafos: string[] }> = {
  contato: {
    assunto: `Recebemos sua mensagem | ${BRAND}`,
    titulo: "Recebemos a sua mensagem",
    paragrafos: [
      "Obrigado por falar com a gente. Sua mensagem já está com a nossa equipe, que responde em breve, por e-mail ou telefone.",
      "Se o assunto for urgente, chame no WhatsApp.",
    ],
  },
  orcamento: {
    assunto: `Recebemos seu pedido de orçamento | ${BRAND}`,
    titulo: "Recebemos o seu pedido de orçamento",
    paragrafos: [
      "Obrigado por escolher a KFK. Um engenheiro da nossa equipe vai analisar as informações do seu pedido (e as fotos, se você enviou) e retorna com a proposta em breve.",
      "Para agilizar, você pode mandar mais fotos ou detalhes do imóvel pelo WhatsApp.",
    ],
  },
};

export function montarConfirmacao(tipo: Tipo, nome: string) {
  const { assunto, titulo, paragrafos } = TEXTOS[tipo];
  const primeiro = primeiroNome(nome);
  const ola = primeiro ? `Olá, ${primeiro}!` : "Olá!";
  const site = SITE_URL;

  const text = [
    ola,
    ...paragrafos,
    `WhatsApp: ${EMPRESA.whatsapp}`,
    `Telefone: ${TELEFONE}`,
    `${BRAND}\n${ENDERECO}\n${site}`,
    "Este é um e-mail automático, mas você pode respondê-lo: a resposta chega à nossa equipe. Você o recebeu porque preencheu um formulário em nosso site. Se não foi você, é só ignorar.",
  ].join("\n\n");

  const p = (t: string) => `<p style="margin:0 0 16px;font-size:16px;line-height:1.55;color:#242625">${escapar(t)}</p>`;
  const html = `<!doctype html><html lang="pt-BR"><body style="margin:0;padding:24px 12px;background:#f4f4f4;font-family:Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:6px;overflow:hidden">
<tr><td style="background:#0164bb;padding:20px 28px;color:#ffffff;font-size:18px;font-weight:bold;letter-spacing:.02em">${escapar(BRAND)}</td></tr>
<tr><td style="padding:28px">
<h1 style="margin:0 0 20px;font-size:22px;line-height:1.25;color:#242625">${escapar(titulo)}</h1>
${p(ola)}${paragrafos.map(p).join("")}
<p style="margin:24px 0"><a href="${EMPRESA.whatsapp}" style="display:inline-block;background:#fcc300;color:#242625;text-decoration:none;font-weight:bold;font-size:15px;padding:12px 22px;border-radius:4px">Falar no WhatsApp</a></p>
<p style="margin:0 0 4px;font-size:14px;color:#242625">Telefone: <a href="tel:+552121600974" style="color:#0164bb">${TELEFONE}</a></p>
<p style="margin:0;font-size:14px;color:#242625"><a href="${site}" style="color:#0164bb">${escapar(site.replace(/^https?:\/\//, ""))}</a></p>
</td></tr>
<tr><td style="padding:18px 28px;background:#fafafa;border-top:1px solid #e8e8e8;font-size:12px;line-height:1.5;color:#6b6b6b">${escapar(ENDERECO)}<br>Este é um e-mail automático, mas você pode respondê-lo: a resposta chega à nossa equipe. Você o recebeu porque preencheu um formulário em nosso site. Se não foi você, é só ignorar.</td></tr>
</table></body></html>`;

  return { assunto, text, html };
}

/**
 * Keeps the form from being turned into a way to send e-mail to strangers: at most a few automatic
 * replies per address and per IP in an hour. In memory, so it resets on a restart; enough to stop a
 * script, and the team's own e-mail is not affected by it.
 */
const JANELA = 60 * 60 * 1000;
const LIMITES = { email: 3, ip: 10 };
const usos = new Map<string, number[]>();

export function podeResponder(email: string, ip: string | null): boolean {
  const agora = Date.now();
  for (const [k, v] of usos) {
    const vivos = v.filter((t) => agora - t < JANELA);
    if (vivos.length) usos.set(k, vivos);
    else usos.delete(k);
  }
  const chaves: [string, number][] = [[`e:${email.toLowerCase()}`, LIMITES.email]];
  if (ip) chaves.push([`i:${ip}`, LIMITES.ip]);
  if (chaves.some(([k, max]) => (usos.get(k)?.length ?? 0) >= max)) return false;
  for (const [k] of chaves) usos.set(k, [...(usos.get(k) ?? []), agora]);
  return true;
}
