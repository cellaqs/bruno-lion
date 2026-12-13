/*
 * Conteúdo da landing, copiado da tela "Landing v2 · Desktop · A++" do Figma.
 * Itens marcados com `pending: true` ainda precisam de texto do Bruno.
 */

// TODO: trocar pelos dados reais antes de publicar.
export const contact = {
  whatsapp: 'https://wa.me/5521000000000',
  phoneHref: 'tel:+5521000000000',
  phoneLabel: '[telefone]',
  whatsappLabel: '[número]',
  cref: 'CREF [número]',
  place: 'Centro de Treinamento Winner',
  district: 'Méier, Rio de Janeiro',
};

export const whatsappMessage = (subject) =>
  `${contact.whatsapp}?text=${encodeURIComponent(`Olá, Bruno! Quero saber mais sobre ${subject}.`)}`;

export const nav = [
  { href: '#personal', label: 'Personal para idosos' },
  { href: '#turma', label: 'Turma de jiu-jitsu' },
  { href: '#perguntas', label: 'Perguntas' },
];

/* Índice que aparece no topo no layout "Leitura focada" (GAIA G08 / COGA: estrutura clara). */
export const pageIndex = [
  { href: '#escolha-titulo', label: 'Dois jeitos de treinar' },
  { href: '#professor-titulo', label: 'Quem é o Bruno Lion' },
  { href: '#personal', label: 'Personal para idosos' },
  { href: '#turma', label: 'Turma de jiu-jitsu' },
  { href: '#primeira-aula-titulo', label: 'Como é a primeira aula' },
  { href: '#depoimentos-titulo', label: 'O que dizem os alunos' },
  { href: '#perguntas', label: 'Perguntas' },
  { href: '#contato', label: 'Marcar a aula experimental' },
];

/*
 * Estudos e normas que embasam o menu de acessibilidade.
 * Todos os links foram abertos e conferidos em dezembro de 2026.
 */
