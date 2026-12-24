/* =========================================================
   treino-perguntas.js — banco de perguntas de TREINO
   10 por categoria. Formato curto com a função Q():
     Q(categoria, nível, pergunta, [opções], explicação, texto?)
   A PRIMEIRA opção é sempre a certa (na tela a ordem é embaralhada).
   Para acrescentar uma pergunta, copie uma linha e troque o texto.
   ========================================================= */

const PRACTICE_QUESTIONS = [];
let practiceCounter = {};
function Q(topic, level, q, options, explain, text) {
  practiceCounter[topic] = (practiceCounter[topic] || 0) + 1;
  PRACTICE_QUESTIONS.push({ id: `p-${topic}-${practiceCounter[topic]}`, topic, level, q, options, answer: 0, explain, text });
}

/* ---------- Vocabulário ---------- */
Q("vocab", "A1", "I wash my hands in the ___.", ["bathroom", "bedroom", "garage", "garden"], "Bathroom = banheiro.");
Q("vocab", "A1", "Which word is a family member?", ["cousin", "kitchen", "Thursday", "purple"], "Cousin = primo ou prima.");
Q("vocab", "A2", "She is very ___: she always helps other people.", ["kind", "rude", "lazy", "boring"], "Kind = gentil, bondoso.");
Q("vocab", "A2", "The flight was ___ because of the storm.", ["delayed", "early", "cheap", "empty"], "Delayed = atrasado.");
Q("vocab", "B1", "I need to ___ some money from the ATM.", ["withdraw", "lend", "spend", "earn"], "Withdraw = sacar (dinheiro).");
Q("vocab", "B1", "He ___ his job last month, and now he is looking for a new one.", ["quit", "hired", "applied", "employed"], "Quit = pedir demissão, largar.");
Q("vocab", "B1", "My boss asked me to ___ a meeting for Friday.", ["arrange", "make up", "pass", "take on"], "Arrange a meeting = marcar/organizar uma reunião.");
Q("vocab", "B2", "The hotel is in a very ___ location, close to the station and the shops.", ["convenient", "remote", "noisy", "crowded"], "Convenient = prático, bem localizado.");
Q("vocab", "B2", "She has a lot of ___ in marketing: she worked in it for ten years.", ["experience", "experiments", "exercises", "expectations"], "Experience = experiência vivida. Experiment = experimento (de laboratório).");
Q("vocab", "C1", "The results were completely ___: nobody could have predicted them.", ["unexpected", "unaware", "unable", "uneven"], "Unexpected = inesperado.");

/* ---------- Estrutura da frase ---------- */
Q("estrutura", "A1", "Choose the correct question:", ["Where do you live?", "Where you live?", "Where you do live?", "Where lives you?"], "Pergunta no presente: palavra de pergunta + do/does + sujeito + verbo.");
Q("estrutura", "A1", "Choose the correct sentence:", ["She doesn't like coffee.", "She don't like coffee.", "She not likes coffee.", "She doesn't likes coffee."], "Negativa com he/she/it: doesn't + verbo sem -s.");
Q("estrutura", "A1", "Choose the correct word order:", ["I always drink tea in the morning.", "I drink always tea in the morning.", "I drink tea always in the morning.", "Always drink I tea in the morning."], "Always, never, usually vêm antes do verbo principal.");
Q("estrutura", "A2", "Choose the correct sentence:", ["I have a big red car.", "I have a car big red.", "I have a red big car.", "I have big a red car."], "O adjetivo vem antes do substantivo, e tamanho vem antes de cor.");
Q("estrutura", "A2", "Choose the correct question:", ["What time does the film start?", "What time the film starts?", "What time starts the film?", "What time does the film starts?"], "Com does, o verbo fica sem -s: does ... start.");
Q("estrutura", "B1", "Choose the correct question:", ["How long have you been waiting?", "How long you have been waiting?", "How long have been you waiting?", "How long are you been waiting?"], "Na pergunta, o auxiliar (have) vem antes do sujeito.");
Q("estrutura", "B1", "Can you tell me where ___?", ["the station is", "is the station", "does the station", "the station does be"], "Pergunta indireta: depois de \"Can you tell me where\", a ordem volta a ser normal (sujeito + verbo).");
Q("estrutura", "B1", "The man ___ lives next door is a doctor.", ["who", "which", "what", "whose"], "Who para pessoas; which para coisas.");
Q("estrutura", "B2", "I'm not used to ___ up so early.", ["getting", "get", "got", "have got"], "Be used to + verbo com -ing = estar acostumado a.");
Q("estrutura", "B2", "She made me ___ the whole report again.", ["write", "to write", "writing", "wrote"], "Make + pessoa + verbo sem \"to\": she made me write.");

