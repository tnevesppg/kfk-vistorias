import type { Metadata } from "next";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { Suspense } from "react";
import { listarLeads } from "@/lib/leads";
import { COOKIE, configurado, sessaoValida } from "@/lib/painel";
import LoginForm from "./LoginForm";
import { sair } from "./actions";

export const metadata: Metadata = { title: "Painel de leads", robots: { index: false, follow: false } };

const data = (d: Date) =>
  new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" }).format(d);

export default function Page() {
  return (
    <div className="min-h-screen bg-[#f4f4f4] px-4 py-10 text-ink">
      <Suspense fallback={<p className="mt-24 text-center text-ink/60">Carregando…</p>}>
        <Painel />
      </Suspense>
    </div>
  );
}

async function Painel() {
  await connection(); // the session check reads the clock: do it at request time, not while prerendering
  if (!configurado()) {
    return (
      <p className="mx-auto mt-24 max-w-md rounded-md bg-white p-6 text-center">
        O painel ainda não foi ativado. Defina a variável <code>PAINEL_SENHA</code> (mínimo de 10 caracteres) no servidor.
      </p>
    );
  }
  if (!sessaoValida((await cookies()).get(COOKIE)?.value)) return <LoginForm />;

  const leads = await listarLeads(500);
  if (!leads) {
    return <p className="mx-auto mt-24 max-w-md rounded-md bg-white p-6 text-center">Banco de dados indisponível no momento.</p>;
  }

  return (
    <div className="mx-auto max-w-[1400px]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Painel de leads</h1>
          <p className="text-base text-ink/70">
            {leads.length} {leads.length === 1 ? "pedido" : "pedidos"} (mostrando os 500 mais recentes; o CSV traz todos).
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/painel/csv"
            className="rounded bg-sun px-4 py-2.5 text-base font-semibold text-ink transition-opacity hover:opacity-90"
          >
            Baixar CSV
          </a>
          <form action={sair}>
            <button type="submit" className="cursor-pointer rounded border border-ink/30 px-4 py-2.5 text-base">
              Sair
            </button>
          </form>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-md bg-white shadow-sm">
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead className="border-b border-ink/15 bg-ink/[0.04] text-xs uppercase tracking-wide text-ink/70">
            <tr>
              {["Data", "Tipo", "Nome", "Contato", "Assunto / serviço", "Mensagem", "E-mail"].map((c) => (
                <th key={c} className="px-4 py-3 font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.id} className="border-b border-ink/10 align-top last:border-0">
                <td className="whitespace-nowrap px-4 py-3">{data(l.criadoEm)}</td>
                <td className="px-4 py-3">{l.tipo === "orcamento" ? "Orçamento" : "Contato"}</td>
                <td className="px-4 py-3 font-medium">{l.nome}</td>
                <td className="px-4 py-3">
                  <a className="text-brand underline" href={`mailto:${l.email}`}>
                    {l.email}
                  </a>
                  {l.telefone && <div className="text-ink/70">{l.telefone}</div>}
                </td>
                <td className="px-4 py-3">
                  {l.servico || l.assunto}
                  {l.local && <div className="text-ink/70">{l.local}</div>}
                  {l.imovel && <div className="text-ink/70">{l.imovel}</div>}
                </td>
                <td className="max-w-md whitespace-pre-line px-4 py-3">
                  {l.mensagem}
                  {l.fotos > 0 && <div className="mt-1 text-ink/60">{l.fotos} foto(s) no e-mail</div>}
                </td>
                <td className="px-4 py-3">{l.emailEnviado ? "enviado" : <span className="font-medium text-[#dc3545]">não enviado</span>}</td>
              </tr>
            ))}
            {!leads.length && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-ink/60">
                  Nenhum pedido ainda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
