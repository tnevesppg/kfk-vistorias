"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Reveal from "./Reveal";
import { services } from "@/lib/data";
import { MAX_BYTES_ORIGINAL, MAX_FOTOS, reduzirFoto, TIPOS_FOTO } from "@/lib/fotos";
import { Alerta, Armadilha, Erro, useEnvio } from "./useEnvio";

const label = "block text-[13px] font-semibold uppercase tracking-[0.04em] text-neutral-500 lg:text-[length:max(0.7vw,12.6px)]";
const input =
  "mt-2 block w-full rounded-none border-0 border-b border-neutral-300 bg-transparent py-3 text-base text-ink outline-none transition-colors duration-300 placeholder:text-neutral-400 focus:border-brand aria-[invalid=true]:border-[#dc3545] lg:mt-[0.6vw] lg:py-[0.9vw] lg:text-[length:max(1.1vw,19.8px)]";
const legend = "flex items-center gap-3 text-sm text-neutral-400 lg:gap-[0.8vw] lg:text-[length:max(0.85vw,15.3px)]";
const group = "border-t border-neutral-200 py-8 first:border-t-0 first:pt-0 lg:py-[3vw] lg:first:pt-0";

// every service of the site, in the same order as the menu, plus a way out for those who do not know yet
const servicos = [...services.map((x) => x.title), "Ainda não sei"];
const imoveis = ["Condomínio", "Residencial", "Comercial", "Outro"];

function Field({ name, children }: { name: string; children: ReactNode }) {
  return (
    <label htmlFor={name} className="block">
      {children}
    </label>
  );
}

/** Pick-one options drawn as outlined chips; the chosen one turns solid ink. */
function Chips({
  name,
  options,
  required,
  invalido,
  marcado,
}: {
  name: string;
  options: string[];
  required?: boolean;
  invalido?: boolean;
  marcado?: string;
}) {
  return (
    <div className="mt-4 flex flex-wrap gap-3 lg:mt-[1.4vw] lg:gap-[0.8vw]">
      {options.map((o) => (
        <label key={o} className="relative">
          <input
            type="radio"
            name={name}
            value={o}
            required={required}
            defaultChecked={marcado === o}
            data-invalido={invalido || undefined}
            className="peer sr-only"
          />
          <span className="block border border-neutral-300 px-4 peer-data-invalido:border-[#dc3545] peer-data-invalido:bg-[#fdf2f3] py-3 text-base leading-none transition-colors duration-300 hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand lg:px-[1.4vw] lg:py-[1.1vw] lg:text-[length:max(0.95vw,17.1px)]">
            {o}
          </span>
        </label>
      ))}
    </div>
  );
}

type Foto = { arquivo: File; url: string };

/**
 * Optional photos of the problem. The browser shrinks each one, then keeps the real file input in
 * sync (via DataTransfer) so the photos travel with the form like any other field.
 */
