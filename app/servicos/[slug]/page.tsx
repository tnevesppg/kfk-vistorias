import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "../../components/ServicePage";
import { servicoPorSlug, servicos } from "@/lib/servicos";
import { pagina } from "@/lib/seo";

// every service is prerendered from generateStaticParams; skip the dev-only instant-navigation check on params
export const instant = false;

export function generateStaticParams() {
  return servicos.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = servicoPorSlug(slug);
  if (!s) return {};
  return pagina({
    title: s.seo.title,
    description: s.seo.description,
    path: `/servicos/${s.slug}`,
    image: s.image,
    imageAlt: s.imageAlt,
  });
}

export default async function ServicoPage({ params }: PageProps<"/servicos/[slug]">) {
  const { slug } = await params;
  const s = servicoPorSlug(slug);
  if (!s) notFound();
  return <ServicePage s={s} />;
}
