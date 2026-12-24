/* =========================================================
   nivel-perguntas.js — 30 perguntas usadas no Treinar (treino.js)
   Eram do teste de nível antigo. O teste atual usa o teste-banco.js,
   para você não treinar com as mesmas perguntas do teste.
   "answer" é o índice da opção certa em "options".
   ========================================================= */

const LEVEL_TEST_LEVELS = ["A1", "A2", "B1", "B2", "C1"];

const LEVEL_TEST_QUESTIONS = [
  // ---------- A1 ----------
  { level: "A1", skill: "Grammar", q: "She ___ a teacher.",
    options: ["is", "are", "am", "be"], answer: 0,
    explain: "Com he/she/it, o verbo to be é \"is\"." },
  { level: "A1", skill: "Grammar", q: "I ___ coffee every morning.",
    options: ["drink", "drinks", "drinking", "am drink"], answer: 0,
    explain: "No presente simples, com \"I\" o verbo fica na forma básica (sem -s)." },
  { level: "A1", skill: "Grammar", q: "There ___ two cats in the garden.",
    options: ["are", "is", "be", "has"], answer: 0,
    explain: "\"There are\" é usado com plural (two cats)." },
  { level: "A1", skill: "Vocabulary", q: "The opposite of \"big\" is:",
    options: ["small", "tall", "long", "old"], answer: 0,
    explain: "Big = grande; small = pequeno." },
  { level: "A1", skill: "Vocabulary", q: "Which one is a day of the week?",
    options: ["Tuesday", "April", "Summer", "Morning"], answer: 0,
    explain: "Tuesday = terça-feira. April é mês, Summer é estação, Morning é período do dia." },
  { level: "A1", skill: "Reading",
    text: "My name is Ana. I live in Lisbon with my brother. He is 12.",
    q: "Who is 12?",
    options: ["Ana's brother", "Ana", "Ana's father", "Ana's friend"], answer: 0,
    explain: "\"He is 12\" fala do irmão (brother), citado logo antes." },

  // ---------- A2 ----------
  { level: "A2", skill: "Grammar", q: "Yesterday I ___ to the cinema.",
    options: ["went", "go", "gone", "going"], answer: 0,
    explain: "\"Yesterday\" pede passado simples: go → went." },
  { level: "A2", skill: "Grammar", q: "He is ___ than his sister.",
    options: ["taller", "more tall", "tallest", "the taller"], answer: 0,
    explain: "Adjetivo curto no comparativo ganha -er: tall → taller than." },
  { level: "A2", skill: "Grammar", q: "___ you ever been to Japan?",
    options: ["Have", "Did", "Are", "Do"], answer: 0,
    explain: "\"Ever been\" é present perfect: Have you ever been...?" },
  { level: "A2", skill: "Vocabulary", q: "Can you ___ me a favor?",
    options: ["do", "make", "give", "take"], answer: 0,
    explain: "A expressão fixa é \"do someone a favor\"." },
  { level: "A2", skill: "Vocabulary", q: "\"Expensive\" means:",
    options: ["it costs a lot of money", "it is very cheap", "it is very big", "it is easy to find"], answer: 0,
    explain: "Expensive = caro. O contrário é cheap (barato)." },
  { level: "A2", skill: "Reading",
    text: "The museum opens at 9 a.m. and closes at 5 p.m. On Mondays it is closed.",
    q: "When can you NOT visit the museum?",
    options: ["On Monday", "At 10 a.m. on Tuesday", "At 4 p.m. on Friday", "On Saturday morning"], answer: 0,
    explain: "\"On Mondays it is closed\": às segundas o museu fecha." },

  // ---------- B1 ----------
  { level: "B1", skill: "Grammar", q: "If it rains tomorrow, we ___ at home.",
    options: ["will stay", "would stay", "stayed", "stay will"], answer: 0,
    explain: "First conditional: If + presente, will + verbo." },
  { level: "B1", skill: "Grammar", q: "I ___ here since 2020.",
    options: ["have lived", "live", "am living", "lived"], answer: 0,
    explain: "\"Since\" + algo que começou no passado e continua: present perfect (have lived)." },
  { level: "B1", skill: "Grammar", q: "This book ___ by millions of people.",
    options: ["has been read", "has read", "is reading", "reads"], answer: 0,
    explain: "Voz passiva: o livro recebe a ação → has been read." },
  { level: "B1", skill: "Vocabulary", q: "Please ___ the lights when you leave.",
    options: ["turn off", "turn up", "turn in", "turn over"], answer: 0,
    explain: "Turn off = desligar. Turn up = aumentar (volume) ou aparecer." },
  { level: "B1", skill: "Vocabulary", q: "She was so ___ about the trip that she couldn't sleep.",
    options: ["excited", "exciting", "excite", "excitement"], answer: 0,
    explain: "-ed descreve como a pessoa se sente (excited); -ing descreve a coisa (an exciting trip)." },
  { level: "B1", skill: "Reading",
    text: "Although the train was late, Mark arrived at the meeting on time because he took a taxi.",
    q: "Why was Mark on time?",
    options: ["He took a taxi", "The train was early", "The meeting started late", "He walked fast"], answer: 0,
    explain: "\"because he took a taxi\" explica o motivo." },

  // ---------- B2 ----------
  { level: "B2", skill: "Grammar", q: "If I ___ known about the problem, I would have helped.",
    options: ["had", "have", "would", "was"], answer: 0,
    explain: "Third conditional: If + had + particípio, would have + particípio." },
  { level: "B2", skill: "Grammar", q: "She suggested ___ earlier.",
    options: ["leaving", "to leave", "leave", "left"], answer: 0,
    explain: "Depois de \"suggest\" o verbo vem com -ing (suggest doing)." },
  { level: "B2", skill: "Grammar", q: "By the time we arrived, the film ___.",
    options: ["had already started", "already started", "has already started", "was already start"], answer: 0,
    explain: "Ação anterior a outra no passado: past perfect (had started)." },
  { level: "B2", skill: "Vocabulary", q: "The company had to ___ the meeting until next week.",
    options: ["put off", "put up", "put on", "put out"], answer: 0,
    explain: "Put off = adiar. Put on = vestir/ligar; put out = apagar." },
  { level: "B2", skill: "Vocabulary", q: "His explanation was so ___ that nobody understood what he meant.",
    options: ["vague", "accurate", "detailed", "obvious"], answer: 0,
    explain: "Vague = vago, pouco claro. As outras opções deixariam a explicação fácil de entender." },
  { level: "B2", skill: "Reading",
    text: "Despite record sales, the company announced it would cut jobs, citing rising costs and uncertain demand.",
    q: "What does the text suggest?",
    options: ["Sales were good, but the company is worried about the future", "Sales were bad, so jobs were cut", "Costs went down this year", "The company is hiring more people"], answer: 0,
    explain: "\"Despite record sales\" = apesar de vender muito; o motivo é custo alto e demanda incerta." },

  // ---------- C1 ----------
  { level: "C1", skill: "Grammar", q: "Not only ___ late, but he also forgot the documents.",
    options: ["was he", "he was", "he were", "did he be"], answer: 0,
    explain: "Depois de \"Not only\" no início da frase, sujeito e verbo invertem: was he." },
  { level: "C1", skill: "Grammar", q: "___ the bad weather, the event went ahead as planned.",
    options: ["Despite", "Although", "However", "Even though"], answer: 0,
    explain: "\"Despite\" vem antes de um substantivo (the bad weather). Although/even though pedem uma frase com verbo." },
  { level: "C1", skill: "Grammar", q: "I'd rather you ___ anyone about this.",
    options: ["didn't tell", "don't tell", "not tell", "won't tell"], answer: 0,
    explain: "\"I'd rather + outra pessoa\" usa o passado para falar do presente/futuro: I'd rather you didn't tell." },
  { level: "C1", skill: "Vocabulary", q: "The new policy was met with ___ criticism from experts.",
    options: ["widespread", "wide", "broadly", "widely"], answer: 0,
    explain: "Widespread (adjetivo) = generalizada. Broadly e widely são advérbios." },
  { level: "C1", skill: "Vocabulary", q: "To \"bring something up\" in a meeting means to:",
    options: ["mention it", "lift it", "end it", "delay it"], answer: 0,
    explain: "Bring up = mencionar, puxar um assunto." },
  { level: "C1", skill: "Reading",
    text: "The findings, while promising, should be treated with caution, as the sample was small and the study lasted only six weeks.",
    q: "The author thinks the results are:",
    options: ["encouraging but not yet reliable", "completely wrong", "final and certain", "unimportant"], answer: 0,
    explain: "\"Promising\" (animador) + \"treated with caution\" (com cuidado) por causa da amostra pequena." }
];

/* Categoria (ponto fraco) de cada pergunta acima, na mesma ordem.
   Os nomes estão em pontos-fracos.js (TOPICS). */
const LEVEL_TEST_TOPICS = [
  "estrutura", "tempos", "estrutura", "vocab", "vocab", "interpretacao",         // A1
  "tempos", "comparacoes", "tempos", "vocab", "vocab", "interpretacao",          // A2
  "condicionais", "tempos", "estrutura", "phrasal", "vocab", "interpretacao",    // B1
  "condicionais", "estrutura", "tempos", "phrasal", "vocab", "interpretacao",    // B2
  "estrutura", "estrutura", "estrutura", "vocab", "phrasal", "interpretacao"     // C1
];
LEVEL_TEST_QUESTIONS.forEach((q, i) => {
  q.topic = LEVEL_TEST_TOPICS[i];
  q.id = `t-${i}`; // identificador usado no histórico de respostas
});
