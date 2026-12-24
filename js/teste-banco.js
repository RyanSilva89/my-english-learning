/* =========================================================
   teste-banco.js — perguntas do Teste de nível (só conteúdo)
   Estas perguntas NÃO aparecem no Treinar: senão o teste mediria
   a memória das respostas, e não o seu nível.
   Cada teste sorteia, por nível: 4 de uso, 2 de leitura, 2 de escuta
   e 2 de montar (veja TEST_MIX em nivel.js).
   A PRIMEIRA opção é sempre a certa (a tela embaralha).
   ========================================================= */

const LEVEL_TEST_LEVELS = ["A1", "A2", "B1", "B2"];
const TEST_BANK = [];

function addToBank(level, area, item) {
  const n = TEST_BANK.filter((q) => q.level === level && q.area === area).length + 1;
  TEST_BANK.push({ id: `n-${level}-${area}-${n}`, level, area, ...item }); // acrescente sempre no fim: o id depende da ordem
}
// Uso (vocabulário e gramática): nível, categoria, pergunta, opções, explicação
const Use = (level, topic, q, options, explain) => addToBank(level, "uso", { topic, q, options, explain });
// Leitura e escuta: nível, texto, pergunta, opções, explicação
const Read = (level, text, q, options, explain) => addToBank(level, "leitura", { topic: "interpretacao", text, q, options, explain });
const Listen = (level, text, q, options, explain) => addToBank(level, "escuta", { topic: "interpretacao", text, q, options, explain });
// Montar: nível, inglês, português, explicação, outras ordens que também valem
const Build = (level, en, pt, explain, also = []) => addToBank(level, "montar", { topic: "estrutura", en, q: pt, explain, also });

/* ---------- A1 ---------- */
Use("A1", "estrutura", "We ___ at school now.", ["are", "is", "am", "be"], "Com we, you e they, o verbo to be é are.");
Use("A1", "tempos", "My sister ___ in a hospital.", ["works", "work", "working", "are work"], "he, she e it pedem -s no presente: works.");
Use("A1", "estrutura", "This is Carlos. ___ is my friend.", ["He", "Him", "His", "She"], "Antes do verbo usamos he. Him vem depois do verbo.");
Use("A1", "estrutura", "I can see ___ from here. They are in the car.", ["them", "they", "their", "he"], "Depois do verbo, they vira them.");
Use("A1", "vocab", "I drink water from a ___.", ["glass", "fork", "shoe", "window"], "glass = copo. fork = garfo.");
Use("A1", "vocab", "Monday, Tuesday, ___, Thursday.", ["Wednesday", "Friday", "Sunday", "Saturday"], "Wednesday = quarta-feira.");
Use("A1", "preposicoes", "The keys are ___ the table.", ["on", "at", "of", "to"], "on = em cima de uma superfície.");
Use("A1", "estrutura", "___ you like coffee?", ["Do", "Are", "Does", "Is"], "Pergunta no presente com you: Do you...?");
Read("A1", "Hi, I'm Lucy. I have two dogs and one cat. The dogs are black and the cat is white.", "What color is the cat?", ["White", "Black", "Brown", "Black and white"], "\"The cat is white\".");
Read("A1", "The shop is open from Monday to Saturday. It is closed on Sunday.", "When is the shop closed?", ["On Sunday", "On Saturday", "On Monday", "Every day"], "\"It is closed on Sunday\".");
Read("A1", "Tom gets up at seven. He has breakfast and goes to work by bus.", "How does Tom go to work?", ["By bus", "By car", "By train", "On foot"], "\"goes to work by bus\".");
Read("A1", "Anna is a nurse. Her husband, Paul, is a cook. They have a son.", "What is Paul's job?", ["He is a cook", "He is a nurse", "He is a teacher", "He is a driver"], "\"Paul, is a cook\". A enfermeira é a Anna.");
Listen("A1", "My name is Mark. I am thirty years old and I live in Canada.", "How old is Mark?", ["30", "13", "33", "40"], "thirty = 30. thirteen = 13.");
Listen("A1", "The bus leaves at half past eight.", "What time does the bus leave?", ["8:30", "8:00", "7:30", "9:30"], "half past eight = oito e meia.");
Listen("A1", "I would like a sandwich and an orange juice, please.", "What does the person want to drink?", ["Orange juice", "Coffee", "Water", "Milk"], "orange juice = suco de laranja.");
Listen("A1", "My brother is tall. He has short hair and he wears glasses.", "What does the brother wear?", ["Glasses", "A hat", "Gloves", "A tie"], "\"he wears glasses\" = ele usa óculos.");
Build("A1", "She is not at home.", "Ela não está em casa.", "not vem logo depois do verbo to be.");
Build("A1", "Where do you live?", "Onde você mora?", "Na pergunta, do vem antes de you.");
Build("A1", "He has a small dog.", "Ele tem um cachorro pequeno.", "O adjetivo vem antes do substantivo: small dog.");
Build("A1", "I do not like fish.", "Eu não gosto de peixe.", "Negativa: do not antes do verbo. like não usa preposição aqui.");

