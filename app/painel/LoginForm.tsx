"use client";

import { useActionState } from "react";
import { entrar, type EstadoLogin } from "./actions";

export default function LoginForm() {
  const [estado, acao, enviando] = useActionState<EstadoLogin, FormData>(entrar, null);
  return (
    <form action={acao} className="mx-auto mt-24 w-full max-w-sm rounded-md bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-semibold text-ink">Painel de leads</h1>
      <p className="mt-2 text-base text-ink/70">Acesso restrito à equipe da KFK.</p>
      <label className="mt-6 block text-sm font-medium text-ink" htmlFor="senha">
        Senha
      </label>
      <input
        id="senha"
        name="senha"
        type="password"
        required
        autoComplete="current-password"
        autoFocus
        className="mt-1 w-full rounded border border-ink/25 px-3 py-2 text-base text-ink outline-none focus:border-brand"
      />
      {estado?.erro && (
        <p role="alert" className="mt-3 text-sm font-medium text-[#dc3545]">
          {estado.erro}
        </p>
      )}
      <button
        type="submit"
        disabled={enviando}
        className="mt-6 w-full cursor-pointer rounded bg-brand px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
      >
        {enviando ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
