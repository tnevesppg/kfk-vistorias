export type Servico = {
  slug: string;
  nome: string;
  h1: string;
  h1Accent: string;
  slogan: string;
  resumo: string;
  image: string;
  imageAlt: string;
  meta: { k: string; v: string }[];
  pilares: { t: string; d: string }[];
  inclui: string[];
  etapas: { t: string; d: string }[];
  recebe: string[];
  recebeImage: string;
  recebeImageAlt: string;
  faq: { q: string; a: string }[];
  /** situations that call for this service: answers the "quando contratar" searches */
  quando: { t: string; d: string }[];
  /** slugs of related services, linked at the bottom of the page */
  relacionados: string[];
  /** <title> and meta description of the page */
  seo: { title: string; description: string };
};

export const inspecaoPredial: Servico = {
  slug: "inspecao-predial",
  nome: "Autovistoria e Inspeção Predial",
  h1: "Autovistoria e Inspeção Predial",
  h1Accent: "no Rio de Janeiro",
  slogan: "Conheça o seu prédio antes que ele cobre a conta.",
  resumo:
    "Inspecionamos estrutura, fachadas, coberturas e instalações e entregamos o laudo de inspeção predial e de autovistoria, com o que precisa ser feito, em que ordem e com que urgência.",
  image: "/photos/servico-inspecao.jpg",
  imageAlt: "Engenheiro inspecionando a fachada de um edifício",
  meta: [
    { k: "Norma", v: "ABNT NBR 16747" },
    { k: "Registro", v: "ART/RRT" },
    { k: "Atendimento", v: "Rio de Janeiro" },
  ],
  pilares: [
    { t: "Clareza", d: "Cada problema classificado por grau de risco." },
    { t: "Prioridade", d: "Você sabe o que resolver primeiro e o que pode esperar." },
    { t: "Economia", d: "Manutenção planejada custa menos que reparo de emergência." },
  ],
  inclui: [
    "Análise documental do prédio",
    "Vistoria de estrutura, fachadas, coberturas, impermeabilização, instalações e áreas comuns",
    "Registro fotográfico de cada ponto",
    "Classificação das irregularidades por risco",
    "Plano de ação com prioridades",
    "Laudo de autovistoria para as edificações enquadradas na legislação municipal",
  ],
  etapas: [
    { t: "Documentos", d: "Reunimos a documentação do prédio e conversamos com o síndico sobre o histórico." },
    { t: "Vistoria em campo", d: "O engenheiro percorre estrutura, fachadas, coberturas e instalações com registro fotográfico." },
    { t: "Análise", d: "Classificamos cada irregularidade por grau de risco e urgência." },
    { t: "Laudo", d: "Entregamos o laudo e apresentamos os resultados." },
  ],
  recebe: [
    "Laudo com ART/RRT",
    "Lista de anomalias por prioridade",
    "Recomendações de correção",
  ],
  recebeImage: "/photos/beneficio-5-anomalias.jpg",
  recebeImageAlt: "Engenheiro registrando anomalias em uma parede",
  faq: [
    {
      q: "Inspeção predial é o mesmo que autovistoria?",
      a: "A inspeção predial segue a NBR 16747 e avalia a conservação e a segurança do prédio. A autovistoria é a vistoria exigida por lei municipal para as edificações enquadradas. Fazemos as duas e indicamos qual se aplica ao seu prédio.",
    },
    {
      q: "Quem assina o laudo de autovistoria?",
      a: "Profissional habilitado, com ART/RRT. Na KFK a vistoria é conduzida por engenheiros especialistas em patologia das construções, que sabem identificar a causa de cada anomalia e não só listar o que está à vista.",
    },
    {
      q: "Com que frequência fazer?",
      a: "Depende da idade, do uso e da legislação aplicável ao prédio. Na proposta, indicamos a periodicidade adequada ao seu caso.",
    },
    {
      q: "O laudo serve para prestar contas em assembleia?",
      a: "Sim. O laudo mostra o estado do prédio e as prioridades, com fotos, e dá base técnica para prestar contas e planejar o orçamento de manutenção.",
    },
  ],
  quando: [
    { t: "Seu prédio se enquadra na autovistoria", d: "A legislação municipal exige vistoria periódica das edificações enquadradas. Confirmamos se é o seu caso e preparamos o laudo." },
    { t: "Fissuras, manchas ou peças soltas na fachada", d: "Sinais visíveis nem sempre mostram a causa. A inspeção separa o que é estético do que pede intervenção." },
    { t: "Síndico novo ou prestação de contas em vista", d: "O laudo dá base técnica, com fotos e prioridades, para explicar à assembleia onde o dinheiro da manutenção precisa ir." },
    { t: "Antes de reformar, vender ou planejar a manutenção", d: "Saber o estado real do prédio evita surpresa na obra e ajuda a montar um orçamento realista." },
  ],
  relacionados: ["laudo-estrutural", "laudo-de-infiltracao", "vistoria-com-drone"],
  seo: {
    title: "Inspeção Predial e Autovistoria no Rio de Janeiro",
    description: "Autovistoria e inspeção predial no Rio de Janeiro (NBR 16747): laudo com grau de risco, plano de ação e ART/RRT por engenheiro. Peça orçamento.",
  },
};

