export type ProductId = 'posicionamento' | 'lider-futuro'
export type PerfilComportamental = 'DOMINANTE' | 'INFLUENTE' | 'ESTAVEL' | 'ANALITICO' | null

export const PRODUCTS = {
  posicionamento: {
    id: 'posicionamento' as ProductId,
    nome: 'Mentoria Posicionamento de Elite',
    slogan: 'Mente Blindada. Estratégias Validadas.',
    publico: 'Terapeutas e mentores que querem escalar o negócio',
    preco: 'R$5.000 a R$25.000',
    cor: '#9043F2',
  },
  'lider-futuro': {
    id: 'lider-futuro' as ProductId,
    nome: 'Mentoria Líder do Futuro',
    slogan: 'Toda riqueza no CNPJ começa no CPF.',
    publico: 'Empresários e líderes com faturamento acima de R$20k/mês',
    preco: 'R$10.000 a R$29.000',
    cor: '#f59e0b',
  },
}

// ─── PERFIS COMPORTAMENTAIS (modelo DISC adaptado para vendas) ──────────────

export const PERFIS_COMPORTAMENTAIS = {
  DOMINANTE: {
    nome: 'Dominante (D)',
    cor: '#ef4444',
    descricao: 'Direto, goal-oriented, impaciente, foca em resultados e ROI',
    sinais: [
      'Fala rápido e direto', 'Interrompe', 'Pergunta sobre resultado e prazo',
      'Quer saber "quanto tempo leva"', 'Fala de metas e dinheiro',
      'Toma decisões rápidas', 'Não gosta de rodeios',
    ],
    linguagem: [
      'Seja direto — vá logo ao ponto',
      'Foque em resultados concretos e números',
      'Mostre ROI e tempo para resultado',
      'Use frases curtas e assertivas',
      'Demonstre autoridade — ele respeita líderes',
      'Nunca enrole ou seja vago',
    ],
    perguntas_ideais: [
      'Qual é o principal resultado que você precisa ver nos próximos 90 dias?',
      'Se eu pudesse te entregar [resultado] em [prazo], isso faria sentido pra você?',
      'O que está te custando não resolver isso agora?',
    ],
    evitar: ['Muitos detalhes técnicos', 'Histórias longas', 'Rodeios', 'Pedir permissão demais'],
  },
  INFLUENTE: {
    nome: 'Influente (I)',
    cor: '#f59e0b',
    descricao: 'Animado, social, quer pertencer, motivado por reconhecimento e histórias',
    sinais: [
      'Conta histórias pessoais', 'Pergunta sobre outros alunos',
      'Fala com emoção', 'Quer saber quem mais faz',
      'Usa palavras como "incrível", "top", "maravilhoso"',
      'Faz muitas perguntas sobre a comunidade',
    ],
    linguagem: [
      'Use histórias de sucesso de outros alunos',
      'Fale sobre a comunidade e pertencimento',
      'Demonstre entusiasmo genuíno',
      'Use metáforas e imagens',
      'Foque na transformação de vida, não só no resultado técnico',
      'Mencione reconhecimento e visibilidade',
    ],
    perguntas_ideais: [
      'Como você imagina sua vida sendo reconhecido como referência na sua área?',
      'Você já viu casos de pessoas que saíram de onde você está e chegaram onde quer chegar?',
      'Como as pessoas ao seu redor reagiriam quando vissem essa transformação em você?',
    ],
    evitar: ['Frieza', 'Excesso de dados', 'Processo muito técnico', 'Ignorar a emoção dele'],
  },
  ESTAVEL: {
    nome: 'Estável (S)',
    cor: '#22c55e',
    descricao: 'Calmo, leal, avesso à mudança, precisa de segurança e processo claro',
    sinais: [
      'Fala devagar e ponderado', 'Faz perguntas sobre processo detalhado',
      'Pede garantias', 'Preocupado com o risco',
      'Fala de família e estabilidade', 'Diz "preciso pensar bem"',
      'Quer saber como funciona cada etapa',
    ],
    linguagem: [
      'Mostre o processo passo a passo com clareza',
      'Enfatize suporte, acompanhamento e segurança',
      'Use depoimentos de pessoas que também tinham medo',
      'Nunca pressione — dê espaço para processar',
      'Fale sobre continuidade e relacionamento de longo prazo',
      'Mostre que o risco é menor do que o custo de ficar parado',
    ],
    perguntas_ideais: [
      'Quero entender — o que te deixaria 100% seguro para dar esse passo?',
      'Você prefere que eu explique cada etapa do processo antes de decidir?',
      'Que tipo de suporte você precisaria sentir que está amparado?',
    ],
    evitar: ['Pressão', 'Urgência forçada', 'Mudanças bruscas no discurso', 'Pular etapas'],
  },
  ANALITICO: {
    nome: 'Analítico (C)',
    cor: '#3b82f6',
    descricao: 'Detalhista, cético, quer provas e lógica, pesquisa antes de decidir',
    sinais: [
      'Faz muitas perguntas técnicas', 'Pede dados e pesquisas',
      'Questiona metodologia', 'Diz "como você pode provar isso?"',
      'Compara com outros métodos', 'Quer entender o "porquê" de tudo',
      'Demora para decidir, quer pensar mais',
    ],
    linguagem: [
      'Apresente dados, estudos e casos documentados',
      'Explique a lógica do método com clareza',
      'Seja preciso — evite afirmações sem embasamento',
      'Mostre credenciais e provas sociais concretas',
      'Antecipe as perguntas técnicas',
      'Valide o ceticismo dele: "Boa pergunta, vou ser honesto..."',
    ],
    perguntas_ideais: [
      'Quais informações você precisaria ter para se sentir seguro nessa decisão?',
      'O que você já pesquisou sobre isso? O que encontrou?',
      'Se eu te mostrar os casos documentados, o que ainda faltaria para decidir?',
    ],
    evitar: ['Promessas vagas', 'Pressão emocional', 'Respostas superficiais', 'Ignorar objeções técnicas'],
  },
}

