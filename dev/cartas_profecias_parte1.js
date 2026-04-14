// CARTAS DE PROFECIA — PARTE 1: Gênesis 3:15 (cartas 1–40)
// Desafio Bíblico do Pingão

const CARTAS_GENESIS = [
  {
    id: 1, categoria: "Gênesis 3:15", dificuldade: "fácil",
    pergunta: "Em Gênesis 3:15, Jeová colocou inimizade entre quem e quem?",
    opcoes: ["Adão e Satanás", "A serpente e a mulher", "Caim e Abel", "Os anjos e os humanos"],
    resposta: 1, referencia: "Gênesis 3:15"
  },
  {
    id: 2, categoria: "Gênesis 3:15", dificuldade: "fácil",
    pergunta: "Quem é identificado como 'a serpente antiga' em Gênesis 3?",
    opcoes: ["Um réptil comum do jardim", "Satanás o Diabo", "Um anjo caído sem nome", "O espírito maligno Belzebul"],
    resposta: 1, referencia: "Gênesis 3:15; Apocalipse 12:9"
  },
  {
    id: 3, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Na profecia de Gênesis 3:15, quem é 'a mulher' mencionada?",
    opcoes: ["Eva, a primeira mulher", "A organização celestial de Jeová", "Maria, mãe de Jesus", "A congregação cristã na terra"],
    resposta: 1, referencia: "Gênesis 3:15; Apocalipse 12:1, 2"
  },
  {
    id: 4, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Qual é o descendente principal da 'mulher' na profecia de Gênesis 3:15?",
    opcoes: ["Abraão", "Moisés", "Jesus Cristo", "O profeta Elias"],
    resposta: 2, referencia: "Gênesis 3:15; Gálatas 3:16"
  },
  {
    id: 5, categoria: "Gênesis 3:15", dificuldade: "difícil",
    pergunta: "Quem forma a parte secundária do 'descendente da mulher' em Gênesis 3:15?",
    opcoes: ["Os 12 apóstolos", "Os 144.000 ungidos", "Todos os cristãos fiéis", "Os anjos santos"],
    resposta: 1, referencia: "Gênesis 3:15; Apocalipse 14:1"
  },
  {
    id: 6, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "O que significa 'esmagar a cabeça' da serpente em Gênesis 3:15?",
    opcoes: ["Ferir levemente Satanás", "Destruição total e permanente de Satanás", "Prender Satanás por mil anos", "Expulsar Satanás do céu"],
    resposta: 1, referencia: "Gênesis 3:15; Romanos 16:20"
  },
  {
    id: 7, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "O que representa 'pisar no calcanhar' do descendente em Gênesis 3:15?",
    opcoes: ["Uma ferida fatal e permanente", "Uma ferida temporária — a morte de Jesus que foi revertida na ressurreição", "Uma derrota total", "O sofrimento dos cristãos"],
    resposta: 1, referencia: "Gênesis 3:15; Atos 2:31, 32"
  },
  {
    id: 8, categoria: "Gênesis 3:15", dificuldade: "fácil",
    pergunta: "Em que livro da Bíblia se encontra a profecia sobre a 'semente da mulher' e a 'semente da serpente'?",
    opcoes: ["Êxodo", "Gênesis", "Apocalipse", "Isaías"],
    resposta: 1, referencia: "Gênesis 3:15"
  },
  {
    id: 9, categoria: "Gênesis 3:15", dificuldade: "difícil",
    pergunta: "Qual livro do Novo Testamento identifica claramente Satanás como 'a serpente antiga'?",
    opcoes: ["João 3", "Romanos 8", "Apocalipse 12:9", "Hebreus 2"],
    resposta: 2, referencia: "Apocalipse 12:9"
  },
  {
    id: 10, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Quem compõe o 'descendente da serpente' mencionado em Gênesis 3:15?",
    opcoes: ["Répteis venenosos", "Demônios e humanos que seguem os padrões de Satanás", "Os governantes do Egito antigo", "Somente os fariseus e sacerdotes"],
    resposta: 1, referencia: "Gênesis 3:15; João 8:44"
  },
  {
    id: 11, categoria: "Gênesis 3:15", dificuldade: "fácil",
    pergunta: "A profecia de Gênesis 3:15 foi dada a quem por Jeová?",
    opcoes: ["A Adão", "À serpente", "A Eva", "Ao anjo guardião do jardim"],
    resposta: 1, referencia: "Gênesis 3:14, 15"
  },
  {
    id: 12, categoria: "Gênesis 3:15", dificuldade: "difícil",
    pergunta: "Por que Gênesis 3:15 é considerada a profecia mais importante de toda a Bíblia?",
    opcoes: ["Porque é a mais antiga das profecias escritas", "Porque é a chave para entender toda a Bíblia e os acontecimentos presentes", "Porque menciona todos os nomes dos profetas", "Porque contém a palavra 'Jeová' mais vezes"],
    resposta: 1, referencia: "Gênesis 3:15"
  },
  {
    id: 13, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Em que ano Jesus foi ungido com espírito santo, tornando-se o principal 'descendente da mulher'?",
    opcoes: ["29 EC", "33 EC", "1 EC", "70 EC"],
    resposta: 0, referencia: "Lucas 3:21, 22; Gênesis 3:15"
  },
  {
    id: 14, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Qual texto de Romanos associa o esmagamento de Satanás com os cristãos fiéis?",
    opcoes: ["Romanos 5:12", "Romanos 8:38", "Romanos 16:20", "Romanos 3:23"],
    resposta: 2, referencia: "Romanos 16:20"
  },
  {
    id: 15, categoria: "Gênesis 3:15", dificuldade: "difícil",
    pergunta: "Qual é a 'inimizade' colocada por Jeová segundo Gênesis 3:15?",
    opcoes: ["Ódio entre animais e humanos", "Hostilidade ativa entre os servos de Deus e os agentes de Satanás", "Guerra entre nações", "Conflito entre anjos bons e maus"],
    resposta: 1, referencia: "Gênesis 3:15"
  },
  {
    id: 16, categoria: "Gênesis 3:15", dificuldade: "fácil",
    pergunta: "Onde Jeová pronunciou a profecia de Gênesis 3:15?",
    opcoes: ["No monte Sinai", "No jardim do Éden", "Em Jerusalém", "No tabernáculo"],
    resposta: 1, referencia: "Gênesis 3:1, 15"
  },
  {
    id: 17, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Que livro do Novo Testamento descreve a 'mulher' celestial dando à luz um filho homem?",
    opcoes: ["Lucas 1", "Gálatas 4", "Apocalipse 12", "João 19"],
    resposta: 2, referencia: "Apocalipse 12:1-5"
  },
  {
    id: 18, categoria: "Gênesis 3:15", dificuldade: "difícil",
    pergunta: "Jesus chamou os fariseus de filhos de quem, conectando-os ao 'descendente da serpente'?",
    opcoes: ["Filhos de Abraão", "Filhos do Diabo", "Filhos de Adão", "Filhos da lei"],
    resposta: 1, referencia: "João 8:44"
  },
  {
    id: 19, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Quantos anos antes do nascimento de Jesus Gênesis 3:15 foi pronunciada?",
    opcoes: ["Cerca de 1.000 anos", "Cerca de 2.000 anos", "Cerca de 4.000 anos", "Cerca de 500 anos"],
    resposta: 2, referencia: "Gênesis 3:15"
  },
  {
    id: 20, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Qual texto de Gálatas confirma que Jesus é o 'descendente' prometido em Gênesis?",
    opcoes: ["Gálatas 1:8", "Gálatas 3:16", "Gálatas 5:22", "Gálatas 2:20"],
    resposta: 1, referencia: "Gálatas 3:16"
  },
  {
    id: 21, categoria: "Gênesis 3:15", dificuldade: "fácil",
    pergunta: "Qual foi o instrumento que Satanás usou para enganar Eva no jardim do Éden?",
    opcoes: ["Uma maçã falante", "Uma serpente", "Um anjo disfarçado", "Uma visão enganosa"],
    resposta: 1, referencia: "Gênesis 3:1-5"
  },
  {
    id: 22, categoria: "Gênesis 3:15", dificuldade: "difícil",
    pergunta: "Segundo a compreensão bíblica, quando Satanás 'pisou no calcanhar' de Jesus?",
    opcoes: ["Quando Satanás tentou Jesus no deserto", "Quando Jesus morreu na estaca de suplício", "Quando Jesus foi traído por Judas", "Quando Jesus foi tentado por Pedro"],
    resposta: 1, referencia: "Gênesis 3:15; João 19:30"
  },
  {
    id: 23, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Em Apocalipse 12, o dragão representa quem?",
    opcoes: ["O Império Romano", "Satanás o Diabo", "O rei da Babilônia", "A besta do mar"],
    resposta: 1, referencia: "Apocalipse 12:9"
  },
  {
    id: 24, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "A 'mulher' de Apocalipse 12 está vestida com o quê?",
    opcoes: ["Roupas brancas de linho", "O sol, com a lua debaixo dos pés e uma coroa de 12 estrelas", "Ouro e pedras preciosas", "Uma veste de sacerdote"],
    resposta: 1, referencia: "Apocalipse 12:1"
  },
  {
    id: 25, categoria: "Gênesis 3:15", dificuldade: "difícil",
    pergunta: "O que aconteceu com Satanás após Jesus ser ressuscitado e exaltado ao céu?",
    opcoes: ["Satanás foi imediatamente destruído", "Satanás foi lançado para a terra junto com seus demônios", "Satanás foi preso no abismo por 1.000 anos", "Satanás perdeu seus poderes sobre os humanos"],
    resposta: 1, referencia: "Apocalipse 12:9, 10"
  },
  {
    id: 26, categoria: "Gênesis 3:15", dificuldade: "fácil",
    pergunta: "O texto de Gênesis 3:15 faz parte de qual seção da Bíblia?",
    opcoes: ["Os Profetas", "A Lei — Pentateuco", "Os Salmos", "As Epístolas"],
    resposta: 1, referencia: "Gênesis 3:15"
  },
  {
    id: 27, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Quem foi o primeiro humano a ouvir a profecia de Gênesis 3:15?",
    opcoes: ["Noé", "Adão e Eva", "Abraão", "Moisés"],
    resposta: 1, referencia: "Gênesis 3:14-19"
  },
  {
    id: 28, categoria: "Gênesis 3:15", dificuldade: "difícil",
    pergunta: "Qual é a relação entre Gênesis 3:15 e o livro de Apocalipse?",
    opcoes: ["Não há relação direta entre eles", "Apocalipse revela o cumprimento final da profecia de Gênesis 3:15", "Apocalipse contradiz Gênesis 3:15", "Apocalipse apenas repete as palavras de Gênesis 3:15"],
    resposta: 1, referencia: "Gênesis 3:15; Apocalipse 20:10"
  },
  {
    id: 29, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Qual será o cumprimento final da profecia do 'esmagamento da cabeça' da serpente?",
    opcoes: ["A morte de Jesus na estaca", "A destruição eterna de Satanás no Armagedom", "A expulsão de Satanás do céu em 1914", "A prisão de Satanás por mil anos"],
    resposta: 1, referencia: "Gênesis 3:15; Apocalipse 20:10"
  },
  {
    id: 30, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Em que sentido Gênesis 3:15 é a 'chave' para entender a Bíblia inteira?",
    opcoes: ["Porque é o versículo mais longo da Bíblia", "Porque introduz o tema central do propósito de Deus: destruir Satanás e livrar a humanidade", "Porque contém todas as leis de Deus", "Porque é citada em todos os livros da Bíblia"],
    resposta: 1, referencia: "Gênesis 3:15"
  },
  {
    id: 31, categoria: "Gênesis 3:15", dificuldade: "fácil",
    pergunta: "Quantas partes principais tem a profecia de Gênesis 3:15?",
    opcoes: ["Uma parte", "Duas partes — o descendente da mulher e o descendente da serpente", "Três partes", "Quatro partes"],
    resposta: 1, referencia: "Gênesis 3:15"
  },
  {
    id: 32, categoria: "Gênesis 3:15", dificuldade: "difícil",
    pergunta: "Quando Satanás foi expulso do céu, segundo Apocalipse 12:10, o que foi proclamado?",
    opcoes: ["O fim dos últimos dias", "A salvação, o poder e o Reino do nosso Deus", "A destruição da besta selvagem", "O começo do milênio"],
    resposta: 1, referencia: "Apocalipse 12:10"
  },
  {
    id: 33, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "A profecia de Gênesis 3:15 foi dada antes ou depois da queda de Adão e Eva?",
    opcoes: ["Antes da queda", "Logo depois da queda, no próprio jardim", "Muito tempo depois da queda", "Na época de Noé"],
    resposta: 1, referencia: "Gênesis 3:6, 14, 15"
  },
  {
    id: 34, categoria: "Gênesis 3:15", dificuldade: "difícil",
    pergunta: "O que o texto de Romanos 16:20 promete com base em Gênesis 3:15?",
    opcoes: ["Que os cristãos nunca sofrerão", "Que o Deus da paz esmagará Satanás debaixo dos pés dos cristãos em breve", "Que a paz será estabelecida entre todas as nações", "Que os cristãos reinarão sobre os anjos"],
    resposta: 1, referencia: "Romanos 16:20"
  },
  {
    id: 35, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Por que Jeová disse à serpente que a mulher teria 'inimizade' com ela?",
    opcoes: ["Porque Eva tinha medo de cobras", "Porque Jeová estabeleceu hostilidade espiritual ativa entre seus servos e os agentes de Satanás", "Porque todas as mulheres odeiam serpentes", "Porque a serpente picou Eva"],
    resposta: 1, referencia: "Gênesis 3:15"
  },
  {
    id: 36, categoria: "Gênesis 3:15", dificuldade: "fácil",
    pergunta: "O que Jeová disse que aconteceria com a 'cabeça' da serpente?",
    opcoes: ["Seria ferida levemente", "Seria esmagada", "Seria cortada", "Permaneceria intacta"],
    resposta: 1, referencia: "Gênesis 3:15"
  },
  {
    id: 37, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Qual parte do descendente a serpente pisaria, segundo Gênesis 3:15?",
    opcoes: ["A cabeça", "O calcanhar", "O coração", "Os pés"],
    resposta: 1, referencia: "Gênesis 3:15"
  },
  {
    id: 38, categoria: "Gênesis 3:15", dificuldade: "difícil",
    pergunta: "Qual profeta do século VIII AEC identificou que o Messias seria de Belém, relacionando-se ao tema da 'semente' prometida?",
    opcoes: ["Isaías", "Jeremias", "Miqueias", "Amós"],
    resposta: 2, referencia: "Miqueias 5:2; Gênesis 3:15"
  },
  {
    id: 39, categoria: "Gênesis 3:15", dificuldade: "médio",
    pergunta: "Além de Jesus, quem mais compartilha do papel de 'descendente da mulher' em sentido secundário?",
    opcoes: ["Os apóstolos originais somente", "Os 144.000 que reinarão com Cristo no céu", "Todos os cristãos batizados", "Os profetas do Antigo Testamento"],
    resposta: 1, referencia: "Gênesis 3:15; Apocalipse 14:1-3"
  },
  {
    id: 40, categoria: "Gênesis 3:15", dificuldade: "difícil",
    pergunta: "A guerra em Apocalipse 12 entre Miguel e o dragão tem que relação com Gênesis 3:15?",
    opcoes: ["Nenhuma — são eventos completamente diferentes", "É o cumprimento parcial — Satanás sendo expulso do céu em 1914, início do esmagamento", "É o cumprimento total e final da profecia", "É apenas uma visão simbólica sem cumprimento literal"],
    resposta: 1, referencia: "Apocalipse 12:7-9; Gênesis 3:15"
  }
];

if (typeof module \!== 'undefined') module.exports = { CARTAS_GENESIS };