export const vistoriasTecnicas: Servico = {
  slug: "vistorias-tecnicas",
  nome: "Vistorias Técnicas",
  h1: "Vistorias Técnicas",
  h1Accent: "no Rio de Janeiro",
  slogan: "Registre o estado do imóvel antes que vire disputa.",
  resumo:
    "Cautelar de vizinhança, imóvel novo, áreas comuns e locativa. Um engenheiro examina, fotografa e descreve cada ponto, para você ter o retrato técnico do imóvel na hora certa.",
  image: "/photos/servico-vistoria.jpg",
  imageAlt: "Engenheiro e cliente vistoriando um apartamento",
  meta: [
    { k: "Norma", v: "ABNT NBR 15575" },
    { k: "Registro", v: "ART/RRT" },
    { k: "Atendimento", v: "Rio de Janeiro" },
  ],
  pilares: [
    { t: "Registro", d: "Fotos e descrição técnica de cada ambiente e de cada detalhe." },
    { t: "Conferência", d: "Acabamentos, instalações e medidas verificados item por item." },
    { t: "Respaldo", d: "Laudo claro para usar em assembleia, acordo ou negociação." },
  ],
  inclui: [
    "Vistoria cautelar de vizinhança: o antes de uma escavação, demolição ou obra",
    "Vistoria de recebimento de imóvel novo: conferência contra o memorial e o projeto",
    "Recebimento de áreas comuns: sistemas, fachadas e documentos na entrega ao condomínio",
    "Vistoria locativa: laudo de entrada e de saída do contrato de locação",
    "Registro fotográfico e lista de pendências em todas elas",
  ],
  etapas: [
    { t: "Briefing", d: "Entendemos o imóvel, o momento da vistoria e o que você precisa registrar." },
    { t: "Proposta", d: "Escopo, prazo e valor definidos antes de começar." },
    { t: "Vistoria técnica", d: "O engenheiro vai a campo, examina e fotografa cada ponto." },
    { t: "Laudo", d: "Entregamos o documento assinado, com fotos e pendências classificadas." },
  ],
  recebe: [
    "Laudo com ART/RRT",
    "Registro fotográfico por ambiente",
    "Pendências classificadas, com prazo sugerido para correção",
  ],
  recebeImage: "/photos/beneficio-3-valorizacao.jpg",
  recebeImageAlt: "Entrega de chaves e do laudo de vistoria de um imóvel",
  faq: [
    {
      q: "Quando fazer a vistoria cautelar de vizinhança?",
      a: "Antes de a obra começar. Assim o registro mostra o estado dos imóveis vizinhos antes de escavação, demolição ou construção, e protege o construtor e o vizinho. Ao fim da obra, uma vistoria de saída é opcional.",
    },
    {
      q: "A vistoria vale também para imóvel usado?",
      a: "Sim. A conferência de acabamentos, instalações e estado geral serve também para quem compra um imóvel usado ou vai alugar, e o laudo registra tudo com fotos.",
    },
    {
      q: "Quem contrata a vistoria locativa, locador ou locatário?",
      a: "Qualquer uma das partes. O laudo é assinado por engenheiro e imparcial, e serve às duas na entrega e na devolução das chaves.",
    },
  ],
  quando: [
    { t: "Vai começar uma obra ou escavação ao lado", d: "A vistoria cautelar registra o estado do seu imóvel antes, e protege você se surgirem trincas depois." },
    { t: "Está recebendo apartamento ou casa nova", d: "Conferimos o imóvel contra o memorial e o projeto e listamos as pendências para a construtora corrigir." },
    { t: "Assumiu as áreas comuns do condomínio", d: "Na entrega pela construtora, verificamos sistemas, fachadas e documentos antes de aceitar." },
    { t: "Vai alugar ou devolver um imóvel", d: "O laudo de entrada e de saída documenta o estado do imóvel e evita discussão sobre reparos." },
  ],
  relacionados: ["patologias-e-vicios-construtivos", "fiscalizacao-de-obras", "pericia-judicial"],
  seo: {
    title: "Vistoria Cautelar e Técnica no Rio de Janeiro",
    description: "Vistoria cautelar de vizinhança, recebimento de imóvel novo e vistoria locativa no Rio de Janeiro, com laudo e fotos por engenheiro. Peça orçamento.",
  },
};