export const studies = {
  wcag1412: {
    short: 'WCAG 1.4.12',
    title: 'WCAG 2.2 · Espaçamento de texto (1.4.12)',
    source: 'W3C',
    url: 'https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html',
    finding: 'Define o espaço mínimo entre linhas (1,5×), parágrafos (2×), letras (0,12×) e palavras (0,16×) que o site precisa aguentar.',
  },
  wcag148: {
    short: 'WCAG 1.4.8',
    title: 'WCAG 2.2 · Apresentação visual (1.4.8)',
    source: 'W3C',
    url: 'https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html',
    finding: 'Linhas de até 80 caracteres, entrelinha de 1,5 e cores escolhidas pela própria pessoa.',
  },
  wcag146: {
    short: 'WCAG 1.4.6',
    title: 'WCAG 2.2 · Contraste aumentado (1.4.6)',
    source: 'W3C',
    url: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html',
    finding: 'Contraste de 7:1 para texto; a justificativa cita a perda de sensibilidade ao contraste com a idade.',
  },
  wcag141: {
    short: 'WCAG 1.4.1',
    title: 'WCAG 2.2 · Uso de cor (1.4.1)',
    source: 'W3C',
    url: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
    finding: 'A cor não pode ser o único jeito de passar uma informação; cita daltonismo e pessoas mais velhas.',
  },
  wcag233: {
    short: 'WCAG 2.3.3',
    title: 'WCAG 2.2 · Animação a partir de interações (2.3.3)',
    source: 'W3C',
    url: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
    finding: 'Animação não essencial precisa poder ser desligada; pode causar tontura, náusea e dor de cabeça.',
  },
  olderUsers: {
    short: 'W3C · Pessoas idosas',
    title: 'Older Users and Web Accessibility',
    source: 'W3C WAI · Shawn Lawton Henry (2010, atualizado em 2025)',
    url: 'https://www.w3.org/WAI/older-users/',
    finding: 'Com a idade caem a sensibilidade ao contraste, a percepção de cor, o foco de perto e a precisão no mouse.',
  },
  nngOlder: {
    short: 'NN/g',
    title: 'Usability for Older Adults: Challenges and Changes',
    source: 'Lexie Kane · Nielsen Norman Group (2019)',
    url: 'https://www.nngroup.com/articles/usability-for-senior-citizens/',
    finding: 'Texto pequeno, alvos de toque pequenos e texto claro demais foram os problemas mais comuns com pessoas idosas.',
  },
  coga: {
    short: 'W3C COGA',
    title: 'Making Content Usable for People with Cognitive and Learning Disabilities',
    source: 'W3C · Nota do grupo de trabalho (2021)',
    url: 'https://www.w3.org/TR/2021/NOTE-coga-usable-20210429/',
    finding: 'Estrutura de página clara, espaço em branco, menos interrupções e interface que a pessoa possa personalizar.',
  },
  gaia: {
    short: 'GAIA',
    title: 'GAIA · Guia de Acessibilidade de Interfaces para Autismo',
    source: 'Talita Pagani (pesquisa de mestrado)',
    url: 'https://gaia.wiki.br/',
    finding: 'Modo de leitura (G08), eliminar distrações (G09), organização visual com espaço em branco (G11) e personalização com alto contraste (G05).',
  },
  govuk: {
    short: 'GOV.UK',
    title: 'Dos and don’ts on designing for accessibility',
    source: 'Karwai Pun · GOV.UK (2016)',
    url: 'https://accessibility.blog.gov.uk/2016/09/02/dos-and-donts-on-designing-for-accessibility/',
    finding: 'Para pessoas autistas: cores simples e layout simples e consistente; cores fortes e contrastantes podem incomodar — enquanto ajudam quem tem baixa visão.',
  },
  emag: {
    short: 'eMAG',
    title: 'eMAG · Modelo de Acessibilidade em Governo Eletrônico (3.1)',
    source: 'Governo Federal (2014)',
    url: 'https://emag.governoeletronico.gov.br/',
    finding: 'Prevê a opção "Alto contraste" na barra de acessibilidade dos sites do governo.',
  },
  okabe: {
    short: 'Okabe & Ito',
    title: 'Color Universal Design',
    source: 'Masataka Okabe e Kei Ito (2002, revisado em 2008)',
    url: 'https://jfly.uni-koeln.de/color/',
    finding: 'Não depender só da cor e evitar pares vermelho/verde, que pessoas daltônicas confundem.',
  },
  birch: {
    short: 'Birch, 2012',
    title: 'Worldwide prevalence of red-green color deficiency',
    source: 'Jennifer Birch · Journal of the Optical Society of America A (2012)',
    url: 'https://doi.org/10.1364/JOSAA.29.000313',
    finding: 'Cerca de 8% dos homens e 0,4% das mulheres de origem europeia têm deficiência vermelho-verde.',
  },
  valHead: {
    short: 'Val Head',
    title: 'Designing Safer Web Animation For Motion Sensitivity',
    source: 'Val Head · A List Apart (2015)',
    url: 'https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/',
    finding: 'Movimentos grandes e parallax são os maiores gatilhos; ofereça um controle para desligar ou reduzir o movimento.',
  },
  overlay: {
    short: 'Overlay Fact Sheet',
    title: 'Overlay Fact Sheet',
    source: 'Carta aberta assinada por especialistas e pessoas com deficiência',
    url: 'https://overlayfactsheet.com/en/',
    finding: 'Plugins de acessibilidade prontos não deixam um site acessível; por isso aqui cada opção foi feita no próprio site.',
  },
};

export const credentials = [
  { title: 'Faixa preta 4º grau', text: 'A faixa indica o nível de estudo e o tempo de dedicação do mestre.' },
  { title: 'GFTEAM', text: 'Professor formado pela GFTEAM, com o mestre Júlio.' },
  { title: '15 anos ensinando', text: 'O mestre Bruno Lion ensina jiu-jitsu há 15 anos.' },
  { title: 'Educação Física pela UFRJ', text: 'Bacharel em Educação Física pela UFRJ.' },
];

export const benefits = [
  { title: 'Mobilidade', text: 'Movimentar as articulações com mais amplitude.' },
  { title: 'Força', text: 'Exercícios com o peso do corpo e cargas leves.' },
  { title: 'Equilíbrio', text: 'Prática de apoios e transferência de peso.' },
  { title: 'Autonomia', text: 'Movimentos do dia a dia, como levantar do chão e subir escada.' },
];