/* ---------- Tempos verbais ---------- */
Q("tempos", "A1", "Look! It ___.", ["is raining", "rains", "rain", "raining"], "Algo acontecendo agora: present continuous (is raining).");
Q("tempos", "A1", "He ___ to work every day.", ["goes", "go", "going", "is go"], "Rotina com he/she/it: verbo + -s/-es (goes).");
Q("tempos", "A2", "I ___ TV when you called me.", ["was watching", "watched", "am watching", "have watched"], "Ação em andamento no passado, interrompida por outra: past continuous.");
Q("tempos", "A2", "We ___ to Paris last year.", ["went", "have gone", "go", "were go"], "\"Last year\" é passado terminado: simple past.");
Q("tempos", "B1", "She ___ in London since 2018.", ["has lived", "lives", "lived", "is living"], "\"Since\" + algo que continua até hoje: present perfect.");
Q("tempos", "B1", "I'm tired because I ___ all day.", ["have been working", "am working", "work", "was work"], "Ação que vem de antes e continua até agora, explicando o cansaço: present perfect continuous.");
Q("tempos", "B1", "When I arrived at the stop, the bus ___ left.", ["had already", "has already", "already has", "was already"], "Uma ação antes de outra no passado: past perfect (had left).");
Q("tempos", "B1", "This time tomorrow, I ___ on the beach.", ["will be lying", "will lie", "lie", "am lie"], "Ação em andamento num momento do futuro: future continuous.");
Q("tempos", "B2", "By next June, I ___ here for five years.", ["will have worked", "will work", "am working", "have worked"], "Até um ponto no futuro: future perfect.");
Q("tempos", "B2", "I ___ to the gym a lot, but now I don't have time.", ["used to go", "use to go", "was used to go", "used to going"], "Used to + verbo = costumava (hábito do passado que acabou).");

/* ---------- Condicionais ---------- */
Q("condicionais", "A2", "If you heat ice, it ___.", ["melts", "will melted", "melted", "melting"], "Fato que sempre acontece (zero conditional): if + presente, presente.");
Q("condicionais", "B1", "If you study, you ___ the exam.", ["will pass", "would passed", "passed", "passing"], "Algo possível (first conditional): if + presente, will + verbo.");
Q("condicionais", "B1", "If I ___ more time, I would learn to play the guitar.", ["had", "have", "will have", "would have"], "Situação imaginária (second conditional): if + passado, would + verbo.");
Q("condicionais", "B1", "What would you do if you ___ a lot of money?", ["won", "win", "will win", "would win"], "Second conditional: depois do if vem o passado (won).");
Q("condicionais", "B1", "If I were you, I ___ to the doctor.", ["would go", "will go", "went", "go"], "\"If I were you\" (se eu fosse você) + would.");
Q("condicionais", "B2", "If she had left earlier, she ___ the train.", ["would have caught", "would catch", "will catch", "had caught"], "Passado que não aconteceu (third conditional): if + had + particípio, would have + particípio.");
Q("condicionais", "B2", "If I ___ that, I wouldn't have said it.", ["had known", "knew", "have known", "would know"], "Third conditional: if + had + particípio.");
Q("condicionais", "B2", "You won't improve ___ you practice every day.", ["unless", "if", "when", "as long"], "Unless = a não ser que (= if ... not).");
Q("condicionais", "B2", "I'll call you as soon as I ___.", ["arrive", "will arrive", "arrived", "would arrive"], "Depois de as soon as/when/if falando do futuro, usa-se o presente.");
Q("condicionais", "C1", "___ I known about the traffic, I would have left earlier.", ["Had", "If", "Have", "Would"], "Forma formal: \"Had I known\" = \"If I had known\".");

/* ---------- Preposições ---------- */
Q("preposicoes", "A1", "My birthday is ___ May.", ["in", "on", "at", "to"], "In com meses e anos.");
Q("preposicoes", "A1", "The meeting is ___ Monday.", ["on", "in", "at", "by"], "On com dias da semana e datas.");
Q("preposicoes", "A1", "I'll meet you ___ 7 o'clock.", ["at", "on", "in", "for"], "At com horas.");
Q("preposicoes", "A2", "I've lived here ___ five years.", ["for", "since", "during", "from"], "For + quanto tempo; since + desde quando.");
Q("preposicoes", "A2", "She is very good ___ math.", ["at", "in", "on", "with"], "Good at = bom em.");
Q("preposicoes", "A2", "We arrived ___ the airport late.", ["at", "to", "on", "for"], "Arrive at (lugar) / arrive in (cidade, país). Nunca \"arrive to\".");
Q("preposicoes", "B1", "It depends ___ the weather.", ["on", "of", "from", "in"], "Depend on = depender de.");
Q("preposicoes", "B1", "I'm interested ___ learning Spanish.", ["in", "on", "about", "for"], "Interested in = interessado em.");
Q("preposicoes", "B1", "He apologized ___ being late.", ["for", "about", "of", "to"], "Apologize for something = pedir desculpas por algo.");
Q("preposicoes", "B2", "She is responsible ___ the sales team.", ["for", "of", "about", "on"], "Responsible for = responsável por.");