export const laudoEstrutural: Servico = {
  slug: "laudo-estrutural",
  nome: "Laudo Estrutural",
  h1: "Laudo Estrutural",
  h1Accent: "no Rio de Janeiro",
  slogan: "Saiba se a trinca é só estética ou se é a estrutura pedindo ajuda.",
  resumo:
    "Investigamos fissuras, deformações e corrosão de armaduras em vigas, pilares e lajes, com ensaios que não danificam a estrutura, e dizemos se há risco e o que fazer.",
  image: "/photos/cases/pjerj-pericia-estrutural.jpg",
  imageAlt: "Trincas em uma superfície de concreto",
  meta: [
    { k: "Ensaios", v: "Não destrutivos" },
    { k: "Registro", v: "ART/RRT" },
    { k: "Atendimento", v: "Rio de Janeiro" },
  ],
  pilares: [
    { t: "Causa", d: "Não basta ver a trinca: descobrimos por que ela apareceu e se está evoluindo." },
    { t: "Medição", d: "Esclerometria, pacometria e medições no lugar da suposição." },
    { t: "Segurança", d: "Conclusão clara sobre o risco e sobre o que recuperar ou reforçar." },
  ],
  inclui: [
    "Análise de fissuras, trincas, flechas e deformações em vigas, pilares e lajes",
    "Esclerometria: estimativa da resistência superficial do concreto",
    "Pacometria: localização e cobrimento das armaduras",
    "Mapeamento do risco de corrosão das armaduras",
    "Parecer sobre a estabilidade, com recomendação de recuperação ou reforço",
  ],
  etapas: [
    { t: "Briefing", d: "Entendemos o histórico do problema, o uso do imóvel e reunimos projetos e documentos disponíveis." },
    { t: "Vistoria e ensaios", d: "O engenheiro examina a estrutura e faz os ensaios necessários, com registro fotográfico." },
    { t: "Análise", d: "Cruzamos medições, projeto e sinais de campo para chegar à causa e ao grau de risco." },
    { t: "Laudo", d: "Entregamos o laudo assinado, com a conclusão e as providências recomendadas." },
  ],
  recebe: [
    "Laudo com ART/RRT",
    "Ensaios com resultados e fotos de cada ponto",
    "Conclusão sobre a segurança e a recuperação indicada",
  ],
  recebeImage: "/photos/problema-trincas.jpg",
  recebeImageAlt: "Medidor de fissura sobre uma trinca na parede",
  faq: [
    {
      q: "Toda trinca é perigosa?",
      a: "Não. Muitas são de acomodação ou retração e só afetam o acabamento. O que define o risco é a abertura, a posição e se a trinca evolui com o tempo. O laudo classifica cada caso e diz se basta monitorar ou se é preciso reforçar.",
    },
    {
      q: "Os ensaios danificam a estrutura?",
      a: "Os ensaios que usamos, como esclerometria e pacometria, são não destrutivos: não exigem demolir nem abrir grandes áreas do imóvel.",
    },
    {
      q: "Quando fazer um laudo estrutural?",
      a: "Diante de trincas que crescem, ferragem aparente, deformação em laje ou viga, antes de uma reforma ou ampliação, ou ao comprar um imóvel com sinais de problema. O laudo dá base técnica para a decisão.",
    },
  ],
  quando: [
    { t: "Apareceram trincas ou fissuras que crescem", d: "É preciso saber se são só do acabamento ou se vêm da estrutura, e se ainda estão se movimentando." },
    { t: "Vigas, lajes ou pilares com deformação ou ferrugem", d: "Armadura exposta e flechas visíveis pedem avaliação antes que o problema avance." },
    { t: "Vai fazer reforma que mexe em paredes ou pilares", d: "O laudo diz o que pode ser removido ou alterado sem comprometer a estabilidade." },
    { t: "Houve incêndio, impacto ou obra vizinha", d: "Depois de um evento assim, só uma análise técnica confirma se a estrutura segue segura." },
  ],
  relacionados: ["inspecao-predial", "patologias-e-vicios-construtivos", "pericia-judicial"],
  seo: {
    title: "Laudo Estrutural de Imóveis no Rio de Janeiro",
    description: "Laudo estrutural no Rio de Janeiro: análise de trincas, deformações e armaduras, parecer de estabilidade e ART/RRT por engenheiro. Peça orçamento.",
  },
};

