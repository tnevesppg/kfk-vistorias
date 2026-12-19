import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import ServiceList from "../components/ServiceList";
import { servicos } from "@/lib/servicos";
import JsonLd from "../components/JsonLd";
import { listaServicosLd, trilhaLd, pagina } from "@/lib/seo";

export const metadata: Metadata = pagina({
  title: "Serviços de Inspeção, Vistoria e Perícia no Rio de Janeiro",
  description: "Inspeção predial, vistorias técnicas, avaliação de imóveis e perícias de engenharia no Rio de Janeiro, com laudo assinado por engenheiro e ART/RRT.",
  path: "/servicos",
});

export default function ServicosPage() {
  return (
    <PageShell>
      <JsonLd data={[trilhaLd([{ nome: "Início", path: "/" }, { nome: "Serviços", path: "/servicos" }]), listaServicosLd(servicos.map((s) => ({ nome: s.nome, path: `/servicos/${s.slug}` })))]} />
      <section className="pb-0 pt-28 lg:pt-[9vw]">
        <div className="px-6 pb-10 lg:px-[4.2vw] lg:pb-[4vw]">
          <p className="flex items-center gap-3 text-sm lg:gap-[0.8vw] lg:text-[length:max(0.9vw,16.2px)]">
            <a href="/" className="hover:text-brand">Início</a>
            <span aria-hidden className="text-neutral-400">→</span>
            <span className="text-neutral-400">Serviços</span>
          </p>
          <h1 className="mt-6 text-[2.8rem] leading-[1.04] tracking-[-0.03em] lg:mt-[2vw] lg:text-[5.2vw]">
            Nossos serviços
            <br />
            <span className="accent">sem achismo</span>
          </h1>
        </div>
        <ServiceList />
      </section>
    </PageShell>
  );
}