/* ---------- Phrasal verbs ---------- */
Q("phrasal", "A2", "Please ___ your coat. It's cold outside.", ["put on", "put off", "take off", "turn on"], "Put on = vestir. Take off = tirar (roupa).");
Q("phrasal", "A2", "I ___ at 7 a.m. every day.", ["get up", "get on", "get over", "get by"], "Get up = levantar (da cama).");
Q("phrasal", "A2", "Can you ___ my dog while I'm away?", ["look after", "look for", "look up", "look into"], "Look after = cuidar de.");
Q("phrasal", "B1", "I'm ___ my glasses. Have you seen them?", ["looking for", "looking after", "looking up", "looking out"], "Look for = procurar.");
Q("phrasal", "B1", "We ran ___ milk, so I went to the shop.", ["out of", "into", "over", "away"], "Run out of = acabar, ficar sem.");
Q("phrasal", "B1", "Don't ___! You can do it.", ["give up", "give out", "give away", "give back"], "Give up = desistir.");
Q("phrasal", "B1", "I ___ an old friend at the supermarket yesterday.", ["ran into", "ran out", "ran over", "ran away"], "Run into = encontrar alguém por acaso.");
Q("phrasal", "B2", "It took him two weeks to ___ the flu.", ["get over", "get up", "get on", "get off"], "Get over = se recuperar de.");
Q("phrasal", "B2", "They ___ the trip because it was too expensive.", ["called off", "called up", "called back", "called in"], "Call off = cancelar.");
Q("phrasal", "B2", "I can't ___ this noise any longer.", ["put up with", "put down", "put away", "put through"], "Put up with = aguentar, tolerar.");

/* ---------- Comparações ---------- */
Q("comparacoes", "A1", "An elephant is ___ than a dog.", ["bigger", "more big", "biggest", "big"], "Adjetivo curto: + -er (big → bigger, dobra o g).");
Q("comparacoes", "A2", "This is the ___ day of my life.", ["best", "better", "good", "most good"], "Good → better → the best.");
Q("comparacoes", "A2", "This book is ___ than that one.", ["more interesting", "interestinger", "most interesting", "more interestinger"], "Adjetivo longo: more + adjetivo.");
Q("comparacoes", "A2", "My car is not as fast ___ yours.", ["as", "than", "like", "that"], "Not as ... as = não tão ... quanto.");
Q("comparacoes", "A2", "Today the weather is ___ than yesterday.", ["worse", "badder", "more bad", "worst"], "Bad → worse → the worst.");
Q("comparacoes", "B1", "She is the ___ person in our class.", ["tallest", "taller", "most tall", "more tallest"], "Superlativo de adjetivo curto: the + -est.");
Q("comparacoes", "B1", "The ___ you practice, the better you get.", ["more", "most", "much", "many"], "The more ..., the better ... = quanto mais ..., melhor ...");
Q("comparacoes", "B1", "It's ___ more expensive than I thought.", ["much", "very", "most", "many"], "Para reforçar um comparativo usa-se much/far, não \"very\".");
Q("comparacoes", "B2", "He works ___ than anyone else in the office.", ["harder", "more hard", "more harder", "hardlier"], "Hard (advérbio) → harder.");
Q("comparacoes", "B2", "This exam was ___ easier than the last one.", ["a bit", "a few", "few", "little of"], "A bit + comparativo = um pouco mais.");

/* ---------- Interpretação de texto ---------- */
Q("interpretacao", "A1", "How does Tom go to work?", ["By bus", "By car", "On foot", "By train"], "\"takes the bus\" = vai de ônibus.",
  "Tom gets up at 6. He has breakfast, takes the bus and starts work at 8. He finishes at 5.");
Q("interpretacao", "A2", "Why can't Julia go to the party?", ["She has a family event", "She is sick", "She has to work", "She doesn't like parties"], "Inferência: o casamento da irmã é um evento de família.",
  "Sorry, I can't come to your party on Saturday. My sister is getting married that day. Let's have lunch next week! – Julia");
