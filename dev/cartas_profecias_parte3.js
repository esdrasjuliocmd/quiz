// CARTAS DE PROFECIA — PARTE 3: Terremotos e Sinais dos Últimos Dias (cartas 81–120)

const CARTAS_TERREMOTOS = [
  {
    id: 81, categoria: "Terremotos", dificuldade: "fácil",
    pergunta: "O que Jesus incluiu como parte do sinal composto dos últimos dias em Mateus 24:7?",
    opcoes: ["Eclipses solares", "Terremotos num lugar após outro", "Erupções vulcânicas frequentes", "Maremotos costeiros"],
    resposta: 1, referencia: "Mateus 24:7"
  },
  {
    id: 82, categoria: "Terremotos", dificuldade: "fácil",
    pergunta: "Além de guerras e terremotos, o que mais Jesus mencionou em Mateus 24:7 como parte do sinal?",
    opcoes: ["Epidemias e escassez de alimentos", "Inundações e tsunamis", "Erupções vulcânicas", "Tempestades e vendavais"],
    resposta: 0, referencia: "Mateus 24:7"
  },
  {
    id: 83, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Em Lucas 21:11, Jesus mencionou terremotos junto com quais outros sinais?",
    opcoes: ["Guerras e rumores de guerras somente", "Grandes terremotos, epidemias e escassez de alimentos, terror e grandes sinais do céu", "Apenas escuridão e eclipses", "Chuvas de granizo e raios"],
    resposta: 1, referencia: "Lucas 21:11"
  },
  {
    id: 84, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Segundo estatísticas apresentadas em publicações das Testemunhas de Jeová, quantos terremotos significativos ocorreram nos 2.000 anos antes de 1914?",
    opcoes: ["Cerca de 200", "Cerca de 600", "Cerca de 856", "Cerca de 1.500"],
    resposta: 2, referencia: "Mateus 24:7 — dados históricos"
  },
  {
    id: 85, categoria: "Terremotos", dificuldade: "difícil",
    pergunta: "Quantos terremotos similares ocorreram nos apenas 69 anos após 1914, segundo dados citados pelas Testemunhas de Jeová?",
    opcoes: ["200 terremotos", "400 terremotos", "605 terremotos", "900 terremotos"],
    resposta: 2, referencia: "Publicações das TJ — dados desde 1914"
  },
  {
    id: 86, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Por que 1914 é um ano tão importante na análise dos terremotos como sinal profético?",
    opcoes: ["Porque o maior terremoto da história ocorreu em 1914", "Porque 1914 marcou o início dos últimos dias, e os terremotos aumentaram dramaticamente desde então", "Porque foi quando a ciência sismológica começou a registrar terremotos", "Porque a Bíblia menciona especificamente o ano de 1914"],
    resposta: 1, referencia: "Mateus 24:7; 1914 — início dos últimos dias"
  },
  {
    id: 87, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Segundo dados citados nas publicações das Testemunhas de Jeová, que percentual de mortes por terremotos no último milênio ocorreu desde 1914?",
    opcoes: ["Cerca de 5%", "Cerca de 15%", "Cerca de 30%", "Cerca de 70%"],
    resposta: 2, referencia: "Publicações TJ — terremotos desde 1914"
  },
  {
    id: 88, categoria: "Terremotos", dificuldade: "difícil",
    pergunta: "Jesus disse que os terremotos fariam parte de 'um princípio'. O que isso significa?",
    opcoes: ["Que os terremotos diminuiriam com o tempo", "Que os terremotos seriam apenas o começo das 'dores de angústia' que precederiam o fim", "Que os terremotos sempre existiram sem significado profético", "Que apenas um terremoto devastador marcaria o fim"],
    resposta: 1, referencia: "Mateus 24:8"
  },
  {
    id: 89, categoria: "Terremotos", dificuldade: "fácil",
    pergunta: "Jesus comparou os sinais dos últimos dias — incluindo terremotos — ao quê?",
    opcoes: ["A uma tempestade que se aproxima", "A 'princípio das dores de angústia' de uma mulher grávida", "A um incêndio que vai crescendo", "A um dilúvio que vai inundando"],
    resposta: 1, referencia: "Mateus 24:8"
  },
  {
    id: 90, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Num período de apenas 63 anos após 1914, quantas mortes causaram os grandes terremotos, segundo dados publicados?",
    opcoes: ["Cerca de 100.000", "Cerca de 500.000", "Cerca de 1.600.000", "Cerca de 5.000.000"],
    resposta: 2, referencia: "Publicações TJ — dados históricos de terremotos"
  },
  {
    id: 91, categoria: "Terremotos", dificuldade: "difícil",
    pergunta: "Em que sentido os terremotos fazem parte de um 'sinal composto' e não devem ser analisados isoladamente?",
    opcoes: ["Porque os terremotos por si só provam o fim", "Porque apenas junto com guerras, escassez de alimentos, epidemias e a pregação global é que formam um sinal coerente", "Porque os terremotos são o único sinal realmente verificável", "Porque os terremotos são menos importantes que os outros sinais"],
    resposta: 1, referencia: "Mateus 24:7, 8, 14"
  },
  {
    id: 92, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Qual terremoto devastador do século XX ilustrou o cumprimento de Mateus 24:7, com mais de 250.000 mortos?",
    opcoes: ["Terremoto de São Francisco (1906)", "Terremoto da China (Tangshan, 1976)", "Terremoto do Japão (2011)", "Terremoto do Chile (1960)"],
    resposta: 1, referencia: "Mateus 24:7 — cumprimento em 1976"
  },
  {
    id: 93, categoria: "Terremotos", dificuldade: "fácil",
    pergunta: "Os terremotos fazem parte do 'sinal' da presença de quem, segundo Mateus 24?",
    opcoes: ["Da presença dos anjos", "Da presença de Cristo Jesus como Rei celestial", "Da presença de Satanás na terra", "Da presença do espírito santo"],
    resposta: 1, referencia: "Mateus 24:3, 7"
  },
  {
    id: 94, categoria: "Terremotos", dificuldade: "difícil",
    pergunta: "Segundo Apocalipse 16:18, que terremoto sem precedentes ocorrerá durante o grande dia de Deus?",
    opcoes: ["Um terremoto que durará 40 dias", "'Um terremoto tão grande qual não ocorreu desde que os homens existem sobre a terra'", "Um terremoto que afundará todas as ilhas", "Um terremoto que moverá as montanhas para o mar"],
    resposta: 1, referencia: "Apocalipse 16:18"
  },
  {
    id: 95, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "O texto de Lucas 21:11 menciona 'grandes terremotos'. O que indica o adjetivo 'grandes'?",
    opcoes: ["Que seriam apenas terremotos de magnitude 8 ou mais", "Que os terremotos dos últimos dias teriam impacto significativo e amplo — parte do sinal notável", "Que seriam exclusivamente no Oriente Médio", "Que durariam mais tempo que os terremotos anteriores"],
    resposta: 1, referencia: "Lucas 21:11"
  },
  {
    id: 96, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Qual famoso terremoto do início do século XX, em 1906, ficou famoso e é frequentemente citado como exemplo profético?",
    opcoes: ["Terremoto de Lisboa", "Terremoto de São Francisco, EUA", "Terremoto de Messina, Itália", "Terremoto de Tóquio"],
    resposta: 1, referencia: "Mateus 24:7 — terremoto de São Francisco"
  },
  {
    id: 97, categoria: "Terremotos", dificuldade: "difícil",
    pergunta: "Por que críticos dizem que os terremotos aumentaram apenas porque agora há mais instrumentos de medição? Como as Testemunhas de Jeová respondem?",
    opcoes: ["Concordam que é apenas melhor medição", "Os dados de mortes e destruição mostram aumento real — não apenas melhores instrumentos — confirmando o sinal profético", "Ignoram completamente o argumento", "Dizem que os instrumentos provam que houve menos terremotos"],
    resposta: 1, referencia: "Publicações TJ — resposta às críticas"
  },
  {
    id: 98, categoria: "Terremotos", dificuldade: "fácil",
    pergunta: "Em que versículo Jesus diz que 'haverá escassez de alimentos e terremotos num lugar após outro'?",
    opcoes: ["João 14:1", "Mateus 24:7", "Lucas 21:25", "Marcos 13:14"],
    resposta: 1, referencia: "Mateus 24:7"
  },
  {
    id: 99, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Além de Mateus 24, em qual outro texto de Apocalipse os terremotos aparecem como sinais dos últimos tempos?",
    opcoes: ["Apocalipse 3:10", "Apocalipse 6:12 e 16:18", "Apocalipse 13:1", "Apocalipse 19:11"],
    resposta: 1, referencia: "Apocalipse 6:12; 16:18"
  },
  {
    id: 100, categoria: "Terremotos", dificuldade: "difícil",
    pergunta: "Quantas vezes mais que antes de 1914 subiu a média anual de terremotos graves, segundo publicações das Testemunhas de Jeová?",
    opcoes: ["Cerca de 3 vezes mais", "Cerca de 7 vezes mais", "Mais de 11 vezes mais", "Cerca de 20 vezes mais"],
    resposta: 2, referencia: "Publicações TJ — dados de terremotos"
  },
  {
    id: 101, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Segundo Mateus 24:8, o que os sinais — incluindo terremotos — representam em relação ao fim?",
    opcoes: ["O fim já chegou", "Apenas o princípio — as dores de angústia", "Que ainda falta muito para o fim", "Que o fim nunca chegará"],
    resposta: 1, referencia: "Mateus 24:8"
  },
  {
    id: 102, categoria: "Terremotos", dificuldade: "difícil",
    pergunta: "Qual terremoto devastador de 1923 matou mais de 140.000 pessoas no Japão, frequentemente mencionado como sinal dos últimos dias?",
    opcoes: ["Terremoto de Quioto", "Grande terremoto de Kanto", "Terremoto de Osaka", "Terremoto de Hiroshima"],
    resposta: 1, referencia: "Mateus 24:7 — Grande Terremoto de Kanto, 1923"
  },
  {
    id: 103, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Os terremotos nos últimos dias são parte de que aspecto do propósito de Jeová?",
    opcoes: ["São castigos aleatórios de Deus", "São parte do sinal que confirma que vivemos no tempo do fim e que o Reino de Deus já está governando", "São resultado direto do pecado individual", "São causados pela intervenção de Satanás diretamente"],
    resposta: 1, referencia: "Mateus 24:7, 3"
  },
  {
    id: 104, categoria: "Terremotos", dificuldade: "fácil",
    pergunta: "Qual terremoto do Oceano Índico em 2004 gerou um tsunami que matou mais de 230.000 pessoas?",
    opcoes: ["Terremoto de Java", "Terremoto de Sumatra — tsunami do Oceano Índico", "Terremoto das Filipinas", "Terremoto de Bangladesh"],
    resposta: 1, referencia: "Mateus 24:7 — cumprimento em 2004"
  },
  {
    id: 105, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Jesus profetizou em Mateus 24 tanto a destruição de Jerusalém (70 EC) quanto sinais para quando? Qual é a aplicação maior?",
    opcoes: ["Para o século XXI somente", "Para a consumação do sistema de coisas — os últimos dias que vivemos hoje", "Para o fim do Império Romano", "Para a era dos grandes descobrimentos"],
    resposta: 1, referencia: "Mateus 24:3 — 'consumação do sistema de coisas'"
  },
  {
    id: 106, categoria: "Terremotos", dificuldade: "difícil",
    pergunta: "A profecia de Apocalipse 6:12 menciona 'um grande terremoto' junto com quais outros sinais?",
    opcoes: ["Chuvas de fogo e enxofre", "O sol que ficou negro e a lua que ficou como sangue — sinais celestes", "Rios que secaram", "Pragas de gafanhotos"],
    resposta: 1, referencia: "Apocalipse 6:12"
  },
  {
    id: 107, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Qual foi o terremoto mais mortífero do século XX, com estimativas de até 830.000 mortos, na China em 1556?",
    opcoes: ["Terremoto de Shaanxi", "Isso é do século XVI, não XX — o de Tangshan (1976) foi o mais mortífero do séc. XX", "Terremoto de Sichuan", "Terremoto de Pequim"],
    resposta: 1, referencia: "Dados históricos — terremotos"
  },
  {
    id: 108, categoria: "Terremotos", dificuldade: "fácil",
    pergunta: "Os sinais dos últimos dias, incluindo terremotos, provam que o Reino de Deus está fazendo o quê?",
    opcoes: ["Que o Reino ainda não chegou", "Que o Reino de Deus já está governando e o fim do sistema atual está próximo", "Que Deus abandonou a humanidade", "Que a Bíblia está errada sobre os sinais"],
    resposta: 1, referencia: "Mateus 24:7, 14; Daniel 2:44"
  },
  {
    id: 109, categoria: "Terremotos", dificuldade: "difícil",
    pergunta: "Segundo Isaías 29:6, Jeová usará terremotos em seu dia de ajuste de contas. Em que contexto isso se cumpre?",
    opcoes: ["No período dos últimos dias — culminando no Armagedom", "No retorno dos judeus de Babilônia", "Na destruição de Nínive", "No exílio de Israel"],
    resposta: 0, referencia: "Isaías 29:6"
  },
  {
    id: 110, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Por que os terremotos dos últimos dias são parte de um sinal que 'nenhuma geração anterior' viu completo?",
    opcoes: ["Porque as gerações anteriores não tinham Bíblia", "Porque somente nossa geração vê TODOS os elementos do sinal composto acontecendo simultaneamente em escala global", "Porque a tecnologia atual amplifica a percepção", "Porque os profetas não mencionaram terremotos antes"],
    resposta: 1, referencia: "Mateus 24:3-14 — sinal composto"
  },
  {
    id: 111, categoria: "Terremotos", dificuldade: "fácil",
    pergunta: "O texto de Mateus 24:7 menciona terremotos em quantos lugares?",
    opcoes: ["Em um lugar específico", "Em toda a terra habitada", "Num lugar após outro", "Somente no Oriente Médio"],
    resposta: 2, referencia: "Mateus 24:7 — 'num lugar após outro'"
  },
  {
    id: 112, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "O tremendo terremoto do Haiti em 2010 matou quantas pessoas, ilustrando a profecia de Mateus 24:7?",
    opcoes: ["Cerca de 3.000", "Cerca de 50.000", "Cerca de 160.000 a 230.000", "Cerca de 500.000"],
    resposta: 2, referencia: "Mateus 24:7 — Haiti 2010"
  },
  {
    id: 113, categoria: "Terremotos", dificuldade: "difícil",
    pergunta: "Qual é a posição das Testemunhas de Jeová sobre o aumento de terremotos: é algo que preocupa ou anima?",
    opcoes: ["Preocupa, pois indica que Deus está perto de destruir a todos", "Anima, pois confirma que as profecias são verdadeiras e que o fim do sofrimento humano está próximo", "Não têm posição definida sobre terremotos", "Preocupa, pois mostra que Satanás está em controle total"],
    resposta: 1, referencia: "Lucas 21:28 — 'levantai a cabeça'"
  },
  {
    id: 114, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Jesus disse em Lucas 21:28 que quando esses sinais começassem os discípulos deviam fazer o quê?",
    opcoes: ["Orar e jejuar", "Endireitar-se e levantar a cabeça, pois a libertação está próxima", "Fugir para as montanhas", "Guardar os filhos em casa"],
    resposta: 1, referencia: "Lucas 21:28"
  },
  {
    id: 115, categoria: "Terremotos", dificuldade: "difícil",
    pergunta: "Em Naum 1:5, a terra treme diante de Jeová. Que princípio isso ilustra sobre o poder de Deus?",
    opcoes: ["Que Deus causa terremotos por acidente", "Que Jeová tem supremo poder sobre as forças da natureza, incluindo terremotos", "Que os terremotos são punições individuais", "Que os terremotos são controlados por Satanás"],
    resposta: 1, referencia: "Naum 1:5"
  },
  {
    id: 116, categoria: "Terremotos", dificuldade: "fácil",
    pergunta: "Segundo a compreensão das Testemunhas de Jeová, desde quando o sinal composto de Mateus 24 está sendo cumprido?",
    opcoes: ["Desde o século I EC", "Desde 1914 — quando os últimos dias começaram", "Desde o século XIX", "Desde a fundação do Estado de Israel em 1948"],
    resposta: 1, referencia: "Mateus 24:7; 1914"
  },
  {
    id: 117, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Que fato sobre os terremotos no século I confirma que Jesus tinha razão em incluí-los no sinal dos últimos dias?",
    opcoes: ["No século I havia muitos terremotos, então o sinal não serviria para identificar os últimos dias com precisão", "Os grandes terremotos do século I foram raros — o sinal só se tornaria notável em escala global nos últimos dias", "O século I tinha mais terremotos que hoje", "Não há relação entre terremotos e o século I"],
    resposta: 1, referencia: "Mateus 24:7"
  },
  {
    id: 118, categoria: "Terremotos", dificuldade: "difícil",
    pergunta: "Segundo Ezequiel 38:19, 20, que acontecerá com a terra quando Jeová se manifestar no contexto do Armagedom?",
    opcoes: ["A terra ficará em paz total", "Haverá um grande estremecimento / terremoto na terra de Israel — peixes, aves, animais e todos os humanos tremerão", "As montanhas desaparecerão no mar", "A terra se abrirá e engolirá os ímpios"],
    resposta: 1, referencia: "Ezequiel 38:19, 20"
  },
  {
    id: 119, categoria: "Terremotos", dificuldade: "médio",
    pergunta: "Por que os terremotos são especialmente marcantes como parte do sinal dos últimos dias?",
    opcoes: ["Porque são facilmente inventados pela mídia", "Porque são impossíveis de controlar ou prever pelos humanos — mostram a impotência humana e a necessidade do Reino de Deus", "Porque ocorrem somente em países ímpios", "Porque são mais raros do que qualquer outro desastre"],
    resposta: 1, referencia: "Mateus 24:7, 8"
  },
  {
    id: 120, categoria: "Terremotos", dificuldade: "fácil",
    pergunta: "Qual é a boa notícia que as Testemunhas de Jeová compartilham diante dos terremotos e demais sinais dos últimos dias?",
    opcoes: ["Que a ciência vai resolver o problema dos terremotos", "Que o Reino de Deus eliminará toda calamidade e sofrimento — incluindo terremotos — para sempre", "Que os cristãos nunca serão afetados por terremotos", "Que os sinais já terminaram"],
    resposta: 1, referencia: "Apocalipse 21:4; Mateus 24:14"
  }
];

if (typeof module \!== 'undefined') module.exports = { CARTAS_TERREMOTOS };
