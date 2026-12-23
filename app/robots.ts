import type { MetadataRoute } from "next";
import { INDEXAVEL, abs } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // homologação and previews: keep every crawler out (see INDEXAVEL in lib/seo.ts)
  if (!INDEXAVEL) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/painel" }, sitemap: abs("/sitemap.xml") };
}
