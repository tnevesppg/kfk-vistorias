import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * Sign-in for the leads panel (/painel). One shared password, set on the host as PAINEL_SENHA
 * (at least 10 characters). Without it the panel stays closed.
 *
 * The session is a cookie holding an expiry time and an HMAC of it, keyed by the password itself:
 * changing PAINEL_SENHA signs everyone out. Failed attempts are limited per IP.
 */

export const COOKIE = "kfk-painel";
export const DURACAO = 12 * 60 * 60; // seconds

const senha = () => process.env.PAINEL_SENHA ?? "";
export const configurado = () => senha().length >= 10;

const assinar = (exp: number) => createHmac("sha256", senha()).update(`painel.${exp}`).digest("base64url");

export function criarSessao(): string {
  const exp = Math.floor(Date.now() / 1000) + DURACAO;
  return `${exp}.${assinar(exp)}`;
}

export function sessaoValida(valor: string | undefined): boolean {
  if (!configurado() || !valor) return false;
  const [exp, assinatura] = valor.split(".");
  const n = Number(exp);
  if (!assinatura || !Number.isFinite(n) || n < Date.now() / 1000) return false;
  const esperado = Buffer.from(assinar(n));
  const recebido = Buffer.from(assinatura);
  return esperado.length === recebido.length && timingSafeEqual(esperado, recebido);
}

/** Compares hashes, so the length of the real password is not leaked by the comparison. */
export function senhaConfere(tentativa: string): boolean {
  if (!configurado()) return false;
  const h = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(h(tentativa), h(senha()));
}

const JANELA = 15 * 60 * 1000;
const MAX_ERROS = 5;
const erros = new Map<string, number[]>();

const recentes = (ip: string) => (erros.get(ip) ?? []).filter((t) => Date.now() - t < JANELA);

/** False once an IP has failed too many times in the last minutes. */
export const podeTentar = (ip: string) => recentes(ip).length < MAX_ERROS;

export function registrarErro(ip: string) {
  erros.set(ip, [...recentes(ip), Date.now()]);
}

export function limparErros(ip: string) {
  erros.delete(ip);
}
