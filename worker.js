// ============================================================
//  Show Quiz — Cloudflare Worker + Durable Objects
//  Desafio Bíblico do Pingão — formato Show do Milhão
// ============================================================

const PERGUNTAS = [
  // ── PREGAÇÃO ─────────────────────────────────────────────
  {
    categoria:'Pregação',
    pergunta:'O que significa a palavra grega "evangelho" (euangelion)?',
    opcoes:[{letra:'A',texto:'Boas novas'},{letra:'B',texto:'Boa vontade'},{letra:'C',texto:'Bom ensinamento'},{letra:'D',texto:'Boas obras'}],
    respostaCorreta:'A'
  },
  {
    categoria:'Pregação',
    pergunta:'Quantas pessoas foram batizadas após o sermão de Pedro no dia de Pentecostes?',
    opcoes:[{letra:'A',texto:'300'},{letra:'B',texto:'500'},{letra:'C',texto:'3.000'},{letra:'D',texto:'12.000'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Pregação',
    pergunta:'Segundo Mateus 28:19, Jesus ordenou que seus discípulos fizessem o quê?',
    opcoes:[{letra:'A',texto:'Orassem sem cessar'},{letra:'B',texto:'Construíssem sinagogas'},{letra:'C',texto:'Vivessem separados do mundo'},{letra:'D',texto:'Fizessem discípulos de todas as nações'}],
    respostaCorreta:'D'
  },
  {
    categoria:'Pregação',
    pergunta:'Jesus comparou seus discípulos a quais dois elementos no Sermão do Monte?',
    opcoes:[{letra:'A',texto:'Fogo e vento'},{letra:'B',texto:'Sal e luz'},{letra:'C',texto:'Chuva e sol'},{letra:'D',texto:'Água e pedra'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Pregação',
    pergunta:'Quem disse: "Ai de mim se não pregar o evangelho!"?',
    opcoes:[{letra:'A',texto:'Pedro'},{letra:'B',texto:'João'},{letra:'C',texto:'Paulo'},{letra:'D',texto:'Tiago'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Pregação',
    pergunta:'Segundo Mateus 24:14, o fim virá depois que as boas novas forem pregadas...',
    opcoes:[{letra:'A',texto:'Em Jerusalém'},{letra:'B',texto:'Em toda a terra habitada'},{letra:'C',texto:'Entre os judeus'},{letra:'D',texto:'Por 144.000 pregadores'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Pregação',
    pergunta:'Na parábola do semeador, a semente em boa terra representa quem?',
    opcoes:[{letra:'A',texto:'Os líderes religiosos'},{letra:'B',texto:'Os que ouvem, entendem e produzem fruto'},{letra:'C',texto:'Os que rejeitam a mensagem'},{letra:'D',texto:'Os missionários famosos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Pregação',
    pergunta:'O que os discípulos deveriam sacudir ao sair de uma cidade que os rejeitasse?',
    opcoes:[{letra:'A',texto:'Suas vestes'},{letra:'B',texto:'Seus cajados'},{letra:'C',texto:'O pó dos pés'},{letra:'D',texto:'Suas bolsas'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Pregação',
    pergunta:'Jesus chamou Simão e André para serem "pescadores de..." o quê?',
    opcoes:[{letra:'A',texto:'Riquezas'},{letra:'B',texto:'Homens'},{letra:'C',texto:'Almas perdidas'},{letra:'D',texto:'Nações'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Pregação',
    pergunta:'Segundo Atos 5:42, onde os apóstolos continuavam ensinando e pregando?',
    opcoes:[{letra:'A',texto:'Apenas nas sinagogas'},{letra:'B',texto:'Somente no templo'},{letra:'C',texto:'No templo e de casa em casa'},{letra:'D',texto:'Em cavernas e desertos'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Pregação',
    pergunta:'Qual sentimento Jesus teve ao ver as multidões, segundo Mateus 9:36?',
    opcoes:[{letra:'A',texto:'Medo'},{letra:'B',texto:'Compaixão'},{letra:'C',texto:'Impaciência'},{letra:'D',texto:'Admiração'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Pregação',
    pergunta:'Segundo Lucas 15, qual parábola mostra a alegria de Deus quando um pecador se arrepende?',
    opcoes:[{letra:'A',texto:'O semeador'},{letra:'B',texto:'As dez virgens'},{letra:'C',texto:'O filho pródigo'},{letra:'D',texto:'O rico e Lázaro'}],
    respostaCorreta:'C'
  },

  // ── PERSONAGENS ──────────────────────────────────────────
  {
    categoria:'Personagens',
    pergunta:'Qual foi o primeiro homicida registrado na Bíblia?',
    opcoes:[{letra:'A',texto:'Adão'},{letra:'B',texto:'Caim'},{letra:'C',texto:'Lameque'},{letra:'D',texto:'Esaú'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Personagens',
    pergunta:'O que Deus pediu a Abraão como prova suprema de fé?',
    opcoes:[{letra:'A',texto:'Abandonar toda sua riqueza'},{letra:'B',texto:'Viver no deserto por 40 anos'},{letra:'C',texto:'Sacrificar seu filho Isaque'},{letra:'D',texto:'Circuncidar toda a sua família'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Personagens',
    pergunta:'Qual cargo Moisés exercia no deserto quando Deus o chamou pela sarça ardente?',
    opcoes:[{letra:'A',texto:'Escriba'},{letra:'B',texto:'Sacerdote'},{letra:'C',texto:'Pastor de ovelhas'},{letra:'D',texto:'Comerciante'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Personagens',
    pergunta:'Com qual arma simples Davi derrotou o gigante Golias?',
    opcoes:[{letra:'A',texto:'Espada curta'},{letra:'B',texto:'Lança leve'},{letra:'C',texto:'Arco e flecha'},{letra:'D',texto:'Funda e pedra'}],
    respostaCorreta:'D'
  },
  {
    categoria:'Personagens',
    pergunta:'Qual profeta confrontou os 450 profetas de Baal no monte Carmelo?',
    opcoes:[{letra:'A',texto:'Isaías'},{letra:'B',texto:'Elias'},{letra:'C',texto:'Eliseu'},{letra:'D',texto:'Amós'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Personagens',
    pergunta:'Quem foi o rei de Israel que pediu sabedoria a Deus em vez de pedir riquezas?',
    opcoes:[{letra:'A',texto:'Davi'},{letra:'B',texto:'Josias'},{letra:'C',texto:'Salomão'},{letra:'D',texto:'Jeroboão'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Personagens',
    pergunta:'Qual apóstolo negou conhecer Jesus três vezes antes do galo cantar?',
    opcoes:[{letra:'A',texto:'João'},{letra:'B',texto:'Tomé'},{letra:'C',texto:'André'},{letra:'D',texto:'Pedro'}],
    respostaCorreta:'D'
  },
  {
    categoria:'Personagens',
    pergunta:'Em qual reino Daniel foi exilado e interpretou sonhos do rei?',
    opcoes:[{letra:'A',texto:'Egito'},{letra:'B',texto:'Babilônia'},{letra:'C',texto:'Assíria'},{letra:'D',texto:'Grécia'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Personagens',
    pergunta:'Quem encontrou o bebê Moisés numa cesta no rio Nilo?',
    opcoes:[{letra:'A',texto:'A esposa de Arão'},{letra:'B',texto:'A filha do faraó'},{letra:'C',texto:'Uma sacerdotisa'},{letra:'D',texto:'A irmã de Moisés'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Personagens',
    pergunta:'Rute, a moabita fiel, era nora de quem?',
    opcoes:[{letra:'A',texto:'Débora'},{letra:'B',texto:'Ana'},{letra:'C',texto:'Noemi'},{letra:'D',texto:'Raque'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Personagens',
    pergunta:'Qual foi o alimento de João Batista enquanto estava no deserto?',
    opcoes:[{letra:'A',texto:'Pão e mel'},{letra:'B',texto:'Gafanhotos e mel silvestre'},{letra:'C',texto:'Maná e água'},{letra:'D',texto:'Frutos e raízes'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Personagens',
    pergunta:'O que José interpretou no sonho do faraó com sete vacas gordas e sete magras?',
    opcoes:[{letra:'A',texto:'Uma guerra próxima'},{letra:'B',texto:'Bênçãos e maldições do povo'},{letra:'C',texto:'Sete anos de fartura seguidos de sete de fome'},{letra:'D',texto:'A chegada de um rei poderoso'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Personagens',
    pergunta:'Quantos filhos tinha o patriarca Jacó no total?',
    opcoes:[{letra:'A',texto:'10'},{letra:'B',texto:'11'},{letra:'C',texto:'12'},{letra:'D',texto:'14'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Personagens',
    pergunta:'Quem traiu Sansão revelando o segredo da sua força sobrenatural?',
    opcoes:[{letra:'A',texto:'Débora'},{letra:'B',texto:'Dalila'},{letra:'C',texto:'Rute'},{letra:'D',texto:'Bate-Seba'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Personagens',
    pergunta:'Qual profeta confrontou o rei Davi pelo seu pecado com Bate-Seba?',
    opcoes:[{letra:'A',texto:'Elias'},{letra:'B',texto:'Isaías'},{letra:'C',texto:'Natã'},{letra:'D',texto:'Jeremias'}],
    respostaCorreta:'C'
  },

  // ── PROFECIAS ─────────────────────────────────────────────
  {
    categoria:'Profecias',
    pergunta:'Segundo Salmo 37:29, quem herdará a terra e viverá para sempre nela?',
    opcoes:[{letra:'A',texto:'Os pobres de espírito'},{letra:'B',texto:'Os justos'},{letra:'C',texto:'Os sacerdotes'},{letra:'D',texto:'Os profetas'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias',
    pergunta:'Segundo João 5:28,29, o que acontecerá com aqueles que estão nos túmulos?',
    opcoes:[{letra:'A',texto:'Subirão ao céu imediatamente'},{letra:'B',texto:'Serão transformados em espíritos'},{letra:'C',texto:'Ouvirão a voz de Jesus e ressuscitarão'},{letra:'D',texto:'Permanecerão dormindo eternamente'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias',
    pergunta:'Em qual passagem bíblica Deus promete enxugar toda lágrima dos olhos humanos?',
    opcoes:[{letra:'A',texto:'João 3:16'},{letra:'B',texto:'Salmo 91'},{letra:'C',texto:'Apocalipse 21:4'},{letra:'D',texto:'Romanos 8:18'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias',
    pergunta:'Segundo Isaías 2:4, as nações transformarão suas espadas em...',
    opcoes:[{letra:'A',texto:'Escudos de proteção'},{letra:'B',texto:'Monumentos de paz'},{letra:'C',texto:'Arados'},{letra:'D',texto:'Ofertas ao templo'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias',
    pergunta:'Segundo Daniel 2:44, o Reino de Deus será estabelecido e...',
    opcoes:[{letra:'A',texto:'Durará 1.000 anos'},{letra:'B',texto:'Nunca será destruído'},{letra:'C',texto:'Será entregue aos anjos'},{letra:'D',texto:'Transformará os governos em igrejas'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias',
    pergunta:'Quantos são os selados das 12 tribos de Israel, segundo Apocalipse 7?',
    opcoes:[{letra:'A',texto:'12.000'},{letra:'B',texto:'24.000'},{letra:'C',texto:'72.000'},{letra:'D',texto:'144.000'}],
    respostaCorreta:'D'
  },
  {
    categoria:'Profecias',
    pergunta:'Qual é o nome da grande batalha final mencionada em Apocalipse 16:16?',
    opcoes:[{letra:'A',texto:'Monte Sião'},{letra:'B',texto:'Armagedom'},{letra:'C',texto:'Vale de Josafá'},{letra:'D',texto:'Monte Carmelo'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias',
    pergunta:'Segundo Isaías 65:21,22, o que os justos farão na nova terra?',
    opcoes:[{letra:'A',texto:'Adorarão continuamente no templo'},{letra:'B',texto:'Construirão casas e plantarão vinhedos'},{letra:'C',texto:'Viverão em cidades de ouro'},{letra:'D',texto:'Servirão como sacerdotes eternos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias',
    pergunta:'Segundo Atos 24:15, qual esperança Paulo mencionou que o movia a pregar?',
    opcoes:[{letra:'A',texto:'Que os santos subirão ao céu'},{letra:'B',texto:'A ressurreição dos justos e dos injustos'},{letra:'C',texto:'A vinda do espírito sobre todos'},{letra:'D',texto:'A destruição do mal'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias',
    pergunta:'O que Sofonias 3:9 profetiza que Deus dará aos povos?',
    opcoes:[{letra:'A',texto:'Um novo mandamento'},{letra:'B',texto:'Uma língua universal inventada pelo homem'},{letra:'C',texto:'Lábios puros para adorá-lo com uma só voz'},{letra:'D',texto:'Sabedoria para todos os sábios'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias',
    pergunta:'Segundo Isaías 33:24, o que não existirá entre os habitantes na nova terra?',
    opcoes:[{letra:'A',texto:'Guerra e conflito'},{letra:'B',texto:'Pobreza e fome'},{letra:'C',texto:'Doença'},{letra:'D',texto:'Tristeza e choro'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias',
    pergunta:'A profecia de Miquéias 4:3 diz que as nações não aprenderão mais...',
    opcoes:[{letra:'A',texto:'Práticas pagãs'},{letra:'B',texto:'Guerra'},{letra:'C',texto:'Idolatria'},{letra:'D',texto:'Engano'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias',
    pergunta:'Segundo Salmo 72:16, o que abundará na terra quando o Reino de Deus reinar?',
    opcoes:[{letra:'A',texto:'Ouro e prata'},{letra:'B',texto:'Trigo em abundância'},{letra:'C',texto:'Templos e altares'},{letra:'D',texto:'Guerreiros e exércitos'}],
    respostaCorreta:'B'
  },
,
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Em Gênesis 3:15, Jeová colocou inimizade entre quem e quem?',
    opcoes:[{letra:'A',texto:'Adão e Satanás'}, {letra:'B',texto:'A serpente e a mulher'}, {letra:'C',texto:'Caim e Abel'}, {letra:'D',texto:'Os anjos e os humanos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Quem é identificado como \'a serpente antiga\' em Gênesis 3?',
    opcoes:[{letra:'A',texto:'Um réptil comum do jardim'}, {letra:'B',texto:'Satanás o Diabo'}, {letra:'C',texto:'Um anjo caído sem nome'}, {letra:'D',texto:'O espírito maligno Belzebul'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Na profecia de Gênesis 3:15, quem é \'a mulher\' mencionada?',
    opcoes:[{letra:'A',texto:'Eva, a primeira mulher'}, {letra:'B',texto:'A organização celestial de Jeová'}, {letra:'C',texto:'Maria, mãe de Jesus'}, {letra:'D',texto:'A congregação cristã na terra'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Qual é o descendente principal da \'mulher\' na profecia de Gênesis 3:15?',
    opcoes:[{letra:'A',texto:'Abraão'}, {letra:'B',texto:'Moisés'}, {letra:'C',texto:'Jesus Cristo'}, {letra:'D',texto:'O profeta Elias'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Quem forma a parte secundária do \'descendente da mulher\' em Gênesis 3:15?',
    opcoes:[{letra:'A',texto:'Os 12 apóstolos'}, {letra:'B',texto:'Os 144.000 ungidos'}, {letra:'C',texto:'Todos os cristãos fiéis'}, {letra:'D',texto:'Os anjos santos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'O que significa \'esmagar a cabeça\' da serpente em Gênesis 3:15?',
    opcoes:[{letra:'A',texto:'Ferir levemente Satanás'}, {letra:'B',texto:'Destruição total e permanente de Satanás'}, {letra:'C',texto:'Prender Satanás por mil anos'}, {letra:'D',texto:'Expulsar Satanás do céu'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'O que representa \'pisar no calcanhar\' do descendente em Gênesis 3:15?',
    opcoes:[{letra:'A',texto:'Uma ferida fatal e permanente'}, {letra:'B',texto:'Uma ferida temporária — a morte de Jesus que foi revertida na ressurreição'}, {letra:'C',texto:'Uma derrota total'}, {letra:'D',texto:'O sofrimento dos cristãos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Em que livro da Bíblia se encontra a profecia sobre a \'semente da mulher\' e a \'semente da serpente\'?',
    opcoes:[{letra:'A',texto:'Êxodo'}, {letra:'B',texto:'Gênesis'}, {letra:'C',texto:'Apocalipse'}, {letra:'D',texto:'Isaías'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Qual livro do Novo Testamento identifica claramente Satanás como \'a serpente antiga\'?',
    opcoes:[{letra:'A',texto:'João 3'}, {letra:'B',texto:'Romanos 8'}, {letra:'C',texto:'Apocalipse 12:9'}, {letra:'D',texto:'Hebreus 2'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Quem compõe o \'descendente da serpente\' mencionado em Gênesis 3:15?',
    opcoes:[{letra:'A',texto:'Répteis venenosos'}, {letra:'B',texto:'Demônios e humanos que seguem os padrões de Satanás'}, {letra:'C',texto:'Os governantes do Egito antigo'}, {letra:'D',texto:'Somente os fariseus e sacerdotes'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'A profecia de Gênesis 3:15 foi dada a quem por Jeová?',
    opcoes:[{letra:'A',texto:'A Adão'}, {letra:'B',texto:'À serpente'}, {letra:'C',texto:'A Eva'}, {letra:'D',texto:'Ao anjo guardião do jardim'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Por que Gênesis 3:15 é considerada a profecia mais importante de toda a Bíblia?',
    opcoes:[{letra:'A',texto:'Porque é a mais antiga das profecias escritas'}, {letra:'B',texto:'Porque é a chave para entender toda a Bíblia e os acontecimentos presentes'}, {letra:'C',texto:'Porque menciona todos os nomes dos profetas'}, {letra:'D',texto:'Porque contém a palavra \'Jeová\' mais vezes'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Em que ano Jesus foi ungido com espírito santo, tornando-se o principal \'descendente da mulher\'?',
    opcoes:[{letra:'A',texto:'29 EC'}, {letra:'B',texto:'33 EC'}, {letra:'C',texto:'1 EC'}, {letra:'D',texto:'70 EC'}],
    respostaCorreta:'A'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Qual texto de Romanos associa o esmagamento de Satanás com os cristãos fiéis?',
    opcoes:[{letra:'A',texto:'Romanos 5:12'}, {letra:'B',texto:'Romanos 8:38'}, {letra:'C',texto:'Romanos 16:20'}, {letra:'D',texto:'Romanos 3:23'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Qual é a \'inimizade\' colocada por Jeová segundo Gênesis 3:15?',
    opcoes:[{letra:'A',texto:'Ódio entre animais e humanos'}, {letra:'B',texto:'Hostilidade ativa entre os servos de Deus e os agentes de Satanás'}, {letra:'C',texto:'Guerra entre nações'}, {letra:'D',texto:'Conflito entre anjos bons e maus'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Onde Jeová pronunciou a profecia de Gênesis 3:15?',
    opcoes:[{letra:'A',texto:'No monte Sinai'}, {letra:'B',texto:'No jardim do Éden'}, {letra:'C',texto:'Em Jerusalém'}, {letra:'D',texto:'No tabernáculo'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Que livro do Novo Testamento descreve a \'mulher\' celestial dando à luz um filho homem?',
    opcoes:[{letra:'A',texto:'Lucas 1'}, {letra:'B',texto:'Gálatas 4'}, {letra:'C',texto:'Apocalipse 12'}, {letra:'D',texto:'João 19'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Jesus chamou os fariseus de filhos de quem, conectando-os ao \'descendente da serpente\'?',
    opcoes:[{letra:'A',texto:'Filhos de Abraão'}, {letra:'B',texto:'Filhos do Diabo'}, {letra:'C',texto:'Filhos de Adão'}, {letra:'D',texto:'Filhos da lei'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Quantos anos antes do nascimento de Jesus Gênesis 3:15 foi pronunciada?',
    opcoes:[{letra:'A',texto:'Cerca de 1.000 anos'}, {letra:'B',texto:'Cerca de 2.000 anos'}, {letra:'C',texto:'Cerca de 4.000 anos'}, {letra:'D',texto:'Cerca de 500 anos'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Qual texto de Gálatas confirma que Jesus é o \'descendente\' prometido em Gênesis?',
    opcoes:[{letra:'A',texto:'Gálatas 1:8'}, {letra:'B',texto:'Gálatas 3:16'}, {letra:'C',texto:'Gálatas 5:22'}, {letra:'D',texto:'Gálatas 2:20'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Qual foi o instrumento que Satanás usou para enganar Eva no jardim do Éden?',
    opcoes:[{letra:'A',texto:'Uma maçã falante'}, {letra:'B',texto:'Uma serpente'}, {letra:'C',texto:'Um anjo disfarçado'}, {letra:'D',texto:'Uma visão enganosa'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Segundo a compreensão bíblica, quando Satanás \'pisou no calcanhar\' de Jesus?',
    opcoes:[{letra:'A',texto:'Quando Satanás tentou Jesus no deserto'}, {letra:'B',texto:'Quando Jesus morreu na estaca de suplício'}, {letra:'C',texto:'Quando Jesus foi traído por Judas'}, {letra:'D',texto:'Quando Jesus foi tentado por Pedro'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Em Apocalipse 12, o dragão representa quem?',
    opcoes:[{letra:'A',texto:'O Império Romano'}, {letra:'B',texto:'Satanás o Diabo'}, {letra:'C',texto:'O rei da Babilônia'}, {letra:'D',texto:'A besta do mar'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'A \'mulher\' de Apocalipse 12 está vestida com o quê?',
    opcoes:[{letra:'A',texto:'Roupas brancas de linho'}, {letra:'B',texto:'O sol, com a lua debaixo dos pés e uma coroa de 12 estrelas'}, {letra:'C',texto:'Ouro e pedras preciosas'}, {letra:'D',texto:'Uma veste de sacerdote'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'O que aconteceu com Satanás após Jesus ser ressuscitado e exaltado ao céu?',
    opcoes:[{letra:'A',texto:'Satanás foi imediatamente destruído'}, {letra:'B',texto:'Satanás foi lançado para a terra junto com seus demônios'}, {letra:'C',texto:'Satanás foi preso no abismo por 1.000 anos'}, {letra:'D',texto:'Satanás perdeu seus poderes sobre os humanos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'O texto de Gênesis 3:15 faz parte de qual seção da Bíblia?',
    opcoes:[{letra:'A',texto:'Os Profetas'}, {letra:'B',texto:'A Lei — Pentateuco'}, {letra:'C',texto:'Os Salmos'}, {letra:'D',texto:'As Epístolas'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Quem foi o primeiro humano a ouvir a profecia de Gênesis 3:15?',
    opcoes:[{letra:'A',texto:'Noé'}, {letra:'B',texto:'Adão e Eva'}, {letra:'C',texto:'Abraão'}, {letra:'D',texto:'Moisés'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Qual é a relação entre Gênesis 3:15 e o livro de Apocalipse?',
    opcoes:[{letra:'A',texto:'Não há relação direta entre eles'}, {letra:'B',texto:'Apocalipse revela o cumprimento final da profecia de Gênesis 3:15'}, {letra:'C',texto:'Apocalipse contradiz Gênesis 3:15'}, {letra:'D',texto:'Apocalipse apenas repete as palavras de Gênesis 3:15'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Qual será o cumprimento final da profecia do \'esmagamento da cabeça\' da serpente?',
    opcoes:[{letra:'A',texto:'A morte de Jesus na estaca'}, {letra:'B',texto:'A destruição eterna de Satanás no Armagedom'}, {letra:'C',texto:'A expulsão de Satanás do céu em 1914'}, {letra:'D',texto:'A prisão de Satanás por mil anos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Em que sentido Gênesis 3:15 é a \'chave\' para entender a Bíblia inteira?',
    opcoes:[{letra:'A',texto:'Porque é o versículo mais longo da Bíblia'}, {letra:'B',texto:'Porque introduz o tema central do propósito de Deus: destruir Satanás e livrar a humanidade'}, {letra:'C',texto:'Porque contém todas as leis de Deus'}, {letra:'D',texto:'Porque é citada em todos os livros da Bíblia'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Quantas partes principais tem a profecia de Gênesis 3:15?',
    opcoes:[{letra:'A',texto:'Uma parte'}, {letra:'B',texto:'Duas partes — o descendente da mulher e o descendente da serpente'}, {letra:'C',texto:'Três partes'}, {letra:'D',texto:'Quatro partes'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Quando Satanás foi expulso do céu, segundo Apocalipse 12:10, o que foi proclamado?',
    opcoes:[{letra:'A',texto:'O fim dos últimos dias'}, {letra:'B',texto:'A salvação, o poder e o Reino do nosso Deus'}, {letra:'C',texto:'A destruição da besta selvagem'}, {letra:'D',texto:'O começo do milênio'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'A profecia de Gênesis 3:15 foi dada antes ou depois da queda de Adão e Eva?',
    opcoes:[{letra:'A',texto:'Antes da queda'}, {letra:'B',texto:'Logo depois da queda, no próprio jardim'}, {letra:'C',texto:'Muito tempo depois da queda'}, {letra:'D',texto:'Na época de Noé'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'O que o texto de Romanos 16:20 promete com base em Gênesis 3:15?',
    opcoes:[{letra:'A',texto:'Que os cristãos nunca sofrerão'}, {letra:'B',texto:'Que o Deus da paz esmagará Satanás debaixo dos pés dos cristãos em breve'}, {letra:'C',texto:'Que a paz será estabelecida entre todas as nações'}, {letra:'D',texto:'Que os cristãos reinarão sobre os anjos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Por que Jeová disse à serpente que a mulher teria \'inimizade\' com ela?',
    opcoes:[{letra:'A',texto:'Porque Eva tinha medo de cobras'}, {letra:'B',texto:'Porque Jeová estabeleceu hostilidade espiritual ativa entre seus servos e os agentes de Satanás'}, {letra:'C',texto:'Porque todas as mulheres odeiam serpentes'}, {letra:'D',texto:'Porque a serpente picou Eva'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'O que Jeová disse que aconteceria com a \'cabeça\' da serpente?',
    opcoes:[{letra:'A',texto:'Seria ferida levemente'}, {letra:'B',texto:'Seria esmagada'}, {letra:'C',texto:'Seria cortada'}, {letra:'D',texto:'Permaneceria intacta'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Qual parte do descendente a serpente pisaria, segundo Gênesis 3:15?',
    opcoes:[{letra:'A',texto:'A cabeça'}, {letra:'B',texto:'O calcanhar'}, {letra:'C',texto:'O coração'}, {letra:'D',texto:'Os pés'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Qual profeta do século VIII AEC identificou que o Messias seria de Belém, relacionando-se ao tema da \'semente\' prometida?',
    opcoes:[{letra:'A',texto:'Isaías'}, {letra:'B',texto:'Jeremias'}, {letra:'C',texto:'Miqueias'}, {letra:'D',texto:'Amós'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'Além de Jesus, quem mais compartilha do papel de \'descendente da mulher\' em sentido secundário?',
    opcoes:[{letra:'A',texto:'Os apóstolos originais somente'}, {letra:'B',texto:'Os 144.000 que reinarão com Cristo no céu'}, {letra:'C',texto:'Todos os cristãos batizados'}, {letra:'D',texto:'Os profetas do Antigo Testamento'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Gênesis 3:15',
    pergunta:'A guerra em Apocalipse 12 entre Miguel e o dragão tem que relação com Gênesis 3:15?',
    opcoes:[{letra:'A',texto:'Nenhuma — são eventos completamente diferentes'}, {letra:'B',texto:'É o cumprimento parcial — Satanás sendo expulso do céu em 1914, início do esmagamento'}, {letra:'C',texto:'É o cumprimento total e final da profecia'}, {letra:'D',texto:'É apenas uma visão simbólica sem cumprimento literal'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Em que ano Jesus profetizou a destruição do templo de Jerusalém?',
    opcoes:[{letra:'A',texto:'70 EC'}, {letra:'B',texto:'33 EC'}, {letra:'C',texto:'1 AEC'}, {letra:'D',texto:'586 AEC'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'O que Jesus disse que aconteceria com as pedras do templo de Jerusalém?',
    opcoes:[{letra:'A',texto:'Seriam salvas num museu'}, {letra:'B',texto:'Não ficaria pedra sobre pedra que não fosse derrubada'}, {letra:'C',texto:'Seriam usadas para construir outra cidade'}, {letra:'D',texto:'Ficariam como memorial eterno'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Quantos anos depois da profecia de Jesus Jerusalém foi destruída?',
    opcoes:[{letra:'A',texto:'10 anos'}, {letra:'B',texto:'37 anos'}, {letra:'C',texto:'100 anos'}, {letra:'D',texto:'500 anos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Quem comandou o exército romano que destruiu Jerusalém em 70 EC?',
    opcoes:[{letra:'A',texto:'Nero'}, {letra:'B',texto:'Cláudio'}, {letra:'C',texto:'Tito'}, {letra:'D',texto:'Augusto'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'O Arco de Tito, erguido em Roma, confirma qual profecia bíblica?',
    opcoes:[{letra:'A',texto:'A destruição da Babilônia por Ciro'}, {letra:'B',texto:'A destruição do templo de Jerusalém profetizada por Jesus'}, {letra:'C',texto:'A queda do Egito profetizada por Ezequiel'}, {letra:'D',texto:'A destruição de Nínive profetizada por Naum'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'O que está esculpido no interior do Arco de Tito em Roma?',
    opcoes:[{letra:'A',texto:'Tito sendo coroado imperador'}, {letra:'B',texto:'Soldados romanos carregando a menorá e mobília do templo de Jerusalém'}, {letra:'C',texto:'O mapa do Império Romano'}, {letra:'D',texto:'A batalha de Cartago'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Onde está localizado o Arco de Tito?',
    opcoes:[{letra:'A',texto:'Em Jerusalém'}, {letra:'B',texto:'Em Atenas'}, {letra:'C',texto:'Em Roma'}, {letra:'D',texto:'Em Alexandria'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Jesus profetizou em Lucas 19:43, 44 que os inimigos de Jerusalém fariam o quê?',
    opcoes:[{letra:'A',texto:'Queimariam o templo com fogo'}, {letra:'B',texto:'Construiriam uma barricada de estacas ao redor e sitiaria a cidade'}, {letra:'C',texto:'Inundariam a cidade com o rio Jordão'}, {letra:'D',texto:'Usariam catapultas de pedra somente'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Qual foi o comprimento aproximado da barricada de estacas que os romanos construíram ao redor de Jerusalém?',
    opcoes:[{letra:'A',texto:'1,2 km'}, {letra:'B',texto:'3,5 km'}, {letra:'C',texto:'7,2 km'}, {letra:'D',texto:'15 km'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Por que os cristãos que viviam em Jerusalém conseguiram escapar antes da destruição?',
    opcoes:[{letra:'A',texto:'Porque tinham cidadania romana'}, {letra:'B',texto:'Porque obedeceram ao aviso de Jesus de fugir quando vissem Jerusalém sitiada'}, {letra:'C',texto:'Porque pagaram suborno aos romanos'}, {letra:'D',texto:'Porque viviam fora dos muros da cidade'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'O que Jesus disse que deviam fazer quando vissem \'Jerusalém cercada por exércitos\'?',
    opcoes:[{letra:'A',texto:'Lutar e defender a cidade'}, {letra:'B',texto:'Orar no templo'}, {letra:'C',texto:'Fugir para as montanhas imediatamente'}, {letra:'D',texto:'Permanecer e testemunhar'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Em que livros do Evangelho Jesus profetizou a destruição de Jerusalém?',
    opcoes:[{letra:'A',texto:'Somente em João'}, {letra:'B',texto:'Em Mateus, Marcos e Lucas'}, {letra:'C',texto:'Somente em Marcos'}, {letra:'D',texto:'Em todos os quatro evangelhos igualmente'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Jesus falou em Mateus 24:15 sobre \'a coisa detestável em lugar santo\'. Como isso se relacionou com 70 EC?',
    opcoes:[{letra:'A',texto:'Referia-se ao ídolo erguido por Herodes no templo'}, {letra:'B',texto:'As insígnias militares romanas (adoradas como deuses) chegando ao local santo — sinal para fugir'}, {letra:'C',texto:'Referia-se à imagem de Nero colocada no templo'}, {letra:'D',texto:'Eram os falsos profetas dentro do templo'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Qual historiador judeu do século I EC documentou a destruição de Jerusalém em detalhes?',
    opcoes:[{letra:'A',texto:'Filão de Alexandria'}, {letra:'B',texto:'Flávio Josefo'}, {letra:'C',texto:'Tácito'}, {letra:'D',texto:'Suetônio'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'A destruição de Jerusalém em 70 EC serviu como prefiguração de que evento futuro?',
    opcoes:[{letra:'A',texto:'A destruição de Roma'}, {letra:'B',texto:'A grande tribulação e destruição do sistema de coisas atual'}, {letra:'C',texto:'A queda do Império Persa'}, {letra:'D',texto:'A batalha de Armagedom somente'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Qual evento motivou os discípulos a perguntar a Jesus sobre \'o sinal da sua presença\'?',
    opcoes:[{letra:'A',texto:'A crucificação de Jesus'}, {letra:'B',texto:'O comentário de Jesus de que o templo seria destruído'}, {letra:'C',texto:'A entrada de Jesus em Jerusalém'}, {letra:'D',texto:'O batismo de Jesus no Jordão'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Qual objeto sagrado do templo de Jerusalém é visivelmente representado no relevo do Arco de Tito?',
    opcoes:[{letra:'A',texto:'A Arca da Aliança'}, {letra:'B',texto:'O altar de bronze'}, {letra:'C',texto:'O candelabro de sete braços — menorá'}, {letra:'D',texto:'A mesa dos pães da proposição somente'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'O Arco de Tito foi construído em que século?',
    opcoes:[{letra:'A',texto:'Século I EC'}, {letra:'B',texto:'Século II EC'}, {letra:'C',texto:'Século III EC'}, {letra:'D',texto:'Século IV EC'}],
    respostaCorreta:'A'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Jesus fez a profecia sobre Jerusalém estando onde?',
    opcoes:[{letra:'A',texto:'Dentro do templo'}, {letra:'B',texto:'No monte das Oliveiras'}, {letra:'C',texto:'Na sinagoga de Cafarnaum'}, {letra:'D',texto:'Em Betânia'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Segundo Mateus 24:16, o que deviam fazer os que estivessem na Judeia quando vissem o sinal?',
    opcoes:[{letra:'A',texto:'Reunir-se em Jerusalém para proteção'}, {letra:'B',texto:'Fugir para as montanhas'}, {letra:'C',texto:'Ir ao templo e orar'}, {letra:'D',texto:'Buscar refúgio nas sinagogas'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Que tipo de evidência física o Arco de Tito fornece sobre a Bíblia?',
    opcoes:[{letra:'A',texto:'Prova de que o templo nunca foi destruído'}, {letra:'B',texto:'Evidência arqueológica confirmando a exatidão da profecia bíblica sobre a destruição do templo'}, {letra:'C',texto:'Prova de que Tito era cristão'}, {letra:'D',texto:'Evidência de que os judeus fugiram para Roma'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'O templo de Jerusalém destruído em 70 EC era conhecido como o templo de quem?',
    opcoes:[{letra:'A',texto:'Templo de Salomão'}, {letra:'B',texto:'Templo de Herodes'}, {letra:'C',texto:'Templo de Zorobabel'}, {letra:'D',texto:'Templo de Ezequias'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'A profecia de Jesus em Mateus 24:2 foi feita enquanto os discípulos admiravam o quê?',
    opcoes:[{letra:'A',texto:'As árvores do monte das Oliveiras'}, {letra:'B',texto:'As construções do templo — sua beleza e magnificência'}, {letra:'C',texto:'Os peregrinos entrando na cidade'}, {letra:'D',texto:'O pôr do sol sobre Jerusalém'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Em que sentido a destruição de Jerusalém em 70 EC mostra que as profecias bíblicas são confiáveis?',
    opcoes:[{letra:'A',texto:'Porque foi prevista por astrólogos também'}, {letra:'B',texto:'Porque foi cumprida em cada detalhe específico 37 anos depois — exatamente como Jesus disse'}, {letra:'C',texto:'Porque foi prevista há apenas 10 anos antes'}, {letra:'D',texto:'Porque os romanos eram seguidores da Bíblia'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Por que os romanos retiraram temporariamente o cerco de Jerusalém antes de destruí-la?',
    opcoes:[{letra:'A',texto:'Por causa de uma trégua negociada pelos judeus'}, {letra:'B',texto:'Isso possibilitou que os cristãos fugissem, cumprindo o aviso de Jesus'}, {letra:'C',texto:'Por causa de uma epidemia no exército romano'}, {letra:'D',texto:'Porque Nero ordenou uma pausa nas operações'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Para que cidade os cristãos fugiram quando Jerusalém foi cercada em 70 EC?',
    opcoes:[{letra:'A',texto:'Antioquia'}, {letra:'B',texto:'Pela (Pella)'}, {letra:'C',texto:'Damasco'}, {letra:'D',texto:'Alexandria'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'O que Tito ordenou ao tomar Jerusalém, segundo registros históricos?',
    opcoes:[{letra:'A',texto:'Preservar o templo como monumento'}, {letra:'B',texto:'Arrasar completamente a cidade e o santuário até ao solo'}, {letra:'C',texto:'Transformar o templo em templo romano'}, {letra:'D',texto:'Levar os judeus como escravos somente'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Jesus disse em Lucas 19:44 que Jerusalém seria destruída por quê?',
    opcoes:[{letra:'A',texto:'Por causa dos pecados de Herodes'}, {letra:'B',texto:'Porque não reconheceu o tempo de ser inspecionada — não aceitou Jesus como Messias'}, {letra:'C',texto:'Por causa das guerras com os romanos'}, {letra:'D',texto:'Porque os sacerdotes haviam corrompido o templo'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Daniel 9:26 predisse que o Messias seria \'cortado\' e depois o que aconteceria com a cidade?',
    opcoes:[{letra:'A',texto:'A cidade seria reconstruída imediatamente'}, {letra:'B',texto:'O povo de um príncipe que viesse destruiria a cidade e o santuário'}, {letra:'C',texto:'A cidade floresceria por mil anos'}, {letra:'D',texto:'Nada específico foi predito sobre a cidade'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Qual detalhe específico da profecia de Jesus foi cumprido quando os romanos ergueram a barricada?',
    opcoes:[{letra:'A',texto:'\'Eles incendiarão seus portões\''}, {letra:'B',texto:'\'Seus inimigos construirão ao redor de você uma barricada de estacas\''}, {letra:'C',texto:'\'Eles removerão suas fundações\''}, {letra:'D',texto:'\'Eles fecharão seus poços de água\''}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Em que monte Jesus proferiu suas palavras sobre a destruição de Jerusalém e os sinais dos últimos dias?',
    opcoes:[{letra:'A',texto:'Monte Sinai'}, {letra:'B',texto:'Monte das Oliveiras'}, {letra:'C',texto:'Monte Carmelo'}, {letra:'D',texto:'Monte Sião'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Quais quatro discípulos perguntaram em particular a Jesus sobre o sinal de sua presença?',
    opcoes:[{letra:'A',texto:'Pedro, André, Filipe e Tomé'}, {letra:'B',texto:'Pedro, André, Tiago e João'}, {letra:'C',texto:'João, Tiago, Mateus e Lucas'}, {letra:'D',texto:'Pedro, João, Paulo e Barnabé'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'A destruição de Jerusalém em 70 EC marcou o fim de que época profética especial?',
    opcoes:[{letra:'A',texto:'O tempo dos Juízes'}, {letra:'B',texto:'O tempo designado das nações judaicas'}, {letra:'C',texto:'O sistema de adoração levítico / mosaico'}, {letra:'D',texto:'O período dos Macabeus'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'O que os romanos carregaram do templo de Jerusalém, conforme representado no Arco de Tito?',
    opcoes:[{letra:'A',texto:'O ouro e prata somente'}, {letra:'B',texto:'A menorá, as trombetas de prata e outros utensílios sagrados'}, {letra:'C',texto:'A Arca da Aliança'}, {letra:'D',texto:'Os rolos das Escrituras'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Segundo Mateus 24:21, que tribulação precederia os \'últimos dias\', prefigurada pela destruição de 70 EC?',
    opcoes:[{letra:'A',texto:'\'Uma tribulação ordinária como as anteriores\''}, {letra:'B',texto:'\'Uma grande tribulação tal como não ocorreu desde o princípio do mundo até agora\''}, {letra:'C',texto:'\'Uma tribulação de 42 meses\''}, {letra:'D',texto:'\'Uma tribulação somente para Jerusalém\''}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'O Arco de Tito ainda existe hoje. Onde podemos vê-lo?',
    opcoes:[{letra:'A',texto:'No Museu Britânico em Londres'}, {letra:'B',texto:'Na Via Sacra em Roma, próximo ao Coliseu'}, {letra:'C',texto:'Em Jerusalém no Monte do Templo'}, {letra:'D',texto:'No Museu do Vaticano'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Jesus chorou ao ver Jerusalém pensando em sua destruição futura. Em qual evangelho isso é relatado?',
    opcoes:[{letra:'A',texto:'Mateus 21'}, {letra:'B',texto:'Lucas 19:41-44'}, {letra:'C',texto:'João 11'}, {letra:'D',texto:'Marcos 14'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'A destruição de Jerusalém prova que Jesus era o quê?',
    opcoes:[{letra:'A',texto:'Um adivinho de sorte'}, {letra:'B',texto:'Um profeta enviado por Deus — suas palavras se cumpriram com precisão notável'}, {letra:'C',texto:'Um líder político astuto'}, {letra:'D',texto:'Um historiador bem informado'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'O texto de Mateus 24:34 diz que \'esta geração de modo algum passará\'. A qual geração Jesus se referia?',
    opcoes:[{letra:'A',texto:'Somente à geração de 33 EC que viu a destruição de Jerusalém'}, {letra:'B',texto:'À geração que veria os sinais compostos do fim — aplicação maior em nossos dias'}, {letra:'C',texto:'À geração dos apóstolos que viveriam até 70 EC'}, {letra:'D',texto:'À geração de Noé'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Arco de Tito',
    pergunta:'Quantos judeus, segundo Flávio Josefo, morreram durante o cerco e destruição de Jerusalém em 70 EC?',
    opcoes:[{letra:'A',texto:'Cerca de 50 mil'}, {letra:'B',texto:'Cerca de 500 mil'}, {letra:'C',texto:'Cerca de 1,1 milhão'}, {letra:'D',texto:'Cerca de 5 milhões'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'O que Jesus incluiu como parte do sinal composto dos últimos dias em Mateus 24:7?',
    opcoes:[{letra:'A',texto:'Eclipses solares'}, {letra:'B',texto:'Terremotos num lugar após outro'}, {letra:'C',texto:'Erupções vulcânicas frequentes'}, {letra:'D',texto:'Maremotos costeiros'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Além de guerras e terremotos, o que mais Jesus mencionou em Mateus 24:7 como parte do sinal?',
    opcoes:[{letra:'A',texto:'Epidemias e escassez de alimentos'}, {letra:'B',texto:'Inundações e tsunamis'}, {letra:'C',texto:'Erupções vulcânicas'}, {letra:'D',texto:'Tempestades e vendavais'}],
    respostaCorreta:'A'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Em Lucas 21:11, Jesus mencionou terremotos junto com quais outros sinais?',
    opcoes:[{letra:'A',texto:'Guerras e rumores de guerras somente'}, {letra:'B',texto:'Grandes terremotos, epidemias e escassez de alimentos, terror e grandes sinais do céu'}, {letra:'C',texto:'Apenas escuridão e eclipses'}, {letra:'D',texto:'Chuvas de granizo e raios'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Segundo estatísticas apresentadas em publicações das Testemunhas de Jeová, quantos terremotos significativos ocorreram nos 2.000 anos antes de 1914?',
    opcoes:[{letra:'A',texto:'Cerca de 200'}, {letra:'B',texto:'Cerca de 600'}, {letra:'C',texto:'Cerca de 856'}, {letra:'D',texto:'Cerca de 1.500'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Quantos terremotos similares ocorreram nos apenas 69 anos após 1914, segundo dados citados pelas Testemunhas de Jeová?',
    opcoes:[{letra:'A',texto:'200 terremotos'}, {letra:'B',texto:'400 terremotos'}, {letra:'C',texto:'605 terremotos'}, {letra:'D',texto:'900 terremotos'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Por que 1914 é um ano tão importante na análise dos terremotos como sinal profético?',
    opcoes:[{letra:'A',texto:'Porque o maior terremoto da história ocorreu em 1914'}, {letra:'B',texto:'Porque 1914 marcou o início dos últimos dias, e os terremotos aumentaram dramaticamente desde então'}, {letra:'C',texto:'Porque foi quando a ciência sismológica começou a registrar terremotos'}, {letra:'D',texto:'Porque a Bíblia menciona especificamente o ano de 1914'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Segundo dados citados nas publicações das Testemunhas de Jeová, que percentual de mortes por terremotos no último milênio ocorreu desde 1914?',
    opcoes:[{letra:'A',texto:'Cerca de 5%'}, {letra:'B',texto:'Cerca de 15%'}, {letra:'C',texto:'Cerca de 30%'}, {letra:'D',texto:'Cerca de 70%'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Jesus disse que os terremotos fariam parte de \'um princípio\'. O que isso significa?',
    opcoes:[{letra:'A',texto:'Que os terremotos diminuiriam com o tempo'}, {letra:'B',texto:'Que os terremotos seriam apenas o começo das \'dores de angústia\' que precederiam o fim'}, {letra:'C',texto:'Que os terremotos sempre existiram sem significado profético'}, {letra:'D',texto:'Que apenas um terremoto devastador marcaria o fim'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Jesus comparou os sinais dos últimos dias — incluindo terremotos — ao quê?',
    opcoes:[{letra:'A',texto:'A uma tempestade que se aproxima'}, {letra:'B',texto:'A \'princípio das dores de angústia\' de uma mulher grávida'}, {letra:'C',texto:'A um incêndio que vai crescendo'}, {letra:'D',texto:'A um dilúvio que vai inundando'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Num período de apenas 63 anos após 1914, quantas mortes causaram os grandes terremotos, segundo dados publicados?',
    opcoes:[{letra:'A',texto:'Cerca de 100.000'}, {letra:'B',texto:'Cerca de 500.000'}, {letra:'C',texto:'Cerca de 1.600.000'}, {letra:'D',texto:'Cerca de 5.000.000'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Em que sentido os terremotos fazem parte de um \'sinal composto\' e não devem ser analisados isoladamente?',
    opcoes:[{letra:'A',texto:'Porque os terremotos por si só provam o fim'}, {letra:'B',texto:'Porque apenas junto com guerras, escassez de alimentos, epidemias e a pregação global é que formam um sinal coerente'}, {letra:'C',texto:'Porque os terremotos são o único sinal realmente verificável'}, {letra:'D',texto:'Porque os terremotos são menos importantes que os outros sinais'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Qual terremoto devastador do século XX ilustrou o cumprimento de Mateus 24:7, com mais de 250.000 mortos?',
    opcoes:[{letra:'A',texto:'Terremoto de São Francisco (1906)'}, {letra:'B',texto:'Terremoto da China (Tangshan, 1976)'}, {letra:'C',texto:'Terremoto do Japão (2011)'}, {letra:'D',texto:'Terremoto do Chile (1960)'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Os terremotos fazem parte do \'sinal\' da presença de quem, segundo Mateus 24?',
    opcoes:[{letra:'A',texto:'Da presença dos anjos'}, {letra:'B',texto:'Da presença de Cristo Jesus como Rei celestial'}, {letra:'C',texto:'Da presença de Satanás na terra'}, {letra:'D',texto:'Da presença do espírito santo'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Segundo Apocalipse 16:18, que terremoto sem precedentes ocorrerá durante o grande dia de Deus?',
    opcoes:[{letra:'A',texto:'Um terremoto que durará 40 dias'}, {letra:'B',texto:'\'Um terremoto tão grande qual não ocorreu desde que os homens existem sobre a terra\''}, {letra:'C',texto:'Um terremoto que afundará todas as ilhas'}, {letra:'D',texto:'Um terremoto que moverá as montanhas para o mar'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'O texto de Lucas 21:11 menciona \'grandes terremotos\'. O que indica o adjetivo \'grandes\'?',
    opcoes:[{letra:'A',texto:'Que seriam apenas terremotos de magnitude 8 ou mais'}, {letra:'B',texto:'Que os terremotos dos últimos dias teriam impacto significativo e amplo — parte do sinal notável'}, {letra:'C',texto:'Que seriam exclusivamente no Oriente Médio'}, {letra:'D',texto:'Que durariam mais tempo que os terremotos anteriores'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Qual famoso terremoto do início do século XX, em 1906, ficou famoso e é frequentemente citado como exemplo profético?',
    opcoes:[{letra:'A',texto:'Terremoto de Lisboa'}, {letra:'B',texto:'Terremoto de São Francisco, EUA'}, {letra:'C',texto:'Terremoto de Messina, Itália'}, {letra:'D',texto:'Terremoto de Tóquio'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Por que críticos dizem que os terremotos aumentaram apenas porque agora há mais instrumentos de medição? Como as Testemunhas de Jeová respondem?',
    opcoes:[{letra:'A',texto:'Concordam que é apenas melhor medição'}, {letra:'B',texto:'Os dados de mortes e destruição mostram aumento real — não apenas melhores instrumentos — confirmando o sinal profético'}, {letra:'C',texto:'Ignoram completamente o argumento'}, {letra:'D',texto:'Dizem que os instrumentos provam que houve menos terremotos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Em que versículo Jesus diz que \'haverá escassez de alimentos e terremotos num lugar após outro\'?',
    opcoes:[{letra:'A',texto:'João 14:1'}, {letra:'B',texto:'Mateus 24:7'}, {letra:'C',texto:'Lucas 21:25'}, {letra:'D',texto:'Marcos 13:14'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Além de Mateus 24, em qual outro texto de Apocalipse os terremotos aparecem como sinais dos últimos tempos?',
    opcoes:[{letra:'A',texto:'Apocalipse 3:10'}, {letra:'B',texto:'Apocalipse 6:12 e 16:18'}, {letra:'C',texto:'Apocalipse 13:1'}, {letra:'D',texto:'Apocalipse 19:11'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Quantas vezes mais que antes de 1914 subiu a média anual de terremotos graves, segundo publicações das Testemunhas de Jeová?',
    opcoes:[{letra:'A',texto:'Cerca de 3 vezes mais'}, {letra:'B',texto:'Cerca de 7 vezes mais'}, {letra:'C',texto:'Mais de 11 vezes mais'}, {letra:'D',texto:'Cerca de 20 vezes mais'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Segundo Mateus 24:8, o que os sinais — incluindo terremotos — representam em relação ao fim?',
    opcoes:[{letra:'A',texto:'O fim já chegou'}, {letra:'B',texto:'Apenas o princípio — as dores de angústia'}, {letra:'C',texto:'Que ainda falta muito para o fim'}, {letra:'D',texto:'Que o fim nunca chegará'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Qual terremoto devastador de 1923 matou mais de 140.000 pessoas no Japão, frequentemente mencionado como sinal dos últimos dias?',
    opcoes:[{letra:'A',texto:'Terremoto de Quioto'}, {letra:'B',texto:'Grande terremoto de Kanto'}, {letra:'C',texto:'Terremoto de Osaka'}, {letra:'D',texto:'Terremoto de Hiroshima'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Os terremotos nos últimos dias são parte de que aspecto do propósito de Jeová?',
    opcoes:[{letra:'A',texto:'São castigos aleatórios de Deus'}, {letra:'B',texto:'São parte do sinal que confirma que vivemos no tempo do fim e que o Reino de Deus já está governando'}, {letra:'C',texto:'São resultado direto do pecado individual'}, {letra:'D',texto:'São causados pela intervenção de Satanás diretamente'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Qual terremoto do Oceano Índico em 2004 gerou um tsunami que matou mais de 230.000 pessoas?',
    opcoes:[{letra:'A',texto:'Terremoto de Java'}, {letra:'B',texto:'Terremoto de Sumatra — tsunami do Oceano Índico'}, {letra:'C',texto:'Terremoto das Filipinas'}, {letra:'D',texto:'Terremoto de Bangladesh'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Jesus profetizou em Mateus 24 tanto a destruição de Jerusalém (70 EC) quanto sinais para quando? Qual é a aplicação maior?',
    opcoes:[{letra:'A',texto:'Para o século XXI somente'}, {letra:'B',texto:'Para a consumação do sistema de coisas — os últimos dias que vivemos hoje'}, {letra:'C',texto:'Para o fim do Império Romano'}, {letra:'D',texto:'Para a era dos grandes descobrimentos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'A profecia de Apocalipse 6:12 menciona \'um grande terremoto\' junto com quais outros sinais?',
    opcoes:[{letra:'A',texto:'Chuvas de fogo e enxofre'}, {letra:'B',texto:'O sol que ficou negro e a lua que ficou como sangue — sinais celestes'}, {letra:'C',texto:'Rios que secaram'}, {letra:'D',texto:'Pragas de gafanhotos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Qual foi o terremoto mais mortífero do século XX, com estimativas de até 830.000 mortos, na China em 1556?',
    opcoes:[{letra:'A',texto:'Terremoto de Shaanxi'}, {letra:'B',texto:'Isso é do século XVI, não XX — o de Tangshan (1976) foi o mais mortífero do séc. XX'}, {letra:'C',texto:'Terremoto de Sichuan'}, {letra:'D',texto:'Terremoto de Pequim'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Os sinais dos últimos dias, incluindo terremotos, provam que o Reino de Deus está fazendo o quê?',
    opcoes:[{letra:'A',texto:'Que o Reino ainda não chegou'}, {letra:'B',texto:'Que o Reino de Deus já está governando e o fim do sistema atual está próximo'}, {letra:'C',texto:'Que Deus abandonou a humanidade'}, {letra:'D',texto:'Que a Bíblia está errada sobre os sinais'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Segundo Isaías 29:6, Jeová usará terremotos em seu dia de ajuste de contas. Em que contexto isso se cumpre?',
    opcoes:[{letra:'A',texto:'No período dos últimos dias — culminando no Armagedom'}, {letra:'B',texto:'No retorno dos judeus de Babilônia'}, {letra:'C',texto:'Na destruição de Nínive'}, {letra:'D',texto:'No exílio de Israel'}],
    respostaCorreta:'A'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Por que os terremotos dos últimos dias são parte de um sinal que \'nenhuma geração anterior\' viu completo?',
    opcoes:[{letra:'A',texto:'Porque as gerações anteriores não tinham Bíblia'}, {letra:'B',texto:'Porque somente nossa geração vê TODOS os elementos do sinal composto acontecendo simultaneamente em escala global'}, {letra:'C',texto:'Porque a tecnologia atual amplifica a percepção'}, {letra:'D',texto:'Porque os profetas não mencionaram terremotos antes'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'O texto de Mateus 24:7 menciona terremotos em quantos lugares?',
    opcoes:[{letra:'A',texto:'Em um lugar específico'}, {letra:'B',texto:'Em toda a terra habitada'}, {letra:'C',texto:'Num lugar após outro'}, {letra:'D',texto:'Somente no Oriente Médio'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'O tremendo terremoto do Haiti em 2010 matou quantas pessoas, ilustrando a profecia de Mateus 24:7?',
    opcoes:[{letra:'A',texto:'Cerca de 3.000'}, {letra:'B',texto:'Cerca de 50.000'}, {letra:'C',texto:'Cerca de 160.000 a 230.000'}, {letra:'D',texto:'Cerca de 500.000'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Qual é a posição das Testemunhas de Jeová sobre o aumento de terremotos: é algo que preocupa ou anima?',
    opcoes:[{letra:'A',texto:'Preocupa, pois indica que Deus está perto de destruir a todos'}, {letra:'B',texto:'Anima, pois confirma que as profecias são verdadeiras e que o fim do sofrimento humano está próximo'}, {letra:'C',texto:'Não têm posição definida sobre terremotos'}, {letra:'D',texto:'Preocupa, pois mostra que Satanás está em controle total'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Jesus disse em Lucas 21:28 que quando esses sinais começassem os discípulos deviam fazer o quê?',
    opcoes:[{letra:'A',texto:'Orar e jejuar'}, {letra:'B',texto:'Endireitar-se e levantar a cabeça, pois a libertação está próxima'}, {letra:'C',texto:'Fugir para as montanhas'}, {letra:'D',texto:'Guardar os filhos em casa'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Em Naum 1:5, a terra treme diante de Jeová. Que princípio isso ilustra sobre o poder de Deus?',
    opcoes:[{letra:'A',texto:'Que Deus causa terremotos por acidente'}, {letra:'B',texto:'Que Jeová tem supremo poder sobre as forças da natureza, incluindo terremotos'}, {letra:'C',texto:'Que os terremotos são punições individuais'}, {letra:'D',texto:'Que os terremotos são controlados por Satanás'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Segundo a compreensão das Testemunhas de Jeová, desde quando o sinal composto de Mateus 24 está sendo cumprido?',
    opcoes:[{letra:'A',texto:'Desde o século I EC'}, {letra:'B',texto:'Desde 1914 — quando os últimos dias começaram'}, {letra:'C',texto:'Desde o século XIX'}, {letra:'D',texto:'Desde a fundação do Estado de Israel em 1948'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Que fato sobre os terremotos no século I confirma que Jesus tinha razão em incluí-los no sinal dos últimos dias?',
    opcoes:[{letra:'A',texto:'No século I havia muitos terremotos, então o sinal não serviria para identificar os últimos dias com precisão'}, {letra:'B',texto:'Os grandes terremotos do século I foram raros — o sinal só se tornaria notável em escala global nos últimos dias'}, {letra:'C',texto:'O século I tinha mais terremotos que hoje'}, {letra:'D',texto:'Não há relação entre terremotos e o século I'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Segundo Ezequiel 38:19, 20, que acontecerá com a terra quando Jeová se manifestar no contexto do Armagedom?',
    opcoes:[{letra:'A',texto:'A terra ficará em paz total'}, {letra:'B',texto:'Haverá um grande estremecimento / terremoto na terra de Israel — peixes, aves, animais e todos os humanos tremerão'}, {letra:'C',texto:'As montanhas desaparecerão no mar'}, {letra:'D',texto:'A terra se abrirá e engolirá os ímpios'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Por que os terremotos são especialmente marcantes como parte do sinal dos últimos dias?',
    opcoes:[{letra:'A',texto:'Porque são facilmente inventados pela mídia'}, {letra:'B',texto:'Porque são impossíveis de controlar ou prever pelos humanos — mostram a impotência humana e a necessidade do Reino de Deus'}, {letra:'C',texto:'Porque ocorrem somente em países ímpios'}, {letra:'D',texto:'Porque são mais raros do que qualquer outro desastre'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Terremotos',
    pergunta:'Qual é a boa notícia que as Testemunhas de Jeová compartilham diante dos terremotos e demais sinais dos últimos dias?',
    opcoes:[{letra:'A',texto:'Que a ciência vai resolver o problema dos terremotos'}, {letra:'B',texto:'Que o Reino de Deus eliminará toda calamidade e sofrimento — incluindo terremotos — para sempre'}, {letra:'C',texto:'Que os cristãos nunca serão afetados por terremotos'}, {letra:'D',texto:'Que os sinais já terminaram'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'O que Jesus predisse em Mateus 24:7 sobre conflitos entre povos e governos?',
    opcoes:[{letra:'A',texto:'Que as nações viveriam em paz crescente'}, {letra:'B',texto:'\'Nação se levantará contra nação e reino contra reino\''}, {letra:'C',texto:'Que apenas uma grande guerra ocorreria'}, {letra:'D',texto:'Que os governos se uniriam em paz'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Em que ano começou a Primeira Guerra Mundial — o evento que marcou o início dos últimos dias?',
    opcoes:[{letra:'A',texto:'1904'}, {letra:'B',texto:'1910'}, {letra:'C',texto:'1914'}, {letra:'D',texto:'1918'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Que profecia paralela em Apocalipse 6:4 predisse guerras nos últimos dias?',
    opcoes:[{letra:'A',texto:'\'Haverá paz por toda a terra\''}, {letra:'B',texto:'\'A paz seria tirada da terra e os homens se matariam uns aos outros\''}, {letra:'C',texto:'\'Um exército celestial combateria as nações\''}, {letra:'D',texto:'\'Os reis se renderiam sem luta\''}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'O que a expressão \'rumores de guerras\' em Mateus 24:6 indica sobre os últimos dias?',
    opcoes:[{letra:'A',texto:'Que haverá apenas boatos, sem guerras reais'}, {letra:'B',texto:'Que além das guerras reais, haverá tensão e ameaças de conflito constantes entre as nações'}, {letra:'C',texto:'Que as guerras serão apenas nos meios de comunicação'}, {letra:'D',texto:'Que apenas as guerras civis estão incluídas'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Segundo Daniel 2:44, o que o Reino de Deus fará com todos os reinos humanos?',
    opcoes:[{letra:'A',texto:'Reformará os governos humanos'}, {letra:'B',texto:'Os esmagará e porá fim a eles, mas o próprio Reino subsistirá para sempre'}, {letra:'C',texto:'Convencerá os governantes a se tornarem cristãos'}, {letra:'D',texto:'Gradualmente substituirá os governos ao longo de mil anos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'O que representam os \'sete tempos\' da profecia de Daniel 4 e como se relacionam com 1914?',
    opcoes:[{letra:'A',texto:'Sete séculos de paz entre as nações'}, {letra:'B',texto:'Um período de 2.520 anos que terminou em outubro de 1914, quando Cristo foi instalado como Rei celestial'}, {letra:'C',texto:'Sete períodos de 70 anos cada de cativeiro'}, {letra:'D',texto:'Sete reinos que surgiriam antes do fim'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Jesus disse em Mateus 24:6 que \'é preciso que tudo isso aconteça\'. O que isso indica?',
    opcoes:[{letra:'A',texto:'Que as guerras são causadas por Deus diretamente'}, {letra:'B',texto:'Que o cumprimento dessas profecias é inevitável — Deus sabia antecipadamente que ocorreriam'}, {letra:'C',texto:'Que os cristãos devem participar das guerras'}, {letra:'D',texto:'Que as guerras purificam a humanidade'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Quantas guerras mundiais devastadoras ocorreram desde 1914, cumprindo a profecia de Mateus 24:7?',
    opcoes:[{letra:'A',texto:'Nenhuma — foi tudo paz'}, {letra:'B',texto:'Uma — Primeira Guerra Mundial'}, {letra:'C',texto:'Duas — Primeira e Segunda Guerra Mundiais, além de inúmeros conflitos regionais'}, {letra:'D',texto:'Cinco guerras mundiais'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Qual texto de Jeremias predisse desastres e espada por toda a terra antes do fim do sistema de coisas?',
    opcoes:[{letra:'A',texto:'Jeremias 4:19-21'}, {letra:'B',texto:'Jeremias 25:31-33'}, {letra:'C',texto:'Jeremias 31:33'}, {letra:'D',texto:'Jeremias 10:10'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'A palavra grega para \'tumultos\' em Lucas 21:9 indica o quê, além de guerras?',
    opcoes:[{letra:'A',texto:'Somente guerras entre exércitos'}, {letra:'B',texto:'Distúrbios políticos, revoltas, desordem civil e instabilidade política'}, {letra:'C',texto:'Apenas guerras religiosas'}, {letra:'D',texto:'Conflitos astronômicos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'A Primeira Guerra Mundial matou aproximadamente quantas pessoas, confirmando a magnitude do sinal de Mateus 24:7?',
    opcoes:[{letra:'A',texto:'Cerca de 500.000'}, {letra:'B',texto:'Cerca de 3 milhões'}, {letra:'C',texto:'Mais de 17 milhões'}, {letra:'D',texto:'Mais de 50 milhões'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'A Segunda Guerra Mundial foi um dos conflitos mais mortíferos da história. Quantas vidas custou aproximadamente?',
    opcoes:[{letra:'A',texto:'Cerca de 5 milhões'}, {letra:'B',texto:'Cerca de 20 milhões'}, {letra:'C',texto:'Cerca de 70 a 85 milhões'}, {letra:'D',texto:'Cerca de 200 milhões'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Segundo Apocalipse 17:14, o que acontecerá às nações que se opuserem ao Reino de Deus?',
    opcoes:[{letra:'A',texto:'Serão convertidas ao verdadeiro culto'}, {letra:'B',texto:'O Cordeiro as vencerá, junto com os chamados e escolhidos e fiéis'}, {letra:'C',texto:'Serão julgadas por 1.000 anos antes do fim'}, {letra:'D',texto:'Serão entregues a Satanás'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Segundo as Testemunhas de Jeová, qual foi o único período de relativa paz mundial registrado antes de 1914?',
    opcoes:[{letra:'A',texto:'O período napoleônico'}, {letra:'B',texto:'A Pax Romana do século I'}, {letra:'C',texto:'O período vitoriano — a chamada \'Pax Britannica\' do século XIX'}, {letra:'D',texto:'A era medieval'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Que texto de Isaías predisse que no futuro \'nação não levantará espada contra nação\'? Isso ainda está por cumprir-se como?',
    opcoes:[{letra:'A',texto:'Isaías 2:4 — se cumpre no Reino de Deus que transformará a humanidade'}, {letra:'B',texto:'Isaías 9:6 — já se cumpriu em 29 EC'}, {letra:'C',texto:'Isaías 11:1 — se cumpriu em 1914'}, {letra:'D',texto:'Isaías 65:25 — se cumpre através da ONU'}],
    respostaCorreta:'A'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Qual organização internacional foi criada após a Primeira Guerra Mundial prometendo paz, mas fracassou?',
    opcoes:[{letra:'A',texto:'ONU — Organização das Nações Unidas'}, {letra:'B',texto:'Liga das Nações'}, {letra:'C',texto:'OTAN — Organização do Tratado do Atlântico Norte'}, {letra:'D',texto:'Corte Internacional de Haia'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'O que o texto de 1 Tessalonicenses 5:3 predisse sobre promessas de paz dos governos humanos?',
    opcoes:[{letra:'A',texto:'Que as promessas de paz se cumprirão gradualmente'}, {letra:'B',texto:'\'Quando estiverem dizendo: paz e segurança! então é que de repente a destruição lhes sobrevirá\''}, {letra:'C',texto:'Que a paz virá após grande tribulação'}, {letra:'D',texto:'Que os governos humanos conseguirão a paz antes do fim'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Segundo Daniel 2, a estátua com cabeça de ouro, peito de prata, ventre de bronze e pernas de ferro representam o quê?',
    opcoes:[{letra:'A',texto:'Diferentes eras da história judaica'}, {letra:'B',texto:'Impérios mundiais em sucessão — Babilônia, Medo-Pérsia, Grécia e Roma — todos a serem destruídos pelo Reino de Deus'}, {letra:'C',texto:'As quatro tribos principais de Israel'}, {letra:'D',texto:'Os quatro evangelhos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'A pedra que golpeou a estátua em Daniel 2 e que se tornou uma grande montanha representa o quê?',
    opcoes:[{letra:'A',texto:'O exército romano'}, {letra:'B',texto:'O Reino de Deus que destruirá todos os reinos humanos e encherá toda a terra'}, {letra:'C',texto:'O povo judeu que retornou do exílio'}, {letra:'D',texto:'A Igreja Cristã'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'As guerras e crises políticas dos últimos dias provam que os humanos são incapazes de fazer o quê?',
    opcoes:[{letra:'A',texto:'De construir tecnologia avançada'}, {letra:'B',texto:'De governar-se a si mesmos com sucesso — confirmando a necessidade do Reino de Deus'}, {letra:'C',texto:'De viver em comunidade'}, {letra:'D',texto:'De criar leis justas'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'O texto de Jeremias 10:23 diz que \'não compete ao homem\' fazer o quê?',
    opcoes:[{letra:'A',texto:'Governar outros países'}, {letra:'B',texto:'Dirigir os seus próprios passos — o governo autônomo do homem é limitado'}, {letra:'C',texto:'Criar armas de guerra'}, {letra:'D',texto:'Estabelecer fronteiras nacionais'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Segundo Apocalipse 19:19, o que ocorrerá às potências militares da terra no Armagedom?',
    opcoes:[{letra:'A',texto:'Serão convertidas e se renderão voluntariamente'}, {letra:'B',texto:'Reunirão para combater o Cavaleiro no cavalo branco — mas serão derrotadas'}, {letra:'C',texto:'Serão julgadas no tribunal celestial'}, {letra:'D',texto:'Serão neutralizadas pacificamente'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'O que a expressão bíblica \'tempo do fim\' indica sobre os acontecimentos políticos mundiais?',
    opcoes:[{letra:'A',texto:'Que o fim já passou'}, {letra:'B',texto:'Que vivemos num período especial predito na profecia de Daniel — um tempo de guerras, crises e transformações sem precedentes'}, {letra:'C',texto:'Que o tempo vai acabar literalmente'}, {letra:'D',texto:'Que só os especialistas podem entender'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'O que Jesus disse para não deixar que as guerras e perturbações os assustassem?',
    opcoes:[{letra:'A',texto:'\'Esses sinais nunca ocorrerão\''}, {letra:'B',texto:'\'É preciso que estas coisas aconteçam primeiro, mas o fim não vem logo\''}, {letra:'C',texto:'\'Entrem em colapso, pois o fim chegou\''}, {letra:'D',texto:'\'Nenhuma nação sobreviverá\''}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Quantos conflitos armados ocorreram no mundo durante o século XX, segundo dados históricos que confirmam Mateus 24:7?',
    opcoes:[{letra:'A',texto:'Menos de 10'}, {letra:'B',texto:'Cerca de 50'}, {letra:'C',texto:'Mais de 160 conflitos armados'}, {letra:'D',texto:'Exatamente 2 guerras mundiais'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'O que o cavalo vermelho de Apocalipse 6:4 simboliza nos últimos dias?',
    opcoes:[{letra:'A',texto:'O comunismo e o socialismo'}, {letra:'B',texto:'A guerra — \'a paz foi tirada da terra\' e \'os homens se matam uns aos outros\''}, {letra:'C',texto:'O derramamento de sangue dos mártires cristãos'}, {letra:'D',texto:'O domínio romano sobre as nações'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Segundo a Bíblia, qual governante humano tem o poder de trazer paz duradoura entre as nações?',
    opcoes:[{letra:'A',texto:'Um líder da ONU escolhido por consenso mundial'}, {letra:'B',texto:'Nenhum governante humano — somente o Reino de Deus sob Cristo pode trazer paz duradoura'}, {letra:'C',texto:'O papa como líder espiritual universal'}, {letra:'D',texto:'Um super-estado mundial formado por todas as nações'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Em que sentido a crise política mundial atual é uma \'boa notícia\' para as Testemunhas de Jeová?',
    opcoes:[{letra:'A',texto:'Porque eles se beneficiam da instabilidade'}, {letra:'B',texto:'Porque confirma que as profecias são verdadeiras e que a libertação — o Reino de Deus — está próxima'}, {letra:'C',texto:'Porque a crise diminuirá a perseguição religiosa'}, {letra:'D',texto:'Porque a ONU trará paz antes do Armagedom'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'A profecia de Ezequiel 38 e 39 descreve que evento ao final dos últimos dias?',
    opcoes:[{letra:'A',texto:'Uma guerra entre judeus e árabes'}, {letra:'B',texto:'O ataque de Gogue (poderes do norte) contra o povo de Deus, que Jeová pessoalmente desfará'}, {letra:'C',texto:'A invasão romana de Jerusalém em 70 EC'}, {letra:'D',texto:'A batalha de Megido no século VIII AEC'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'O que o Reino de Deus fará pelas nações e povos, segundo Isaías 2:4?',
    opcoes:[{letra:'A',texto:'Unificará as nações numa federação mundial'}, {letra:'B',texto:'Julgará entre as nações — elas transformarão suas espadas em relhas de arado e não aprenderão mais guerra'}, {letra:'C',texto:'Destruirá todas as nações sem exceção'}, {letra:'D',texto:'Criará um governo paralelo ao das nações'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Que evento político específico em 1914 foi o gatilho para a Primeira Guerra Mundial?',
    opcoes:[{letra:'A',texto:'A invasão da Polônia'}, {letra:'B',texto:'O assassinato do arquiduque Francisco Ferdinando em Sarajevo'}, {letra:'C',texto:'A revolução russa'}, {letra:'D',texto:'A queda do Império Otomano'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Segundo Daniel 12:1, quem se levantará em favor do povo de Deus durante o tempo de angústia sem precedentes?',
    opcoes:[{letra:'A',texto:'O profeta Elias'}, {letra:'B',texto:'Miguel, o grande príncipe'}, {letra:'C',texto:'Gabriel, o mensageiro divino'}, {letra:'D',texto:'Os anjos das sete congregações'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'A expressão \'nação contra nação\' em Mateus 24:7 foi notavelmente cumprida em que escala em 1914?',
    opcoes:[{letra:'A',texto:'Em nível regional — apenas Europa'}, {letra:'B',texto:'Pela primeira vez em escala verdadeiramente mundial — uma guerra que envolveu nações de todos os continentes'}, {letra:'C',texto:'Em nível local — apenas conflitos civis'}, {letra:'D',texto:'Nunca foi cumprida de forma abrangente'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'O que as Testemunhas de Jeová fazem durante guerras e conflitos políticos?',
    opcoes:[{letra:'A',texto:'Apoiam o governo de seu país em todas as guerras'}, {letra:'B',texto:'Permanecem neutros politicamente e continuam pregando as boas novas do Reino de Deus'}, {letra:'C',texto:'Fogem para países neutros sempre'}, {letra:'D',texto:'Pedem proteção divina através de jeûns e vigílias'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'O que Revelação 16:14 chama de \'batalha do grande dia de Deus, o Todo-Poderoso\'?',
    opcoes:[{letra:'A',texto:'A batalha de Jerusalém em 70 EC'}, {letra:'B',texto:'Har-Magedom — o conflito final em que os reis da terra serão derrotados'}, {letra:'C',texto:'A guerra de 1914 que durou quatro anos'}, {letra:'D',texto:'A batalha espiritual contra as heresias'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Por que a criação da ONU em 1945 não cumpriu a esperança de paz permanente entre as nações?',
    opcoes:[{letra:'A',texto:'Porque era uma organização comunista'}, {letra:'B',texto:'Porque os reinos humanos não podem produzir paz duradoura — somente o Reino de Deus pode segundo a Bíblia'}, {letra:'C',texto:'Porque foi criada muito tarde'}, {letra:'D',texto:'Porque não incluiu todos os países do mundo'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Salmo 146:3 alerta contra depositar confiança em quem?',
    opcoes:[{letra:'A',texto:'Nos falsos profetas somente'}, {letra:'B',texto:'\'Nos príncipes\' — nos governantes e líderes humanos'}, {letra:'C',texto:'Nos ídolos feitos de madeira e pedra'}, {letra:'D',texto:'Nos exércitos das nações'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'A expressão \'tempo designado das nações\' de Lucas 21:24 refere-se a que período?',
    opcoes:[{letra:'A',texto:'O período de 70 anos de cativeiro em Babilônia'}, {letra:'B',texto:'O período de 2.520 anos durante o qual as nações dominariam — terminando em 1914 com a instalação do Reino celestial'}, {letra:'C',texto:'Os 40 anos no deserto sob Moisés'}, {letra:'D',texto:'O período entre a destruição de Jerusalém e a fundação de Israel em 1948'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'Que sinal, além das guerras, Jesus mencionou em Mateus 24:7 que acompanharia as guerras nos últimos dias?',
    opcoes:[{letra:'A',texto:'Fome, terremotos e epidemias'}, {letra:'B',texto:'Inundações e tempestades'}, {letra:'C',texto:'Erupções vulcânicas e maremotos'}, {letra:'D',texto:'Eclipses e chuvas de meteoros'}],
    respostaCorreta:'A'
  },
  {
    categoria:'Profecias — Crise Política',
    pergunta:'A crise política e as guerras atuais motivam as Testemunhas de Jeová a fazer o quê com maior urgência?',
    opcoes:[{letra:'A',texto:'A defender seus países em guerras'}, {letra:'B',texto:'A pregar as boas novas do Reino de Deus com maior urgência — pois o fim está próximo'}, {letra:'C',texto:'A buscar soluções políticas para os conflitos'}, {letra:'D',texto:'A orar para que os governos se convertam'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'O que Jesus predisse em Mateus 24:14 que aconteceria antes do fim?',
    opcoes:[{letra:'A',texto:'\'Haverá paz em toda a terra\''}, {letra:'B',texto:'\'Estas boas novas do reino serão pregadas em toda a terra habitada, em testemunho a todas as nações; e então virá o fim\''}, {letra:'C',texto:'\'Todos os humanos se converterão a Deus\''}, {letra:'D',texto:'\'Os anjos pregam a todas as nações\''}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Quem está cumprindo hoje a profecia de Mateus 24:14 pregando em mais de 240 países e territórios?',
    opcoes:[{letra:'A',texto:'As igrejas cristãs tradicionais combinadas'}, {letra:'B',texto:'As Testemunhas de Jeová'}, {letra:'C',texto:'As missões evangélicas internacionais'}, {letra:'D',texto:'Os monges e missionários católicos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'A expressão \'terra habitada\' em Mateus 24:14 traduz qual palavra grega?',
    opcoes:[{letra:'A',texto:'Kosmos'}, {letra:'B',texto:'Oikouméne'}, {letra:'C',texto:'Aion'}, {letra:'D',texto:'Ge'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Qual é o tema central das \'boas novas do reino\' mencionadas em Mateus 24:14?',
    opcoes:[{letra:'A',texto:'A salvação individual através da fé somente'}, {letra:'B',texto:'O Reino de Deus sob Cristo que governará a terra e trará benefícios à humanidade'}, {letra:'C',texto:'O fim do mundo iminente'}, {letra:'D',texto:'A ressurreição dos mortos somente'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Em quantas línguas as Testemunhas de Jeová publicam materiais bíblicos, cumprindo Mateus 24:14?',
    opcoes:[{letra:'A',texto:'Cerca de 50 línguas'}, {letra:'B',texto:'Cerca de 200 línguas'}, {letra:'C',texto:'Mais de 1.000 línguas'}, {letra:'D',texto:'Cerca de 500 línguas'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Por que Mateus 24:14 é chamada de \'profecia de extrema importância\'?',
    opcoes:[{letra:'A',texto:'Porque foi a última profecia proferida por Jesus'}, {letra:'B',texto:'Porque indica o sinal mais significativo dos últimos dias — uma obra global de pregação jamais realizada — e determina quando virá o fim'}, {letra:'C',texto:'Porque é a mais longa profecia de Mateus'}, {letra:'D',texto:'Porque foi citada por mais profetas do que qualquer outra'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'O que é que deve ocorrer depois que as boas novas forem pregadas em toda a terra habitada, segundo Mateus 24:14?',
    opcoes:[{letra:'A',texto:'Um período de paz de mil anos antes do fim'}, {letra:'B',texto:'O fim — a grande tribulação e o Armagedom'}, {letra:'C',texto:'O retorno físico de Jesus à terra'}, {letra:'D',texto:'A reconstrução do templo de Jerusalém'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Jesus não apenas predisse o que pregamos — ele também mandou seus discípulos fazerem o quê em Mateus 28:19, 20?',
    opcoes:[{letra:'A',texto:'Construir templos em todas as nações'}, {letra:'B',texto:'Fazer discípulos de todas as nações, batizando-os e ensinando-os'}, {letra:'C',texto:'Traduzir a Bíblia para todas as línguas somente'}, {letra:'D',texto:'Reunir-se apenas nas sinagogas'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Qual anjo em Apocalipse 14:6 simboliza a proclamação das boas novas em escala mundial no tempo do fim?',
    opcoes:[{letra:'A',texto:'Miguel'}, {letra:'B',texto:'Gabriel'}, {letra:'C',texto:'Um anjo voando no meio do céu com as boas novas eternas para pregar a toda nação, tribo, língua e povo'}, {letra:'D',texto:'Saraquiel'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Em Marcos 13:10, Jesus afirmou que as boas novas devem ser pregadas primeiro para quem?',
    opcoes:[{letra:'A',texto:'Primeiro para os judeus, depois para os gentios'}, {letra:'B',texto:'Para todas as nações — nenhuma exceção'}, {letra:'C',texto:'Somente para os que já creem'}, {letra:'D',texto:'Primeiro para Jerusalém somente'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Quantos proclamadores do Reino as Testemunhas de Jeová têm ativamente ao redor do mundo?',
    opcoes:[{letra:'A',texto:'Cerca de 1 milhão'}, {letra:'B',texto:'Cerca de 4 milhões'}, {letra:'C',texto:'Mais de 8 milhões'}, {letra:'D',texto:'Cerca de 20 milhões'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Qual método de pregação as Testemunhas de Jeová usam principalmente, seguindo o padrão de Jesus e dos apóstolos?',
    opcoes:[{letra:'A',texto:'Pregação em grandes estádios públicos'}, {letra:'B',texto:'De casa em casa — de porta em porta — e em público'}, {letra:'C',texto:'Somente através da internet e TV'}, {letra:'D',texto:'Em templos e igrejas convidadas'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Paulo disse em Romanos 10:14, 15 que as pessoas não podem crer sem quê?',
    opcoes:[{letra:'A',texto:'Sem ver milagres'}, {letra:'B',texto:'Sem alguém que pregue — e como serão belos os pés dos que declaram boas novas!'}, {letra:'C',texto:'Sem ler a Bíblia por conta própria'}, {letra:'D',texto:'Sem ser batizados primeiro'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Qual versículo de Isaías predisse que \'belas novas\' seriam proclamadas e que é citado no Novo Testamento?',
    opcoes:[{letra:'A',texto:'Isaías 40:8'}, {letra:'B',texto:'Isaías 52:7 — \'Que belos são os pés do mensageiro de boas novas\''}, {letra:'C',texto:'Isaías 53:5'}, {letra:'D',texto:'Isaías 61:1 — ambos estão corretos'}],
    respostaCorreta:'D'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Jesus inaugurou seu ministério em Nazaré lendo Isaías 61:1. O que esse texto diz sobre pregar boas novas?',
    opcoes:[{letra:'A',texto:'Que os reis pregam boas novas'}, {letra:'B',texto:'\'O espírito de Jeová está sobre mim... para declarar boas novas aos pobres\''}, {letra:'C',texto:'Que os anjos pregam em todas as nações'}, {letra:'D',texto:'Que somente os sacerdotes podem pregar'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'As boas novas do Reino que as Testemunhas de Jeová pregam incluem que esperança para os mortos?',
    opcoes:[{letra:'A',texto:'Que os mortos estão no céu ou inferno imediatamente'}, {letra:'B',texto:'A esperança da ressurreição — os mortos ressuscitarão numa terra paradisíaca sob o Reino de Deus'}, {letra:'C',texto:'Que os mortos renascem em outros corpos'}, {letra:'D',texto:'Que os mortos aguardam o juízo final num purgatório'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'A profecia de Mateus 24:14 tem um cumprimento em duas etapas. Qual foi a primeira etapa?',
    opcoes:[{letra:'A',texto:'A pregação de Paulo em toda a Europa no século I'}, {letra:'B',texto:'A pregação realizada no século I EC pelos primeiros discípulos de Jesus no mundo então conhecido — Colossenses 1:23'}, {letra:'C',texto:'A pregação dos profetas hebraicos no Oriente Médio'}, {letra:'D',texto:'A pregação de João Batista no Jordão'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Paulo escreveu em Colossenses 1:23 que as boas novas tinham sido pregadas \'a toda criatura debaixo do céu\'. Isso tem que semelhança com o cumprimento atual?',
    opcoes:[{letra:'A',texto:'Nenhuma — são profecias completamente diferentes'}, {letra:'B',texto:'Foi um padrão do século I que se repete em escala global maior nos últimos dias — o cumprimento maior de Mateus 24:14'}, {letra:'C',texto:'Paulo estava exagerando na afirmação'}, {letra:'D',texto:'Isso anula a necessidade de pregarmos hoje'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'O que o site jw.org oferece que ajuda a cumprir a profecia de Mateus 24:14 digitalmente?',
    opcoes:[{letra:'A',texto:'Notícias políticas mundiais'}, {letra:'B',texto:'Estudos bíblicos, publicações e vídeos em mais de 1.000 línguas — alcançando toda a terra habitada pela internet'}, {letra:'C',texto:'Jogos religiosos para crianças somente'}, {letra:'D',texto:'Transmissões de cerimônias religiosas'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Em que sentido a expressão \'em testemunho a todas as nações\' de Mateus 24:14 é especialmente significativa?',
    opcoes:[{letra:'A',texto:'Indica que somente algumas nações precisam do testemunho'}, {letra:'B',texto:'Indica que mesmo as nações que rejeitarem a mensagem terão recebido um testemunho — Deus é justo ao julgar após avisar'}, {letra:'C',texto:'Indica que as nações serão convertidas antes do fim'}, {letra:'D',texto:'Indica que o testemunho será dado pelos tribunais internacionais'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Que texto de Atos descreve como os primeiros cristãos pregavam de casa em casa — padrão seguido pelas Testemunhas de Jeová?',
    opcoes:[{letra:'A',texto:'Atos 2:42'}, {letra:'B',texto:'Atos 20:20 — \'pregava publicamente e de casa em casa\''}, {letra:'C',texto:'Atos 17:2'}, {letra:'D',texto:'Atos 8:35'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'As boas novas do Reino incluem que promessa sobre o sofrimento humano segundo Apocalipse 21:4?',
    opcoes:[{letra:'A',texto:'Que o sofrimento diminuirá gradualmente'}, {letra:'B',texto:'\'Ele enxugará toda lágrima dos seus olhos, e a morte não existirá mais, nem haverá luto, nem clamor, nem dor\''}, {letra:'C',texto:'Que os sofrimentos são necessários para a salvação'}, {letra:'D',texto:'Que apenas os 144.000 escaparão do sofrimento'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Por que é significativo que Mateus 24:14 fala de pregar ANTES do fim, e não depois?',
    opcoes:[{letra:'A',texto:'Porque após o fim não haverá mais necessidade de escolha — o aviso deve preceder o juízo de Deus'}, {letra:'B',texto:'Porque a pregação continuará por mil anos depois do Armagedom'}, {letra:'C',texto:'Porque o fim nunca chegará enquanto houver pregação'}, {letra:'D',texto:'Porque a pregação é somente para os sobreviventes do fim'}],
    respostaCorreta:'A'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'O texto de Mateus 9:35 mostra que Jesus pregava boas novas por onde?',
    opcoes:[{letra:'A',texto:'Somente em Jerusalém'}, {letra:'B',texto:'Percorrendo todas as cidades e aldeias, ensinando nas sinagogas e pregando as boas novas do reino'}, {letra:'C',texto:'Apenas no templo de Jerusalém'}, {letra:'D',texto:'Somente nas margens do Mar da Galileia'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Qual instrução Jesus deu aos 70 discípulos que enviou para pregar, relacionada a Mateus 24:14?',
    opcoes:[{letra:'A',texto:'\'Ide somente às sinagogas\''}, {letra:'B',texto:'\'O reino de Deus chegou perto de vocês\' — pregassem de casa em casa'}, {letra:'C',texto:'\'Pregai apenas nas praças públicas\''}, {letra:'D',texto:'\'Esperem que as pessoas venham até vocês\''}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Segundo Sefanias 2:3, o que devem fazer os que desejam sobrevivir ao \'dia da ira de Jeová\'?',
    opcoes:[{letra:'A',texto:'Buscar riquezas e proteção'}, {letra:'B',texto:'\'Buscai a Jeová... buscai retidão, buscai mansidão\''}, {letra:'C',texto:'Unir-se a uma grande organização política'}, {letra:'D',texto:'Resistir aos governantes ímpios'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Que postura as Testemunhas de Jeová têm ao pregar mesmo em países com perseguição religiosa?',
    opcoes:[{letra:'A',texto:'Não pregam em países que proíbem'}, {letra:'B',texto:'Continuam a pregar obedecendo a Deus como regente em vez de aos homens — Atos 5:29'}, {letra:'C',texto:'Mudam a mensagem para não ofender o governo'}, {letra:'D',texto:'Esperam autorização legal antes de pregar'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Segundo Mateus 24:14, as boas novas devem ser pregadas \'em testemunho a todas as nações\' antes de quê?',
    opcoes:[{letra:'A',texto:'Antes do milênio de paz'}, {letra:'B',texto:'Antes do fim — a grande tribulação e o Armagedom'}, {letra:'C',texto:'Antes que Jesus volte fisicamente à terra'}, {letra:'D',texto:'Antes da reconstrução do templo de Jerusalém'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Além de pregar de porta em porta, de que outra maneira as Testemunhas de Jeová alcançam pessoas com as boas novas?',
    opcoes:[{letra:'A',texto:'Através de emissoras de rádio e televisão comerciais'}, {letra:'B',texto:'Através de carrinhos de literatura em locais públicos, informal, cartas e internet via jw.org'}, {letra:'C',texto:'Através de anúncios em jornais pagos'}, {letra:'D',texto:'Através de shows musicais e festivais'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Qual é o significado da palavra \'evangelizar\' e como se relaciona com Mateus 24:14?',
    opcoes:[{letra:'A',texto:'Evangelizar significa converter todos à religião'}, {letra:'B',texto:'Evangelizar significa declarar boas novas — e a profecia de Mateus 24:14 descreve um evangelismo global sem precedentes'}, {letra:'C',texto:'Evangelizar significa construir igrejas'}, {letra:'D',texto:'Evangelizar significa dar esmolas aos pobres'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'O site jw.org é considerado um dos sites religiosos mais visitados do mundo. Em quantos idiomas está disponível?',
    opcoes:[{letra:'A',texto:'Cerca de 100 idiomas'}, {letra:'B',texto:'Cerca de 500 idiomas'}, {letra:'C',texto:'Mais de 1.000 idiomas'}, {letra:'D',texto:'Cerca de 200 idiomas'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Qual é o conteúdo principal que as Testemunhas de Jeová pregam como \'boas novas do reino\'?',
    opcoes:[{letra:'A',texto:'Apenas mensagens sobre o apocalipse e destruição'}, {letra:'B',texto:'Que o Reino de Deus é um governo real que trará paraíso à terra, ressurreição dos mortos, saúde e paz perpétua'}, {letra:'C',texto:'Que devemos nos filiar a uma organização para ser salvos'}, {letra:'D',texto:'Que 1914 é mais importante do que a morte de Cristo'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'O texto de Atos 1:8 mostra que Jesus instruiu seus discípulos a ser testemunhas \'até a parte mais distante da terra\'. Isso se relaciona como com Mateus 24:14?',
    opcoes:[{letra:'A',texto:'Não tem relação — são instruções diferentes para épocas diferentes'}, {letra:'B',texto:'É o mandato original que seria cumprido parcialmente no século I e plenamente nos últimos dias por meio das Testemunhas de Jeová'}, {letra:'C',texto:'Significa somente que os apóstolos viajaram muito'}, {letra:'D',texto:'Refere-se somente ao testemunho que dariam ante os tribunais'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Mateus 24:14 foi pronunciada por Jesus no contexto de uma pergunta sobre o quê?',
    opcoes:[{letra:'A',texto:'A queda do Império Romano'}, {letra:'B',texto:'O sinal de sua presença e da consumação do sistema de coisas'}, {letra:'C',texto:'A fundação da Igreja Cristã'}, {letra:'D',texto:'O retorno dos judeus da Babilônia'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'As Testemunhas de Jeová oferecem estudos bíblicos gratuitos. Quantas horas de estudo bíblico são realizadas por ano aproximadamente?',
    opcoes:[{letra:'A',texto:'Cerca de 1 milhão de horas'}, {letra:'B',texto:'Cerca de 10 milhões de horas'}, {letra:'C',texto:'Mais de 8 milhões de estudos por mês'}, {letra:'D',texto:'Cerca de 100.000 estudos globais'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Por que as Testemunhas de Jeová não aceitam dinheiro pelas publicações ou pela pregação, diferente de muitas organizações religiosas?',
    opcoes:[{letra:'A',texto:'Porque as leis os proíbem de cobrar'}, {letra:'B',texto:'Porque Jesus disse: \'Gratuitamente recebestes, gratuitamente dai\' — Mateus 10:8'}, {letra:'C',texto:'Porque não precisam de dinheiro — são muito ricos'}, {letra:'D',texto:'Porque cobrar seria ilegal em muitos países'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'O texto de Mateus 24:14 diz que as boas novas serão pregadas \'em testemunho\'. O que esse testemunho implica para as nações que o rejeitam?',
    opcoes:[{letra:'A',texto:'Nenhuma consequência — cada um decide por si'}, {letra:'B',texto:'Implica responsabilidade moral — elas foram avisadas antes do juízo de Deus vir'}, {letra:'C',texto:'Que serão destruídas automaticamente sem chance'}, {letra:'D',texto:'Que precisarão de outra oportunidade após o Armagedom'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Em que sentido a obra de pregação das Testemunhas de Jeová é \'única\' no cenário religioso mundial?',
    opcoes:[{letra:'A',texto:'Por ser a maior organização religiosa do mundo'}, {letra:'B',texto:'Por ser a única organização religiosa que realiza uma obra de casa em casa, em mais de 240 países, em mais de 1.000 idiomas, de forma coordenada e voluntária'}, {letra:'C',texto:'Por usar somente tecnologia de ponta'}, {letra:'D',texto:'Por pregar apenas às camadas mais ricas da sociedade'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Segundo Mateus 24:14, o que acontecerá após as boas novas serem pregadas em toda a terra habitada?',
    opcoes:[{letra:'A',texto:'Haverá 1.000 anos de paz antes do julgamento'}, {letra:'B',texto:'O fim virá — a grande tribulação e o Armagedom'}, {letra:'C',texto:'Todas as pessoas se tornarão Testemunhas de Jeová'}, {letra:'D',texto:'O Reino de Deus será estabelecido somente após outros 500 anos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Pregação das Boas Novas',
    pergunta:'Por que a profecia de Mateus 24:14 é a mais animadora de todo o sinal composto dos últimos dias?',
    opcoes:[{letra:'A',texto:'Porque é a única boa notícia num contexto de sinais negativos — prova que Deus não esqueceu a humanidade e que o fim do sofrimento está próximo'}, {letra:'B',texto:'Porque é a mais fácil de cumprir entre todas as profecias'}, {letra:'C',texto:'Porque foi cumprida antes de todas as outras profecias'}, {letra:'D',texto:'Porque está sendo cumprida somente por poucos escolhidos'}],
    respostaCorreta:'A'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Em que cidade o profeta Miqueias predisse que o Messias nasceria, cerca de 700 anos antes?',
    opcoes:[{letra:'A',texto:'Nazaré'}, {letra:'B',texto:'Belém de Efrata'}, {letra:'C',texto:'Jerusalém'}, {letra:'D',texto:'Hebrom'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Qual acontecimento histórico levou José e Maria de Nazaré a Belém, cumprindo a profecia de Miqueias 5:2?',
    opcoes:[{letra:'A',texto:'Uma guerra regional'}, {letra:'B',texto:'Um decreto do imperador romano Augusto para um recenseamento'}, {letra:'C',texto:'Uma inundação em Nazaré'}, {letra:'D',texto:'Um sonho de José'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Em qual profecia Zacarias predisse que o Messias entraria em Jerusalém montado em que animal?',
    opcoes:[{letra:'A',texto:'Um cavalo branco de guerra'}, {letra:'B',texto:'Um jumento — \'montado sobre um jumentinho, filhote de uma jumenta\''}, {letra:'C',texto:'Um camelo'}, {letra:'D',texto:'A pé, sem animal'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Quando Jesus entrou em Jerusalém em triunfo montado no jumentinho, em que data exata do calendário judeu isso ocorreu?',
    opcoes:[{letra:'A',texto:'1º de Nisã de 33 EC'}, {letra:'B',texto:'9º de Nisã de 33 EC'}, {letra:'C',texto:'14º de Nisã de 33 EC'}, {letra:'D',texto:'1º de Tisri de 29 EC'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Segundo a profecia de Daniel 9:25, quantas \'semanas\' (de anos) deveriam passar desde a ordem de restaurar Jerusalém até o aparecimento do Messias?',
    opcoes:[{letra:'A',texto:'7 semanas'}, {letra:'B',texto:'62 semanas'}, {letra:'C',texto:'69 semanas (7 + 62)'}, {letra:'D',texto:'70 semanas completas'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Em que ano começou o período de 69 \'semanas de anos\' de Daniel 9:25 — a ordem de restaurar e reconstruir Jerusalém?',
    opcoes:[{letra:'A',texto:'586 AEC'}, {letra:'B',texto:'455 AEC'}, {letra:'C',texto:'537 AEC'}, {letra:'D',texto:'70 AEC'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'As 69 semanas de Daniel 9:25 equivalem a 483 anos (69 × 7). Quando esse período terminou?',
    opcoes:[{letra:'A',texto:'Em 29 EC — quando Jesus foi batizado e ungido como Messias'}, {letra:'B',texto:'Em 33 EC — quando Jesus morreu'}, {letra:'C',texto:'Em 70 EC — quando Jerusalém foi destruída'}, {letra:'D',texto:'Em 1914 — início dos últimos dias'}],
    respostaCorreta:'A'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O Salmo 22:18 predisse que fariam o quê com as vestes do Messias?',
    opcoes:[{letra:'A',texto:'Queimar suas vestes'}, {letra:'B',texto:'\'Repartem entre si as minhas roupas e sobre a minha veste lançam sortes\''}, {letra:'C',texto:'Guardar suas vestes como relíquia'}, {letra:'D',texto:'Devolver suas vestes à família'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O Salmo 22:16 predisse o que aconteceria com as mãos e os pés do Messias?',
    opcoes:[{letra:'A',texto:'Seriam ungidos com óleo perfumado'}, {letra:'B',texto:'\'Traspassaram as minhas mãos e os meus pés\''}, {letra:'C',texto:'Seriam lavados pelos discípulos'}, {letra:'D',texto:'Seriam cobertos com folhas de figueira'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Em que ano Jesus foi batizado e ungido com espírito santo — tornando-se o Messias (\'o ungido\')?',
    opcoes:[{letra:'A',texto:'1 EC'}, {letra:'B',texto:'29 EC'}, {letra:'C',texto:'33 EC'}, {letra:'D',texto:'27 EC'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O texto de Isaías 53:3 predisse que o Messias seria o quê, refletindo como Jesus foi tratado?',
    opcoes:[{letra:'A',texto:'Glorificado e celebrado por todos'}, {letra:'B',texto:'\'Desprezado e abandonado pelos homens, homem de dores\''}, {letra:'C',texto:'Adorado como rei desde o nascimento'}, {letra:'D',texto:'Aceito com entusiasmo por todos os líderes religiosos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Isaías 53:7 predisse que o Messias ficaria quieto diante de seus acusadores. Onde isso se cumpriu?',
    opcoes:[{letra:'A',texto:'Diante de Pilatos e dos sumos sacerdotes — Jesus permaneceu em silêncio ante as acusações'}, {letra:'B',texto:'Quando Jesus entrou em Jerusalém'}, {letra:'C',texto:'Quando Jesus foi batizado'}, {letra:'D',texto:'Quando Jesus foi tentado por Satanás'}],
    respostaCorreta:'A'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O texto de Zacarias 11:12, 13 predisse que o Messias seria traído por quanto dinheiro — e para onde iria esse dinheiro?',
    opcoes:[{letra:'A',texto:'50 peças de prata — para a tesouraria do templo'}, {letra:'B',texto:'30 peças de prata — atiradas na casa de Jeová e usadas para comprar o campo do oleiro'}, {letra:'C',texto:'20 peças de ouro — devolvidas ao traidor'}, {letra:'D',texto:'100 moedas de bronze — dadas aos pobres'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Quem traiu Jesus por 30 peças de prata, cumprindo a profecia de Zacarias 11:12?',
    opcoes:[{letra:'A',texto:'Pedro'}, {letra:'B',texto:'Judas Iscariotes'}, {letra:'C',texto:'Tomé'}, {letra:'D',texto:'Simão o Zelote'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Em que dia do calendário judaico Jesus morreu — cumprindo a profecia de Daniel 9:27 de ser \'cortado\' na metade da 70ª semana?',
    opcoes:[{letra:'A',texto:'1º de Nisã'}, {letra:'B',texto:'9º de Nisã'}, {letra:'C',texto:'14º de Nisã — a Páscoa de 33 EC'}, {letra:'D',texto:'10º de Tisri — Yom Kippur'}],
    respostaCorreta:'C'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'A profecia de Daniel 9:26 diz que depois do Messias ser \'cortado\', o povo de um \'príncipe\' destruiria a cidade. Esse \'príncipe\' é quem?',
    opcoes:[{letra:'A',texto:'César Augusto'}, {letra:'B',texto:'Tito — general romano cujos exércitos destruíram Jerusalém em 70 EC'}, {letra:'C',texto:'Herodes Antipas'}, {letra:'D',texto:'Pôncio Pilatos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O profeta Isaías predisse que o Messias nasceria de uma virgem. Que texto declara isso?',
    opcoes:[{letra:'A',texto:'Isaías 9:6'}, {letra:'B',texto:'Isaías 7:14 — \'uma virgem ficará grávida e dará à luz um filho\''}, {letra:'C',texto:'Isaías 40:3'}, {letra:'D',texto:'Isaías 53:1'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Qual nome significa \'Deus está conosco\' e foi aplicado a Jesus cumprindo Isaías 7:14?',
    opcoes:[{letra:'A',texto:'Jesuá'}, {letra:'B',texto:'Emanuel'}, {letra:'C',texto:'Imanol'}, {letra:'D',texto:'Messias'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O texto de Oséias 11:1 diz \'Do Egito chamei o meu filho\'. Como isso se cumpriu em Jesus?',
    opcoes:[{letra:'A',texto:'Jesus passou toda a infância no Egito'}, {letra:'B',texto:'José e Maria fugiram com o menino Jesus para o Egito e depois voltaram — cumprindo Oséias 11:1'}, {letra:'C',texto:'Jesus pregou no Egito quando adulto'}, {letra:'D',texto:'Os discípulos de Jesus foram ao Egito'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Isaías 9:1, 2 predisse que \'um grande luz\' brilharia em qual região onde Jesus realizou muito de seu ministério?',
    opcoes:[{letra:'A',texto:'Judeia e Jerusalém'}, {letra:'B',texto:'Galileia — a terra de Zebulom e Naftali, além do Jordão'}, {letra:'C',texto:'Samaritanos e Fenícios'}, {letra:'D',texto:'Negev e Beerseba'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O Salmo 41:9 predisse que um amigo íntimo do Messias o trairia. Como isso se cumpriu?',
    opcoes:[{letra:'A',texto:'Pedro o negou três vezes'}, {letra:'B',texto:'Judas Iscariotes — um dos 12 — traiu Jesus com um beijo'}, {letra:'C',texto:'Tomé duvidou da ressurreição'}, {letra:'D',texto:'Todos os discípulos fugiram no Getsêmani'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Em qual texto Jesus é chamado de \'a raiz e a descendência de Davi\' — cumprindo as profecias sobre sua linhagem real?',
    opcoes:[{letra:'A',texto:'Mateus 1:1 — \'filho de Davi\''}, {letra:'B',texto:'Apocalipse 22:16 — \'Eu sou a raiz e a descendência de Davi\''}, {letra:'C',texto:'Lucas 3:23'}, {letra:'D',texto:'Ambas as opções A e B estão corretas'}],
    respostaCorreta:'D'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O Salmo 16:10 predisse que o Messias não veria a corrupção. Como isso foi cumprido?',
    opcoes:[{letra:'A',texto:'Jesus nunca pecou em vida'}, {letra:'B',texto:'Jesus foi ressuscitado antes que seu corpo se corrompesse'}, {letra:'C',texto:'Jesus ascendeu ao céu sem morrer'}, {letra:'D',texto:'Jesus recebeu um corpo espiritual antes da morte'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Qual foi o intervalo de tempo entre a morte e a ressurreição de Jesus, e qual profecia Jesus deu que confirma isso?',
    opcoes:[{letra:'A',texto:'24 horas — profecia de \'um dia e uma noite\''}, {letra:'B',texto:'Três dias e três noites — Mateus 12:40 comparando ao de Jonas no peixe'}, {letra:'C',texto:'Sete dias — como a semana da criação'}, {letra:'D',texto:'40 dias — como Moisés no monte'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Por que o nascimento de Jesus em Belém é um exemplo notável de como profecias bíblicas se cumprem de forma improvável?',
    opcoes:[{letra:'A',texto:'Porque Belém era uma cidade enorme e rica'}, {letra:'B',texto:'Porque Maria e José moravam em Nazaré — somente o decreto romano de recenseamento os levou a Belém, cumprindo Miqueias 5:2 de forma que humanos não poderiam arranjar'}, {letra:'C',texto:'Porque os magos sabiam antecipadamente onde ir'}, {letra:'D',texto:'Porque os sacerdotes organizaram o nascimento lá'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Segundo o texto de Isaías 53:5, o Messias sofreria por que razão?',
    opcoes:[{letra:'A',texto:'Por seus próprios erros'}, {letra:'B',texto:'\'Mas ele foi traspassado por causa das nossas transgressões; foi esmagado por causa das nossas culpas\''}, {letra:'C',texto:'Por causa dos pecados dos líderes religiosos'}, {letra:'D',texto:'Porque era vontade dos romanos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Em que texto João Batista cumpriu a profecia de Isaías 40:3 — \'uma voz de alguém clamando no deserto\'?',
    opcoes:[{letra:'A',texto:'João pregou no deserto da Judeia, preparando o caminho para Jesus'}, {letra:'B',texto:'João pregou em Jerusalém no templo'}, {letra:'C',texto:'João pregou nas sinagogas da Galileia'}, {letra:'D',texto:'João pregou nas margens do Mar Mediterrâneo'}],
    respostaCorreta:'A'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Isaías 53:9 predisse que o Messias seria enterrado entre os ricos. Como isso se cumpriu?',
    opcoes:[{letra:'A',texto:'Jesus foi enterrado numa tumba pública comum'}, {letra:'B',texto:'José de Arimateia — um homem rico — ofereceu sua própria tumba nova para Jesus'}, {letra:'C',texto:'Os romanos providenciaram um sepulcro especial'}, {letra:'D',texto:'Os discípulos compraram um sepulcro de um rico'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O Salmo 118:22 fala de \'a pedra que os construtores rejeitaram\'. Jesus aplicou esse texto a si mesmo em que ocasião?',
    opcoes:[{letra:'A',texto:'Quando entrou em Jerusalém em triunfo'}, {letra:'B',texto:'Após contar a parábola dos lavradores homicidas — os líderes religiosos eram os construtores que o rejeitaram'}, {letra:'C',texto:'Na Última Ceia'}, {letra:'D',texto:'No Getsêmani'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Quantas profecias messiânicas Jesus cumpriu, segundo os estudiosos da Bíblia?',
    opcoes:[{letra:'A',texto:'Cerca de 12 profecias'}, {letra:'B',texto:'Mais de 300 profecias específicas do Antigo Testamento'}, {letra:'C',texto:'Apenas 7 profecias principais'}, {letra:'D',texto:'Exatamente 70 profecias'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Qual foi a reação dos sacerdotes e fariseus ao verem Jesus cumprir tantas profecias?',
    opcoes:[{letra:'A',texto:'Aceitaram-no imediatamente como Messias'}, {letra:'B',texto:'Rejeitaram-no e procuraram matar Jesus — sendo eles próprios o cumprimento de profecias sobre os que rejeitariam o Messias'}, {letra:'C',texto:'Ficaram impressionados e foram seus seguidores'}, {letra:'D',texto:'Permaneceram neutros e indiferentes'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O texto de Daniel 9:27 diz que o Messias \'faria cessar o sacrifício e a oferta\'. Como isso se cumpriu em 33 EC?',
    opcoes:[{letra:'A',texto:'Jesus destruiu o templo pessoalmente'}, {letra:'B',texto:'Com a morte de Jesus — o sacrifício perfeito — os sacrifícios animais da Lei Mosaica deixaram de ter valor diante de Deus'}, {letra:'C',texto:'Os romanos proibiram os sacrifícios em 33 EC'}, {letra:'D',texto:'Jesus ordenou que parassem os sacrifícios'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Em que sentido o cumprimento de tantas profecias por Jesus prova que a Bíblia é de origem divina?',
    opcoes:[{letra:'A',texto:'Não prova nada — pode ser coincidência'}, {letra:'B',texto:'É matematicamente impossível que uma pessoa cumpra centenas de profecias específicas por acaso — prova a inspiração divina da Bíblia'}, {letra:'C',texto:'Apenas prova que Jesus era bom em história judaica'}, {letra:'D',texto:'Prova somente que Jesus leu muito o Antigo Testamento'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O que significa o título \'Messias\' em hebraico e \'Cristo\' em grego?',
    opcoes:[{letra:'A',texto:'\'Filho de Deus\''}, {letra:'B',texto:'\'O Ungido\' — aquele separado por Deus para uma missão especial'}, {letra:'C',texto:'\'O Salvador\''}, {letra:'D',texto:'\'O Eterno\''}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'A profecia de Miqueias 5:2 não apenas predisse o local de nascimento do Messias — mas também afirmou o quê sobre suas origens?',
    opcoes:[{letra:'A',texto:'Que ele viria de uma família pobre'}, {letra:'B',texto:'\'Suas origens são desde os tempos antigos, desde os dias de longa data\' — indicando preexistência celestial'}, {letra:'C',texto:'Que ele seria o primogênito de uma grande família'}, {letra:'D',texto:'Que sua mãe seria uma sacerdotisa'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Qual texto de Gênesis 49:10 predisse que o cetro/poder não sairia de Judá até que \'Siló\' viesse — e como Jesus cumpriu isso?',
    opcoes:[{letra:'A',texto:'Jesus era da tribo de Judá e sua vinda marcou o surgimento do governante prometido, o herdeiro do cetro'}, {letra:'B',texto:'Jesus não era da tribo de Judá — por isso não se aplica'}, {letra:'C',texto:'Siló refere-se à cidade de Siló, não ao Messias'}, {letra:'D',texto:'O cetro saiu de Judá antes de Jesus nascer'}],
    respostaCorreta:'A'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Segundo o Evangelho de João 19:36, nenhum osso de Jesus foi quebrado na estaca. Que profecia do Antigo Testamento isso cumpriu?',
    opcoes:[{letra:'A',texto:'Isaías 53:5'}, {letra:'B',texto:'Êxodo 12:46 / Salmo 34:20 — \'nenhum dos seus ossos será quebrado\''}, {letra:'C',texto:'Números 9:12'}, {letra:'D',texto:'Ambas as opções B e C estão corretas'}],
    respostaCorreta:'D'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O profeta Zacarias predisse que quando o Messias viesse como Rei, ele seria caracterizado como o quê?',
    opcoes:[{letra:'A',texto:'\'Altivo e poderoso em batalha\''}, {letra:'B',texto:'\'Justo e salvador é ele, humilde e montado em um jumento\''}, {letra:'C',texto:'\'Rico em ouro e prata\''}, {letra:'D',texto:'\'Rodeado de grande exército\''}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O texto de Isaías 42:1-4 descreve o \'servo de Jeová\'. Como Jesus cumpriu esses versículos?',
    opcoes:[{letra:'A',texto:'Jesus era servente dos sacerdotes'}, {letra:'B',texto:'Jesus era o servo escolhido de Jeová — recebia seu espírito, proclamava justiça às nações e não gritava nem levantava a voz nas ruas'}, {letra:'C',texto:'Jesus serviu durante 40 anos antes de seu ministério'}, {letra:'D',texto:'Esses versículos se referem a Israel, não a Jesus'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O que Pedro afirmou em Atos 3:24 sobre as profecias e Jesus?',
    opcoes:[{letra:'A',texto:'Que apenas Moisés havia predito sobre Jesus'}, {letra:'B',texto:'Que todos os profetas desde Samuel em diante predisseram os dias em que Jesus estava — e que Jesus é o cumprimento dessas profecias'}, {letra:'C',texto:'Que as profecias sobre o Messias ainda estavam por se cumprir'}, {letra:'D',texto:'Que somente Isaías havia predito corretamente sobre Jesus'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O que o apóstolo João registrou sobre o propósito de escrever sobre os sinais de Jesus em João 20:30, 31?',
    opcoes:[{letra:'A',texto:'Para provar que Jesus era um homem comum'}, {letra:'B',texto:'\'Para que acrediteis que Jesus é o Cristo, o Filho de Deus, e para que, crendo, tenhais vida em seu nome\''}, {letra:'C',texto:'Para registrar apenas os milagres físicos de Jesus'}, {letra:'D',texto:'Para contradizer as afirmações dos sacerdotes'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'A profecia de Malaquias 3:1 \'eis que envio o meu mensageiro que preparará o caminho diante de mim\' foi cumprida por quem?',
    opcoes:[{letra:'A',texto:'Por Elias literalmente'}, {letra:'B',texto:'Por João Batista — o mensageiro que preparou o caminho para Jesus'}, {letra:'C',texto:'Pelos apóstolos coletivamente'}, {letra:'D',texto:'Por Moisés em sentido figurado'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O texto de Salmo 2:7 diz \'Tu és meu filho; hoje eu te tornei pai\'. Quando isso se aplicou a Jesus de forma especial?',
    opcoes:[{letra:'A',texto:'No nascimento de Jesus em Belém'}, {letra:'B',texto:'No batismo de Jesus em 29 EC — quando Jeová disse do céu: \'Este é meu filho amado\''}, {letra:'C',texto:'Na transfiguração de Jesus no monte'}, {letra:'D',texto:'Na ressurreição de Jesus'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Qual é o significado profético de Jesus ter nascido de uma mulher, relacionando-se com Gênesis 3:15?',
    opcoes:[{letra:'A',texto:'Que todas as mulheres dariam descendentes messiânicos'}, {letra:'B',texto:'Jesus é o descendente prometido da \'mulher\' em Gênesis 3:15 — o que esmagaria a cabeça da serpente'}, {letra:'C',texto:'Que Maria era especialmente escolhida por ser perfeita'}, {letra:'D',texto:'Que o nascimento virginal é o único aspecto cumprido de Gênesis 3:15'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Jesus disse em Lucas 24:44 que as Escrituras deviam cumprir-se. A quais Escrituras ele se referia?',
    opcoes:[{letra:'A',texto:'Somente aos Salmos'}, {letra:'B',texto:'À lei de Moisés, aos Profetas e aos Salmos — toda a Escritura Hebraica que falava dele'}, {letra:'C',texto:'Somente ao livro de Isaías'}, {letra:'D',texto:'Às cartas dos apóstolos'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'A profecia de Isaías 53:12 diz que o Messias seria \'contado entre os transgressores\'. Como isso se cumpriu?',
    opcoes:[{letra:'A',texto:'Jesus foi preso junto com os discípulos'}, {letra:'B',texto:'Jesus foi crucificado entre dois malfeitores — criminosos condenados'}, {letra:'C',texto:'Jesus foi acusado de ser um revolucionário político'}, {letra:'D',texto:'Jesus frequentou locais frequentados por pecadores'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Segundo a profecia de Zacarias 12:10, os que trespassaram o Messias olharão para ele e o lamentarão. Quando começa o cumprimento desta profecia?',
    opcoes:[{letra:'A',texto:'Já se cumpriu completamente em 33 EC'}, {letra:'B',texto:'Tem um cumprimento futuro quando todas as tribos da terra lamentarão ao ver o sinal do Filho do Homem — Mateus 24:30'}, {letra:'C',texto:'Nunca se cumprirá literalmente'}, {letra:'D',texto:'Ocorreu na destruição de Jerusalém em 70 EC'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'O fato de Jesus ter cumprido tantas profecias deve provocar que reação em nós?',
    opcoes:[{letra:'A',texto:'Ceticismo — pode ser coincidência'}, {letra:'B',texto:'Fé na Bíblia como Palavra de Deus e em Jesus como o Messias prometido, o Filho de Deus'}, {letra:'C',texto:'Indiferença — o passado não importa'}, {letra:'D',texto:'Apenas admiração histórica sem compromisso pessoal'}],
    respostaCorreta:'B'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Qual texto de Hebreus confirma que Jesus se tornou o sumo sacerdote eterno — cumprindo a profecia do Salmo 110:4?',
    opcoes:[{letra:'A',texto:'Hebreus 4:14-16'}, {letra:'B',texto:'Hebreus 6:20 — sacerdote segundo a ordem de Melquisedeque para sempre'}, {letra:'C',texto:'Hebreus 9:11, 12'}, {letra:'D',texto:'Todas as opções anteriores estão corretas'}],
    respostaCorreta:'D'
  },
  {
    categoria:'Profecias — Jesus e as Profecias',
    pergunta:'Por que a profecia de Miqueias 5:2 sobre o nascimento em Belém é considerada extraordinariamente precisa?',
    opcoes:[{letra:'A',texto:'Porque Belém era a única cidade possível no contexto histórico'}, {letra:'B',texto:'Porque especificou não apenas a nação, nem apenas a região, mas a cidade exata — Belém de Efrata — dentre todas as cidades de Judá, séculos antes do nascimento'}, {letra:'C',texto:'Porque todos os profetas mencionaram Belém'}, {letra:'D',texto:'Porque Belém era a cidade de Davi e qualquer descendente de Davi nasceria lá'}],
    respostaCorreta:'B'
  }
];

// ── Embaralha array (Fisher-Yates) ──────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── Marcos por conquista ─────────────────────────────────
function verificarMarcos(player) {
  const marcos = [];
  if (player.acertos === 5)                          marcos.push('acertos_5');
  if (player.acertos === 10)                         marcos.push('acertos_10');
  if (player.streak > 0 && player.streak % 3 === 0) marcos.push('sequencia_3');
  return marcos;
}

// ============================================================
export class QuizRoom {
  constructor(state, env) {
    this.state    = state;
    this.env      = env;
    this.sessions = new Map();
    this.game = {
      status: 'lobby',
      players: [],          // { id, name, score, acertos, erros, streak, foto }
      buzzerWinner: null,
      perguntaAtual: null,
      opcoes: [],           // [{ letra, texto }]
      respostaCorreta: '',  // 'A' | 'B' | 'C' | 'D'
      perguntaIndex: 0,
      fila: [],
    };
  }

  async fetch(request) {
    const url = new URL(request.url);

    // ── HTTP API (não-WebSocket) ─────────────────────────
    if (request.headers.get('Upgrade') !== 'websocket') {
      const action = url.searchParams.get('action');

      // GET ?action=listar → retorna histórico desta sala (usado pelo global)
      if (action === 'listar') {
        const dados = await this.state.storage.get('registros') || [];
        return new Response(JSON.stringify(dados), {
          headers: { 'Content-Type': 'application/json',
                     'Access-Control-Allow-Origin': '*' },
        });
      }
      // POST ?action=salvar → grava um registro (chamado internamente)
      if (action === 'salvar' && request.method === 'POST') {
        const registro = await request.json();
        let registros = await this.state.storage.get('registros') || [];
        registros.unshift(registro);                // mais recente primeiro
        if (registros.length > 300) registros = registros.slice(0, 300);
        await this.state.storage.put('registros', registros);
        return new Response('ok', { headers: { 'Access-Control-Allow-Origin': '*' } });
      }
      return new Response('WebSocket esperado', { status: 426 });
    }

    const [client, server] = Object.values(new WebSocketPair());
    this.connect(server, new URL(request.url));
    return new Response(null, { status: 101, webSocket: client,
      headers: { 'Access-Control-Allow-Origin': '*' } });
  }

  connect(ws, url) {
    ws.accept();
    const type = url.searchParams.get('type') || 'player';
    const name = decodeURIComponent(url.searchParams.get('name') || 'Jogador');
    const id   = crypto.randomUUID();

    // Captura o nome da sala na primeira conexão
    if (!this.roomName) this.roomName = url.searchParams.get('room') || 'desconhecida';

    this.sessions.set(id, { ws, type, name });

    if (type === 'player') {
      this.game.players.push({ id, name, score: 0, acertos: 0, erros: 0, streak: 0, foto: null });
      this.broadcast({ type: 'players_updated', players: this.game.players });
    }

    ws.send(JSON.stringify({ type: 'welcome', id, name }));
    ws.send(JSON.stringify({ type: 'sync', state: this.safeState() }));

    ws.addEventListener('message', e => {
      try { this.onMessage(id, JSON.parse(e.data)); } catch {}
    });

    ws.addEventListener('close', () => {
      this.sessions.delete(id);
      if (type === 'player') {
        this.game.players = this.game.players.filter(p => p.id !== id);
        this.broadcast({ type: 'players_updated', players: this.game.players });
      }
    });

    ws.addEventListener('error', () => this.sessions.delete(id));
  }

  onMessage(senderId, data) {
    const session = this.sessions.get(senderId);
    if (!session) return;

    switch (data.type) {

      // ── JOGADOR: enviar foto/avatar ─────────────────────
      case 'set_foto': {
        if (session.type !== 'player') break;
        const pFoto = this.game.players.find(p => p.id === senderId);
        if (pFoto && data.foto) pFoto.foto = data.foto;
        break;
      }

      // ── ANFITRIÃO: animação de abertura ─────────────────
      case 'game_intro':
        if (session.type !== 'host') break;
        this.broadcast({ type: 'game_intro' });
        break;

      // ── ANFITRIÃO: iniciar jogo ─────────────────────────
      case 'start_game':
        if (session.type !== 'host') break;
        this.game.fila = shuffle(PERGUNTAS);
        this.game.perguntaIndex = 0;
        this.game.iniciadoEm = Date.now();
        this.game.players.forEach(p => { p.score = 0; p.acertos = 0; p.erros = 0; p.streak = 0; });
        this.broadcast({ type: 'players_updated', players: this.game.players });
        this.enviarProximaPergunta();
        break;

      // ── ANFITRIÃO: abrir buzzer ─────────────────────────
      case 'activate_buzzer':
        if (session.type !== 'host') break;
        this.game.status = 'buzzer_aberto';
        this.game.buzzerWinner = null;
        this.broadcast({ type: 'buzzer_active' });
        break;

      // ── JOGADOR: apertar buzzer ─────────────────────────
      case 'buzz':
        if (session.type !== 'player') break;
        if (this.game.status !== 'buzzer_aberto') break;
        this.game.status = 'respondendo';
        this.game.buzzerWinner = { id: senderId, name: session.name };
        {
          const winnerPlayer = this.game.players.find(p => p.id === senderId);
          this.broadcast({ type: 'buzz_winner', winnerId: senderId, winnerName: session.name, winnerFoto: winnerPlayer?.foto || null });
        }
        break;

      // ── ANFITRIÃO: acertou ──────────────────────────────
      case 'correct': {
        if (session.type !== 'host') break;
        this.game.status = 'resultado';
        const PONTOS = 20;

        const winner = this.game.players.find(p => p.id === this.game.buzzerWinner?.id);
        let marcos = [];
        if (winner) {
          winner.score   += PONTOS;
          winner.acertos += 1;
          winner.streak  += 1;
          marcos = verificarMarcos(winner);
        }

        this.broadcast({
          type:            'result',
          correct:         true,
          winnerId:        this.game.buzzerWinner?.id   || '',
          winnerName:      this.game.buzzerWinner?.name || '',
          respostaCorreta: this.game.respostaCorreta,
          scoreDelta:      PONTOS,
          players:         this.game.players,
          marcos,
        });
        break;
      }

      // ── ANFITRIÃO: errou ────────────────────────────────
      case 'wrong': {
        if (session.type !== 'host') break;
        this.game.status = 'aguardando';

        const loser = this.game.players.find(p => p.id === this.game.buzzerWinner?.id);
        if (loser) {
          loser.score  = Math.max(0, loser.score - 5);
          loser.streak = 0;
          loser.erros  = (loser.erros || 0) + 1;
        }

        this.broadcast({
          type:            'result',
          correct:         false,
          winnerId:        this.game.buzzerWinner?.id   || '',
          winnerName:      this.game.buzzerWinner?.name || '',
          respostaCorreta: this.game.respostaCorreta,
          scoreDelta:      -5,
          players:         this.game.players,
          marcos:          [],
        });
        break;
      }

      // ── ANFITRIÃO: próxima pergunta ─────────────────────
      case 'next_question':
        if (session.type !== 'host') break;
        this.enviarProximaPergunta();
        break;

      // ── ANFITRIÃO: encerrar ─────────────────────────────
      case 'end_game':
        if (session.type !== 'host') break;
        this.game.status = 'lobby';
        {
          const ranking = [...this.game.players].sort((a, b) => b.score - a.score);
          this.broadcast({ type: 'game_ended', ranking });
          this.salvarHistorico(ranking); // grava no histórico global
        }
        break;
    }
  }

  enviarProximaPergunta() {
    if (this.game.perguntaIndex >= this.game.fila.length) {
      const ranking = [...this.game.players].sort((a, b) => b.score - a.score);
      this.broadcast({ type: 'game_ended', ranking });
      this.salvarHistorico(ranking); // grava no histórico global
      return;
    }

    const pergunta = this.game.fila[this.game.perguntaIndex];

    this.game.perguntaAtual   = pergunta;
    this.game.opcoes          = pergunta.opcoes;
    this.game.respostaCorreta = pergunta.respostaCorreta;
    this.game.perguntaIndex++;
    this.game.status          = 'aguardando';
    this.game.buzzerWinner    = null;

    // TV e jogadores: pergunta + opções (SEM a resposta correta)
    this.broadcast({
      type:      'nova_pergunta',
      numero:    this.game.perguntaIndex,
      total:     this.game.fila.length,
      categoria: pergunta.categoria,
      pergunta:  pergunta.pergunta,
      opcoes:    pergunta.opcoes,
      players:   this.game.players,
    });

    // Somente anfitrião: resposta correta
    this.broadcastTo(['host'], {
      type:            'nova_pergunta_host',
      numero:          this.game.perguntaIndex,
      total:           this.game.fila.length,
      categoria:       pergunta.categoria,
      pergunta:        pergunta.pergunta,
      opcoes:          pergunta.opcoes,
      respostaCorreta: pergunta.respostaCorreta,
      players:         this.game.players,
    });
  }

  // ── Métodos auxiliares ────────────────────────────────────
  safeState() {
    return {
      status:          this.game.status,
      perguntaIndex:   this.game.perguntaIndex,
      totalPerguntas:  this.game.fila.length,
      players:         this.game.players,
      buzzerWinner:    this.game.buzzerWinner,
      perguntaAtual:   this.game.perguntaAtual
        ? {
            numero:    this.game.perguntaIndex,
            total:     this.game.fila.length,
            categoria: this.game.perguntaAtual.categoria,
            pergunta:  this.game.perguntaAtual.pergunta,
            opcoes:    this.game.perguntaAtual.opcoes,
          }
        : null,
    };
  }

  broadcast(msg) {
    const txt = JSON.stringify(msg);
    for (const { ws } of this.sessions.values()) {
      try { ws.send(txt); } catch {}
    }
  }

  broadcastTo(types, msg) {
    const txt = JSON.stringify(msg);
    for (const { ws, type } of this.sessions.values()) {
      if (types.includes(type)) {
        try { ws.send(txt); } catch {}
      }
    }
  }

  salvarHistorico(ranking) {
    if (!this.game.iniciadoEm) return;
    if (this.game.players.length < 2) return;
    const registro = {
      sala:      this.roomName || 'desconhecida',
      inicio:    this.game.iniciadoEm,
      fim:       Date.now(),
      perguntas: this.game.perguntaIndex || 0,
      jogadores: ranking.map(p => ({
        name:   p.name,
        score:  p.score,
        acertos: p.acertos || 0,
        erros:   p.erros   || 0,
        streak:  p.streak  || 0,
      })),
    };
    try {
      const globalId = this.env.QUIZ_ROOM.idFromName('__HISTORIA_GLOBAL__');
      const globalDO = this.env.QUIZ_ROOM.get(globalId);
      globalDO.fetch(new Request('https://quiz.internal/?action=salvar', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(registro),
      })).catch(() => {});
    } catch {}
  }
}

// ============================================================
// Worker principal — roteamento HTTP / WebSocket
// ============================================================
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // ── Cabeçalhos CORS para todas as respostas ───────────
    const cors = {
      'Access-Control-Allow-Origin':  '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    // ── /admin/historico — lista todas as partidas ────────
    if (url.pathname === '/admin/historico') {
      const globalId = env.QUIZ_ROOM.idFromName('__HISTORIA_GLOBAL__');
      const globalDO = env.QUIZ_ROOM.get(globalId);
      const res = await globalDO.fetch(
        new Request('https://quiz.internal/?action=listar')
      );
      const dados = await res.json();
      return new Response(JSON.stringify(dados), {
        headers: { 'Content-Type': 'application/json', ...cors },
      });
    }

    // ── /room/:nome — conectar numa sala ──────────────────
    const matchRoom = url.pathname.match(/^\/room\/([A-Z0-9\-]+)$/i);
    if (matchRoom) {
      const roomName = matchRoom[1].toUpperCase();
      const id = env.QUIZ_ROOM.idFromName(roomName);
      const room = env.QUIZ_ROOM.get(id);
      return room.fetch(request);
    }

    // ── Assets estáticos (admin.html, host.html, etc.) ───
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    // ── Fallback sem assets ───────────────────────────────
    return new Response('Desafio Bíblico do Pingão — servidor ativo.',
      { headers: { 'Content-Type': 'text/plain', ...cors } });
  },
};
