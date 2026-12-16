const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  heroMain: "/photos/hero-principal.jpg",
  heroPlant: "/photos/hero-faixa.jpg",
  heroSmall: "/photos/hero-detalhe.jpg",
  aboutA: "/photos/problema-infiltracao.jpg",
  aboutB: "/photos/problema-trincas.jpg",
  aboutC: "/photos/problema-laudo.jpg",
  serviceA: "/photos/servico-inspecao.jpg",
  serviceB: "/photos/servico-vistoria.jpg",
  serviceMain: "/photos/servico-pericia.jpg",
  video: "/photos/laudo-protege.jpg",
};

/** Home highlights, the /servicos list and the menu. `line1`/`line2` split the title in two for the list; `img` is its photo. */
export const services = [
  { n: "01", title: "Autovistoria e Inspeção Predial", line1: "Autovistoria e", line2: "Inspeção Predial", href: "/servicos/inspecao-predial", text: "Diagnóstico de estrutura, fachadas e instalações, com laudo de inspeção e de autovistoria conforme a NBR 16747.", img: "/photos/servico-inspecao.jpg", alt: "Engenheiro inspecionando a fachada de um edifício" },
  { n: "02", title: "Laudo Estrutural", line1: "Laudo", line2: "Estrutural", href: "/servicos/laudo-estrutural", text: "Trincas, deformações e armaduras investigadas com ensaios não destrutivos, com parecer sobre a estabilidade.", img: "/photos/cases/pjerj-pericia-estrutural.jpg", alt: "Trincas em uma superfície de concreto" },
  { n: "03", title: "Laudo de Infiltração", line1: "Laudo de", line2: "Infiltração", href: "/servicos/laudo-de-infiltracao", text: "A origem da umidade e o caminho da água, com termografia e traçador, e o reparo para o problema não voltar.", img: "/photos/cases/pjerj-pericia-infiltracao.jpg", alt: "Forro danificado por infiltração de água" },
  { n: "04", title: "Patologias e Vícios Construtivos", line1: "Patologias e", line2: "Vícios Construtivos", href: "/servicos/patologias-e-vicios-construtivos", text: "A causa de cada defeito de obra, com laudo para cobrar a correção da construtora ou do empreiteiro.", img: "/photos/problema-trincas.jpg", alt: "Trinca em uma parede medida com um medidor de fissura" },
  { n: "05", title: "Vistorias Técnicas", line1: "Vistorias", line2: "Técnicas", href: "/servicos/vistorias-tecnicas", text: "Cautelar de vizinhança, imóvel novo, áreas comuns e locativa. Registramos o estado do imóvel antes que vire disputa.", img: "/photos/servico-vistoria.jpg", alt: "Engenheiro e cliente vistoriando um apartamento" },
  { n: "06", title: "Fiscalização de Obras", line1: "Fiscalização", line2: "de Obras", href: "/servicos/fiscalizacao-de-obras", text: "Acompanhamento técnico independente de obras de terceiros: execução, materiais, prazo e medições.", img: "/photos/cases/caixa-construcao.jpg", alt: "Canteiro de uma obra em andamento" },
  { n: "07", title: "Avaliação de Imóveis", line1: "Avaliação", line2: "de Imóveis", href: "/servicos/avaliacao-de-imoveis", text: "Avaliação de imóveis pela NBR 14653, com pesquisa de mercado e tratamento estatístico.", img: "/photos/cases/pjerj-avaliacao-judicial.jpg", alt: "Edifício residencial ao entardecer" },
  { n: "08", title: "Perícia Judicial", line1: "Perícia", line2: "Judicial", href: "/servicos/pericia-judicial", text: "Perícia de engenharia pela NBR 13752, assistência técnica, quesitos e análise de laudos em processos.", img: "/photos/servico-pericia.jpg", alt: "Perito medindo umidade em parede" },
  { n: "09", title: "Vistoria com Drone Termal", line1: "Vistoria com", line2: "Drone Termal", href: "/servicos/vistoria-com-drone", text: "Fachadas, placas solares, aerofotogrametria e topografia, com drone, câmera térmica e zoom.", img: "/photos/drone-vistoria-capa.jpg", alt: "Drone DJI Matrice 4T sobrevoando a cobertura de um prédio" },
];

export type NavLink = { label: string; href: string; children?: { label: string; href: string }[] };

export const navLinks: NavLink[] = [
  { label: "Sobre", href: "/sobre" },
  { label: "Serviços", href: "/servicos", children: services.map((x) => ({ label: x.title, href: x.href })) },
  { label: "Clientes", href: "/clientes" },
  { label: "Equipamentos", href: "/equipamentos" },
  { label: "Contato", href: "/contato" },
];

export const benefits: { n: string; title: string; text: string; src: string }[] = [
  { n: "01", title: "Resguardo Jurídico", text: "Laudo e registro fotográfico protegem síndicos, proprietários e inquilinos em disputas e reclamações.", src: "/photos/beneficio-1-juridico.jpg" },
  { n: "02", title: "Mais Vida Útil", text: "Manutenção planejada a partir da inspeção prolonga a vida do imóvel e evita gastos futuros.", src: "/photos/beneficio-2-vida-util.jpg" },
  { n: "03", title: "Valorização do Imóvel", text: "Imóvel inspecionado e certificado por engenheiro vale mais e inspira confiança na venda.", src: "/photos/beneficio-3-valorizacao.jpg" },
  { n: "04", title: "Segurança Garantida", text: "Estrutura e sistemas verificados conforme as normas da ABNT, com laudo assinado por engenheiro.", src: "/photos/beneficio-4-seguranca.jpg" },
  { n: "05", title: "Detecção de Anomalias", text: "Infiltrações, trincas e corrosões identificadas cedo, com a causa e a correção indicadas.", src: "/photos/beneficio-5-anomalias.jpg" },
];

export const faqs = [
  { q: "O que é inspeção predial e quando fazer?", a: "É a avaliação técnica das condições de uso, conservação e segurança da edificação, conforme a NBR 16747. Indicada ao assumir um prédio, ao planejar a manutenção ou diante de sinais como fissuras, infiltrações e peças soltando da fachada." },
  { q: "Qual a diferença entre vistoria, laudo e perícia?", a: "A vistoria é a visita técnica que registra o estado do imóvel. O laudo é o documento com a análise e a conclusão do engenheiro. A perícia é a análise especializada, em geral para esclarecer fatos em processos judiciais ou disputas." },
  { q: "A autovistoria é obrigatória para o meu prédio?", a: "Depende da legislação do município, que define quais edificações precisam do laudo e com que frequência. Informe o endereço e a idade do prédio e dizemos se ele se enquadra." },
  { q: "Quanto tempo leva para receber o laudo?", a: "O prazo depende do porte do imóvel e do tipo de serviço. Ele é combinado na proposta, antes de começarmos." },
  { q: "Como é calculado o valor?", a: "Pelo escopo: tipo de serviço, tamanho e complexidade do imóvel e ensaios necessários. Você recebe a proposta com valor e prazo, sem compromisso." },
  { q: "O laudo vale na Justiça?", a: "O laudo é assinado por engenheiro habilitado, com ART/RRT, e segue as normas da ABNT, o que lhe dá base técnica para acordos e processos. A decisão final cabe sempre ao juiz." },
];