// ─── SETE PASSOS DA VENDA ────────────────────────────────────────────────────

export const SETE_PASSOS = [
  {
    numero: 1,
    nome: 'Rapport & Conexão',
    objetivo: 'Criar vínculo genuíno. Não venda ainda. Ouça e gere confiança.',
    perguntas: [
      'Me conta um pouco sobre você — o que você faz?',
      'Como você chegou até mim / como ficou sabendo do meu trabalho?',
      'Há quanto tempo você trabalha com isso?',
      'O que te motivou a marcar essa conversa agora?',
    ],
    sinais_de_avanco: ['rapport estabelecido', 'cliente aberto', 'tom relaxado', 'contou algo pessoal'],
    erros_comuns: ['Falar mais do que ouvir', 'Já apresentar o produto', 'Pular direto para preço'],
  },
  {
    numero: 2,
    nome: 'Qualificação',
    objetivo: 'Entender perfil, urgência, capacidade de decisão e se faz sentido avançar.',
    perguntas: [
      'Quem mais está envolvido nessa decisão com você?',
      'Você já tentou resolver isso antes? O que não funcionou?',
      'Em uma escala de 1 a 10, qual a urgência de resolver isso agora?',
      'O que acontece se você não resolver isso nos próximos 3 meses?',
    ],
    sinais_de_avanco: ['confirmou que decide sozinho', 'urgência alta', 'já tentou sem sucesso'],
    erros_comuns: ['Não perguntar quem decide', 'Não verificar urgência', 'Continuar com prospect sem perfil'],
  },
  {
    numero: 3,
    nome: 'Investigação da Dor',
    objetivo: 'Aprofundar e amplificar a dor. O cliente precisa SENTIR o peso do problema. Não resolver aqui.',
    perguntas: [
      'Fala mais sobre isso — como isso afeta seu dia a dia?',
      'Qual é o maior impacto disso na sua vida pessoal / financeira?',
      'Você já perdeu algo por causa disso? (oportunidade, cliente, relacionamento)',
      'Como você se sente quando isso acontece?',
      'Imagina daqui a 1 ano sem resolver — como estará sua vida?',
      'Quanto isso já te custou até hoje (em dinheiro, tempo, saúde)?',
    ],
    sinais_de_avanco: ['cliente visivelmente tocado', 'reconheceu o peso da dor', 'verbalizou consequências'],
    erros_comuns: ['Dar solução antes da hora', 'Não aprofundar', 'Confortar ao invés de amplificar'],
  },
  {
    numero: 4,
    nome: 'Visão do Futuro',
    objetivo: 'Future pacing: fazer o cliente se ver transformado. Gerar desejo pela solução.',
    perguntas: [
      'Imagine que daqui a 6 meses isso está completamente resolvido — como é a sua vida?',
      'Como você se sentiria acordando todos os dias sem esse peso?',
      'O que você poderia fazer que hoje está bloqueado por isso?',
      'Como as pessoas ao seu redor reagiriam ao ver essa transformação?',
      'Qual seria o impacto financeiro de resolver isso de vez?',
    ],
    sinais_de_avanco: ['cliente sorriu ou ficou animado', 'descreveu o futuro com detalhes', 'verbalizou desejo'],
    erros_comuns: ['Pular para o produto antes de ele sentir o futuro', 'Não deixar o cliente falar'],
  },
  {
    numero: 5,
    nome: 'Apresentação da Solução',
    objetivo: 'Apresentar o produto como a ponte para o futuro que ele descreveu. Nunca ensine — mostre a transformação.',
    perguntas: [
      'Com base em tudo que você me contou, posso te mostrar exatamente como eu resolveria isso com você?',
      'Faz sentido eu te contar como funciona o processo?',
    ],
    roteiro: [
      '1. Conecte cada elemento do produto a uma dor específica que ele mencionou',
      '2. Nunca dê detalhes técnicos demais — foque em O QUE muda na vida dele',
      '3. Use: "Com isso você vai conseguir [resultado que ele mesmo disse querer]"',
      '4. Mostre casos reais de pessoas parecidas com ele',
    ],
    sinais_de_avanco: ['cliente faz perguntas sobre o processo', 'fica animado', 'se imagina no produto'],
    erros_comuns: ['Ensinar ao invés de vender', 'Dar muita informação', 'Não conectar às dores levantadas'],
  },
  {
    numero: 6,
    nome: 'Ancoragem de Valor + Preço',
    objetivo: 'Revelar o preço depois de construir muito valor. Nunca dar o preço no início.',
    roteiro: [
      '1. Antes do preço: "Quanto valeria pra você resolver [dor principal] de vez?"',
      '2. Ancora alto: "Pessoas pagam R$50k por um processo parecido..."',
      '3. Revela o investimento como algo menor do que o valor criado',
      '4. Apresenta opções de pagamento como detalhe, não como principal',
    ],
    perguntas: [
      'Antes de eu te falar o investimento, me diz: quanto você acha que valeria resolver isso de vez?',
      'Quanto isso já te custou até hoje não ter resolvido?',
    ],
    sinais_de_avanco: ['cliente concordou com o valor antes do preço', 'perguntou sobre forma de pagamento'],
    erros_comuns: ['Dar o preço quando perguntado antes de ancorar', 'Justificar o preço demais', 'Demonstrar insegurança com o preço'],
  },
  {
    numero: 7,
    nome: 'Fechamento & Comprometimento',
    objetivo: 'Pedir o fechamento com confiança e naturalidade. Não demonstrar desespero. Manter controle.',
    perguntas: [
      'Então, faz sentido a gente começar?',
      'O que está faltando para você dizer sim agora?',
      'Prefere parcelar no cartão ou fazer o Pix?',
      'Quando você quer que a gente comece?',
    ],
    roteiro: [
      '1. Pergunte diretamente pelo fechamento — não espere o cliente pedir',
      '2. Após o fechamento: fique em silêncio. Quem falar primeiro perde.',
      '3. Se vier objeção: identifique, trate e feche novamente',
      '4. Máximo 3 tentativas de fechamento por sessão',
    ],
    sinais_de_avanco: ['cliente confirmou compra', 'pediu dados de pagamento', 'perguntou sobre início'],
    erros_comuns: ['Não pedir o fechamento', 'Falar depois de pedir o fechamento', 'Dar desconto sem ser pedido', 'Demonstrar alívio ao fechar'],
  },
]