export const laudoInfiltracao: Servico = {
  slug: "laudo-de-infiltracao",
  nome: "Laudo de Infiltração",
  h1: "Laudo de Infiltração",
  h1Accent: "no Rio de Janeiro",
  slogan: "Pare de pintar por cima: descubra de onde a água vem.",
  resumo:
    "Rastreamos a origem da umidade, o caminho da água e o que ela já danificou, e indicamos a correção certa para o problema não voltar depois da pintura.",
  image: "/photos/cases/pjerj-pericia-infiltracao.jpg",
  imageAlt: "Forro danificado por infiltração de água",
  meta: [
    { k: "Norma", v: "ABNT NBR 9575" },
    { k: "Registro", v: "ART/RRT" },
    { k: "Atendimento", v: "Rio de Janeiro" },
  ],
  pilares: [
    { t: "Origem", d: "A causa real da umidade, e não só o ponto onde a mancha aparece." },
    { t: "Sem quebra", d: "Termografia e medição mostram a umidade oculta sem abrir o revestimento." },
    { t: "Solução", d: "Correção indicada para o problema parar de vez." },
  ],
  inclui: [
    "Vistoria dos ambientes afetados e das áreas vizinhas: cobertura, shafts, prumadas e unidades próximas",
    "Termografia e medição de umidade, sem quebrar paredes e pisos",
    "Traçador químico para rastrear o caminho da água",
    "Câmera boroscópica em shafts, forros e tubulações",
    "Diagnóstico da causa e indicação do reparo",
  ],
  etapas: [
    { t: "Briefing", d: "Ouvimos o histórico: onde apareceu, quando piora e o que já foi tentado." },
    { t: "Vistoria e ensaios", d: "O engenheiro investiga com termografia, medidor de umidade, traçador e boroscópio." },
    { t: "Análise", d: "Cruzamos os resultados para encontrar a origem e o caminho da água." },
    { t: "Laudo", d: "Entregamos o laudo com a causa, a extensão dos danos e a correção recomendada." },
  ],
  recebe: [
    "Laudo com ART/RRT",
    "Imagens térmicas e fotos dos pontos investigados",
    "Causa identificada e reparo recomendado",
  ],
  recebeImage: "/photos/beneficio-5-anomalias.jpg",
  recebeImageAlt: "Câmera termográfica apontada para uma parede",
  faq: [
    {
      q: "Por que a mancha volta depois de pintar?",
      a: "Porque a causa continua lá: um vazamento, uma falha de impermeabilização ou umidade vinda de outra unidade. A pintura esconde o sintoma. O laudo identifica a origem para o reparo resolver de verdade.",
    },
    {
      q: "Precisa quebrar parede para investigar?",
      a: "Na maioria dos casos não. Termografia, detector de umidade e boroscópio permitem investigar sem abrir. Quando é preciso uma abertura, ela é pontual e indicada no laudo.",
    },
    {
      q: "O laudo serve para cobrar a construtora, o vizinho ou o seguro?",
      a: "Sim. Ele registra a origem e a extensão dos danos, com fotos, e dá base técnica para um acordo, para uma cobrança ou para o acionamento do seguro.",
    },
  ],
  quando: [
    { t: "Mancha, mofo ou bolha de tinta que volta", d: "Se o problema volta depois de pintar, a causa não foi resolvida. O laudo localiza de onde a água vem." },
    { t: "Vazamento que ninguém consegue achar", d: "Termografia e traçador químico seguem o caminho da água sem quebrar parede à toa." },
    { t: "Disputa entre vizinhos ou com o condomínio", d: "Definir de quem é a origem da infiltração exige prova técnica, e o laudo é essa prova." },
    { t: "Laje, terraço ou subsolo sempre úmido", d: "Impermeabilização falha custa caro a cada ano. O laudo indica o reparo certo, não o mais barato de curto prazo." },
  ],
  relacionados: ["patologias-e-vicios-construtivos", "inspecao-predial", "vistoria-com-drone"],
  seo: {
    title: "Laudo de Infiltração e Umidade no Rio de Janeiro",
    description: "Laudo de infiltração no Rio de Janeiro: descubra a origem da umidade e o reparo certo, com termografia e traçador químico. ART/RRT. Peça orçamento.",
  },
};