/* ---------- A2 ---------- */
Use("A2", "tempos", "I ___ my keys last night.", ["lost", "lose", "have lost", "losing"], "last night pede passado simples: lose → lost.");
Use("A2", "tempos", "They ___ dinner when I called.", ["were having", "are having", "have", "has had"], "Ação em andamento no passado: were having.");
Use("A2", "tempos", "Look at those clouds! It ___ rain.", ["is going to", "goes to", "went to", "going"], "Previsão com base no que se vê: is going to.");
Use("A2", "comparacoes", "This is the ___ day of the year.", ["hottest", "hotter", "most hot", "more hot"], "Superlativo de palavra curta: the hottest.");
Use("A2", "estrutura", "There isn't ___ sugar in my tea.", ["much", "many", "a few", "a"], "sugar não se conta: usamos much.");
Use("A2", "estrutura", "You ___ smoke here. It's not allowed.", ["mustn't", "don't have to", "needn't", "would"], "mustn't = é proibido. don't have to = não é obrigatório.");
Use("A2", "vocab", "I need to ___ money from the bank for the rent.", ["borrow", "lend", "spend", "sell"], "borrow = pegar emprestado. lend = emprestar para alguém.");
Use("A2", "preposicoes", "I'm interested ___ learning Japanese.", ["in", "on", "for", "at"], "A combinação é interested in.");
Read("A2", "Dear Ms. Lee, I can't come to work today because my son is ill. I will be back on Thursday.", "Why is the writer not at work?", ["A child is sick", "The writer is sick", "It is a holiday", "The office is closed"], "\"my son is ill\": o filho está doente.");
Read("A2", "The blue jacket is cheaper than the black one, but the black one is warmer. Maria chose the warm one.", "Which jacket did Maria choose?", ["The black one", "The blue one", "Both jackets", "The cheap one"], "A mais quente (warmer) é a preta.");
Read("A2", "You don't have to book a table, but it is a good idea on weekends because we are often full.", "What does the text say about booking?", ["It is useful on weekends", "It is always necessary", "It is not possible", "It costs extra"], "don't have to = não precisa, mas é uma boa ideia.");
Read("A2", "Ken used to live in Osaka. Two years ago he moved to Nagoya, where he works in a restaurant.", "Where does Ken live now?", ["In Nagoya", "In Osaka", "In Tokyo", "In both cities"], "used to = morava antes. Agora é Nagoya.");
Listen("A2", "Excuse me, go straight, take the second street on the left, and the bank is next to the post office.", "Where is the bank?", ["Next to the post office", "Opposite the post office", "On the first street", "Behind the station"], "next to = ao lado de.");
Listen("A2", "I wanted to play football yesterday, but it was raining, so I stayed home and watched a movie.", "What did the person do yesterday?", ["Watched a movie", "Played football", "Went to the cinema", "Went for a walk"], "Choveu, então ficou em casa e viu um filme.");
Listen("A2", "The ticket is normally twenty dollars, but students pay only fifteen.", "How much does a student pay?", ["15 dollars", "20 dollars", "50 dollars", "5 dollars"], "fifteen = 15. fifty = 50.");
Listen("A2", "Can you buy some eggs and butter? We already have bread.", "What do they NOT need to buy?", ["Bread", "Eggs", "Butter", "Eggs and butter"], "\"We already have bread\" = já temos pão.");
Build("A2", "I have never been to London.", "Eu nunca estive em Londres.", "never vem entre have e been.");
Build("A2", "She is older than my brother.", "Ela é mais velha que o meu irmão.", "old → older than.");
Build("A2", "What did you do last weekend?", "O que você fez no fim de semana passado?", "did marca o passado, então do fica na forma simples.", ["Last weekend what did you do"]);
Build("A2", "You should drink more water.", "Você deveria beber mais água.", "should + verbo na forma simples.");

