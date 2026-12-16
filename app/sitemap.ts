import type { MetadataRoute } from "next";
import { allCases } from "@/lib/clientes";
import { servicos } from "@/lib/servicos";
import { abs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas: [string, number][] = [
    ["/", 1],
    ["/servicos", 0.9],
    ...servicos.map((s): [string, number] => [`/servicos/${s.slug}`, 0.9]),
    ["/clientes", 0.8],
    ["/orcamento", 0.8],
    ["/sobre", 0.6],
    ["/equipamentos", 0.6],
    ["/contato", 0.6],
    ["/politica-de-privacidade", 0.3],
    ["/politica-de-cookies", 0.3],
  ];
  return [
    ...paginas.map(([path, priority]) => ({ url: abs(path), changeFrequency: "monthly" as const, priority })),
    ...allCases.map(({ caso }) => ({ url: abs(`/clientes/${caso.slug}`), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