export const patologiasVicios: Servico = {
  slug: "patologias-e-vicios-construtivos",
  nome: "Patologias e Vícios Construtivos",
  h1: "Patologias e Vícios Construtivos",
  h1Accent: "no Rio de Janeiro",
  slogan: "Defeito de obra tem causa. Documente antes de reclamar.",
  resumo:
    "Identificamos defeitos de projeto, de material e de execução e as patologias que eles causam, com laudo técnico para quem precisa cobrar a correção da construtora ou do empreiteiro.",
  image: "/photos/problema-trincas.jpg",
  imageAlt: "Trinca em uma parede medida com um medidor de fissura",
  meta: [
    { k: "Norma", v: "ABNT NBR 15575" },
    { k: "Registro", v: "ART/RRT" },
    { k: "Atendimento", v: "Rio de Janeiro" },
  ],
  pilares: [
    { t: "Diagnóstico", d: "Cada anomalia ligada à sua causa: projeto, material, execução ou manutenção." },
    { t: "Prova", d: "Fotos, medições e referência à norma que sustentam a reclamação." },
    { t: "Correção", d: "O que refazer, em que ordem e com que prioridade." },
  ],
  inclui: [
    "Vistoria e mapeamento das anomalias: trincas, infiltrações, desplacamentos e corrosão",
    "Identificação da causa: projeto, material, execução ou falta de manutenção",
    "Conferência contra o projeto, o memorial e as normas de desempenho",
    "Ensaios e medições quando necessários",
    "Indicação das correções e da ordem de execução",
  ],
  etapas: [
    { t: "Briefing", d: "Entendemos o problema, o histórico da obra e reunimos projeto, memorial e contrato." },
    { t: "Vistoria técnica", d: "O engenheiro examina, mede e fotografa cada anomalia." },
    { t: "Análise", d: "Ligamos cada patologia à sua causa e confrontamos com projeto e norma." },
    { t: "Laudo", d: "Entregamos o laudo assinado, com as causas e as correções indicadas." },
  ],
  recebe: [
    "Laudo com ART/RRT",
    "Registro fotográfico de cada anomalia",
    "Causas identificadas e correções recomendadas",
  ],
  recebeImage: "/photos/problema-laudo.jpg",
  recebeImageAlt: "Laudo técnico sobre a mesa ao lado de um capacete",
  faq: [
    {
      q: "Qual a diferença entre patologia e vício construtivo?",
      a: "Patologia é o problema que aparece na construção, como trinca, infiltração ou descolamento. Vício construtivo é o defeito de projeto, material ou execução que está na origem dele. O laudo mostra uma coisa e a outra.",
    },
    {
      q: "O laudo serve para cobrar a construtora?",
      a: "Sim. Ele documenta o defeito, a causa e a extensão, com fotos e referência à norma, e dá base técnica para notificação, acordo ou ação. Se o caso for à Justiça, a decisão final cabe ao juiz.",
    },
    {
      q: "Existe prazo para reclamar de defeito de obra?",
      a: "Depende do tipo de defeito e da legislação aplicável, por isso vale registrar o problema o quanto antes. Um advogado orienta sobre os prazos do seu caso.",
    },
  ],
  quando: [
    { t: "Imóvel novo já apresenta defeitos", d: "Trincas, infiltração e falhas de acabamento logo após a entrega podem ser vício de construção." },
    { t: "A construtora nega ou demora a resolver", d: "Um laudo técnico dá base para exigir o reparo e, se preciso, sustentar uma ação." },
    { t: "Obra de reforma saiu diferente do combinado", d: "Comparamos o executado com o contratado e com as normas e apontamos o que está fora." },
    { t: "Quer entender a causa antes de gastar com reparo", d: "Tratar o sintoma sem achar a causa é gastar duas vezes. A patologia aponta a origem." },
  ],
  relacionados: ["laudo-estrutural", "laudo-de-infiltracao", "pericia-judicial"],
  seo: {
    title: "Laudo de Patologias e Vícios Construtivos no RJ",
    description: "Laudo de patologias e vícios construtivos no Rio de Janeiro: causa de cada defeito e prova técnica para cobrar construtora, com ART/RRT. Peça orçamento.",
  },
};

export const fiscalizacaoObras: Servico = {
  slug: "fiscalizacao-de-obras",
  nome: "Fiscalização de Obras",
  h1: "Fiscalização de Obras",
  h1Accent: "no Rio de Janeiro",
  slogan: "Quem paga a obra precisa de quem confira a obra.",
  resumo:
    "Acompanhamos obras executadas por terceiros, em nome de quem contrata: conferimos execução, materiais, prazo e medições contra o projeto e o contrato, e registramos tudo em relatório.",
  image: "/photos/cases/caixa-construcao.jpg",
  imageAlt: "Canteiro de uma obra em andamento",
  meta: [
    { k: "Acompanhamento", v: "Em nome do contratante" },
    { k: "Registro", v: "ART/RRT" },
    { k: "Atendimento", v: "Rio de Janeiro" },
  ],
  pilares: [
    { t: "Independência", d: "Um engenheiro que responde a você, e não à empresa que executa." },
    { t: "Controle", d: "Execução, material e medição conferidos contra projeto e contrato." },
    { t: "Registro", d: "Relatórios com fotos para cada visita e cada pendência." },
  ],
  inclui: [
    "Análise do projeto, do memorial, do orçamento e do contrato",
    "Visitas periódicas à obra, com registro fotográfico",
    "Conferência da execução, dos materiais e da qualidade dos serviços",
    "Acompanhamento do cronograma e conferência das medições para pagamento",
    "Relatórios com pendências e recomendações",
  ],
  etapas: [
    { t: "Briefing", d: "Entendemos a obra, o contrato e o que você precisa controlar." },
    { t: "Proposta", d: "Definimos escopo, frequência das visitas e valor antes de começar." },
    { t: "Visitas à obra", d: "O engenheiro confere o que foi feito contra o projeto e registra." },
    { t: "Relatório", d: "Entregamos o relatório de cada visita, com pendências e prazos." },
  ],
  recebe: [
    "Relatórios periódicos com ART/RRT",
    "Registro fotográfico de cada etapa da obra",
    "Parecer sobre medições e pendências",
  ],
  recebeImage: "/photos/beneficio-4-seguranca.jpg",
  recebeImageAlt: "Engenheiro conferindo uma obra",
  faq: [
    {
      q: "Quando contratar a fiscalização?",
      a: "O ideal é desde o início da obra, mas também vale com a obra em andamento: diante de atraso, de dúvida sobre a qualidade, ou antes de liberar uma medição ou parcela.",
    },
    {
      q: "A fiscalização substitui o engenheiro da obra?",
      a: "Não. O engenheiro da obra executa. Nós fiscalizamos de forma independente, em nome de quem contrata.",
    },
    {
      q: "O relatório serve para financiamento?",
      a: "Pode servir. O relatório comprova a evolução da obra, com fotos e conferência de medições, conforme a exigência de quem financia.",
    },
  ],
  quando: [
    { t: "Contratou empreiteiro ou construtora", d: "Ter alguém do seu lado, que confere o que foi pago contra o que foi feito, evita pagar por serviço não executado." },
    { t: "Obra de condomínio ou de fachada", d: "Obras coletivas envolvem muito dinheiro e muita gente. O relatório técnico dá transparência ao síndico e aos condôminos." },
    { t: "Quer medir o avanço antes de liberar parcelas", d: "A medição por engenheiro mostra o percentual real de execução e protege o fluxo de pagamentos." },
    { t: "Está construindo ou reformando e não é da área", d: "A fiscalização traduz o que acontece no canteiro e aponta cedo o que está errado." },
  ],
  relacionados: ["vistorias-tecnicas", "patologias-e-vicios-construtivos", "inspecao-predial"],
  seo: {
    title: "Fiscalização de Obras no Rio de Janeiro",
    description: "Fiscalização de obras no Rio de Janeiro: engenheiro independente acompanha a obra, confere medições e emite relatórios com ART/RRT. Peça orçamento.",
  },
};

