"use client";

import { useEffect, useRef, useState } from "react";
import { GTM_ID, OPEN_EVENT, readConsent, saveConsent } from "@/lib/cookies";

const CATEGORIAS = [
  {
    chave: "necessarios",
    titulo: "Necessários",
    texto:
      "Fazem o site funcionar: guardam a sua escolha de cookies e lembram, durante a visita, que a animação de abertura já foi vista. Não podem ser desativados.",
  },
  {
    chave: "functional",
    titulo: "Funcionais",
    texto: "Lembram há quantas visitas o drone passou pela página inicial, para ele não aparecer sempre. Não identificam você.",
  },
  {
    chave: "stats",
    titulo: "Estatísticas",
    texto: GTM_ID
      ? "Medem como o site é usado para melhorá-lo, por meio do Google Tag Manager e das ferramentas de medição ativadas nele. Só funcionam se você permitir."
      : "Medem como o site é usado para melhorá-lo. Hoje não usamos nenhuma ferramenta desse tipo; se passarmos a usar, só será ativada com a sua autorização.",
  },
  {
    chave: "marketing",
    titulo: "Marketing",
    texto:
      "Permitem ao Google Ads medir o resultado dos nossos anúncios e mostrar anúncios da KFK mais adequados a você, em outros sites. Ficam desligados até você permitir.",
  },
] as const;

const botao =
  "inline-flex flex-1 items-center justify-center border px-3 py-3 text-center text-[13px] font-semibold uppercase leading-tight tracking-[0.06em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
// "Rejeitar todos" and "Aceitar todos" share the same look and weight; only "Personalizar" is quieter
const decidir = `${botao} border-sun bg-sun text-ink hover:border-brand hover:bg-brand hover:text-white`;
const rejeitar = decidir;
const personalizar = `${botao} border-neutral-300 text-ink hover:border-ink`;
const aceitar = decidir;

function Chave({ ligado, onChange, rotulo, travado = false }: { ligado: boolean; onChange?: (v: boolean) => void; rotulo: string; travado?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={ligado}
      aria-label={rotulo}
      disabled={travado}
      onClick={() => onChange?.(!ligado)}
      className={`relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
        ligado ? "bg-ink" : "bg-neutral-300"
      } ${travado ? "cursor-not-allowed opacity-50" : ""}`}
    >
      <span aria-hidden className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all duration-300 ${ligado ? "left-[22px]" : "left-0.5"}`} />
    </button>
  );
}

/** First-visit notice: accept all, reject all or choose by category. Reopened from the footer link. */
export default function CookieBanner() {
  const [aberto, setAberto] = useState(false);
  const [painel, setPainel] = useState(false);
  const [jaEscolheu, setJaEscolheu] = useState(false);
  const [funcionais, setFuncionais] = useState(false);
  const [estatisticas, setEstatisticas] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // first visit: wait for the opening animation before asking
    const primeira = readConsent() === null;
    const espera = document.documentElement.dataset.seen ? 700 : 3400;
    const t = primeira ? window.setTimeout(() => setAberto(true), espera) : undefined;

    const abrir = () => {
      const c = readConsent();
      setFuncionais(!!c?.functional);
      setEstatisticas(!!c?.stats);
      setMarketing(!!c?.marketing);
      setJaEscolheu(c !== null);
      setPainel(true);
      setAberto(true);
    };
    window.addEventListener(OPEN_EVENT, abrir);
    return () => {
      if (t) clearTimeout(t);
      window.removeEventListener(OPEN_EVENT, abrir);
    };
  }, []);

  useEffect(() => {
    if (aberto && painel) caixa.current?.focus();
  }, [aberto, painel]);

  if (!aberto) return null;

  const fechar = (functional: boolean, stats: boolean, marketing: boolean) => {
    saveConsent({ functional, stats, marketing });
    setAberto(false);
    setPainel(false);
  };

  return (
    <div
      ref={caixa}
      role="dialog"
      aria-labelledby="cookies-titulo"
      aria-describedby="cookies-texto"
      tabIndex={-1}
      className="cookie-card fixed inset-x-3 bottom-3 z-[70] max-h-[88svh] overflow-y-auto border border-neutral-300 bg-white p-5 text-ink shadow-[0_12px_40px_rgba(0,0,0,0.18)] outline-none sm:inset-x-auto sm:left-4 sm:bottom-4 sm:w-[28rem] lg:left-6 lg:bottom-6 lg:w-[30rem] lg:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id="cookies-titulo" className="text-base font-bold lg:text-lg">
          {painel ? "Preferências de cookies" : "Cookies e privacidade"}
        </h2>
        {jaEscolheu && (
          <button type="button" onClick={() => setAberto(false)} aria-label="Fechar" className="-mr-1 -mt-1 p-1 text-neutral-500 hover:text-ink">
            <svg viewBox="0 0 12 12" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M2 2l8 8M10 2 2 10" />
            </svg>
          </button>
        )}
      </div>

      {!painel ? (
        <>
          <p id="cookies-texto" className="mt-3 text-base leading-6 text-neutral-700">
            Usamos armazenamento no seu navegador para o site funcionar e, só se você permitir, para lembrar preferências, entender o uso e medir anúncios. Você pode aceitar, rejeitar ou escolher. Saiba mais na{" "}
            <a href="/politica-de-cookies" className="underline hover:text-brand">
              Política de Cookies
            </a>{" "}
            e na{" "}
            <a href="/politica-de-privacidade" className="underline hover:text-brand">
              Política de Privacidade
            </a>
            .
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <button type="button" className={rejeitar} onClick={() => fechar(false, false, false)}>
              Rejeitar todos
            </button>
            <button type="button" className={personalizar} onClick={() => setPainel(true)}>
              Personalizar
            </button>
            <button type="button" className={aceitar} onClick={() => fechar(true, true, true)}>
              Aceitar todos
            </button>
          </div>
        </>
      ) : (
        <>
          <p id="cookies-texto" className="mt-3 text-base leading-6 text-neutral-700">
            Escolha o que pode ser usado. Você muda de ideia quando quiser, pelo link “Preferências de cookies” no rodapé.
          </p>
          <ul className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
            {CATEGORIAS.map((c) => (
              <li key={c.chave} className="flex items-start justify-between gap-4 py-4">
                <div>
                  <p className="text-base font-semibold">{c.titulo}</p>
                  <p className="mt-1 text-[15px] leading-5 text-neutral-600">{c.texto}</p>
                </div>
                {c.chave === "necessarios" ? (
                  <Chave ligado travado rotulo="Necessários, sempre ativos" />
                ) : c.chave === "functional" ? (
                  <Chave ligado={funcionais} onChange={setFuncionais} rotulo="Cookies funcionais" />
                ) : c.chave === "stats" ? (
                  <Chave ligado={estatisticas} onChange={setEstatisticas} rotulo="Cookies de estatísticas" />
                ) : (
                  <Chave ligado={marketing} onChange={setMarketing} rotulo="Cookies de marketing" />
                )}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <button type="button" className={rejeitar} onClick={() => fechar(false, false, false)}>
              Rejeitar todos
            </button>
            <button type="button" className={personalizar} onClick={() => fechar(funcionais, estatisticas, marketing)}>
              Salvar escolhas
            </button>
            <button type="button" className={aceitar} onClick={() => fechar(true, true, true)}>
              Aceitar todos
            </button>
          </div>
        </>
      )}
    </div>
  );
}
