"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, DURACAO, configurado, criarSessao, limparErros, podeTentar, registrarErro, senhaConfere } from "@/lib/painel";

export type EstadoLogin = { erro: string } | null;

export async function entrar(_anterior: EstadoLogin, fd: FormData): Promise<EstadoLogin> {
  if (!configurado()) return { erro: "O painel ainda não foi ativado no servidor." };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "desconhecido";
  if (!podeTentar(ip)) return { erro: "Muitas tentativas. Aguarde alguns minutos e tente de novo." };

  if (!senhaConfere(String(fd.get("senha") ?? ""))) {
    registrarErro(ip);
    return { erro: "Senha incorreta." };
  }

  limparErros(ip);
  (await cookies()).set(COOKIE, criarSessao(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/painel",
    maxAge: DURACAO,
  });
  redirect("/painel");
}

export async function sair() {
  (await cookies()).delete({ name: COOKIE, path: "/painel" });
  redirect("/painel");
}