export const avaliacaoImoveis: Servico = {
  slug: "avaliacao-de-imoveis",
  nome: "Avaliação de Imóveis",
  h1: "Avaliação de Imóveis",
  h1Accent: "no Rio de Janeiro",
  slogan: "Um número confiável, com método e norma por trás.",
  resumo:
    "Avaliamos imóveis urbanos pela NBR 14653, com vistoria, pesquisa de mercado e tratamento estatístico dos dados, para você vender, partilhar, financiar ou contestar com um valor que se sustenta.",
  image: "/photos/cases/pjerj-avaliacao-judicial.jpg",
  imageAlt: "Edifício residencial ao entardecer",
  meta: [
    { k: "Norma", v: "ABNT NBR 14653" },
    { k: "Registro", v: "ART/RRT" },
    { k: "Atendimento", v: "Rio de Janeiro" },
  ],
  pilares: [
    { t: "Método", d: "Pesquisa de mercado e tratamento dos dados, passo a passo." },
    { t: "Fundamentação", d: "Valor baseado em método e norma, e não em opinião." },
    { t: "Aceitação", d: "Documento aceito em bancos, cartórios e processos." },
  ],
  inclui: [
    "Vistoria do imóvel e análise da documentação",
    "Pesquisa de mercado e tratamento estatístico dos dados",
    "Cálculo do valor, com grau de fundamentação e de precisão",
    "Para venda, inventário e partilha, divórcio, financiamento e garantia",
    "Renovatória de aluguel e retificação de ITBI",
  ],
  etapas: [
    { t: "Briefing", d: "Entendemos o objetivo da avaliação e reunimos os documentos do imóvel." },
    { t: "Vistoria e pesquisa", d: "Vistoria do imóvel e pesquisa de imóveis comparáveis no mercado." },
    { t: "Análise", d: "Tratamento dos dados, cálculo do valor e fundamentação da conclusão." },
    { t: "Laudo", d: "Entregamos o laudo assinado por engenheiro, com a fundamentação completa." },
  ],
  recebe: [
    "Laudo de avaliação com ART/RRT",
    "Valor fundamentado, com grau de fundamentação e de precisão",
    "Documento aceito em bancos, cartórios e processos",
  ],
  recebeImage: "/photos/beneficio-3-valorizacao.jpg",
  recebeImageAlt: "Entrega de chaves de um imóvel avaliado",
  faq: [
    {
      q: "Qual a diferença entre o laudo e a opinião de um corretor?",
      a: "O corretor estima um preço de mercado. O laudo de avaliação segue a NBR 14653, com pesquisa de dados, tratamento estatístico e fundamentação assinada por engenheiro, e por isso é aceito em bancos, cartórios e processos.",
    },
    {
      q: "A avaliação serve para contestar o ITBI?",
      a: "Sim. O laudo de avaliação pela NBR 14653 serve de base para pedir a retificação do valor usado no cálculo do ITBI, conforme o procedimento do município.",
    },
    {
      q: "Avaliação é o mesmo que perícia?",
      a: "Não. A avaliação define o valor de um bem. A perícia esclarece fatos técnicos em um processo. Às vezes uma perícia judicial pede também uma avaliação, e fazemos as duas, mas são serviços diferentes.",
    },
  ],
  quando: [
    { t: "Vai comprar, vender ou financiar um imóvel", d: "Um valor técnico dá segurança para negociar e para saber se o preço pedido faz sentido." },
    { t: "Inventário, partilha ou divórcio", d: "Quando há divisão de bens, o laudo de avaliação dá um valor neutro e fundamentado para todos." },
    { t: "Precisa de valor para garantia, seguro ou balanço", d: "Empresas e bancos pedem laudo assinado por profissional habilitado." },
    { t: "Questão judicial ou desapropriação", d: "A avaliação serve de base em ações e em discussões de valor com o poder público." },
  ],
  relacionados: ["pericia-judicial", "inspecao-predial", "vistorias-tecnicas"],
  seo: {
    title: "Avaliação de Imóveis NBR 14653 no Rio de Janeiro",
    description: "Avaliação de imóveis no Rio de Janeiro pela NBR 14653: pesquisa de mercado, tratamento estatístico e laudo com ART/RRT. Peça orçamento.",
  },
};

