import type { Metadata } from "next";
import LegalPage, { type Secao } from "../components/LegalPage";
import { pagina } from "@/lib/seo";
import { GTM_ID } from "@/lib/cookies";

export const metadata: Metadata = pagina({
  title: "Política de Privacidade",
  description:
    "Como a KFK Vistorias & Perícias trata os dados pessoais de quem usa este site: o que coletamos, para quê, com quem compartilhamos e como exercer seus direitos pela LGPD.",
  path: "/politica-de-privacidade",
});

const email = (
  <a href="mailto:contato@kfkvistorias.com.br" className="underline hover:text-brand">
    contato@kfkvistorias.com.br
  </a>
);

const secoes: Secao[] = [
  {
    titulo: "Quem é o responsável pelos seus dados",
    blocos: [
      "A KFK Vistorias & Perícias, com sede na Rua 24 de Fevereiro, 07, Bonsucesso, Rio de Janeiro, RJ, é a controladora dos dados pessoais tratados por este site, nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018, a LGPD).",
      <>Para qualquer assunto sobre dados pessoais, fale com a gente pelo e-mail {email}. Esse é também o canal do encarregado pelo tratamento de dados (art. 41 da LGPD).</>,
    ],
  },
  {
    titulo: "Quais dados coletamos",
    blocos: [
      "Coletamos só o que é preciso para atender você. Os dados chegam de três formas:",
      {
        lista: [
          <><strong>Formulários de orçamento e de contato.</strong> Nome, telefone ou WhatsApp, e-mail, bairro e cidade do imóvel, tipo de imóvel, serviço de interesse e o texto da sua mensagem. Você preenche apenas o que quiser informar.</>,
          <><strong>WhatsApp.</strong> Ao tocar no botão do WhatsApp, a conversa abre no aplicativo. Seu número e suas mensagens passam a ser tratados também pelo WhatsApp, conforme os termos e a política dele.</>,
          <><strong>Dados técnicos de acesso.</strong> Como em qualquer site, o servidor que hospeda estas páginas pode registrar endereço IP, tipo de navegador e data e hora do acesso, por segurança e para o site funcionar.</>,
        ],
      },
      "Não pedimos dados pessoais sensíveis nem de crianças. Se, na mensagem, você incluir algo desse tipo, usaremos apenas para responder ao seu pedido. O armazenamento no seu navegador (cookies e similares) está explicado na Política de Cookies.",
    ],
  },
  {
    titulo: "Para que usamos e em que base legal",
    blocos: [
      {
        tabela: {
          cabecalho: ["Finalidade", "Base legal (LGPD)"],
          linhas: [
            ["Responder ao seu contato e preparar a proposta de serviço que você pediu", "Procedimentos preliminares a contrato, a pedido do titular (art. 7º, V), e o seu consentimento ao marcar a caixa do formulário (art. 7º, I)"],
            ["Manter o site seguro e funcionando, e evitar fraudes e envios automáticos", "Legítimo interesse (art. 7º, IX)"],
            ["Guardar registros que a lei exige ou para nos defendermos em processos", "Cumprimento de obrigação legal e exercício regular de direitos (art. 7º, II e VI)"],
            ["Lembrar preferências opcionais e medir o uso do site", "Seu consentimento (art. 7º, I), pelo aviso de cookies"],
            ["Medir o resultado dos nossos anúncios no Google e mostrar anúncios mais adequados a você (Google Ads)", "Seu consentimento (art. 7º, I), pela categoria “Marketing” do aviso de cookies"],
          ],
        },
      },
      "Não vendemos seus dados e não os repassamos para publicidade de terceiros. Os anúncios da KFK no Google só usam cookies de marketing se você permitir, e você pode retirar essa permissão quando quiser nas preferências de cookies.",
    ],
  },
  {
    titulo: "Com quem compartilhamos",
    blocos: [
      "Seus dados ficam com a equipe da KFK e só são compartilhados quando necessário:",
      {
        lista: [
          "Com fornecedores que mantêm o site funcionando, como a empresa de hospedagem (onde também ficam guardados, em banco de dados, os pedidos enviados pelos formulários) e o serviço de e-mail que entrega as mensagens. Eles tratam os dados em nosso nome e só para isso.",
          "Com o WhatsApp, quando você escolhe conversar por ele.",
          ...(GTM_ID ? ["Com o Google (Tag Manager, ferramentas de medição e Google Ads), apenas se você permitir os cookies de estatísticas ou de marketing."] : []),
          "Com autoridades públicas, quando a lei ou uma ordem judicial exigir.",
        ],
      },
      "Alguns desses fornecedores podem armazenar dados em servidores fora do Brasil. Quando isso ocorrer, cuidamos para que haja garantias adequadas de proteção, como prevê o art. 33 da LGPD.",
    ],
  },
  {
    titulo: "Por quanto tempo guardamos",
    blocos: [
      "Registramos em banco de dados os pedidos enviados pelos formulários (nome, e-mail, telefone, a mensagem e o momento em que você concordou com o contato; as fotos ficam só no e-mail). Guardamos esses dados pelo tempo necessário para atender ao seu pedido e, se houver contratação, durante a relação e pelos prazos que a lei exigir. Depois disso, eliminamos ou anonimizamos, salvo quando a guarda for necessária para cumprir obrigação legal ou exercer direitos em processo.",
    ],
  },
  {
    titulo: "Seus direitos",
    blocos: [
      "Pela LGPD (art. 18), você pode pedir a qualquer momento:",
      {
        lista: [
          "confirmar que tratamos seus dados e ter acesso a eles;",
          "corrigir dados incompletos, inexatos ou desatualizados;",
          "anonimizar, bloquear ou eliminar dados desnecessários, excessivos ou tratados sem base legal;",
          "receber seus dados em formato estruturado (portabilidade);",
          "saber com quem compartilhamos seus dados;",
          "eliminar os dados tratados com base no seu consentimento;",
          "revogar o consentimento, sem prejudicar o que já foi feito até então;",
          "se opor a um tratamento feito sem consentimento, quando houver descumprimento da lei.",
        ],
      },
      <>Para exercer qualquer um desses direitos, escreva para {email}. Respondemos no prazo da lei. Se achar que algo não foi resolvido, você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD), em gov.br/anpd.</>,
    ],
  },
  {
    titulo: "Como protegemos seus dados",
    blocos: [
      "Usamos conexão segura (HTTPS), limitamos o acesso às mensagens dos formulários a quem precisa delas e mantemos o site e suas dependências atualizados. Nenhum sistema é totalmente imune a falhas; se houver um incidente que possa causar risco relevante a você, avisaremos você e a ANPD, como a lei determina.",
    ],
  },
  {
    titulo: "Menores de idade",
    blocos: ["O site é voltado a proprietários, síndicos e empresas. Não coletamos de propósito dados de crianças e adolescentes."],
  },
  {
    titulo: "Mudanças nesta política",
    blocos: ["Podemos atualizar esta política quando o site ou a lei mudarem. A data da última atualização aparece no alto desta página, e mudanças importantes serão destacadas no próprio site."],
  },
];

export default function PoliticaPrivacidadePage() {
  return (
    <LegalPage
      titulo="Política de"
      destaque="Privacidade"
      resumo="Usamos seus dados só para responder ao seu pedido e manter o site seguro. Não vendemos nada a ninguém."
      atualizado="23 de dezembro de 2026"
      secoes={secoes}
      path="/politica-de-privacidade"
    />
  );
}
