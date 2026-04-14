// CARTAS DE PROFECIA — PARTE 5: Mateus 24:14 / Pregação das Boas Novas (cartas 161–200)

const CARTAS_PREGACAO = [
  {
    id: 161, categoria: "Pregação das Boas Novas", dificuldade: "fácil",
    pergunta: "O que Jesus predisse em Mateus 24:14 que aconteceria antes do fim?",
    opcoes: ["'Haverá paz em toda a terra'", "'Estas boas novas do reino serão pregadas em toda a terra habitada, em testemunho a todas as nações; e então virá o fim'", "'Todos os humanos se converterão a Deus'", "'Os anjos pregam a todas as nações'"],
    resposta: 1, referencia: "Mateus 24:14"
  },
  {
    id: 162, categoria: "Pregação das Boas Novas", dificuldade: "fácil",
    pergunta: "Quem está cumprindo hoje a profecia de Mateus 24:14 pregando em mais de 240 países e territórios?",
    opcoes: ["As igrejas cristãs tradicionais combinadas", "As Testemunhas de Jeová", "As missões evangélicas internacionais", "Os monges e missionários católicos"],
    resposta: 1, referencia: "Mateus 24:14 — cumprimento atual"
  },
  {
    id: 163, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "A expressão 'terra habitada' em Mateus 24:14 traduz qual palavra grega?",
    opcoes: ["Kosmos", "Oikouméne", "Aion", "Ge"],
    resposta: 1, referencia: "Mateus 24:14 — oikouméne"
  },
  {
    id: 164, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "Qual é o tema central das 'boas novas do reino' mencionadas em Mateus 24:14?",
    opcoes: ["A salvação individual através da fé somente", "O Reino de Deus sob Cristo que governará a terra e trará benefícios à humanidade", "O fim do mundo iminente", "A ressurreição dos mortos somente"],
    resposta: 1, referencia: "Mateus 24:14; Mateus 6:9, 10"
  },
  {
    id: 165, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "Em quantas línguas as Testemunhas de Jeová publicam materiais bíblicos, cumprindo Mateus 24:14?",
    opcoes: ["Cerca de 50 línguas", "Cerca de 200 línguas", "Mais de 1.000 línguas", "Cerca de 500 línguas"],
    resposta: 2, referencia: "Mateus 24:14 — cumprimento em mais de 1.000 línguas"
  },
  {
    id: 166, categoria: "Pregação das Boas Novas", dificuldade: "difícil",
    pergunta: "Por que Mateus 24:14 é chamada de 'profecia de extrema importância'?",
    opcoes: ["Porque foi a última profecia proferida por Jesus", "Porque indica o sinal mais significativo dos últimos dias — uma obra global de pregação jamais realizada — e determina quando virá o fim", "Porque é a mais longa profecia de Mateus", "Porque foi citada por mais profetas do que qualquer outra"],
    resposta: 1, referencia: "Mateus 24:14 — importância"
  },
  {
    id: 167, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "O que é que deve ocorrer depois que as boas novas forem pregadas em toda a terra habitada, segundo Mateus 24:14?",
    opcoes: ["Um período de paz de mil anos antes do fim", "O fim — a grande tribulação e o Armagedom", "O retorno físico de Jesus à terra", "A reconstrução do templo de Jerusalém"],
    resposta: 1, referencia: "Mateus 24:14 — 'então virá o fim'"
  },
  {
    id: 168, categoria: "Pregação das Boas Novas", dificuldade: "fácil",
    pergunta: "Jesus não apenas predisse o que pregamos — ele também mandou seus discípulos fazerem o quê em Mateus 28:19, 20?",
    opcoes: ["Construir templos em todas as nações", "Fazer discípulos de todas as nações, batizando-os e ensinando-os", "Traduzir a Bíblia para todas as línguas somente", "Reunir-se apenas nas sinagogas"],
    resposta: 1, referencia: "Mateus 28:19, 20"
  },
  {
    id: 169, categoria: "Pregação das Boas Novas", dificuldade: "difícil",
    pergunta: "Qual anjo em Apocalipse 14:6 simboliza a proclamação das boas novas em escala mundial no tempo do fim?",
    opcoes: ["Miguel", "Gabriel", "Um anjo voando no meio do céu com as boas novas eternas para pregar a toda nação, tribo, língua e povo", "Saraquiel"],
    resposta: 2, referencia: "Apocalipse 14:6"
  },
  {
    id: 170, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "Em Marcos 13:10, Jesus afirmou que as boas novas devem ser pregadas primeiro para quem?",
    opcoes: ["Primeiro para os judeus, depois para os gentios", "Para todas as nações — nenhuma exceção", "Somente para os que já creem", "Primeiro para Jerusalém somente"],
    resposta: 1, referencia: "Marcos 13:10"
  },
  {
    id: 171, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "Quantos proclamadores do Reino as Testemunhas de Jeová têm ativamente ao redor do mundo?",
    opcoes: ["Cerca de 1 milhão", "Cerca de 4 milhões", "Mais de 8 milhões", "Cerca de 20 milhões"],
    resposta: 2, referencia: "Mateus 24:14 — cumprimento atual"
  },
  {
    id: 172, categoria: "Pregação das Boas Novas", dificuldade: "fácil",
    pergunta: "Qual método de pregação as Testemunhas de Jeová usam principalmente, seguindo o padrão de Jesus e dos apóstolos?",
    opcoes: ["Pregação em grandes estádios públicos", "De casa em casa — de porta em porta — e em público", "Somente através da internet e TV", "Em templos e igrejas convidadas"],
    resposta: 1, referencia: "Atos 20:20; Mateus 24:14"
  },
  {
    id: 173, categoria: "Pregação das Boas Novas", dificuldade: "difícil",
    pergunta: "Paulo disse em Romanos 10:14, 15 que as pessoas não podem crer sem quê?",
    opcoes: ["Sem ver milagres", "Sem alguém que pregue — e como serão belos os pés dos que declaram boas novas\!", "Sem ler a Bíblia por conta própria", "Sem ser batizados primeiro"],
    resposta: 1, referencia: "Romanos 10:14, 15"
  },
  {
    id: 174, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "Qual versículo de Isaías predisse que 'belas novas' seriam proclamadas e que é citado no Novo Testamento?",
    opcoes: ["Isaías 40:8", "Isaías 52:7 — 'Que belos são os pés do mensageiro de boas novas'", "Isaías 53:5", "Isaías 61:1 — ambos estão corretos"],
    resposta: 3, referencia: "Isaías 52:7; 61:1 — boas novas"
  },
  {
    id: 175, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "Jesus inaugurou seu ministério em Nazaré lendo Isaías 61:1. O que esse texto diz sobre pregar boas novas?",
    opcoes: ["Que os reis pregam boas novas", "'O espírito de Jeová está sobre mim... para declarar boas novas aos pobres'", "Que os anjos pregam em todas as nações", "Que somente os sacerdotes podem pregar"],
    resposta: 1, referencia: "Lucas 4:17-19; Isaías 61:1"
  },
  {
    id: 176, categoria: "Pregação das Boas Novas", dificuldade: "fácil",
    pergunta: "As boas novas do Reino que as Testemunhas de Jeová pregam incluem que esperança para os mortos?",
    opcoes: ["Que os mortos estão no céu ou inferno imediatamente", "A esperança da ressurreição — os mortos ressuscitarão numa terra paradisíaca sob o Reino de Deus", "Que os mortos renascem em outros corpos", "Que os mortos aguardam o juízo final num purgatório"],
    resposta: 1, referencia: "João 5:28, 29; Atos 24:15"
  },
  {
    id: 177, categoria: "Pregação das Boas Novas", dificuldade: "difícil",
    pergunta: "A profecia de Mateus 24:14 tem um cumprimento em duas etapas. Qual foi a primeira etapa?",
    opcoes: ["A pregação de Paulo em toda a Europa no século I", "A pregação realizada no século I EC pelos primeiros discípulos de Jesus no mundo então conhecido — Colossenses 1:23", "A pregação dos profetas hebraicos no Oriente Médio", "A pregação de João Batista no Jordão"],
    resposta: 1, referencia: "Colossenses 1:23; Mateus 24:14"
  },
  {
    id: 178, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "Paulo escreveu em Colossenses 1:23 que as boas novas tinham sido pregadas 'a toda criatura debaixo do céu'. Isso tem que semelhança com o cumprimento atual?",
    opcoes: ["Nenhuma — são profecias completamente diferentes", "Foi um padrão do século I que se repete em escala global maior nos últimos dias — o cumprimento maior de Mateus 24:14", "Paulo estava exagerando na afirmação", "Isso anula a necessidade de pregarmos hoje"],
    resposta: 1, referencia: "Colossenses 1:23; Mateus 24:14"
  },
  {
    id: 179, categoria: "Pregação das Boas Novas", dificuldade: "fácil",
    pergunta: "O que o site jw.org oferece que ajuda a cumprir a profecia de Mateus 24:14 digitalmente?",
    opcoes: ["Notícias políticas mundiais", "Estudos bíblicos, publicações e vídeos em mais de 1.000 línguas — alcançando toda a terra habitada pela internet", "Jogos religiosos para crianças somente", "Transmissões de cerimônias religiosas"],
    resposta: 1, referencia: "Mateus 24:14 — era digital"
  },
  {
    id: 180, categoria: "Pregação das Boas Novas", dificuldade: "difícil",
    pergunta: "Em que sentido a expressão 'em testemunho a todas as nações' de Mateus 24:14 é especialmente significativa?",
    opcoes: ["Indica que somente algumas nações precisam do testemunho", "Indica que mesmo as nações que rejeitarem a mensagem terão recebido um testemunho — Deus é justo ao julgar após avisar", "Indica que as nações serão convertidas antes do fim", "Indica que o testemunho será dado pelos tribunais internacionais"],
    resposta: 1, referencia: "Mateus 24:14 — 'em testemunho'"
  },
  {
    id: 181, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "Que texto de Atos descreve como os primeiros cristãos pregavam de casa em casa — padrão seguido pelas Testemunhas de Jeová?",
    opcoes: ["Atos 2:42", "Atos 20:20 — 'pregava publicamente e de casa em casa'", "Atos 17:2", "Atos 8:35"],
    resposta: 1, referencia: "Atos 20:20"
  },
  {
    id: 182, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "As boas novas do Reino incluem que promessa sobre o sofrimento humano segundo Apocalipse 21:4?",
    opcoes: ["Que o sofrimento diminuirá gradualmente", "'Ele enxugará toda lágrima dos seus olhos, e a morte não existirá mais, nem haverá luto, nem clamor, nem dor'", "Que os sofrimentos são necessários para a salvação", "Que apenas os 144.000 escaparão do sofrimento"],
    resposta: 1, referencia: "Apocalipse 21:4"
  },
  {
    id: 183, categoria: "Pregação das Boas Novas", dificuldade: "difícil",
    pergunta: "Por que é significativo que Mateus 24:14 fala de pregar ANTES do fim, e não depois?",
    opcoes: ["Porque após o fim não haverá mais necessidade de escolha — o aviso deve preceder o juízo de Deus", "Porque a pregação continuará por mil anos depois do Armagedom", "Porque o fim nunca chegará enquanto houver pregação", "Porque a pregação é somente para os sobreviventes do fim"],
    resposta: 0, referencia: "Mateus 24:14 — 'e então virá o fim'"
  },
  {
    id: 184, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "O texto de Mateus 9:35 mostra que Jesus pregava boas novas por onde?",
    opcoes: ["Somente em Jerusalém", "Percorrendo todas as cidades e aldeias, ensinando nas sinagogas e pregando as boas novas do reino", "Apenas no templo de Jerusalém", "Somente nas margens do Mar da Galileia"],
    resposta: 1, referencia: "Mateus 9:35"
  },
  {
    id: 185, categoria: "Pregação das Boas Novas", dificuldade: "fácil",
    pergunta: "Qual instrução Jesus deu aos 70 discípulos que enviou para pregar, relacionada a Mateus 24:14?",
    opcoes: ["'Ide somente às sinagogas'", "'O reino de Deus chegou perto de vocês' — pregassem de casa em casa", "'Pregai apenas nas praças públicas'", "'Esperem que as pessoas venham até vocês'"],
    resposta: 1, referencia: "Lucas 10:1, 9"
  },
  {
    id: 186, categoria: "Pregação das Boas Novas", dificuldade: "difícil",
    pergunta: "Segundo Sefanias 2:3, o que devem fazer os que desejam sobrevivir ao 'dia da ira de Jeová'?",
    opcoes: ["Buscar riquezas e proteção", "'Buscai a Jeová... buscai retidão, buscai mansidão'", "Unir-se a uma grande organização política", "Resistir aos governantes ímpios"],
    resposta: 1, referencia: "Sefanias 2:3"
  },
  {
    id: 187, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "Que postura as Testemunhas de Jeová têm ao pregar mesmo em países com perseguição religiosa?",
    opcoes: ["Não pregam em países que proíbem", "Continuam a pregar obedecendo a Deus como regente em vez de aos homens — Atos 5:29", "Mudam a mensagem para não ofender o governo", "Esperam autorização legal antes de pregar"],
    resposta: 1, referencia: "Atos 5:29; Mateus 24:14"
  },
  {
    id: 188, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "Segundo Mateus 24:14, as boas novas devem ser pregadas 'em testemunho a todas as nações' antes de quê?",
    opcoes: ["Antes do milênio de paz", "Antes do fim — a grande tribulação e o Armagedom", "Antes que Jesus volte fisicamente à terra", "Antes da reconstrução do templo de Jerusalém"],
    resposta: 1, referencia: "Mateus 24:14"
  },
  {
    id: 189, categoria: "Pregação das Boas Novas", dificuldade: "fácil",
    pergunta: "Além de pregar de porta em porta, de que outra maneira as Testemunhas de Jeová alcançam pessoas com as boas novas?",
    opcoes: ["Através de emissoras de rádio e televisão comerciais", "Através de carrinhos de literatura em locais públicos, informal, cartas e internet via jw.org", "Através de anúncios em jornais pagos", "Através de shows musicais e festivais"],
    resposta: 1, referencia: "Mateus 24:14 — diversidade de métodos"
  },
  {
    id: 190, categoria: "Pregação das Boas Novas", dificuldade: "difícil",
    pergunta: "Qual é o significado da palavra 'evangelizar' e como se relaciona com Mateus 24:14?",
    opcoes: ["Evangelizar significa converter todos à religião", "Evangelizar significa declarar boas novas — e a profecia de Mateus 24:14 descreve um evangelismo global sem precedentes", "Evangelizar significa construir igrejas", "Evangelizar significa dar esmolas aos pobres"],
    resposta: 1, referencia: "Mateus 24:14; Romanos 10:15"
  },
  {
    id: 191, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "O site jw.org é considerado um dos sites religiosos mais visitados do mundo. Em quantos idiomas está disponível?",
    opcoes: ["Cerca de 100 idiomas", "Cerca de 500 idiomas", "Mais de 1.000 idiomas", "Cerca de 200 idiomas"],
    resposta: 2, referencia: "Mateus 24:14 — jw.org"
  },
  {
    id: 192, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "Qual é o conteúdo principal que as Testemunhas de Jeová pregam como 'boas novas do reino'?",
    opcoes: ["Apenas mensagens sobre o apocalipse e destruição", "Que o Reino de Deus é um governo real que trará paraíso à terra, ressurreição dos mortos, saúde e paz perpétua", "Que devemos nos filiar a uma organização para ser salvos", "Que 1914 é mais importante do que a morte de Cristo"],
    resposta: 1, referencia: "Mateus 24:14; Daniel 2:44; João 5:28, 29"
  },
  {
    id: 193, categoria: "Pregação das Boas Novas", dificuldade: "difícil",
    pergunta: "O texto de Atos 1:8 mostra que Jesus instruiu seus discípulos a ser testemunhas 'até a parte mais distante da terra'. Isso se relaciona como com Mateus 24:14?",
    opcoes: ["Não tem relação — são instruções diferentes para épocas diferentes", "É o mandato original que seria cumprido parcialmente no século I e plenamente nos últimos dias por meio das Testemunhas de Jeová", "Significa somente que os apóstolos viajaram muito", "Refere-se somente ao testemunho que dariam ante os tribunais"],
    resposta: 1, referencia: "Atos 1:8; Mateus 24:14"
  },
  {
    id: 194, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "Mateus 24:14 foi pronunciada por Jesus no contexto de uma pergunta sobre o quê?",
    opcoes: ["A queda do Império Romano", "O sinal de sua presença e da consumação do sistema de coisas", "A fundação da Igreja Cristã", "O retorno dos judeus da Babilônia"],
    resposta: 1, referencia: "Mateus 24:3, 14"
  },
  {
    id: 195, categoria: "Pregação das Boas Novas", dificuldade: "fácil",
    pergunta: "As Testemunhas de Jeová oferecem estudos bíblicos gratuitos. Quantas horas de estudo bíblico são realizadas por ano aproximadamente?",
    opcoes: ["Cerca de 1 milhão de horas", "Cerca de 10 milhões de horas", "Mais de 8 milhões de estudos por mês", "Cerca de 100.000 estudos globais"],
    resposta: 2, referencia: "Mateus 24:14 — obra de ensino"
  },
  {
    id: 196, categoria: "Pregação das Boas Novas", dificuldade: "difícil",
    pergunta: "Por que as Testemunhas de Jeová não aceitam dinheiro pelas publicações ou pela pregação, diferente de muitas organizações religiosas?",
    opcoes: ["Porque as leis os proíbem de cobrar", "Porque Jesus disse: 'Gratuitamente recebestes, gratuitamente dai' — Mateus 10:8", "Porque não precisam de dinheiro — são muito ricos", "Porque cobrar seria ilegal em muitos países"],
    resposta: 1, referencia: "Mateus 10:8"
  },
  {
    id: 197, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "O texto de Mateus 24:14 diz que as boas novas serão pregadas 'em testemunho'. O que esse testemunho implica para as nações que o rejeitam?",
    opcoes: ["Nenhuma consequência — cada um decide por si", "Implica responsabilidade moral — elas foram avisadas antes do juízo de Deus vir", "Que serão destruídas automaticamente sem chance", "Que precisarão de outra oportunidade após o Armagedom"],
    resposta: 1, referencia: "Mateus 24:14 — 'em testemunho'"
  },
  {
    id: 198, categoria: "Pregação das Boas Novas", dificuldade: "médio",
    pergunta: "Em que sentido a obra de pregação das Testemunhas de Jeová é 'única' no cenário religioso mundial?",
    opcoes: ["Por ser a maior organização religiosa do mundo", "Por ser a única organização religiosa que realiza uma obra de casa em casa, em mais de 240 países, em mais de 1.000 idiomas, de forma coordenada e voluntária", "Por usar somente tecnologia de ponta", "Por pregar apenas às camadas mais ricas da sociedade"],
    resposta: 1, referencia: "Mateus 24:14"
  },
  {
    id: 199, categoria: "Pregação das Boas Novas", dificuldade: "fácil",
    pergunta: "Segundo Mateus 24:14, o que acontecerá após as boas novas serem pregadas em toda a terra habitada?",
    opcoes: ["Haverá 1.000 anos de paz antes do julgamento", "O fim virá — a grande tribulação e o Armagedom", "Todas as pessoas se tornarão Testemunhas de Jeová", "O Reino de Deus será estabelecido somente após outros 500 anos"],
    resposta: 1, referencia: "Mateus 24:14"
  },
  {
    id: 200, categoria: "Pregação das Boas Novas", dificuldade: "difícil",
    pergunta: "Por que a profecia de Mateus 24:14 é a mais animadora de todo o sinal composto dos últimos dias?",
    opcoes: ["Porque é a única boa notícia num contexto de sinais negativos — prova que Deus não esqueceu a humanidade e que o fim do sofrimento está próximo", "Porque é a mais fácil de cumprir entre todas as profecias", "Porque foi cumprida antes de todas as outras profecias", "Porque está sendo cumprida somente por poucos escolhidos"],
    resposta: 0, referencia: "Mateus 24:14; Lucas 21:28"
  }
];

if (typeof module \!== 'undefined') module.exports = { CARTAS_PREGACAO };