export const periciaJudicial: Servico = {
  slug: "pericia-judicial",
  nome: "Perícia Judicial",
  h1: "Perícia Judicial",
  h1Accent: "no Rio de Janeiro",
  slogan: "Uma conclusão técnica que o juiz entende e a outra parte respeita.",
  resumo:
    "Atuamos em processos que envolvem imóveis e obras: perícia de engenharia pela NBR 13752, quesitos, pareceres de assistência técnica e análise de laudos da parte contrária.",
  image: "/photos/servico-pericia.jpg",
  imageAlt: "Perito medindo a umidade de uma parede",
  meta: [
    { k: "Norma", v: "ABNT NBR 13752" },
    { k: "Registro", v: "ART/RRT" },
    { k: "Atendimento", v: "Rio de Janeiro" },
  ],
  pilares: [
    { t: "Fundamentação", d: "Conclusões baseadas em método e norma, e não em opinião." },
    { t: "Clareza", d: "Linguagem objetiva para juiz, advogados e partes." },
    { t: "Estratégia", d: "Quesitos e pareceres que ajudam o advogado a conduzir o caso." },
  ],
  inclui: [
    "Perícia de engenharia conforme a NBR 13752",
    "Assistência técnica judicial: quesitos, acompanhamento da diligência e parecer",
    "Análise do processo e de laudos da parte contrária",
    "Laudo técnico para instruir a petição inicial",
    "Avaliação do imóvel quando o processo pede o valor",
  ],
  etapas: [
    { t: "Briefing", d: "Entendemos o ponto técnico em disputa e analisamos o processo e os documentos." },
    { t: "Vistoria e diligência", d: "Vistoria do imóvel ou da obra, com registro e medições." },
    { t: "Análise", d: "Respondemos os quesitos e fundamentamos cada conclusão." },
    { t: "Laudo ou parecer", d: "Entregamos o documento assinado por engenheiro, pronto para juntar ao processo." },
  ],
  recebe: [
    "Laudo ou parecer com ART/RRT",
    "Quesitos respondidos, com fundamentação",
    "Documento pronto para o processo",
  ],
  recebeImage: "/photos/beneficio-1-juridico.jpg",
  recebeImageAlt: "Engenheiro assinando um laudo técnico sobre a mesa",
  faq: [
    {
      q: "Qual a diferença entre perito e assistente técnico?",
      a: "O perito é nomeado pelo juiz e atua para o processo. O assistente técnico é contratado por uma das partes para acompanhar a perícia, formular quesitos e dar parecer técnico.",
    },
    {
      q: "Por que a perícia segue a NBR 13752?",
      a: "Porque é a norma da ABNT para perícias de engenharia na construção civil. Ela organiza o laudo em objeto, metodologia, análise e conclusão, para que o resultado seja claro e possa ser verificado pelas partes.",
    },
    {
      q: "Posso contratar antes de existir um processo?",
      a: "Sim. Um laudo ou um parecer técnico prévio ajuda a negociar, a fechar um acordo ou a decidir se vale a pena entrar na Justiça.",
    },
  ],
  quando: [
    { t: "Foi nomeado perito ou precisa de um", d: "Elaboramos o laudo pericial para o processo, respondendo aos quesitos do juízo e das partes." },
    { t: "É parte no processo e precisa de assistente técnico", d: "Acompanhamos a perícia do lado da parte, apresentamos quesitos e analisamos o laudo do perito." },
    { t: "Quer contestar ou entender um laudo da outra parte", d: "Analisamos o laudo adversário e apontamos falhas de método ou de conclusão." },
    { t: "Disputa de obra, vício, infiltração ou valor", d: "Conflitos de engenharia se decidem por prova técnica, e é nela que a nossa equipe atua." },
  ],
  relacionados: ["patologias-e-vicios-construtivos", "avaliacao-de-imoveis", "laudo-estrutural"],
  seo: {
    title: "Perícia Judicial de Engenharia no Rio de Janeiro",
    description: "Perícia judicial de engenharia no Rio de Janeiro (NBR 13752): laudo pericial, assistência técnica e quesitos por engenheiro com ART/RRT. Peça orçamento.",
  },
};

