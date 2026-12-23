import { cookies } from "next/headers";
import { listarLeads } from "@/lib/leads";
import { COOKIE, sessaoValida } from "@/lib/painel";

const data = (d: Date) =>
  new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" }).format(d);

/** Quotes a cell; a leading = + - @ would be run as a formula by Excel, so it is defused with an apostrophe. */
const celula = (v: string | number) => {
  let s = String(v).replace(/\r?\n/g, " ");
  if (/^[=+\-@\t]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET() {
  if (!sessaoValida((await cookies()).get(COOKIE)?.value)) {
    return new Response("Acesso negado", { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  const leads = await listarLeads(100000);
  if (!leads) return new Response("Banco de dados indisponível", { status: 503, headers: { "Cache-Control": "no-store" } });

  const cabecalho = ["ID", "Data", "Tipo", "Nome", "E-mail", "Telefone", "Assunto", "Serviço", "Bairro/cidade", "Tipo de imóvel", "Mensagem", "Fotos", "E-mail enviado", "Status"];
  const linhas = leads.map((l) => [
    l.id, data(l.criadoEm), l.tipo === "orcamento" ? "Orçamento" : "Contato", l.nome, l.email, l.telefone,
    l.assunto, l.servico, l.local, l.imovel, l.mensagem, l.fotos, l.emailEnviado ? "sim" : "não", l.status,
  ]);
  // BOM so Excel reads the accents; ";" because Excel in Portuguese splits columns on it
  const csv = "﻿" + [cabecalho, ...linhas].map((l) => l.map(celula).join(";")).join("\r\n");
  const dia = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads-kfk-${dia}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
