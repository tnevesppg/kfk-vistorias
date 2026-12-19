import { isValidElement, type ReactElement, type ReactNode } from "react";
import PageShell from "./PageShell";
import Reveal from "./Reveal";
import JsonLd from "./JsonLd";
import { trilhaLd } from "@/lib/seo";

export type Bloco = string | ReactElement | { lista: ReactNode[] } | { tabela: { cabecalho: string[]; linhas: ReactNode[][] } };
export type Secao = { titulo: string; blocos: Bloco[] };

const pad = "px-6 lg:px-[4.2vw]";
const label = "text-sm font-semibold uppercase tracking-[0.04em] lg:text-[length:max(0.8vw,14.4px)]";
const corpo = "text-[17px] leading-[1.75] text-neutral-700 lg:text-[length:max(0.95vw,17.1px)]";

/** Frame for the legal pages (privacy, cookies): same header and footer as the inner pages, a readable column of numbered sections. */
export default function LegalPage({
  titulo,
  destaque,
  resumo,
  atualizado,
  secoes,
  path,
}: {
  titulo: string;
  destaque: string;
  resumo: string;
  atualizado: string;
  secoes: Secao[];
  path: string;
}) {
  return (
    <PageShell footerCta={false}>
      <JsonLd data={trilhaLd([{ nome: "Início", path: "/" }, { nome: `${titulo} ${destaque}`, path }])} />
      <section className={`${pad} pb-10 pt-28 lg:pb-[4vw] lg:pt-[9vw]`}>
        <p className="load-rise flex items-center gap-3 text-sm lg:gap-[0.8vw] lg:text-[length:max(0.9vw,16.2px)]">
          <a href="/" className="hover:text-brand">Início</a>
          <span aria-hidden className="text-neutral-400">→</span>
          <span className="text-neutral-400">{titulo} {destaque}</span>
        </p>
        <h1 className="load-rise mt-6 text-[2.8rem] leading-[1.04] tracking-[-0.03em] lg:mt-[2vw] lg:text-[5.2vw]" style={{ ["--d" as string]: "120ms" }}>
          {titulo}
          <br />
          <span className="accent">{destaque}</span>
        </h1>
      </section>

      <section className={`${pad} border-t border-neutral-200`}>
        <div className="grid lg:grid-cols-3">
          <div className="py-8 lg:py-[3vw] lg:pr-[3vw]">
            <div className="lg:sticky lg:top-[8vw]">
              <Reveal variant="left">
                <p className={label}>Em resumo</p>
                <p className="mt-4 max-w-sm text-[1.35rem] leading-[1.35] tracking-[-0.01em] lg:mt-[1.2vw] lg:max-w-[22vw] lg:text-[length:max(1.4vw,25px)]">{resumo}</p>
                <p className="mt-6 text-sm text-neutral-500 lg:mt-[1.8vw] lg:text-[length:max(0.8vw,14.4px)]">Atualizada em {atualizado}</p>
              </Reveal>
            </div>
          </div>
          <div className="border-t border-neutral-200 py-8 lg:col-span-2 lg:border-l lg:border-t-0 lg:py-[3vw] lg:pl-[3vw]">
            <div className="max-w-3xl lg:max-w-[52vw]">
              {secoes.map((s, i) => (
                <Reveal key={s.titulo} variant="fade" className="border-t border-neutral-200 py-8 first:border-t-0 first:pt-0 lg:py-[2.6vw] lg:first:pt-0">
                  <h2 className="flex items-baseline gap-4 text-[1.35rem] font-bold leading-tight text-[#0c0c0c] lg:gap-[1.2vw] lg:text-[length:max(1.5vw,27px)]">
                    <span className="text-sm font-normal text-neutral-400 lg:text-[length:max(0.85vw,15.3px)]">{String(i + 1).padStart(2, "0")}</span>
                    {s.titulo}
                  </h2>
                  <div className="mt-4 space-y-4 lg:mt-[1.2vw] lg:space-y-[1vw]">
                    {s.blocos.map((b, k) =>
                      typeof b === "string" || isValidElement(b) ? (
                        <p key={k} className={corpo}>{b}</p>
                      ) : "lista" in b ? (
                        <ul key={k} className={`list-disc space-y-2 pl-5 marker:text-sun ${corpo}`}>
                          {b.lista.map((li, n) => (
                            <li key={n}>{li}</li>
                          ))}
                        </ul>
                      ) : (
                        <div key={k} className="overflow-x-auto border border-neutral-200">
                          <table className={`w-full min-w-[34rem] border-collapse text-left ${corpo} !leading-[1.5] lg:!text-[length:max(0.85vw,15.3px)]`}>
                            <thead>
                              <tr className="bg-neutral-100 text-sm uppercase tracking-[0.04em] text-neutral-500 lg:text-[length:max(0.7vw,12.6px)]">
                                {b.tabela.cabecalho.map((h) => (
                                  <th key={h} className="px-4 py-3 font-semibold lg:px-[1vw] lg:py-[0.8vw]">{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {b.tabela.linhas.map((l, n) => (
                                <tr key={n} className="border-t border-neutral-200 align-top">
                                  {l.map((c, m) => (
                                    <td key={m} className="px-4 py-3 lg:px-[1vw] lg:py-[0.8vw]">{c}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ),
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