export const vistoriaDrone: Servico = {
  slug: "vistoria-com-drone",
  nome: "Vistoria com Drone Termal",
  h1: "Vistoria com Drone Termal",
  h1Accent: "no Rio de Janeiro",
  slogan: "A fachada inteira vista de cima, e o que ela esconde.",
  resumo:
    "Usamos o drone DJI Matrice 4T, com câmera térmica e zoom, para inspecionar fachadas, coberturas e placas solares e levantar terrenos, onde andaime e balancim não chegam ou custam caro.",
  image: "/photos/drone-vistoria-hero.jpg",
  imageAlt: "Drone DJI Matrice 4T sobrevoando a cobertura de um prédio",
  meta: [
    { k: "Equipamento", v: "DJI Matrice 4T" },
    { k: "Câmeras", v: "Térmica, zoom e visual" },
    { k: "Registro", v: "ART/RRT" },
  ],
  pilares: [
    { t: "Alcance", d: "Fachadas altas e coberturas inspecionadas sem andaime e sem expor o técnico a risco." },
    { t: "Precisão", d: "Imagem térmica e zoom mostram o que o olho não vê: desplacamento, umidade, módulos com falha." },
    { t: "Economia", d: "Em muitos casos, custa menos do que a inspeção por percussão, a do martelinho na fachada." },
  ],
  inclui: [
    "Vistoria de fachada: desplacamento de revestimento, fissuras e infiltração em prédios altos",
    "Alternativa à inspeção por percussão, com imagem visual e térmica",
    "Inspeção termográfica de placas solares: módulos com falha e pontos quentes",
    "Aerofotogrametria: mapas e modelos do terreno ou da edificação a partir de fotos aéreas",
    "Levantamento topográfico com drone",
  ],
  etapas: [
    { t: "Briefing", d: "Entendemos o que será inspecionado e para que o resultado será usado." },
    { t: "Planejamento do voo", d: "Definimos o plano de voo, a data e as condições de segurança com a administração." },
    { t: "Voo e coleta", d: "O drone percorre a área e registra imagens visuais e térmicas." },
    { t: "Laudo", d: "O engenheiro analisa as imagens e entrega o laudo, com o mapa das anomalias." },
  ],
  recebe: [
    "Laudo com ART/RRT",
    "Imagens visuais e térmicas dos pontos analisados",
    "Mapa das anomalias, por fachada ou área",
  ],
  recebeImage: "/photos/equipamentos/drone-dji-matrice-4t.webp",
  recebeImageAlt: "Drone DJI Matrice 4T",
  faq: [
    {
      q: "O drone substitui a inspeção por percussão?",
      a: "Em muitos casos sim: a câmera térmica e o zoom identificam desplacamento e infiltração sem tocar na fachada. Quando fica dúvida em algum ponto, o engenheiro indica a confirmação localizada. Na proposta, explicamos qual método se aplica ao seu prédio.",
    },
    {
      q: "O voo atrapalha a rotina do prédio?",
      a: "O voo é planejado antes e leva pouco tempo, sem montar andaime. Combinamos data e horário com a administração para interferir o mínimo possível.",
    },
    {
      q: "O drone faz inspeção de placa solar?",
      a: "Sim. A câmera térmica mostra módulos com falha ou superaquecimento, o que ajuda na manutenção e no acompanhamento da usina.",
    },
  ],
  quando: [
    { t: "Fachada alta ou de difícil acesso", d: "O drone chega onde andaime e rapel custam caro, com registro em imagem de cada ponto." },
    { t: "Suspeita de infiltração em laje ou telhado", d: "A câmera térmica mostra diferenças de temperatura que indicam umidade escondida." },
    { t: "Quer checar placas solares", d: "A termografia revela células ou módulos com defeito que não aparecem a olho nu." },
    { t: "Precisa de levantamento do terreno ou da cobertura", d: "Aerofotogrametria e topografia por drone entregam medidas e imagens com rapidez." },
  ],
  relacionados: ["inspecao-predial", "laudo-de-infiltracao", "laudo-estrutural"],
  seo: {
    title: "Vistoria com Drone Termal no Rio de Janeiro",
    description: "Vistoria com drone termal no Rio de Janeiro: fachadas, telhados e placas solares com câmera térmica e laudo com ART/RRT. Peça orçamento.",
  },
};

/** Every service page, in the order of the menu and the lists. */
export const servicos: Servico[] = [
  inspecaoPredial,
  laudoEstrutural,
  laudoInfiltracao,
  patologiasVicios,
  vistoriasTecnicas,
  fiscalizacaoObras,
  avaliacaoImoveis,
  periciaJudicial,
  vistoriaDrone,
];

export const servicoPorSlug = (slug: string) => servicos.find((s) => s.slug === slug);