/* ---------- B1 ---------- */
Use("B1", "condicionais", "If I ___ more time, I would learn to cook.", ["had", "have", "will have", "would have"], "Situação imaginária: If + passado, would + verbo.");
Use("B1", "tempos", "She has been working here ___ five years.", ["for", "since", "during", "from"], "for + duração. since + ponto de início.");
Use("B1", "estrutura", "The bridge ___ in 1998.", ["was built", "built", "has built", "was building"], "Voz passiva no passado: was built.");
Use("B1", "estrutura", "He asked me where ___.", ["I lived", "did I live", "do I live", "lived I"], "Pergunta indireta usa ordem de frase normal: where I lived.");
Use("B1", "phrasal", "I'm trying to ___ smoking.", ["give up", "give in", "give back", "give away"], "give up = parar de, desistir.");
Use("B1", "phrasal", "Could you ___ my cat while I'm away?", ["look after", "look for", "look up", "look into"], "look after = cuidar. look for = procurar.");
Use("B1", "falsos", "\"Actually, I'm Brazilian.\" Here, \"actually\" means:", ["in fact", "currently", "luckily", "usually"], "actually = na verdade. Atualmente = currently.");
Use("B1", "vocab", "The film was so ___ that I fell asleep.", ["boring", "bored", "bore", "boredom"], "-ing descreve a coisa: boring. bored é como a pessoa se sente.");
Read("B1", "Unless we receive your payment by Friday, your order will be cancelled.", "What must the customer do?", ["Pay by Friday", "Cancel the order", "Wait until Friday to pay", "Order again"], "unless = a menos que. Sem pagamento até sexta, cancela.");
Read("B1", "I was looking forward to the concert, but it turned out to be a disappointment. The sound was terrible and it ended early.", "How did the writer feel after the concert?", ["Disappointed", "Excited", "Relaxed", "Proud"], "turned out to be a disappointment = acabou sendo uma decepção.");
Read("B1", "Working from home saves travel time. However, some employees say they miss talking to their colleagues.", "What problem is mentioned?", ["Less contact with colleagues", "Long travel time", "Low salaries", "Too many meetings"], "miss = sentir falta de.");
Read("B1", "Paula would have taken the job if the salary had been higher.", "What happened?", ["She did not take the job", "She took the job", "The salary was high", "She lost her job"], "would have taken = teria aceitado, mas não aceitou.");
Listen("B1", "I was going to drive, but my car broke down, so my neighbor gave me a lift to the airport.", "How did the person get to the airport?", ["In the neighbor's car", "In their own car", "By taxi", "By bus"], "give someone a lift = dar carona.");
Listen("B1", "The meeting has been moved from Tuesday to Thursday because the manager is still travelling.", "When is the meeting now?", ["On Thursday", "On Tuesday", "On Monday", "It was cancelled"], "moved from Tuesday to Thursday = passou para quinta.");
Listen("B1", "The hotel was fine, although the room was smaller than it looked in the photos.", "What was the problem?", ["The room was small", "The hotel was expensive", "The room was dirty", "There were no photos"], "although introduz o ponto negativo.");
Listen("B1", "I used to hate vegetables, but now I eat them almost every day.", "What is true now?", ["The person often eats vegetables", "The person hates vegetables", "The person never eats vegetables", "The person sells vegetables"], "used to hate = odiava antes.");
Build("B1", "I have been waiting for an hour.", "Estou esperando há uma hora.", "Começou antes e continua: have been waiting.", ["For an hour I have been waiting"]);
Build("B1", "If I were you, I would call him.", "Se eu fosse você, eu ligaria para ele.", "If I were you + would.", ["I would call him if I were you"]);
Build("B1", "Do you know where the station is?", "Você sabe onde fica a estação?", "Na pergunta indireta, is vai para o final.");
Build("B1", "The letter was sent by mistake.", "A carta foi enviada por engano.", "Passiva: was + sent.", ["By mistake the letter was sent"]);

