// CARTAS DE PROFECIA — PARTE 6: Jesus Cumpriu Profecias Messiânicas (cartas 201–250)

const CARTAS_MESSIAS = [
  {
    id: 201, categoria: "Jesus e as Profecias", dificuldade: "fácil",
    pergunta: "Em que cidade o profeta Miqueias predisse que o Messias nasceria, cerca de 700 anos antes?",
    opcoes: ["Nazaré", "Belém de Efrata", "Jerusalém", "Hebrom"],
    resposta: 1, referencia: "Miqueias 5:2; Lucas 2:4-7"
  },
  {
    id: 202, categoria: "Jesus e as Profecias", dificuldade: "fácil",
    pergunta: "Qual acontecimento histórico levou José e Maria de Nazaré a Belém, cumprindo a profecia de Miqueias 5:2?",
    opcoes: ["Uma guerra regional", "Um decreto do imperador romano Augusto para um recenseamento", "Uma inundação em Nazaré", "Um sonho de José"],
    resposta: 1, referencia: "Lucas 2:1-7; Miqueias 5:2"
  },
  {
    id: 203, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Em qual profecia Zacarias predisse que o Messias entraria em Jerusalém montado em que animal?",
    opcoes: ["Um cavalo branco de guerra", "Um jumento — 'montado sobre um jumentinho, filhote de uma jumenta'", "Um camelo", "A pé, sem animal"],
    resposta: 1, referencia: "Zacarias 9:9; Mateus 21:5"
  },
  {
    id: 204, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Quando Jesus entrou em Jerusalém em triunfo montado no jumentinho, em que data exata do calendário judeu isso ocorreu?",
    opcoes: ["1º de Nisã de 33 EC", "9º de Nisã de 33 EC", "14º de Nisã de 33 EC", "1º de Tisri de 29 EC"],
    resposta: 1, referencia: "Zacarias 9:9; João 12:12-15 — 9 de Nisã"
  },
  {
    id: 205, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Segundo a profecia de Daniel 9:25, quantas 'semanas' (de anos) deveriam passar desde a ordem de restaurar Jerusalém até o aparecimento do Messias?",
    opcoes: ["7 semanas", "62 semanas", "69 semanas (7 + 62)", "70 semanas completas"],
    resposta: 2, referencia: "Daniel 9:25 — 69 semanas de anos = 483 anos"
  },
  {
    id: 206, categoria: "Jesus e as Profecias", dificuldade: "difícil",
    pergunta: "Em que ano começou o período de 69 'semanas de anos' de Daniel 9:25 — a ordem de restaurar e reconstruir Jerusalém?",
    opcoes: ["586 AEC", "455 AEC", "537 AEC", "70 AEC"],
    resposta: 1, referencia: "Daniel 9:25 — 455 AEC"
  },
  {
    id: 207, categoria: "Jesus e as Profecias", dificuldade: "difícil",
    pergunta: "As 69 semanas de Daniel 9:25 equivalem a 483 anos (69 × 7). Quando esse período terminou?",
    opcoes: ["Em 29 EC — quando Jesus foi batizado e ungido como Messias", "Em 33 EC — quando Jesus morreu", "Em 70 EC — quando Jerusalém foi destruída", "Em 1914 — início dos últimos dias"],
    resposta: 0, referencia: "Daniel 9:25 — 455 AEC + 483 anos = 29 EC"
  },
  {
    id: 208, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "O Salmo 22:18 predisse que fariam o quê com as vestes do Messias?",
    opcoes: ["Queimar suas vestes", "'Repartem entre si as minhas roupas e sobre a minha veste lançam sortes'", "Guardar suas vestes como relíquia", "Devolver suas vestes à família"],
    resposta: 1, referencia: "Salmo 22:18; João 19:24"
  },
  {
    id: 209, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "O Salmo 22:16 predisse o que aconteceria com as mãos e os pés do Messias?",
    opcoes: ["Seriam ungidos com óleo perfumado", "'Traspassaram as minhas mãos e os meus pés'", "Seriam lavados pelos discípulos", "Seriam cobertos com folhas de figueira"],
    resposta: 1, referencia: "Salmo 22:16; Lucas 23:33"
  },
  {
    id: 210, categoria: "Jesus e as Profecias", dificuldade: "fácil",
    pergunta: "Em que ano Jesus foi batizado e ungido com espírito santo — tornando-se o Messias ('o ungido')?",
    opcoes: ["1 EC", "29 EC", "33 EC", "27 EC"],
    resposta: 1, referencia: "Lucas 3:21-23 — 29 EC"
  },
  {
    id: 211, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "O texto de Isaías 53:3 predisse que o Messias seria o quê, refletindo como Jesus foi tratado?",
    opcoes: ["Glorificado e celebrado por todos", "'Desprezado e abandonado pelos homens, homem de dores'", "Adorado como rei desde o nascimento", "Aceito com entusiasmo por todos os líderes religiosos"],
    resposta: 1, referencia: "Isaías 53:3; João 1:11"
  },
  {
    id: 212, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Isaías 53:7 predisse que o Messias ficaria quieto diante de seus acusadores. Onde isso se cumpriu?",
    opcoes: ["Diante de Pilatos e dos sumos sacerdotes — Jesus permaneceu em silêncio ante as acusações", "Quando Jesus entrou em Jerusalém", "Quando Jesus foi batizado", "Quando Jesus foi tentado por Satanás"],
    resposta: 0, referencia: "Isaías 53:7; Mateus 27:12-14"
  },
  {
    id: 213, categoria: "Jesus e as Profecias", dificuldade: "difícil",
    pergunta: "O texto de Zacarias 11:12, 13 predisse que o Messias seria traído por quanto dinheiro — e para onde iria esse dinheiro?",
    opcoes: ["50 peças de prata — para a tesouraria do templo", "30 peças de prata — atiradas na casa de Jeová e usadas para comprar o campo do oleiro", "20 peças de ouro — devolvidas ao traidor", "100 moedas de bronze — dadas aos pobres"],
    resposta: 1, referencia: "Zacarias 11:12, 13; Mateus 26:15; 27:3-7"
  },
  {
    id: 214, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Quem traiu Jesus por 30 peças de prata, cumprindo a profecia de Zacarias 11:12?",
    opcoes: ["Pedro", "Judas Iscariotes", "Tomé", "Simão o Zelote"],
    resposta: 1, referencia: "Mateus 26:14, 15; Zacarias 11:12"
  },
  {
    id: 215, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Em que dia do calendário judaico Jesus morreu — cumprindo a profecia de Daniel 9:27 de ser 'cortado' na metade da 70ª semana?",
    opcoes: ["1º de Nisã", "9º de Nisã", "14º de Nisã — a Páscoa de 33 EC", "10º de Tisri — Yom Kippur"],
    resposta: 2, referencia: "Daniel 9:27; Mateus 26:2 — 14 de Nisã, 33 EC"
  },
  {
    id: 216, categoria: "Jesus e as Profecias", dificuldade: "difícil",
    pergunta: "A profecia de Daniel 9:26 diz que depois do Messias ser 'cortado', o povo de um 'príncipe' destruiria a cidade. Esse 'príncipe' é quem?",
    opcoes: ["César Augusto", "Tito — general romano cujos exércitos destruíram Jerusalém em 70 EC", "Herodes Antipas", "Pôncio Pilatos"],
    resposta: 1, referencia: "Daniel 9:26; 70 EC"
  },
  {
    id: 217, categoria: "Jesus e as Profecias", dificuldade: "fácil",
    pergunta: "O profeta Isaías predisse que o Messias nasceria de uma virgem. Que texto declara isso?",
    opcoes: ["Isaías 9:6", "Isaías 7:14 — 'uma virgem ficará grávida e dará à luz um filho'", "Isaías 40:3", "Isaías 53:1"],
    resposta: 1, referencia: "Isaías 7:14; Lucas 1:34, 35"
  },
  {
    id: 218, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Qual nome significa 'Deus está conosco' e foi aplicado a Jesus cumprindo Isaías 7:14?",
    opcoes: ["Jesuá", "Emanuel", "Imanol", "Messias"],
    resposta: 1, referencia: "Isaías 7:14; Mateus 1:23 — Emanuel"
  },
  {
    id: 219, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "O texto de Oséias 11:1 diz 'Do Egito chamei o meu filho'. Como isso se cumpriu em Jesus?",
    opcoes: ["Jesus passou toda a infância no Egito", "José e Maria fugiram com o menino Jesus para o Egito e depois voltaram — cumprindo Oséias 11:1", "Jesus pregou no Egito quando adulto", "Os discípulos de Jesus foram ao Egito"],
    resposta: 1, referencia: "Oséias 11:1; Mateus 2:13-15"
  },
  {
    id: 220, categoria: "Jesus e as Profecias", dificuldade: "difícil",
    pergunta: "Isaías 9:1, 2 predisse que 'um grande luz' brilharia em qual região onde Jesus realizou muito de seu ministério?",
    opcoes: ["Judeia e Jerusalém", "Galileia — a terra de Zebulom e Naftali, além do Jordão", "Samaritanos e Fenícios", "Negev e Beerseba"],
    resposta: 1, referencia: "Isaías 9:1, 2; Mateus 4:13-16"
  },
  {
    id: 221, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "O Salmo 41:9 predisse que um amigo íntimo do Messias o trairia. Como isso se cumpriu?",
    opcoes: ["Pedro o negou três vezes", "Judas Iscariotes — um dos 12 — traiu Jesus com um beijo", "Tomé duvidou da ressurreição", "Todos os discípulos fugiram no Getsêmani"],
    resposta: 1, referencia: "Salmo 41:9; João 13:18"
  },
  {
    id: 222, categoria: "Jesus e as Profecias", dificuldade: "fácil",
    pergunta: "Em qual texto Jesus é chamado de 'a raiz e a descendência de Davi' — cumprindo as profecias sobre sua linhagem real?",
    opcoes: ["Mateus 1:1 — 'filho de Davi'", "Apocalipse 22:16 — 'Eu sou a raiz e a descendência de Davi'", "Lucas 3:23", "Ambas as opções A e B estão corretas"],
    resposta: 3, referencia: "Mateus 1:1; Apocalipse 22:16"
  },
  {
    id: 223, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "O Salmo 16:10 predisse que o Messias não veria a corrupção. Como isso foi cumprido?",
    opcoes: ["Jesus nunca pecou em vida", "Jesus foi ressuscitado antes que seu corpo se corrompesse", "Jesus ascendeu ao céu sem morrer", "Jesus recebeu um corpo espiritual antes da morte"],
    resposta: 1, referencia: "Salmo 16:10; Atos 2:31; 13:35"
  },
  {
    id: 224, categoria: "Jesus e as Profecias", dificuldade: "difícil",
    pergunta: "Qual foi o intervalo de tempo entre a morte e a ressurreição de Jesus, e qual profecia Jesus deu que confirma isso?",
    opcoes: ["24 horas — profecia de 'um dia e uma noite'", "Três dias e três noites — Mateus 12:40 comparando ao de Jonas no peixe", "Sete dias — como a semana da criação", "40 dias — como Moisés no monte"],
    resposta: 1, referencia: "Mateus 12:40; Jonas 1:17"
  },
  {
    id: 225, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Por que o nascimento de Jesus em Belém é um exemplo notável de como profecias bíblicas se cumprem de forma improvável?",
    opcoes: ["Porque Belém era uma cidade enorme e rica", "Porque Maria e José moravam em Nazaré — somente o decreto romano de recenseamento os levou a Belém, cumprindo Miqueias 5:2 de forma que humanos não poderiam arranjar", "Porque os magos sabiam antecipadamente onde ir", "Porque os sacerdotes organizaram o nascimento lá"],
    resposta: 1, referencia: "Miqueias 5:2; Lucas 2:1-7"
  },
  {
    id: 226, categoria: "Jesus e as Profecias", dificuldade: "fácil",
    pergunta: "Segundo o texto de Isaías 53:5, o Messias sofreria por que razão?",
    opcoes: ["Por seus próprios erros", "'Mas ele foi traspassado por causa das nossas transgressões; foi esmagado por causa das nossas culpas'", "Por causa dos pecados dos líderes religiosos", "Porque era vontade dos romanos"],
    resposta: 1, referencia: "Isaías 53:5"
  },
  {
    id: 227, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Em que texto João Batista cumpriu a profecia de Isaías 40:3 — 'uma voz de alguém clamando no deserto'?",
    opcoes: ["João pregou no deserto da Judeia, preparando o caminho para Jesus", "João pregou em Jerusalém no templo", "João pregou nas sinagogas da Galileia", "João pregou nas margens do Mar Mediterrâneo"],
    resposta: 0, referencia: "Isaías 40:3; Mateus 3:1-3"
  },
  {
    id: 228, categoria: "Jesus e as Profecias", dificuldade: "difícil",
    pergunta: "Isaías 53:9 predisse que o Messias seria enterrado entre os ricos. Como isso se cumpriu?",
    opcoes: ["Jesus foi enterrado numa tumba pública comum", "José de Arimateia — um homem rico — ofereceu sua própria tumba nova para Jesus", "Os romanos providenciaram um sepulcro especial", "Os discípulos compraram um sepulcro de um rico"],
    resposta: 1, referencia: "Isaías 53:9; Mateus 27:57-60"
  },
  {
    id: 229, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "O Salmo 118:22 fala de 'a pedra que os construtores rejeitaram'. Jesus aplicou esse texto a si mesmo em que ocasião?",
    opcoes: ["Quando entrou em Jerusalém em triunfo", "Após contar a parábola dos lavradores homicidas — os líderes religiosos eram os construtores que o rejeitaram", "Na Última Ceia", "No Getsêmani"],
    resposta: 1, referencia: "Salmo 118:22; Mateus 21:42"
  },
  {
    id: 230, categoria: "Jesus e as Profecias", dificuldade: "fácil",
    pergunta: "Quantas profecias messiânicas Jesus cumpriu, segundo os estudiosos da Bíblia?",
    opcoes: ["Cerca de 12 profecias", "Mais de 300 profecias específicas do Antigo Testamento", "Apenas 7 profecias principais", "Exatamente 70 profecias"],
    resposta: 1, referencia: "Profecias messiânicas — mais de 300"
  },
  {
    id: 231, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Qual foi a reação dos sacerdotes e fariseus ao verem Jesus cumprir tantas profecias?",
    opcoes: ["Aceitaram-no imediatamente como Messias", "Rejeitaram-no e procuraram matar Jesus — sendo eles próprios o cumprimento de profecias sobre os que rejeitariam o Messias", "Ficaram impressionados e foram seus seguidores", "Permaneceram neutros e indiferentes"],
    resposta: 1, referencia: "João 11:47, 53; Salmo 118:22"
  },
  {
    id: 232, categoria: "Jesus e as Profecias", dificuldade: "difícil",
    pergunta: "O texto de Daniel 9:27 diz que o Messias 'faria cessar o sacrifício e a oferta'. Como isso se cumpriu em 33 EC?",
    opcoes: ["Jesus destruiu o templo pessoalmente", "Com a morte de Jesus — o sacrifício perfeito — os sacrifícios animais da Lei Mosaica deixaram de ter valor diante de Deus", "Os romanos proibiram os sacrifícios em 33 EC", "Jesus ordenou que parassem os sacrifícios"],
    resposta: 1, referencia: "Daniel 9:27; Hebreus 10:12"
  },
  {
    id: 233, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Em que sentido o cumprimento de tantas profecias por Jesus prova que a Bíblia é de origem divina?",
    opcoes: ["Não prova nada — pode ser coincidência", "É matematicamente impossível que uma pessoa cumpra centenas de profecias específicas por acaso — prova a inspiração divina da Bíblia", "Apenas prova que Jesus era bom em história judaica", "Prova somente que Jesus leu muito o Antigo Testamento"],
    resposta: 1, referencia: "2 Timóteo 3:16, 17"
  },
  {
    id: 234, categoria: "Jesus e as Profecias", dificuldade: "fácil",
    pergunta: "O que significa o título 'Messias' em hebraico e 'Cristo' em grego?",
    opcoes: ["'Filho de Deus'", "'O Ungido' — aquele separado por Deus para uma missão especial", "'O Salvador'", "'O Eterno'"],
    resposta: 1, referencia: "João 1:41 — 'Messias = Cristo = O Ungido'"
  },
  {
    id: 235, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "A profecia de Miqueias 5:2 não apenas predisse o local de nascimento do Messias — mas também afirmou o quê sobre suas origens?",
    opcoes: ["Que ele viria de uma família pobre", "'Suas origens são desde os tempos antigos, desde os dias de longa data' — indicando preexistência celestial", "Que ele seria o primogênito de uma grande família", "Que sua mãe seria uma sacerdotisa"],
    resposta: 1, referencia: "Miqueias 5:2"
  },
  {
    id: 236, categoria: "Jesus e as Profecias", dificuldade: "difícil",
    pergunta: "Qual texto de Gênesis 49:10 predisse que o cetro/poder não sairia de Judá até que 'Siló' viesse — e como Jesus cumpriu isso?",
    opcoes: ["Jesus era da tribo de Judá e sua vinda marcou o surgimento do governante prometido, o herdeiro do cetro", "Jesus não era da tribo de Judá — por isso não se aplica", "Siló refere-se à cidade de Siló, não ao Messias", "O cetro saiu de Judá antes de Jesus nascer"],
    resposta: 0, referencia: "Gênesis 49:10; Hebreus 7:14"
  },
  {
    id: 237, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Segundo o Evangelho de João 19:36, nenhum osso de Jesus foi quebrado na estaca. Que profecia do Antigo Testamento isso cumpriu?",
    opcoes: ["Isaías 53:5", "Êxodo 12:46 / Salmo 34:20 — 'nenhum dos seus ossos será quebrado'", "Números 9:12", "Ambas as opções B e C estão corretas"],
    resposta: 3, referencia: "Êxodo 12:46; Salmo 34:20; João 19:36"
  },
  {
    id: 238, categoria: "Jesus e as Profecias", dificuldade: "fácil",
    pergunta: "O profeta Zacarias predisse que quando o Messias viesse como Rei, ele seria caracterizado como o quê?",
    opcoes: ["'Altivo e poderoso em batalha'", "'Justo e salvador é ele, humilde e montado em um jumento'", "'Rico em ouro e prata'", "'Rodeado de grande exército'"],
    resposta: 1, referencia: "Zacarias 9:9"
  },
  {
    id: 239, categoria: "Jesus e as Profecias", dificuldade: "difícil",
    pergunta: "O texto de Isaías 42:1-4 descreve o 'servo de Jeová'. Como Jesus cumpriu esses versículos?",
    opcoes: ["Jesus era servente dos sacerdotes", "Jesus era o servo escolhido de Jeová — recebia seu espírito, proclamava justiça às nações e não gritava nem levantava a voz nas ruas", "Jesus serviu durante 40 anos antes de seu ministério", "Esses versículos se referem a Israel, não a Jesus"],
    resposta: 1, referencia: "Isaías 42:1-4; Mateus 12:17-21"
  },
  {
    id: 240, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "O que Pedro afirmou em Atos 3:24 sobre as profecias e Jesus?",
    opcoes: ["Que apenas Moisés havia predito sobre Jesus", "Que todos os profetas desde Samuel em diante predisseram os dias em que Jesus estava — e que Jesus é o cumprimento dessas profecias", "Que as profecias sobre o Messias ainda estavam por se cumprir", "Que somente Isaías havia predito corretamente sobre Jesus"],
    resposta: 1, referencia: "Atos 3:24"
  },
  {
    id: 241, categoria: "Jesus e as Profecias", dificuldade: "fácil",
    pergunta: "O que o apóstolo João registrou sobre o propósito de escrever sobre os sinais de Jesus em João 20:30, 31?",
    opcoes: ["Para provar que Jesus era um homem comum", "'Para que acrediteis que Jesus é o Cristo, o Filho de Deus, e para que, crendo, tenhais vida em seu nome'", "Para registrar apenas os milagres físicos de Jesus", "Para contradizer as afirmações dos sacerdotes"],
    resposta: 1, referencia: "João 20:30, 31"
  },
  {
    id: 242, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "A profecia de Malaquias 3:1 'eis que envio o meu mensageiro que preparará o caminho diante de mim' foi cumprida por quem?",
    opcoes: ["Por Elias literalmente", "Por João Batista — o mensageiro que preparou o caminho para Jesus", "Pelos apóstolos coletivamente", "Por Moisés em sentido figurado"],
    resposta: 1, referencia: "Malaquias 3:1; Marcos 1:2, 3"
  },
  {
    id: 243, categoria: "Jesus e as Profecias", dificuldade: "difícil",
    pergunta: "O texto de Salmo 2:7 diz 'Tu és meu filho; hoje eu te tornei pai'. Quando isso se aplicou a Jesus de forma especial?",
    opcoes: ["No nascimento de Jesus em Belém", "No batismo de Jesus em 29 EC — quando Jeová disse do céu: 'Este é meu filho amado'", "Na transfiguração de Jesus no monte", "Na ressurreição de Jesus"],
    resposta: 1, referencia: "Salmo 2:7; Mateus 3:17; Atos 13:33"
  },
  {
    id: 244, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Qual é o significado profético de Jesus ter nascido de uma mulher, relacionando-se com Gênesis 3:15?",
    opcoes: ["Que todas as mulheres dariam descendentes messiânicos", "Jesus é o descendente prometido da 'mulher' em Gênesis 3:15 — o que esmagaria a cabeça da serpente", "Que Maria era especialmente escolhida por ser perfeita", "Que o nascimento virginal é o único aspecto cumprido de Gênesis 3:15"],
    resposta: 1, referencia: "Gênesis 3:15; Gálatas 4:4"
  },
  {
    id: 245, categoria: "Jesus e as Profecias", dificuldade: "fácil",
    pergunta: "Jesus disse em Lucas 24:44 que as Escrituras deviam cumprir-se. A quais Escrituras ele se referia?",
    opcoes: ["Somente aos Salmos", "À lei de Moisés, aos Profetas e aos Salmos — toda a Escritura Hebraica que falava dele", "Somente ao livro de Isaías", "Às cartas dos apóstolos"],
    resposta: 1, referencia: "Lucas 24:44"
  },
  {
    id: 246, categoria: "Jesus e as Profecias", dificuldade: "difícil",
    pergunta: "A profecia de Isaías 53:12 diz que o Messias seria 'contado entre os transgressores'. Como isso se cumpriu?",
    opcoes: ["Jesus foi preso junto com os discípulos", "Jesus foi crucificado entre dois malfeitores — criminosos condenados", "Jesus foi acusado de ser um revolucionário político", "Jesus frequentou locais frequentados por pecadores"],
    resposta: 1, referencia: "Isaías 53:12; Lucas 23:32, 33"
  },
  {
    id: 247, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Segundo a profecia de Zacarias 12:10, os que trespassaram o Messias olharão para ele e o lamentarão. Quando começa o cumprimento desta profecia?",
    opcoes: ["Já se cumpriu completamente em 33 EC", "Tem um cumprimento futuro quando todas as tribos da terra lamentarão ao ver o sinal do Filho do Homem — Mateus 24:30", "Nunca se cumprirá literalmente", "Ocorreu na destruição de Jerusalém em 70 EC"],
    resposta: 1, referencia: "Zacarias 12:10; Mateus 24:30; Apocalipse 1:7"
  },
  {
    id: 248, categoria: "Jesus e as Profecias", dificuldade: "fácil",
    pergunta: "O fato de Jesus ter cumprido tantas profecias deve provocar que reação em nós?",
    opcoes: ["Ceticismo — pode ser coincidência", "Fé na Bíblia como Palavra de Deus e em Jesus como o Messias prometido, o Filho de Deus", "Indiferença — o passado não importa", "Apenas admiração histórica sem compromisso pessoal"],
    resposta: 1, referencia: "João 20:31"
  },
  {
    id: 249, categoria: "Jesus e as Profecias", dificuldade: "médio",
    pergunta: "Qual texto de Hebreus confirma que Jesus se tornou o sumo sacerdote eterno — cumprindo a profecia do Salmo 110:4?",
    opcoes: ["Hebreus 4:14-16", "Hebreus 6:20 — sacerdote segundo a ordem de Melquisedeque para sempre", "Hebreus 9:11, 12", "Todas as opções anteriores estão corretas"],
    resposta: 3, referencia: "Salmo 110:4; Hebreus 4:14; 6:20; 9:11"
  },
  {
    id: 250, categoria: "Jesus e as Profecias", dificuldade: "difícil",
    pergunta: "Por que a profecia de Miqueias 5:2 sobre o nascimento em Belém é considerada extraordinariamente precisa?",
    opcoes: ["Porque Belém era a única cidade possível no contexto histórico", "Porque especificou não apenas a nação, nem apenas a região, mas a cidade exata — Belém de Efrata — dentre todas as cidades de Judá, séculos antes do nascimento", "Porque todos os profetas mencionaram Belém", "Porque Belém era a cidade de Davi e qualquer descendente de Davi nasceria lá"],
    resposta: 1, referencia: "Miqueias 5:2 — especificidade da profecia"
  }
];

if (typeof module \!== 'undefined') module.exports = { CARTAS_MESSIAS };
