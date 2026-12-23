import type { Metadata } from "next";
import LegalPage, { type Secao } from "../components/LegalPage";
import PreferenciasCookies from "../components/PreferenciasCookies";
import { pagina } from "@/lib/seo";
import { GTM_ID } from "@/lib/cookies";

export const metadata: Metadata = pagina({
  title: "Política de Cookies",
  description:
    "Quais cookies e armazenamentos locais o site da KFK Vistorias & Perícias usa, para que servem, por quanto tempo ficam e como aceitar, rejeitar ou mudar a sua escolha.",
  path: "/politica-de-cookies",
});

const mono = "font-mono text-[0.9em]";

const secoes: Secao[] = [
  {
    titulo: "O que são cookies",
    blocos: [
      "Cookies são pequenos arquivos que um site guarda no seu navegador. Outras tecnologias parecidas, como o armazenamento local (localStorage e sessionStorage), cumprem papel semelhante. Nesta política, chamamos tudo isso de “cookies”.",
    ],
  },
  {
    titulo: "O que usamos neste site",
    blocos: [
      "Dividimos em categorias. Só as necessárias funcionam sem pedir a sua autorização; as demais dependem de um sim seu.",
      {
        tabela: {
          cabecalho: ["Categoria", "Nome", "Para que serve", "Quanto dura"],
          linhas: [
            ["Necessário", <span key="a" className={mono}>kfk-cookies</span>, "Guarda a sua escolha sobre cookies, para não perguntar de novo a cada visita.", "12 meses"],
            ["Necessário", <span key="b" className={mono}>kfk-intro</span>, "Lembra, durante a visita, que a animação de abertura já foi vista.", "Até fechar a aba"],
            ["Funcional", <span key="c" className={mono}>kfk-drone</span>, "Conta as visitas à página inicial para o drone aparecer só de vez em quando. É só um número, não identifica você.", "Até você limpar os dados do navegador"],
            GTM_ID
              ? ["Estatísticas", "Google Tag Manager e ferramentas ativadas nele (como o Google Analytics)", "Medem visitas e uso do site para melhorá-lo. Só são carregados se você permitir “Estatísticas”. Os cookies e a duração dependem da ferramenta e são definidos pelo Google.", "Variam conforme a ferramenta"]
              : ["Estatísticas", "Nenhum hoje", "Hoje não usamos ferramenta de análise. Se isso mudar, ela só será ativada com a sua autorização.", "—"],
            GTM_ID
              ? ["Marketing", "Google Ads, por meio do Google Tag Manager (cookies como os _gcl_* e cookies do Google/DoubleClick)", "Medem o resultado dos anúncios da KFK no Google e permitem mostrar anúncios mais adequados a você em outros sites. Só são carregados se você permitir “Marketing”. Os cookies e a duração são definidos pelo Google.", "Variam conforme a ferramenta"]
              : ["Marketing", "Nenhum hoje", "Hoje não usamos ferramenta de anúncios. Se isso mudar, ela só será ativada com a sua autorização.", "—"],
          ],
        },
      },
      GTM_ID ? "Cookies de estatísticas e de marketing ficam desligados até você permitir cada categoria. Sem o seu sim, não usamos cookies de publicidade nem de rastreamento entre sites." : "Não usamos cookies de publicidade nem de rastreamento entre sites.",
    ],
  },
  {
    titulo: "Cookies de terceiros",
    blocos: [
      GTM_ID
        ? "Os únicos cookies de terceiros vêm do Google (Tag Manager, ferramentas de medição e Google Ads), e só se carregam depois que você permite “Estatísticas” ou “Marketing”. “Estatísticas” libera a medição de uso do site; “Marketing” libera a medição e a personalização de anúncios. Se você recusar as duas, nada do Google é carregado. Se você retirar a permissão depois, avisamos o Google na hora e ele deixa de usar esses cookies; os que já estão no seu navegador podem ser apagados nas configurações dele. Ao tocar em links que levam a outros serviços, como o WhatsApp ou o Google Maps, você sai do nosso site e passam a valer as regras de cookies e privacidade desses serviços."
        : "Este site não carrega cookies de terceiros por conta própria. Ao tocar em links que levam a outros serviços, como o WhatsApp ou o Google Maps, você sai do nosso site e passam a valer as regras de cookies e privacidade desses serviços.",
    ],
  },
  {
    titulo: "Como escolher e mudar de ideia",
    blocos: [
      "Na primeira visita, mostramos um aviso com três opções: aceitar todos, rejeitar todos ou personalizar por categoria (necessários, funcionais, estatísticas e marketing). Aceitar e rejeitar têm o mesmo destaque, e rejeitar não impede de usar o site. As categorias opcionais começam desligadas.",
      <>
        Você pode rever a escolha quando quiser:{" "}
        <PreferenciasCookies className="underline hover:text-brand">abrir as preferências de cookies</PreferenciasCookies>. A escolha vale por 12 meses; depois perguntamos de novo.
      </>,
      "Você também pode apagar ou bloquear cookies nas configurações do seu navegador. Nesse caso, partes do site, como a lembrança da sua escolha, podem deixar de funcionar como esperado.",
    ],
  },
  {
    titulo: "Seus dados pessoais",
    blocos: [
      <>
        Os cookies desta lista não guardam seu nome, e-mail ou telefone. O tratamento dos dados que você envia nos formulários está na{" "}
        <a href="/politica-de-privacidade" className="underline hover:text-brand">
          Política de Privacidade
        </a>
        , que também explica como falar conosco e exercer seus direitos pela LGPD.
      </>,
    ],
  },
  {
    titulo: "Mudanças nesta política",
    blocos: ["Se passarmos a usar novos cookies, atualizamos esta página e voltamos a pedir a sua escolha antes de ativá-los. Em 23 de dezembro de 2026 incluímos a categoria Marketing (Google Ads); por isso, quem já tinha respondido ao aviso volta a ver a pergunta."],
  },
];

export default function PoliticaCookiesPage() {
  return (
    <LegalPage
      titulo="Política de"
      destaque="Cookies"
      resumo="Só usamos o necessário para o site funcionar. Estatísticas e marketing dependem do seu sim, e você muda quando quiser."
      atualizado="23 de dezembro de 2026"
      secoes={secoes}
      path="/politica-de-cookies"
    />
  );
}