Q("interpretacao", "A2", "Which sentence is true?", ["You can buy online on Sundays", "The shop opens on Sundays", "Delivery is always free", "Orders under $50 are not accepted"], "\"On Sundays we only sell online\": no domingo dá para comprar pela internet.",
  "The shop is open from Monday to Saturday. On Sundays we only sell online. Free delivery for orders over $50.");
Q("interpretacao", "B1", "What is the main idea of the text?", ["Working from home also has disadvantages", "Working from home is always easier", "People hate going to the office", "Personal life is not important"], "Ideia principal: o texto diz que trabalhar de casa também tem desafios.",
  "Many people think that working from home is easier, but it has its own challenges. Without a commute, some people find it hard to separate work from personal life.");
Q("interpretacao", "B1", "What can we infer about the writer?", ["He likes vegetables now", "He never cooks", "He still hates vegetables", "He only eats meat"], "\"used to hate\" = odiava antes; agora descobriu pratos que adora.",
  "I used to hate vegetables, but since I started cooking for myself, I've discovered so many vegetable dishes I love.");
Q("interpretacao", "B1", "What attracts most visitors to the library?", ["The café on the roof", "The number of books", "The free wifi", "The study rooms"], "\"what really attracts visitors is its rooftop café\".",
  "The new library has thousands of books, but what really attracts visitors is its rooftop café with a view of the whole city.");
Q("interpretacao", "B2", "In this text, \"fresh\" means:", ["new and different", "cold", "recently picked", "clean"], "Palavra no contexto: \"a fresh look\" = um olhar novo, diferente.",
  "The museum's new exhibition, though small, is carefully curated and offers a fresh look at the city's history.");
Q("interpretacao", "B2", "How did the year end for the company?", ["Better than it started", "Worse than it started", "Exactly the same as it started", "The company closed"], "Começou mal (sales dropped), mas se recuperou (recover) até o fim do ano.",
  "Sales dropped sharply in the first quarter. However, the launch of two new products helped the company recover by the end of the year.");
Q("interpretacao", "B2", "What is the general opinion about the film?", ["It looks beautiful, but the story has problems", "Everyone loved it", "Nobody liked the photography", "The story was fast and clear"], "Elogiam a fotografia (praised), mas acharam a história lenta (slow, hard to follow).",
  "Critics have praised the film's photography, but many viewers found the plot slow and hard to follow.");
Q("interpretacao", "C1", "What does \"ironically\" suggest here?", ["The result was the opposite of what was planned", "The law worked perfectly", "The streets were made bigger", "Drivers liked the law"], "Ironically = o contrário do esperado: a lei queria menos trânsito e jogou mais carros nas ruas pequenas.",
  "While the new law was intended to reduce traffic, it has, ironically, pushed more cars onto smaller streets.");

/* ---------- Falsos cognatos ---------- */
Q("falsos", "A2", "\"Pretend\" means:", ["fingir", "pretender", "prender", "perder"], "Pretend = fingir. \"Pretender\" em inglês é intend ou plan.");
Q("falsos", "A2", "\"Actually\" means:", ["na verdade", "atualmente", "ativamente", "exatamente"], "Actually = na verdade. \"Atualmente\" é currently ou nowadays.");
Q("falsos", "A2", "\"Library\" means:", ["biblioteca", "livraria", "liberdade", "laboratório"], "Library = biblioteca. \"Livraria\" é bookstore.");
Q("falsos", "A2", "\"Push\" means:", ["empurrar", "puxar", "pular", "pescar"], "Push = empurrar. \"Puxar\" é pull.");
Q("falsos", "B1", "\"Parents\" means:", ["pai e mãe", "parentes", "parceiros", "padrinhos"], "Parents = pai e mãe. \"Parentes\" é relatives.");
Q("falsos", "B1", "\"Fabric\" means:", ["tecido", "fábrica", "fabricante", "tecnologia"], "Fabric = tecido. \"Fábrica\" é factory.");
Q("falsos", "B1", "\"College\" means:", ["faculdade", "colégio", "colega", "coleção"], "College = faculdade. \"Colégio\" é school.");
Q("falsos", "B1", "\"Eventually\" means:", ["finalmente, com o tempo", "de vez em quando", "rapidamente", "nunca"], "Eventually = no fim, com o tempo. \"Eventualmente\" (às vezes) é occasionally.");
Q("falsos", "B1", "\"Exit\" means:", ["saída", "sucesso", "êxito", "exército"], "Exit = saída. \"Êxito\" é success.");
Q("falsos", "B2", "\"Sensible\" means:", ["sensato", "sensível", "sensual", "sentimental"], "Sensible = sensato. \"Sensível\" é sensitive.");