function Fotos({ erro }: { erro?: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fotos, setFotos] = useState<Foto[]>([]);
  const [aviso, setAviso] = useState("");
  const [lendo, setLendo] = useState(false);

  const sincronizar = (lista: Foto[]) => {
    const dt = new DataTransfer();
    lista.forEach((f) => dt.items.add(f.arquivo));
    if (inputRef.current) inputRef.current.files = dt.files;
    setFotos(lista);
  };

  // free the previews when the component goes away (the form remounts it after a successful send)
  const atuais = useRef<Foto[]>([]);
  useEffect(() => {
    atuais.current = fotos;
  }, [fotos]);
  useEffect(() => () => atuais.current.forEach((f) => URL.revokeObjectURL(f.url)), []);

  async function adicionar(escolhidas: FileList | null) {
    if (!escolhidas?.length) return;
    setAviso("");
    const novas: Foto[] = [];
    let recusadas = 0;
    setLendo(true);
    for (const f of Array.from(escolhidas)) {
      if (fotos.length + novas.length >= MAX_FOTOS) break;
      if (!TIPOS_FOTO.includes(f.type) || f.size > MAX_BYTES_ORIGINAL) {
        recusadas++;
        continue;
      }
      const arquivo = await reduzirFoto(f);
      novas.push({ arquivo, url: URL.createObjectURL(arquivo) });
    }
    setLendo(false);
    sincronizar([...fotos, ...novas]);
    const sobrou = escolhidas.length - recusadas - novas.length;
    if (sobrou > 0) setAviso(`O limite é de ${MAX_FOTOS} fotos. As demais ficaram de fora.`);
    else if (recusadas) setAviso("Algumas fotos não foram adicionadas: use JPG, PNG, WebP ou HEIC de até 30 MB.");
    if (inputRef.current && !novas.length && !fotos.length) inputRef.current.value = "";
  }

  function remover(i: number) {
    URL.revokeObjectURL(fotos[i].url);
    setAviso("");
    sincronizar(fotos.filter((_, j) => j !== i));
  }

  return (
    <div className="mt-8 lg:mt-[2.4vw]">
      <span className={`${label} ${erro ? "text-[#dc3545]" : ""}`}>
        Fotos <span className="font-normal normal-case tracking-normal">(opcional, até {MAX_FOTOS})</span>
      </span>
      <label
        className={`mt-3 flex cursor-pointer items-center gap-4 border border-dashed px-5 py-5 text-base transition-colors duration-300 hover:border-ink has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand lg:mt-[0.8vw] lg:gap-[1.2vw] lg:px-[1.6vw] lg:py-[1.6vw] lg:text-[length:max(0.95vw,17.1px)] ${
          erro ? "border-[#dc3545] bg-[#fdf2f3]" : "border-neutral-300"
        } ${fotos.length >= MAX_FOTOS ? "pointer-events-none opacity-50" : ""}`}
      >
        <input
          ref={inputRef}
          type="file"
          name="fotos"
          accept={TIPOS_FOTO.join(",")}
          multiple
          disabled={lendo}
          className="sr-only"
          aria-invalid={erro ? true : undefined}
          aria-describedby={erro ? "orcamento-fotos-erro" : undefined}
          onChange={(e) => {
            const escolhidas = e.currentTarget.files;
            // the files picked now are added to the list, which is then written back to the input
            void adicionar(escolhidas);
          }}
        />
        <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-ink lg:h-[1.8vw] lg:min-h-6 lg:w-[1.8vw] lg:min-w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 8a2 2 0 0 1 2-2h1.5l1-1.5h7L16.5 6H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
          <circle cx="12" cy="12.5" r="3.2" />
        </svg>
        <span className="text-neutral-600">
          <span className="font-semibold text-ink underline underline-offset-4">{lendo ? "Preparando fotos…" : "Adicionar fotos"}</span>
          {" "}
          do problema, para o engenheiro entender o caso antes da visita.
        </span>
      </label>
      {fotos.length > 0 && (
        <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:mt-[1.2vw] lg:gap-[0.8vw]">
          {fotos.map((f, i) => (
            <li key={f.url} className="relative aspect-square overflow-hidden bg-neutral-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.url} alt={`Foto ${i + 1} do imóvel`} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => remover(i)}
                aria-label={`Remover foto ${i + 1}`}
                className="absolute right-1 top-1 grid h-6 w-6 cursor-pointer place-items-center bg-ink/80 text-white transition-colors hover:bg-ink lg:h-[1.6vw] lg:min-h-6 lg:w-[1.6vw] lg:min-w-6"
              >
                <svg viewBox="0 0 16 16" aria-hidden className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 2l12 12M14 2 2 14" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-sm text-neutral-500 lg:mt-[0.8vw] lg:text-[length:max(0.75vw,13px)]" aria-live="polite">
        {fotos.length > 0 ? `${fotos.length} de ${MAX_FOTOS} fotos. ` : ""}
        {aviso}
      </p>
      {erro && (
        <span id="orcamento-fotos-erro" className="mt-2 flex items-start gap-1.5 text-sm font-medium text-[#dc3545] lg:text-[length:max(0.75vw,13px)]">
          {erro}
        </span>
      )}
    </div>
  );
}

export default function OrcamentoForm() {
  const { enviando, erros, alerta, alertaRef, campo, valores, fecharAlerta, formProps } = useEnvio("orcamento");
  const erro = (n: string) => <Erro tipo="orcamento" nome={n} erros={erros} />;
  const servicoRef = useRef<HTMLSelectElement>(null);
  // arriving from a service page (?servico=<slug>) comes with that service already chosen
  useEffect(() => {
    const el = servicoRef.current;
    if (!el || valores.servico) return;
    const slug = new URLSearchParams(window.location.search).get("servico");
    const alvo = services.find((x) => x.href === `/servicos/${slug}`);
    if (alvo) el.value = alvo.title;
  }, [valores.servico]);
  // bumped when the form is cleared after a successful send, which remounts (and so empties) the photo picker
  const [limpezas, setLimpezas] = useState(0);
  const rotulo = (n: string) => `${label} ${erros[n] ? "text-[#dc3545]" : ""}`;
  return (
    <div className="lg:pl-[3vw]">
      <Alerta ref={alertaRef} alerta={alerta} onClose={fecharAlerta} className={alerta ? "mb-8 lg:mb-[2.4vw]" : ""} />
      <form {...formProps} onReset={() => setLimpezas((n) => n + 1)} className="relative">
        <Reveal variant="right" className={group}>
          <p className={legend}>
            <span aria-hidden className="h-2 w-2 bg-sun" />
            01 · Seus dados
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:mt-[2vw] lg:gap-x-[3vw] lg:gap-y-[2.2vw]">
            <Field name="nome">
              <span className={rotulo("nome")}>Nome completo</span>
              <input
                id="nome"
                name="nome"
                type="text"
                autoComplete="name"
                required
                defaultValue={valores.nome}
                placeholder="Como podemos chamar você"
                className={input}
                {...campo("nome")}
              />
              {erro("nome")}
            </Field>
            <Field name="telefone">
              <span className={rotulo("telefone")}>Telefone / WhatsApp</span>
              <input
                id="telefone"
                name="telefone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                required
                defaultValue={valores.telefone}
                placeholder="(21) 90000-0000"
                className={input}
                {...campo("telefone")}
              />
              {erro("telefone")}
            </Field>
            <Field name="email">
              <span className={rotulo("email")}>E-mail</span>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                defaultValue={valores.email}
                placeholder="voce@email.com"
                className={input}
                {...campo("email")}
              />
              {erro("email")}
            </Field>
            <Field name="local">
              <span className={label}>Bairro / cidade do imóvel</span>
              <input
                id="local"
                name="local"
                type="text"
                autoComplete="address-level2"
                defaultValue={valores.local}
                placeholder="Ex.: Tijuca, Rio de Janeiro"
                className={input}
              />
            </Field>
          </div>
        </Reveal>

        <Reveal variant="left" className={group}>
          <p className={legend}>
            <span aria-hidden className="h-2 w-2 bg-sun" />
            02 · O que você precisa
          </p>
          <div className="mt-6 lg:mt-[2vw]">
            <Field name="servico">
              <span className={rotulo("servico")}>Serviço</span>
              <span className="relative block">
                <select
                  id="servico"
                  ref={servicoRef}
                  name="servico"
                  required
                  defaultValue={valores.servico ?? ""}
                  className={`${input} cursor-pointer appearance-none pr-8 invalid:text-neutral-400 lg:pr-[2.4vw]`}
                  {...campo("servico")}
                >
                  <option value="" disabled>
                    Selecione o serviço
                  </option>
                  {servicos.map((o) => (
                    <option key={o} value={o} className="text-ink">
                      {o}
                    </option>
                  ))}
                </select>
                <svg
                  aria-hidden
                  viewBox="0 0 12 12"
                  className="pointer-events-none absolute right-1 top-1/2 h-3 w-3 -translate-y-1/2 text-ink lg:h-[0.9vw] lg:min-h-3 lg:w-[0.9vw] lg:min-w-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M2 4.5 6 8.5 10 4.5" />
                </svg>
              </span>
              {erro("servico")}
            </Field>
          </div>
          <fieldset className="mt-8 lg:mt-[2.4vw]">
            <legend className={label}>Tipo de imóvel</legend>
            <Chips name="imovel" options={imoveis} marcado={valores.imovel} />
          </fieldset>
        </Reveal>

        <Reveal variant="right" className={group}>
          <p className={legend}>
            <span aria-hidden className="h-2 w-2 bg-sun" />
            03 · Conte o caso
          </p>
          <div className="mt-6 lg:mt-[2vw]">
            <Field name="mensagem">
              <span className={rotulo("mensagem")}>O que está acontecendo no imóvel?</span>
              <textarea
                id="mensagem"
                name="mensagem"
                rows={4}
                required
                defaultValue={valores.mensagem}
                {...campo("mensagem")}
                placeholder="Ex.: trincas na fachada, infiltração no teto, laudo para entrega de obra…"
                className={`${input} resize-none`}
              />
              {erro("mensagem")}
            </Field>
          </div>
          <Fotos key={limpezas} erro={erros.fotos} />
        </Reveal>

        <Reveal variant="zoom" className="pt-8 lg:pt-[3vw]">
          <label className="flex items-start gap-3 text-base leading-6 text-neutral-600 lg:gap-[0.9vw] lg:text-[length:max(0.85vw,15.3px)] lg:leading-[1.6]">
            <input type="checkbox" name="aceite" required defaultChecked={!!valores.aceite} className="peer sr-only" {...campo("aceite")} />
            <span
              aria-hidden
              className="mt-1 grid h-5 w-5 shrink-0 place-items-center border border-neutral-300 peer-aria-invalid:border-[#dc3545] text-transparent transition-colors duration-300 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-sun peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand lg:mt-[0.3vw] lg:h-[1.3vw] lg:min-h-5 lg:w-[1.3vw] lg:min-w-5"
            >
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 6.5 5 9.5 10 3" />
              </svg>
            </span>
            <span>
              Concordo em ser contatado pela KFK Vistorias &amp; Perícias para receber a proposta. Usamos seus dados apenas para isso, conforme a{" "}
              <a href="/politica-de-privacidade" target="_blank" className="underline hover:text-brand">
                Política de Privacidade
              </a>
              .
            </span>
          </label>
          {erro("aceite")}
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6 lg:mt-[2.4vw] lg:gap-[2vw]">
            <button
              type="submit"
              disabled={enviando}
              className="btn-sun disabled:cursor-wait disabled:opacity-70 max-sm:w-full max-sm:justify-center lg:gap-[1vw] lg:px-[3vw] lg:py-[1.4vw] lg:text-[length:max(1vw,18px)]"
            >
              {enviando ? "Enviando…" : "Enviar solicitação"}
            </button>
            <p className="text-sm text-neutral-500 lg:text-[length:max(0.8vw,14.4px)]">Um engenheiro retorna com a proposta.</p>
          </div>
        </Reveal>
        <Armadilha />
      </form>
    </div>
  );
}