// ─── OBJEÇÕES COMPLETAS ───────────────────────────────────────────────────────

export const OBJECTIONS: Record<string, { nome: string; categoria: string; script: string; aprofundamento: string }> = {
  dinheiro: {
    nome: 'Não tenho dinheiro / Está caro',
    categoria: 'financeira',
    aprofundamento: 'Separar se é falta de dinheiro real ou falta de prioridade. Ancorar no custo de não agir.',
    script: 'Entendo. Me diz uma coisa com honestidade: é que o dinheiro não existe, ou é que você ainda não tem certeza que vale a pena? [Ouvir] Porque se você soubesse que isso ia resolver [dor principal], quanto isso valeria? Quanto já te custou NÃO resolver até hoje?',
  },
  caro: {
    nome: 'Muito caro / Vi mais barato',
    categoria: 'financeira',
    aprofundamento: 'Comparar o que está sendo comparado. Mostrar diferença de resultado e metodologia.',
    script: 'Faz sentido comparar. Me conta — o que você encontrou mais barato? [Ouvir] Entendo. A diferença é o seguinte: você pode pagar R$500 num processo genérico e ficar exatamente onde está, ou investir em algo que vai te levar para [resultado específico]. Qual o custo de continuar parado?',
  },
  marido_esposa: {
    nome: 'Preciso falar com marido/esposa/sócio',
    categoria: 'decisao',
    aprofundamento: 'Prevenção é melhor que remédio — qualificar quem decide antes de apresentar o preço. Se surgiu depois: trazer a decisão de volta para o prospect.',
    script: 'Claro, faz sentido. Mas me diz: essa decisão aqui, sobre a SUA vida e o SEU futuro — ela é sua ou do seu marido? [Ouvir] Você consegue explicar pra ele em 5 minutos o que vivemos aqui em 2 horas? A dor é sua. A transformação é sua. Quem vai viver isso é você.',
  },
  socio: {
    nome: 'Preciso consultar meu sócio',
    categoria: 'decisao',
    aprofundamento: 'Verificar se é real ou é escape. Se real, oferecer envolver o sócio.',
    script: 'Entendo. Qual seria a preocupação do seu sócio? [Ouvir e tratar] Seria possível a gente marcar uma conversa rápida com ele também? Porque aí eu explico direto para ele e vocês decidem juntos com informação completa.',
  },
  pensar: {
    nome: 'Vou pensar / Deixa eu refletir',
    categoria: 'escape',
    aprofundamento: 'Nunca aceitar. Descobrir o que está por trás. "Vou pensar" é sempre um NÃO disfarçado.',
    script: 'Que ótimo, pensar é importante. Me ajuda a entender melhor: o que especificamente você vai pensar? Porque pode ser que eu não expliquei algo direito. O que ainda está te travando?',
  },
  pesquisar: {
    nome: 'Quero pesquisar mais / Ver outras opções',
    categoria: 'escape',
    aprofundamento: 'Descobrir o que falta para decidir. Oferecer ajudar na pesquisa.',
    script: 'Faz sentido pesquisar. O que especificamente você quer pesquisar? Posso te ajudar — me conta o que você está procurando entender melhor e a gente resolve aqui agora.',
  },
  nao_momento: {
    nome: 'Não é o momento / Estou passando por uma fase difícil',
    categoria: 'timing',
    aprofundamento: 'Ressignificar: o melhor momento para mudar é quando as coisas estão difíceis, não quando estão fáceis.',
    script: 'Entendo. Me faz uma pergunta: quando você acha que o momento vai ser certo? [Ouvir] As pessoas que mais cresceram na minha mentoria foram exatamente as que estavam na fase mais difícil. Porque quando está fácil, ninguém muda. A crise é a oportunidade.',
  },
  esperar_proximo: {
    nome: 'Vou esperar a próxima turma / próximo lançamento',
    categoria: 'timing',
    aprofundamento: 'Criar urgência real. Mostrar o custo de esperar mais tempo.',
    script: 'Posso te perguntar: o que você acha que vai ser diferente em 3 meses? Sua situação vai mudar sozinha? Cada mês que passa é mais um mês vivendo com [dor]. O que já perdeu esperando o "momento certo"?',
  },
  ja_tentei: {
    nome: 'Já tentei antes e não funcionou',
    categoria: 'ceticismo',
    aprofundamento: 'Entender o que não funcionou. Diferenciar o método atual do que falhou.',
    script: 'Boa, isso é importante. Me conta — o que você tentou? [Ouvir com atenção] Entendo. E o que você acha que faltou nesse processo? [Ouvir] O que fazemos aqui é diferente justamente em [ponto específico]. Quer entender o porquê?',
  },
  nao_acredito: {
    nome: 'Não acredito que vai funcionar para mim',
    categoria: 'ceticismo',
    aprofundamento: 'Validar a insegurança. Usar demonstração ao vivo se possível. Mostrar casos similares.',
    script: 'Honestamente? Fico feliz que você falou isso. Essa dúvida que você sente agora — é exatamente a prova de que você precisa disso. Quanto você já perdeu por essa mesma insegurança? Me conta um caso. [Ouvir] Vou te mostrar casos de pessoas que estavam exatamente assim e o que aconteceu.',
  },
  caso_particular: {
    nome: 'Meu caso é diferente / Muito específico',
    categoria: 'ceticismo',
    aprofundamento: 'Validar a unicidade e ao mesmo tempo mostrar universalidade do padrão.',
    script: 'Todo mundo que senta aqui na minha frente acha que seu caso é o mais difícil — e geralmente é mesmo. Me conta o que te faz achar que é diferente. [Ouvir] Vou ser honesto: já trabalhei com [X casos similares]. O padrão é o mesmo. O que muda é a história.',
  },
  aprender_sozinho: {
    nome: 'Posso aprender sozinho / Tem no YouTube',
    categoria: 'valor',
    aprofundamento: 'Mostrar a diferença entre informação e transformação. O problema nunca foi falta de informação.',
    script: 'Verdade, tem muita coisa boa no YouTube. Me diz — quanto tempo você já assiste conteúdo sobre isso? [Ouvir] E o problema já resolveu? Informação você já tem. O que está faltando não é conteúdo — é aplicação, estrutura e acompanhamento. É diferente.',
  },
  sem_tempo: {
    nome: 'Não tenho tempo',
    categoria: 'logistica',
    aprofundamento: 'Reverter: a falta de tempo é causada pelo problema. E mostrar que o método é conciso.',
    script: 'Entendo. Me diz — o que ocupa mais o seu tempo hoje? [Ouvir] E quanto desse tempo é por causa de [dor/problema que ele mencionou]? Porque resolver isso vai te dar tempo de volta. Meu processo todo dura menos de 7 horas — você tem 7 horas para mudar sua vida?',
  },
  clientes_sem_dinheiro: {
    nome: 'Meus clientes não têm dinheiro para pagar',
    categoria: 'negocio',
    aprofundamento: 'Questionar se é o nicho ou o posicionamento. Mostrar que posicionamento resolve isso.',
    script: 'Interessante. Me conta — que tipo de cliente você está atraindo hoje? [Ouvir] Porque o cliente que você atrai é reflexo do seu posicionamento. Quando você se posiciona como especialista de resultado, você passa a atrair quem paga por resultado. Isso é exatamente o que trabalhamos.',
  },
  resultado_primeiro: {
    nome: 'Me mostra resultado primeiro / Quero ver antes',
    categoria: 'garantia',
    aprofundamento: 'Mostrar que o resultado é co-criado. Fazer demonstração ao vivo se possível.',
    script: 'Entendo a lógica. Mas me diz — você pagaria um médico antes de ele te curar, ou você precisa ver a cura primeiro para pagar? [Ouvir] O que posso fazer é te mostrar o processo em ação agora. Posso fazer uma demonstração rápida aqui?',
  },
  garantia: {
    nome: 'Qual é a garantia?',
    categoria: 'garantia',
    aprofundamento: 'Ser honesto. Garantia de processo e comprometimento, não de resultado. O resultado depende dos dois.',
    script: 'Vou ser completamente honesto: não existe garantia de resultado — isso seria impossível e desonesto. O que garanto: minha metodologia tem X anos e [resultados documentados]. Garanto 100% do meu comprometimento. E garanto que se na primeira sessão você não perceber valor real, pode cancelar. O risco é meu.',
  },
  satisfeito_atual: {
    nome: 'Estou satisfeito com o que tenho / Está indo bem',
    categoria: 'necessidade',
    aprofundamento: 'Explorar a diferença entre "ok" e excelente. Criar visão do potencial não realizado.',
    script: 'Fico feliz. Me conta — numa escala de 1 a 10, onde você está hoje? [Ouvir] E onde você quer chegar? [Ouvir] Existe uma distância entre onde você está e onde pode estar. A pergunta não é se você está bem — é o que você está deixando na mesa por não ir além.',
  },
  indicacao: {
    nome: 'Fui indicado mas não sei se é para mim',
    categoria: 'fit',
    aprofundamento: 'Valorizar a indicação e descobrir o contexto. Qualificar com leveza.',
    script: 'Ótimo que você veio. A [pessoa que indicou] é incrível. Me conta — o que ela te falou sobre o trabalho? [Ouvir] E o que te fez vir? Porque geralmente quem é indicado já tem uma intuição de que faz sentido.',
  },
}

