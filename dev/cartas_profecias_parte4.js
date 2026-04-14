// CARTAS DE PROFECIA — PARTE 4: Crise Política e Guerras (cartas 121–160)

const CARTAS_CRISE = [
  {
    id: 121, categoria: "Crise Política", dificuldade: "fácil",
    pergunta: "O que Jesus predisse em Mateus 24:7 sobre conflitos entre povos e governos?",
    opcoes: ["Que as nações viveriam em paz crescente", "'Nação se levantará contra nação e reino contra reino'", "Que apenas uma grande guerra ocorreria", "Que os governos se uniriam em paz"],
    resposta: 1, referencia: "Mateus 24:7"
  },
  {
    id: 122, categoria: "Crise Política", dificuldade: "fácil",
    pergunta: "Em que ano começou a Primeira Guerra Mundial — o evento que marcou o início dos últimos dias?",
    opcoes: ["1904", "1910", "1914", "1918"],
    resposta: 2, referencia: "1914 — início dos últimos dias"
  },
  {
    id: 123, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "Que profecia paralela em Apocalipse 6:4 predisse guerras nos últimos dias?",
    opcoes: ["'Haverá paz por toda a terra'", "'A paz seria tirada da terra e os homens se matariam uns aos outros'", "'Um exército celestial combateria as nações'", "'Os reis se renderiam sem luta'"],
    resposta: 1, referencia: "Apocalipse 6:4"
  },
  {
    id: 124, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "O que a expressão 'rumores de guerras' em Mateus 24:6 indica sobre os últimos dias?",
    opcoes: ["Que haverá apenas boatos, sem guerras reais", "Que além das guerras reais, haverá tensão e ameaças de conflito constantes entre as nações", "Que as guerras serão apenas nos meios de comunicação", "Que apenas as guerras civis estão incluídas"],
    resposta: 1, referencia: "Mateus 24:6"
  },
  {
    id: 125, categoria: "Crise Política", dificuldade: "difícil",
    pergunta: "Segundo Daniel 2:44, o que o Reino de Deus fará com todos os reinos humanos?",
    opcoes: ["Reformará os governos humanos", "Os esmagará e porá fim a eles, mas o próprio Reino subsistirá para sempre", "Convencerá os governantes a se tornarem cristãos", "Gradualmente substituirá os governos ao longo de mil anos"],
    resposta: 1, referencia: "Daniel 2:44"
  },
  {
    id: 126, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "O que representam os 'sete tempos' da profecia de Daniel 4 e como se relacionam com 1914?",
    opcoes: ["Sete séculos de paz entre as nações", "Um período de 2.520 anos que terminou em outubro de 1914, quando Cristo foi instalado como Rei celestial", "Sete períodos de 70 anos cada de cativeiro", "Sete reinos que surgiriam antes do fim"],
    resposta: 1, referencia: "Daniel 4; Lucas 21:24"
  },
  {
    id: 127, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "Jesus disse em Mateus 24:6 que 'é preciso que tudo isso aconteça'. O que isso indica?",
    opcoes: ["Que as guerras são causadas por Deus diretamente", "Que o cumprimento dessas profecias é inevitável — Deus sabia antecipadamente que ocorreriam", "Que os cristãos devem participar das guerras", "Que as guerras purificam a humanidade"],
    resposta: 1, referencia: "Mateus 24:6"
  },
  {
    id: 128, categoria: "Crise Política", dificuldade: "fácil",
    pergunta: "Quantas guerras mundiais devastadoras ocorreram desde 1914, cumprindo a profecia de Mateus 24:7?",
    opcoes: ["Nenhuma — foi tudo paz", "Uma — Primeira Guerra Mundial", "Duas — Primeira e Segunda Guerra Mundiais, além de inúmeros conflitos regionais", "Cinco guerras mundiais"],
    resposta: 2, referencia: "Mateus 24:7 — cumprimento desde 1914"
  },
  {
    id: 129, categoria: "Crise Política", dificuldade: "difícil",
    pergunta: "Qual texto de Jeremias predisse desastres e espada por toda a terra antes do fim do sistema de coisas?",
    opcoes: ["Jeremias 4:19-21", "Jeremias 25:31-33", "Jeremias 31:33", "Jeremias 10:10"],
    resposta: 1, referencia: "Jeremias 25:31-33"
  },
  {
    id: 130, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "A palavra grega para 'tumultos' em Lucas 21:9 indica o quê, além de guerras?",
    opcoes: ["Somente guerras entre exércitos", "Distúrbios políticos, revoltas, desordem civil e instabilidade política", "Apenas guerras religiosas", "Conflitos astronômicos"],
    resposta: 1, referencia: "Lucas 21:9 — 'tumultos'"
  },
  {
    id: 131, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "A Primeira Guerra Mundial matou aproximadamente quantas pessoas, confirmando a magnitude do sinal de Mateus 24:7?",
    opcoes: ["Cerca de 500.000", "Cerca de 3 milhões", "Mais de 17 milhões", "Mais de 50 milhões"],
    resposta: 2, referencia: "Mateus 24:7 — Primeira Guerra Mundial"
  },
  {
    id: 132, categoria: "Crise Política", dificuldade: "difícil",
    pergunta: "A Segunda Guerra Mundial foi um dos conflitos mais mortíferos da história. Quantas vidas custou aproximadamente?",
    opcoes: ["Cerca de 5 milhões", "Cerca de 20 milhões", "Cerca de 70 a 85 milhões", "Cerca de 200 milhões"],
    resposta: 2, referencia: "Mateus 24:7 — Segunda Guerra Mundial"
  },
  {
    id: 133, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "Segundo Apocalipse 17:14, o que acontecerá às nações que se opuserem ao Reino de Deus?",
    opcoes: ["Serão convertidas ao verdadeiro culto", "O Cordeiro as vencerá, junto com os chamados e escolhidos e fiéis", "Serão julgadas por 1.000 anos antes do fim", "Serão entregues a Satanás"],
    resposta: 1, referencia: "Apocalipse 17:14"
  },
  {
    id: 134, categoria: "Crise Política", dificuldade: "fácil",
    pergunta: "Segundo as Testemunhas de Jeová, qual foi o único período de relativa paz mundial registrado antes de 1914?",
    opcoes: ["O período napoleônico", "A Pax Romana do século I", "O período vitoriano — a chamada 'Pax Britannica' do século XIX", "A era medieval"],
    resposta: 2, referencia: "História — Pax Britannica antes de 1914"
  },
  {
    id: 135, categoria: "Crise Política", dificuldade: "difícil",
    pergunta: "Que texto de Isaías predisse que no futuro 'nação não levantará espada contra nação'? Isso ainda está por cumprir-se como?",
    opcoes: ["Isaías 2:4 — se cumpre no Reino de Deus que transformará a humanidade", "Isaías 9:6 — já se cumpriu em 29 EC", "Isaías 11:1 — se cumpriu em 1914", "Isaías 65:25 — se cumpre através da ONU"],
    resposta: 0, referencia: "Isaías 2:4"
  },
  {
    id: 136, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "Qual organização internacional foi criada após a Primeira Guerra Mundial prometendo paz, mas fracassou?",
    opcoes: ["ONU — Organização das Nações Unidas", "Liga das Nações", "OTAN — Organização do Tratado do Atlântico Norte", "Corte Internacional de Haia"],
    resposta: 1, referencia: "Mateus 24:7 — fracasso da Liga das Nações"
  },
  {
    id: 137, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "O que o texto de 1 Tessalonicenses 5:3 predisse sobre promessas de paz dos governos humanos?",
    opcoes: ["Que as promessas de paz se cumprirão gradualmente", "'Quando estiverem dizendo: paz e segurança\! então é que de repente a destruição lhes sobrevirá'", "Que a paz virá após grande tribulação", "Que os governos humanos conseguirão a paz antes do fim"],
    resposta: 1, referencia: "1 Tessalonicenses 5:3"
  },
  {
    id: 138, categoria: "Crise Política", dificuldade: "difícil",
    pergunta: "Segundo Daniel 2, a estátua com cabeça de ouro, peito de prata, ventre de bronze e pernas de ferro representam o quê?",
    opcoes: ["Diferentes eras da história judaica", "Impérios mundiais em sucessão — Babilônia, Medo-Pérsia, Grécia e Roma — todos a serem destruídos pelo Reino de Deus", "As quatro tribos principais de Israel", "Os quatro evangelhos"],
    resposta: 1, referencia: "Daniel 2:31-44"
  },
  {
    id: 139, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "A pedra que golpeou a estátua em Daniel 2 e que se tornou uma grande montanha representa o quê?",
    opcoes: ["O exército romano", "O Reino de Deus que destruirá todos os reinos humanos e encherá toda a terra", "O povo judeu que retornou do exílio", "A Igreja Cristã"],
    resposta: 1, referencia: "Daniel 2:44, 45"
  },
  {
    id: 140, categoria: "Crise Política", dificuldade: "fácil",
    pergunta: "As guerras e crises políticas dos últimos dias provam que os humanos são incapazes de fazer o quê?",
    opcoes: ["De construir tecnologia avançada", "De governar-se a si mesmos com sucesso — confirmando a necessidade do Reino de Deus", "De viver em comunidade", "De criar leis justas"],
    resposta: 1, referencia: "Jeremias 10:23; Mateus 24:7"
  },
  {
    id: 141, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "O texto de Jeremias 10:23 diz que 'não compete ao homem' fazer o quê?",
    opcoes: ["Governar outros países", "Dirigir os seus próprios passos — o governo autônomo do homem é limitado", "Criar armas de guerra", "Estabelecer fronteiras nacionais"],
    resposta: 1, referencia: "Jeremias 10:23"
  },
  {
    id: 142, categoria: "Crise Política", dificuldade: "difícil",
    pergunta: "Segundo Apocalipse 19:19, o que ocorrerá às potências militares da terra no Armagedom?",
    opcoes: ["Serão convertidas e se renderão voluntariamente", "Reunirão para combater o Cavaleiro no cavalo branco — mas serão derrotadas", "Serão julgadas no tribunal celestial", "Serão neutralizadas pacificamente"],
    resposta: 1, referencia: "Apocalipse 19:19-21"
  },
  {
    id: 143, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "O que a expressão bíblica 'tempo do fim' indica sobre os acontecimentos políticos mundiais?",
    opcoes: ["Que o fim já passou", "Que vivemos num período especial predito na profecia de Daniel — um tempo de guerras, crises e transformações sem precedentes", "Que o tempo vai acabar literalmente", "Que só os especialistas podem entender"],
    resposta: 1, referencia: "Daniel 12:4; Mateus 24:7"
  },
  {
    id: 144, categoria: "Crise Política", dificuldade: "fácil",
    pergunta: "O que Jesus disse para não deixar que as guerras e perturbações os assustassem?",
    opcoes: ["'Esses sinais nunca ocorrerão'", "'É preciso que estas coisas aconteçam primeiro, mas o fim não vem logo'", "'Entrem em colapso, pois o fim chegou'", "'Nenhuma nação sobreviverá'"],
    resposta: 1, referencia: "Lucas 21:9"
  },
  {
    id: 145, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "Quantos conflitos armados ocorreram no mundo durante o século XX, segundo dados históricos que confirmam Mateus 24:7?",
    opcoes: ["Menos de 10", "Cerca de 50", "Mais de 160 conflitos armados", "Exatamente 2 guerras mundiais"],
    resposta: 2, referencia: "Mateus 24:7 — conflitos do séc. XX"
  },
  {
    id: 146, categoria: "Crise Política", dificuldade: "difícil",
    pergunta: "O que o cavalo vermelho de Apocalipse 6:4 simboliza nos últimos dias?",
    opcoes: ["O comunismo e o socialismo", "A guerra — 'a paz foi tirada da terra' e 'os homens se matam uns aos outros'", "O derramamento de sangue dos mártires cristãos", "O domínio romano sobre as nações"],
    resposta: 1, referencia: "Apocalipse 6:4"
  },
  {
    id: 147, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "Segundo a Bíblia, qual governante humano tem o poder de trazer paz duradoura entre as nações?",
    opcoes: ["Um líder da ONU escolhido por consenso mundial", "Nenhum governante humano — somente o Reino de Deus sob Cristo pode trazer paz duradoura", "O papa como líder espiritual universal", "Um super-estado mundial formado por todas as nações"],
    resposta: 1, referencia: "Isaías 9:6, 7; Daniel 2:44"
  },
  {
    id: 148, categoria: "Crise Política", dificuldade: "difícil",
    pergunta: "Em que sentido a crise política mundial atual é uma 'boa notícia' para as Testemunhas de Jeová?",
    opcoes: ["Porque eles se beneficiam da instabilidade", "Porque confirma que as profecias são verdadeiras e que a libertação — o Reino de Deus — está próxima", "Porque a crise diminuirá a perseguição religiosa", "Porque a ONU trará paz antes do Armagedom"],
    resposta: 1, referencia: "Lucas 21:28; Mateus 24:14"
  },
  {
    id: 149, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "A profecia de Ezequiel 38 e 39 descreve que evento ao final dos últimos dias?",
    opcoes: ["Uma guerra entre judeus e árabes", "O ataque de Gogue (poderes do norte) contra o povo de Deus, que Jeová pessoalmente desfará", "A invasão romana de Jerusalém em 70 EC", "A batalha de Megido no século VIII AEC"],
    resposta: 1, referencia: "Ezequiel 38:14-23"
  },
  {
    id: 150, categoria: "Crise Política", dificuldade: "fácil",
    pergunta: "O que o Reino de Deus fará pelas nações e povos, segundo Isaías 2:4?",
    opcoes: ["Unificará as nações numa federação mundial", "Julgará entre as nações — elas transformarão suas espadas em relhas de arado e não aprenderão mais guerra", "Destruirá todas as nações sem exceção", "Criará um governo paralelo ao das nações"],
    resposta: 1, referencia: "Isaías 2:4"
  },
  {
    id: 151, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "Que evento político específico em 1914 foi o gatilho para a Primeira Guerra Mundial?",
    opcoes: ["A invasão da Polônia", "O assassinato do arquiduque Francisco Ferdinando em Sarajevo", "A revolução russa", "A queda do Império Otomano"],
    resposta: 1, referencia: "1914 — início dos últimos dias"
  },
  {
    id: 152, categoria: "Crise Política", dificuldade: "difícil",
    pergunta: "Segundo Daniel 12:1, quem se levantará em favor do povo de Deus durante o tempo de angústia sem precedentes?",
    opcoes: ["O profeta Elias", "Miguel, o grande príncipe", "Gabriel, o mensageiro divino", "Os anjos das sete congregações"],
    resposta: 1, referencia: "Daniel 12:1"
  },
  {
    id: 153, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "A expressão 'nação contra nação' em Mateus 24:7 foi notavelmente cumprida em que escala em 1914?",
    opcoes: ["Em nível regional — apenas Europa", "Pela primeira vez em escala verdadeiramente mundial — uma guerra que envolveu nações de todos os continentes", "Em nível local — apenas conflitos civis", "Nunca foi cumprida de forma abrangente"],
    resposta: 1, referencia: "Mateus 24:7 — Primeira Guerra Mundial"
  },
  {
    id: 154, categoria: "Crise Política", dificuldade: "fácil",
    pergunta: "O que as Testemunhas de Jeová fazem durante guerras e conflitos políticos?",
    opcoes: ["Apoiam o governo de seu país em todas as guerras", "Permanecem neutros politicamente e continuam pregando as boas novas do Reino de Deus", "Fogem para países neutros sempre", "Pedem proteção divina através de jeûns e vigílias"],
    resposta: 1, referencia: "João 17:16; Mateus 24:14"
  },
  {
    id: 155, categoria: "Crise Política", dificuldade: "difícil",
    pergunta: "O que Revelação 16:14 chama de 'batalha do grande dia de Deus, o Todo-Poderoso'?",
    opcoes: ["A batalha de Jerusalém em 70 EC", "Har-Magedom — o conflito final em que os reis da terra serão derrotados", "A guerra de 1914 que durou quatro anos", "A batalha espiritual contra as heresias"],
    resposta: 1, referencia: "Apocalipse 16:14, 16"
  },
  {
    id: 156, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "Por que a criação da ONU em 1945 não cumpriu a esperança de paz permanente entre as nações?",
    opcoes: ["Porque era uma organização comunista", "Porque os reinos humanos não podem produzir paz duradoura — somente o Reino de Deus pode segundo a Bíblia", "Porque foi criada muito tarde", "Porque não incluiu todos os países do mundo"],
    resposta: 1, referencia: "Daniel 2:44; Salmo 146:3"
  },
  {
    id: 157, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "Salmo 146:3 alerta contra depositar confiança em quem?",
    opcoes: ["Nos falsos profetas somente", "'Nos príncipes' — nos governantes e líderes humanos", "Nos ídolos feitos de madeira e pedra", "Nos exércitos das nações"],
    resposta: 1, referencia: "Salmo 146:3"
  },
  {
    id: 158, categoria: "Crise Política", dificuldade: "difícil",
    pergunta: "A expressão 'tempo designado das nações' de Lucas 21:24 refere-se a que período?",
    opcoes: ["O período de 70 anos de cativeiro em Babilônia", "O período de 2.520 anos durante o qual as nações dominariam — terminando em 1914 com a instalação do Reino celestial", "Os 40 anos no deserto sob Moisés", "O período entre a destruição de Jerusalém e a fundação de Israel em 1948"],
    resposta: 1, referencia: "Lucas 21:24"
  },
  {
    id: 159, categoria: "Crise Política", dificuldade: "médio",
    pergunta: "Que sinal, além das guerras, Jesus mencionou em Mateus 24:7 que acompanharia as guerras nos últimos dias?",
    opcoes: ["Fome, terremotos e epidemias", "Inundações e tempestades", "Erupções vulcânicas e maremotos", "Eclipses e chuvas de meteoros"],
    resposta: 0, referencia: "Mateus 24:7"
  },
  {
    id: 160, categoria: "Crise Política", dificuldade: "fácil",
    pergunta: "A crise política e as guerras atuais motivam as Testemunhas de Jeová a fazer o quê com maior urgência?",
    opcoes: ["A defender seus países em guerras", "A pregar as boas novas do Reino de Deus com maior urgência — pois o fim está próximo", "A buscar soluções políticas para os conflitos", "A orar para que os governos se convertam"],
    resposta: 1, referencia: "Mateus 24:14; Lucas 21:28"
  }
];

if (typeof module \!== 'undefined') module.exports = { CARTAS_CRISE };
