// CARTAS DE PROFECIA — PARTE 2: Arco de Tito / Destruição de Jerusalém (cartas 41–80)

const CARTAS_TITO = [
  {
    id: 41, categoria: "Arco de Tito", dificuldade: "fácil",
    pergunta: "Em que ano Jesus profetizou a destruição do templo de Jerusalém?",
    opcoes: ["70 EC", "33 EC", "1 AEC", "586 AEC"],
    resposta: 1, referencia: "Mateus 24:1, 2"
  },
  {
    id: 42, categoria: "Arco de Tito", dificuldade: "fácil",
    pergunta: "O que Jesus disse que aconteceria com as pedras do templo de Jerusalém?",
    opcoes: ["Seriam salvas num museu", "Não ficaria pedra sobre pedra que não fosse derrubada", "Seriam usadas para construir outra cidade", "Ficariam como memorial eterno"],
    resposta: 1, referencia: "Mateus 24:2"
  },
  {
    id: 43, categoria: "Arco de Tito", dificuldade: "fácil",
    pergunta: "Quantos anos depois da profecia de Jesus Jerusalém foi destruída?",
    opcoes: ["10 anos", "37 anos", "100 anos", "500 anos"],
    resposta: 1, referencia: "Mateus 24:2; 70 EC"
  },
  {
    id: 44, categoria: "Arco de Tito", dificuldade: "fácil",
    pergunta: "Quem comandou o exército romano que destruiu Jerusalém em 70 EC?",
    opcoes: ["Nero", "Cláudio", "Tito", "Augusto"],
    resposta: 2, referencia: "História — 70 EC"
  },
  {
    id: 45, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "O Arco de Tito, erguido em Roma, confirma qual profecia bíblica?",
    opcoes: ["A destruição da Babilônia por Ciro", "A destruição do templo de Jerusalém profetizada por Jesus", "A queda do Egito profetizada por Ezequiel", "A destruição de Nínive profetizada por Naum"],
    resposta: 1, referencia: "Mateus 24:2; Arco de Tito"
  },
  {
    id: 46, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "O que está esculpido no interior do Arco de Tito em Roma?",
    opcoes: ["Tito sendo coroado imperador", "Soldados romanos carregando a menorá e mobília do templo de Jerusalém", "O mapa do Império Romano", "A batalha de Cartago"],
    resposta: 1, referencia: "Arco de Tito — evidência histórica"
  },
  {
    id: 47, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "Onde está localizado o Arco de Tito?",
    opcoes: ["Em Jerusalém", "Em Atenas", "Em Roma", "Em Alexandria"],
    resposta: 2, referencia: "Arco de Tito — Roma"
  },
  {
    id: 48, categoria: "Arco de Tito", dificuldade: "difícil",
    pergunta: "Jesus profetizou em Lucas 19:43, 44 que os inimigos de Jerusalém fariam o quê?",
    opcoes: ["Queimariam o templo com fogo", "Construiriam uma barricada de estacas ao redor e sitiaria a cidade", "Inundariam a cidade com o rio Jordão", "Usariam catapultas de pedra somente"],
    resposta: 1, referencia: "Lucas 19:43, 44"
  },
  {
    id: 49, categoria: "Arco de Tito", dificuldade: "difícil",
    pergunta: "Qual foi o comprimento aproximado da barricada de estacas que os romanos construíram ao redor de Jerusalém?",
    opcoes: ["1,2 km", "3,5 km", "7,2 km", "15 km"],
    resposta: 2, referencia: "Lucas 19:43; história romana"
  },
  {
    id: 50, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "Por que os cristãos que viviam em Jerusalém conseguiram escapar antes da destruição?",
    opcoes: ["Porque tinham cidadania romana", "Porque obedeceram ao aviso de Jesus de fugir quando vissem Jerusalém sitiada", "Porque pagaram suborno aos romanos", "Porque viviam fora dos muros da cidade"],
    resposta: 1, referencia: "Lucas 21:20-22; Mateus 24:15, 16"
  },
  {
    id: 51, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "O que Jesus disse que deviam fazer quando vissem 'Jerusalém cercada por exércitos'?",
    opcoes: ["Lutar e defender a cidade", "Orar no templo", "Fugir para as montanhas imediatamente", "Permanecer e testemunhar"],
    resposta: 2, referencia: "Lucas 21:20, 21"
  },
  {
    id: 52, categoria: "Arco de Tito", dificuldade: "fácil",
    pergunta: "Em que livros do Evangelho Jesus profetizou a destruição de Jerusalém?",
    opcoes: ["Somente em João", "Em Mateus, Marcos e Lucas", "Somente em Marcos", "Em todos os quatro evangelhos igualmente"],
    resposta: 1, referencia: "Mateus 24; Marcos 13; Lucas 21"
  },
  {
    id: 53, categoria: "Arco de Tito", dificuldade: "difícil",
    pergunta: "Jesus falou em Mateus 24:15 sobre 'a coisa detestável em lugar santo'. Como isso se relacionou com 70 EC?",
    opcoes: ["Referia-se ao ídolo erguido por Herodes no templo", "As insígnias militares romanas (adoradas como deuses) chegando ao local santo — sinal para fugir", "Referia-se à imagem de Nero colocada no templo", "Eram os falsos profetas dentro do templo"],
    resposta: 1, referencia: "Mateus 24:15, 16"
  },
  {
    id: 54, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "Qual historiador judeu do século I EC documentou a destruição de Jerusalém em detalhes?",
    opcoes: ["Filão de Alexandria", "Flávio Josefo", "Tácito", "Suetônio"],
    resposta: 1, referencia: "Flávio Josefo — Guerra dos Judeus"
  },
  {
    id: 55, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "A destruição de Jerusalém em 70 EC serviu como prefiguração de que evento futuro?",
    opcoes: ["A destruição de Roma", "A grande tribulação e destruição do sistema de coisas atual", "A queda do Império Persa", "A batalha de Armagedom somente"],
    resposta: 1, referencia: "Mateus 24:3, 21"
  },
  {
    id: 56, categoria: "Arco de Tito", dificuldade: "fácil",
    pergunta: "Qual evento motivou os discípulos a perguntar a Jesus sobre 'o sinal da sua presença'?",
    opcoes: ["A crucificação de Jesus", "O comentário de Jesus de que o templo seria destruído", "A entrada de Jesus em Jerusalém", "O batismo de Jesus no Jordão"],
    resposta: 1, referencia: "Mateus 24:1-3"
  },
  {
    id: 57, categoria: "Arco de Tito", dificuldade: "difícil",
    pergunta: "Qual objeto sagrado do templo de Jerusalém é visivelmente representado no relevo do Arco de Tito?",
    opcoes: ["A Arca da Aliança", "O altar de bronze", "O candelabro de sete braços — menorá", "A mesa dos pães da proposição somente"],
    resposta: 2, referencia: "Arco de Tito — menorá"
  },
  {
    id: 58, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "O Arco de Tito foi construído em que século?",
    opcoes: ["Século I EC", "Século II EC", "Século III EC", "Século IV EC"],
    resposta: 0, referencia: "Arco de Tito — construído ca. 81 EC"
  },
  {
    id: 59, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "Jesus fez a profecia sobre Jerusalém estando onde?",
    opcoes: ["Dentro do templo", "No monte das Oliveiras", "Na sinagoga de Cafarnaum", "Em Betânia"],
    resposta: 1, referencia: "Mateus 24:3"
  },
  {
    id: 60, categoria: "Arco de Tito", dificuldade: "difícil",
    pergunta: "Segundo Mateus 24:16, o que deviam fazer os que estivessem na Judeia quando vissem o sinal?",
    opcoes: ["Reunir-se em Jerusalém para proteção", "Fugir para as montanhas", "Ir ao templo e orar", "Buscar refúgio nas sinagogas"],
    resposta: 1, referencia: "Mateus 24:16"
  },
  {
    id: 61, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "Que tipo de evidência física o Arco de Tito fornece sobre a Bíblia?",
    opcoes: ["Prova de que o templo nunca foi destruído", "Evidência arqueológica confirmando a exatidão da profecia bíblica sobre a destruição do templo", "Prova de que Tito era cristão", "Evidência de que os judeus fugiram para Roma"],
    resposta: 1, referencia: "Arco de Tito"
  },
  {
    id: 62, categoria: "Arco de Tito", dificuldade: "fácil",
    pergunta: "O templo de Jerusalém destruído em 70 EC era conhecido como o templo de quem?",
    opcoes: ["Templo de Salomão", "Templo de Herodes", "Templo de Zorobabel", "Templo de Ezequias"],
    resposta: 1, referencia: "História — templo de Herodes"
  },
  {
    id: 63, categoria: "Arco de Tito", dificuldade: "difícil",
    pergunta: "A profecia de Jesus em Mateus 24:2 foi feita enquanto os discípulos admiravam o quê?",
    opcoes: ["As árvores do monte das Oliveiras", "As construções do templo — sua beleza e magnificência", "Os peregrinos entrando na cidade", "O pôr do sol sobre Jerusalém"],
    resposta: 1, referencia: "Mateus 24:1"
  },
  {
    id: 64, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "Em que sentido a destruição de Jerusalém em 70 EC mostra que as profecias bíblicas são confiáveis?",
    opcoes: ["Porque foi prevista por astrólogos também", "Porque foi cumprida em cada detalhe específico 37 anos depois — exatamente como Jesus disse", "Porque foi prevista há apenas 10 anos antes", "Porque os romanos eram seguidores da Bíblia"],
    resposta: 1, referencia: "Mateus 24:2; 70 EC"
  },
  {
    id: 65, categoria: "Arco de Tito", dificuldade: "difícil",
    pergunta: "Por que os romanos retiraram temporariamente o cerco de Jerusalém antes de destruí-la?",
    opcoes: ["Por causa de uma trégua negociada pelos judeus", "Isso possibilitou que os cristãos fugissem, cumprindo o aviso de Jesus", "Por causa de uma epidemia no exército romano", "Porque Nero ordenou uma pausa nas operações"],
    resposta: 1, referencia: "Lucas 21:20-22 — os cristãos fugiram para Pela"
  },
  {
    id: 66, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "Para que cidade os cristãos fugiram quando Jerusalém foi cercada em 70 EC?",
    opcoes: ["Antioquia", "Pela (Pella)", "Damasco", "Alexandria"],
    resposta: 1, referencia: "História cristã primitiva — fuga para Pela"
  },
  {
    id: 67, categoria: "Arco de Tito", dificuldade: "fácil",
    pergunta: "O que Tito ordenou ao tomar Jerusalém, segundo registros históricos?",
    opcoes: ["Preservar o templo como monumento", "Arrasar completamente a cidade e o santuário até ao solo", "Transformar o templo em templo romano", "Levar os judeus como escravos somente"],
    resposta: 1, referencia: "Mateus 24:2; Flávio Josefo"
  },
  {
    id: 68, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "Jesus disse em Lucas 19:44 que Jerusalém seria destruída por quê?",
    opcoes: ["Por causa dos pecados de Herodes", "Porque não reconheceu o tempo de ser inspecionada — não aceitou Jesus como Messias", "Por causa das guerras com os romanos", "Porque os sacerdotes haviam corrompido o templo"],
    resposta: 1, referencia: "Lucas 19:44"
  },
  {
    id: 69, categoria: "Arco de Tito", dificuldade: "difícil",
    pergunta: "Daniel 9:26 predisse que o Messias seria 'cortado' e depois o que aconteceria com a cidade?",
    opcoes: ["A cidade seria reconstruída imediatamente", "O povo de um príncipe que viesse destruiria a cidade e o santuário", "A cidade floresceria por mil anos", "Nada específico foi predito sobre a cidade"],
    resposta: 1, referencia: "Daniel 9:26"
  },
  {
    id: 70, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "Qual detalhe específico da profecia de Jesus foi cumprido quando os romanos ergueram a barricada?",
    opcoes: ["'Eles incendiarão seus portões'", "'Seus inimigos construirão ao redor de você uma barricada de estacas'", "'Eles removerão suas fundações'", "'Eles fecharão seus poços de água'"],
    resposta: 1, referencia: "Lucas 19:43"
  },
  {
    id: 71, categoria: "Arco de Tito", dificuldade: "fácil",
    pergunta: "Em que monte Jesus proferiu suas palavras sobre a destruição de Jerusalém e os sinais dos últimos dias?",
    opcoes: ["Monte Sinai", "Monte das Oliveiras", "Monte Carmelo", "Monte Sião"],
    resposta: 1, referencia: "Mateus 24:3"
  },
  {
    id: 72, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "Quais quatro discípulos perguntaram em particular a Jesus sobre o sinal de sua presença?",
    opcoes: ["Pedro, André, Filipe e Tomé", "Pedro, André, Tiago e João", "João, Tiago, Mateus e Lucas", "Pedro, João, Paulo e Barnabé"],
    resposta: 1, referencia: "Marcos 13:3, 4"
  },
  {
    id: 73, categoria: "Arco de Tito", dificuldade: "difícil",
    pergunta: "A destruição de Jerusalém em 70 EC marcou o fim de que época profética especial?",
    opcoes: ["O tempo dos Juízes", "O tempo designado das nações judaicas", "O sistema de adoração levítico / mosaico", "O período dos Macabeus"],
    resposta: 2, referencia: "Colossenses 2:14-17; Hebreus 10:1"
  },
  {
    id: 74, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "O que os romanos carregaram do templo de Jerusalém, conforme representado no Arco de Tito?",
    opcoes: ["O ouro e prata somente", "A menorá, as trombetas de prata e outros utensílios sagrados", "A Arca da Aliança", "Os rolos das Escrituras"],
    resposta: 1, referencia: "Arco de Tito — relevos históricos"
  },
  {
    id: 75, categoria: "Arco de Tito", dificuldade: "difícil",
    pergunta: "Segundo Mateus 24:21, que tribulação precederia os 'últimos dias', prefigurada pela destruição de 70 EC?",
    opcoes: ["'Uma tribulação ordinária como as anteriores'", "'Uma grande tribulação tal como não ocorreu desde o princípio do mundo até agora'", "'Uma tribulação de 42 meses'", "'Uma tribulação somente para Jerusalém'"],
    resposta: 1, referencia: "Mateus 24:21"
  },
  {
    id: 76, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "O Arco de Tito ainda existe hoje. Onde podemos vê-lo?",
    opcoes: ["No Museu Britânico em Londres", "Na Via Sacra em Roma, próximo ao Coliseu", "Em Jerusalém no Monte do Templo", "No Museu do Vaticano"],
    resposta: 1, referencia: "Arco de Tito — Roma, Via Sacra"
  },
  {
    id: 77, categoria: "Arco de Tito", dificuldade: "fácil",
    pergunta: "Jesus chorou ao ver Jerusalém pensando em sua destruição futura. Em qual evangelho isso é relatado?",
    opcoes: ["Mateus 21", "Lucas 19:41-44", "João 11", "Marcos 14"],
    resposta: 1, referencia: "Lucas 19:41-44"
  },
  {
    id: 78, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "A destruição de Jerusalém prova que Jesus era o quê?",
    opcoes: ["Um adivinho de sorte", "Um profeta enviado por Deus — suas palavras se cumpriram com precisão notável", "Um líder político astuto", "Um historiador bem informado"],
    resposta: 1, referencia: "Mateus 24:2; cumprimento em 70 EC"
  },
  {
    id: 79, categoria: "Arco de Tito", dificuldade: "difícil",
    pergunta: "O texto de Mateus 24:34 diz que 'esta geração de modo algum passará'. A qual geração Jesus se referia?",
    opcoes: ["Somente à geração de 33 EC que viu a destruição de Jerusalém", "À geração que veria os sinais compostos do fim — aplicação maior em nossos dias", "À geração dos apóstolos que viveriam até 70 EC", "À geração de Noé"],
    resposta: 1, referencia: "Mateus 24:34"
  },
  {
    id: 80, categoria: "Arco de Tito", dificuldade: "médio",
    pergunta: "Quantos judeus, segundo Flávio Josefo, morreram durante o cerco e destruição de Jerusalém em 70 EC?",
    opcoes: ["Cerca de 50 mil", "Cerca de 500 mil", "Cerca de 1,1 milhão", "Cerca de 5 milhões"],
    resposta: 2, referencia: "Flávio Josefo — Guerra dos Judeus 6.9.3"
  }
];

if (typeof module \!== 'undefined') module.exports = { CARTAS_TITO };