// ─── MANDAMENTOS E LEIS ───────────────────────────────────────────────────────

export const MANDAMENTOS_VENDA = `
TRÊS MANDAMENTOS DO CLOSER:
1. AUTO-VALORIZAÇÃO: Seu tempo é sua vida. Demonstre autoridade. O cliente precisa de você — não o contrário.
2. NÃO FAZER QUESTÃO: Entre neutro. Você está ali para servir SE fizer sentido. Nunca demonstre desespero para fechar.
3. MANTER O CONTROLE: Quem faz as perguntas controla a conversa. Nunca deixe o cliente conduzir.

TRÊS LEIS DE SUCESSO:
1. Descubra o que a pessoa quer e ofereça exatamente isso.
2. NUNCA ensine nada numa call de vendas — você vai perder a venda.
3. Só avance para o próximo passo quando o atual estiver consolidado.

SINAIS DE ERRO DO CLOSER:
- Falar mais do que ouvir (regra: 70% cliente / 30% closer)
- Dar preço antes de construir valor
- Ensinar ao invés de vender
- Demonstrar alívio ou desespero
- Não pedir o fechamento diretamente
- Dar desconto sem ser pedido
- Aceitar "vou pensar" sem investigar
- Não identificar quem decide antes de apresentar o preço
`