export const adaptation = [
  'Antes da primeira sessão, pergunto quais movimentos causam dor, o que você já operou e o que o seu médico pediu para evitar.',
  'A partir disso, troco o exercício, mudo a posição ou reduzo a amplitude. Nada é feito na dor.',
  'Quem usa bengala, andador ou tem prótese treina com o plano montado em volta disso. Quem não desce ao chão treina em pé ou na cadeira.',
];

export const schedule = [
  { group: 'Turma adultos e juvenil', day: 'Segunda', time: '20h às 22h' },
  { group: 'Turma adultos e juvenil', day: 'Quarta', time: '20h às 22h' },
  { group: 'Turma adultos e juvenil', day: 'Sexta', time: '20h às 22h' },
];

/*
 * ATENÇÃO: textos com `draft: true` são RASCUNHOS inventados para preencher o layout.
 * Não foram validados pelo Bruno. Trocar pelas respostas reais (ver perguntas-para-o-bruno.md)
 * e remover o `draft` antes de publicar. O site não mostra mais selo: o `draft` é a única marcação,
 * então procure por `draft: true` antes de cada publicação.
 */

export const steps = [
  { title: 'Você me chama', text: 'Escreva ou ligue. Diga se quer turma ou personal.' },
  { title: 'Combinamos o horário', text: 'Eu respondo com os horários livres.' },
  {
    title: 'A aula',
    text: 'Dura cerca de duas horas! Venha com roupa confortável, não precisa de kimono. Conversamos sobre a sua saúde, fazemos movimentos leves e, no fim, você decide se quer continuar.',
    draft: true,
  },
];

// Depoimentos de EXEMPLO: nunca publicar como se fossem de alunos reais.
export const testimonials = [
  {
    author: 'Aluno do personal',
    quote: 'Eu achava que luta não era para a minha idade. As aulas são no meu ritmo e o Bruno explica cada movimento com paciência.',
    draft: true,
  },
  {
    author: 'Aluno da turma',
    quote: 'Cheguei sem saber nada e fui bem recebido. Ninguém cobra desempenho: cada um treina no seu ritmo.',
    draft: true,
  },
];

export const faq = [
  {
    q: 'Posso começar do zero aos 60 ou 70 anos?',
    a: 'Pode. O treino começa no seu nível de hoje, com movimentos simples, e avança no seu ritmo. Se você tem algum problema de saúde, converse com o seu médico antes de começar.',
    draft: true,
  },
  {
    q: 'Preciso de preparo físico antes?',
    a: 'Não. O preparo vem com o treino. Na primeira aula, eu vejo o que você já consegue fazer e monto o treino a partir disso.',
    draft: true,
  },
  {
    q: 'Vou treinar com gente mais nova e mais forte?',
    a: 'Na turma, o iniciante aprende primeiro os movimentos básicos, sem disputa. Quando treinar com um colega, eu escolho a dupla pensando no seu tamanho e na sua experiência. Se preferir começar sozinho, o personal é individual.',
    draft: true,
  },
  {
    q: 'Qual a diferença entre a turma e o personal?',
    a: 'A turma é uma aula em grupo, em horário fixo, na academia no Méier. O personal é só para você, no horário combinado, com exercícios adaptados ao seu corpo. Dá para fazer os dois.',
    draft: true,
  },
  {
    q: 'Onde acontece o personal?',
    a: 'Em casa, no condomínio ou na academia. Os bairros atendidos são combinados pelo WhatsApp.',
    draft: true,
  },
  {
    q: 'Quanto custa e tem fidelidade?',
    a: 'Os valores dependem do serviço e de quantas aulas por semana você quer fazer. Me chame no WhatsApp que eu explico os planos e as condições. A primeira aula é gratuita.',
    draft: true,
  },
  {
    q: 'Como é a aula experimental?',
    a: 'É gratuita e sem compromisso. Venha com roupa confortável. Conversamos sobre o seu histórico, fazemos movimentos leves e, no fim, você decide se quer continuar.',
    draft: true,
  },
];
