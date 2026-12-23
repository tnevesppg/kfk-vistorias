import mysql, { type Pool } from "mysql2/promise";
import type { Tipo } from "./validacao";

/**
 * Stores every contact and orçamento request in MySQL, before the e-mail goes out, so a request is
 * never lost when the SMTP server is down.
 *
 * Environment (set on the host, never committed): DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASS.
 * Without them the site works as before (e-mail only). A database failure never blocks the form:
 * it is logged and the e-mail still goes out. The photos stay in the e-mail; only their count is saved.
 */

export type Lead = {
  tipo: Tipo;
  nome: string;
  email: string;
  telefone: string;
  assunto: string;
  servico: string;
  local: string;
  imovel: string;
  mensagem: string;
  fotos: number;
};

const TABELA = `
CREATE TABLE IF NOT EXISTS leads (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  criado_em DATETIME NOT NULL,
  tipo VARCHAR(20) NOT NULL,
  nome VARCHAR(200) NOT NULL,
  email VARCHAR(200) NOT NULL,
  telefone VARCHAR(200) NOT NULL DEFAULT '',
  assunto VARCHAR(200) NOT NULL DEFAULT '',
  servico VARCHAR(200) NOT NULL DEFAULT '',
  local_imovel VARCHAR(200) NOT NULL DEFAULT '',
  tipo_imovel VARCHAR(200) NOT NULL DEFAULT '',
  mensagem TEXT NOT NULL,
  fotos TINYINT UNSIGNED NOT NULL DEFAULT 0,
  aceite_em DATETIME NOT NULL,
  email_enviado TINYINT(1) NOT NULL DEFAULT 0,
  status VARCHAR(20) NOT NULL DEFAULT 'novo',
  INDEX idx_criado_em (criado_em),
  INDEX idx_email (email),
  INDEX idx_status (status)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`;

const g = globalThis as unknown as { __kfkLeads?: Promise<Pool | null> };

/** One pool per process; the table is created on first use. Resolves to null when the database is not configured. */
function banco(): Promise<Pool | null> {
  return (g.__kfkLeads ??= (async () => {
    const { DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASS } = process.env;
    if (!DB_HOST || !DB_NAME || !DB_USER || !DB_PASS) return null;
    try {
      const pool = mysql.createPool({
        host: DB_HOST,
        port: Number(DB_PORT) || 3306,
        database: DB_NAME,
        user: DB_USER,
        password: DB_PASS,
        charset: "utf8mb4",
        connectionLimit: 4,
        connectTimeout: 5000,
        timezone: "Z",
        // MySQL 8+ asks for the server's RSA key when there is no TLS; only safe on the machine itself
        allowPublicKeyRetrieval: ["127.0.0.1", "localhost", "::1"].includes(DB_HOST),
      });
      await pool.query(TABELA);
      return pool;
    } catch (e) {
      console.error("[leads] banco indisponível:", e);
      g.__kfkLeads = undefined; // try again on the next submission
      return null;
    }
  })());
}

/** Saves a lead and returns its id, or null when it was not saved (not configured, or it failed). */
export async function salvarLead(l: Lead): Promise<number | null> {
  try {
    const pool = await banco();
    if (!pool) return null;
    const [r] = await pool.execute(
      `INSERT INTO leads (tipo, nome, email, telefone, assunto, servico, local_imovel, tipo_imovel, mensagem, fotos, criado_em, aceite_em)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), UTC_TIMESTAMP())`,
      [l.tipo, l.nome, l.email, l.telefone, l.assunto, l.servico, l.local, l.imovel, l.mensagem, l.fotos],
    );
    return (r as { insertId: number }).insertId;
  } catch (e) {
    console.error("[leads] falha ao salvar:", e);
    return null;
  }
}

/** Marks that the team's e-mail went out for this lead. */
export async function marcarEnviado(id: number | null) {
  if (id == null) return;
  try {
    const pool = await banco();
    await pool?.execute("UPDATE leads SET email_enviado = 1 WHERE id = ?", [id]);
  } catch (e) {
    console.error("[leads] falha ao marcar envio:", e);
  }
}

export type LeadRegistro = Lead & { id: number; criadoEm: Date; emailEnviado: boolean; status: string };

/** The most recent leads first; null when the database is not configured or the query failed. */
export async function listarLeads(limite = 200): Promise<LeadRegistro[] | null> {
  try {
    const pool = await banco();
    if (!pool) return null;
    const [linhas] = await pool.query(
      `SELECT id, criado_em, tipo, nome, email, telefone, assunto, servico, local_imovel, tipo_imovel, mensagem, fotos, email_enviado, status
       FROM leads ORDER BY id DESC LIMIT ?`,
      [limite],
    );
    return (linhas as Record<string, unknown>[]).map((r) => ({
      id: Number(r.id),
      criadoEm: r.criado_em as Date,
      tipo: r.tipo as Tipo,
      nome: String(r.nome),
      email: String(r.email),
      telefone: String(r.telefone),
      assunto: String(r.assunto),
      servico: String(r.servico),
      local: String(r.local_imovel),
      imovel: String(r.tipo_imovel),
      mensagem: String(r.mensagem),
      fotos: Number(r.fotos),
      emailEnviado: !!r.email_enviado,
      status: String(r.status),
    }));
  } catch (e) {
    console.error("[leads] falha ao listar:", e);
    return null;
  }
}