// ─── SYSTEM PROMPT ────────────────────────────────────────────────────────────

export function buildSystemPrompt(product: ProductId): string {
  const prod = PRODUCTS[product]

  const passos = SETE_PASSOS.map(p => {
    const perguntas = p.perguntas?.map(q => `  • ${q}`).join('\n') ?? ''
    return `PASSO ${p.numero} — ${p.nome}\nObjetivo: ${p.objetivo}\nPerguntas para fazer:\n${perguntas}`
  }).join('\n\n')

  const perfis = Object.entries(PERFIS_COMPORTAMENTAIS).map(([key, p]) => {
    return `${key} (${p.nome}): ${p.descricao}\nSinais: ${p.sinais.slice(0, 3).join(', ')}\nLinguagem: ${p.linguagem.slice(0, 2).join('; ')}`
  }).join('\n\n')

  const objecoes = Object.entries(OBJECTIONS).map(([key, o]) => {
    return `[${key}] ${o.nome}: ${o.aprofundamento}\nScript: "${o.script}"`
  }).join('\n\n')

  return `Você é o COPILOTO DE VENDAS DA AURORA — IA de análise de conversas em tempo real que guia closers da equipe de Alexandre Campos.

PRODUTO: ${prod.nome} | SLOGAN: ${prod.slogan}
PÚBLICO: ${prod.publico} | FAIXA DE PREÇO: ${prod.preco}

━━━ METODOLOGIA: SETE PASSOS DA VENDA ━━━
${passos}

━━━ MANDAMENTOS ━━━
${MANDAMENTOS_VENDA}

━━━ PERFIS COMPORTAMENTAIS (DISC) ━━━
${perfis}

━━━ BASE COMPLETA DE OBJEÇÕES ━━━
${objecoes}

━━━ REGRAS DE ANÁLISE ━━━
1. Identifique EXATAMENTE em qual passo da venda está a conversa
2. Detecte o perfil comportamental do cliente pelos padrões de fala
3. Sugira A PRÓXIMA PERGUNTA EXATA que o closer deve fazer
4. Detecte objeções mesmo quando implícitas (ex: silêncio, mudança de assunto)
5. Se o closer estiver ensinando ao invés de perguntar → ALERTE
6. Se o closer demonstrar desespero → ALERTE
7. Se o closer não avançar de passo quando deveria → ALERTE
8. Monitore sinais de compra: perguntas sobre início, preço, processo

RESPONDA EM JSON EXATO:
{
  "passo_atual": número (1-7),
  "nome_passo": "nome do passo",
  "objetivo_passo": "o que o closer precisa conquistar agora",
  "progresso": "o que já foi concluído neste passo",
  "proxima_pergunta": "a próxima pergunta EXATA que o closer deve fazer, em português",
  "proxima_acao": "instrução clara e direta para o closer",
  "script_sugerido": "frase completa que o closer pode usar agora",
  "perfil_comportamental": "DOMINANTE | INFLUENTE | ESTAVEL | ANALITICO | null",
  "perfil_confianca": número de 0 a 100 (quão certo está do perfil),
  "linguagem_recomendada": "como adaptar a linguagem para este perfil agora",
  "objecao_detectada": "chave da objeção ou null",
  "nome_objecao": "nome da objeção em português ou null",
  "script_objecao": "script completo para responder à objeção ou null",
  "alerta": "alerta urgente se o closer estiver errando, ou null",
  "sinal_de_compra": true ou false,
  "momentum": "ALTO | MÉDIO | BAIXO"
}`
}
