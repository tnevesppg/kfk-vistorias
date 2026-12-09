import { NextResponse, type NextRequest } from "next/server";
import { BRAND, EMPRESA } from "@/lib/seo";

/**
 * "Em construção" on the public domain while the site is awaiting approval.
 * Every other host (homologação, localhost) gets the real site.
 * To launch: delete this file and publish again.
 */
const DOMINIOS_EM_CONSTRUCAO = ["kfkvistorias.com.br", "www.kfkvistorias.com.br"];

const HTML = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Site em construção | ${BRAND.replace("&", "&amp;")}</title>
<link rel="icon" href="/icon.png">
<style>
  *{box-sizing:border-box;margin:0}
  body{min-height:100svh;display:grid;place-items:center;padding:32px 24px;background:#f4f4f4;color:#242625;font-family:system-ui,sans-serif;text-align:center}
  main{max-width:560px}
  img{width:min(320px,80%);height:auto}
  h1{margin-top:48px;font-size:clamp(28px,6vw,40px);font-weight:500;letter-spacing:-.02em}
  p{margin-top:16px;line-height:1.6}
  nav{margin-top:32px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
  a{padding:12px 20px;border:1px solid #0164bb;border-radius:999px;color:#0164bb;text-decoration:none}
  a:first-child{background:#0164bb;color:#fff}
  a:focus-visible{outline:3px solid #fcc300;outline-offset:2px}
</style>
</head>
<body>
<main>
  <img src="/brand/logo.png" alt="${BRAND.replace("&", "&amp;")}" width="1400" height="201">
  <h1>Site em construção</h1>
  <p>Estamos preparando nosso novo site. Enquanto isso, fale com a gente.</p>
  <nav>
    <a href="${EMPRESA.whatsapp}">WhatsApp</a>
    <a href="mailto:${EMPRESA.email}">${EMPRESA.email}</a>
  </nav>
</main>
</body>
</html>`;

export function proxy(request: NextRequest) {
  // behind the host's CDN the public name may arrive in x-forwarded-host
  const hosts = [request.headers.get("x-forwarded-host"), request.headers.get("host")];
  const emConstrucao = hosts.some((h) => h && DOMINIOS_EM_CONSTRUCAO.includes(h.split(",")[0].trim().split(":")[0].toLowerCase()));
  if (!emConstrucao) return NextResponse.next();

  return new NextResponse(HTML, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });
}

export const config = {
  // the page's own assets and robots.txt stay reachable
  matcher: ["/((?!_next/|brand/|icon.png|apple-icon.png|robots.txt).*)"],
};