/* ---------- B2 ---------- */
Use("B2", "condicionais", "If she had studied harder, she ___ the exam.", ["would have passed", "would pass", "will pass", "had passed"], "Passado que não aconteceu: would have + particípio.");
Use("B2", "estrutura", "I wish I ___ that last night.", ["hadn't said", "didn't say", "haven't said", "wouldn't say"], "Arrependimento sobre o passado: wish + past perfect.");
Use("B2", "estrutura", "He denied ___ the money.", ["taking", "to take", "take", "that take"], "deny + verbo com -ing.");
Use("B2", "tempos", "By next June, I ___ here for ten years.", ["will have worked", "will work", "have worked", "am working"], "Algo completo até um ponto do futuro: will have + particípio.");
Use("B2", "phrasal", "We've ___ milk. Can you buy some?", ["run out of", "run into", "run over", "run away with"], "run out of = ficar sem.");
Use("B2", "phrasal", "The plan ___ because nobody had enough money.", ["fell through", "fell for", "fell behind with", "fell in"], "fall through = não dar certo.");
Use("B2", "vocab", "The evidence was so ___ that everyone was convinced.", ["compelling", "doubtful", "weak", "vague"], "compelling = convincente.");
Use("B2", "preposicoes", "She was accused ___ stealing the documents.", ["of", "for", "with", "from"], "accuse someone of.");
Read("B2", "The mayor's proposal has drawn fierce opposition, even from those who had previously backed him.", "What does the text say?", ["Some former supporters now disagree with him", "Everyone supports the proposal", "Only his old rivals disagree", "The proposal was approved"], "had previously backed = apoiavam antes.");
Read("B2", "While the drug showed encouraging results, researchers stopped short of calling it a cure.", "What do the researchers think?", ["It is promising, but not a proven cure", "It is a cure", "It does not work", "It is dangerous"], "stopped short of = não chegaram a dizer.");
Read("B2", "Far from reducing traffic, the new road has attracted even more cars.", "What was the effect of the road?", ["Traffic increased", "Traffic decreased", "Nothing changed", "The road was closed"], "far from reducing = em vez de reduzir.");
Read("B2", "He might as well have stayed at home, for all the help he gave us.", "What does the writer mean?", ["He did not help much", "He helped a lot", "He stayed at home", "He was asked to leave"], "might as well have stayed = daria na mesma se tivesse ficado.");
Listen("B2", "I can't say the course lived up to my expectations, though the teacher clearly knew her subject.", "What did the speaker think of the course?", ["It was worse than expected", "It was better than expected", "The teacher was not prepared", "It was perfect"], "live up to expectations = corresponder ao esperado.");
Listen("B2", "We were about to give up when, out of the blue, an investor got in touch with us.", "What happened?", ["An investor contacted them unexpectedly", "They gave up", "They were waiting for the investor's call", "The investor gave up"], "out of the blue = do nada.");
Listen("B2", "Had I known the road was closed, I would have left much earlier.", "What is true?", ["The speaker did not know about the road", "The speaker left early", "The road was open", "The speaker stayed at home"], "Had I known = se eu soubesse.");
Listen("B2", "It's not that I dislike the idea. I just don't think we can afford it right now.", "Why is the speaker against the idea?", ["Because of the cost", "Because it is a bad idea", "Because it is too late", "Because nobody likes it"], "can't afford = não ter dinheiro para.");
Build("B2", "You should have told me the truth.", "Você deveria ter me contado a verdade.", "should have + particípio: algo que não foi feito.");
Build("B2", "He is said to be very rich.", "Dizem que ele é muito rico.", "Passiva impessoal: is said to be.");
Build("B2", "I am not used to getting up early.", "Não estou acostumado a acordar cedo.", "be used to + verbo com -ing.");
Build("B2", "The more you practice, the easier it gets.", "Quanto mais você pratica, mais fácil fica.", "the more..., the easier... = quanto mais..., mais...", ["The easier it gets the more you practice"]);
