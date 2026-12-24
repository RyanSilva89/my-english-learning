/* =========================================================
   pontos-fracos.js — categorias e cálculo do ponto fraco
   Toda resposta (teste de nível ou treino) vira uma linha em
   data.answerLog = [{ qid, topic, correct, date }].
   O ponto fraco é a categoria com MENOS acertos nas últimas
   respostas: assim ele muda conforme você treina.
   ========================================================= */

const TOPICS = {
  vocab: "Vocabulário",
  estrutura: "Estrutura da frase",
  tempos: "Tempos verbais",
  condicionais: "Condicionais",
  preposicoes: "Preposições",
  phrasal: "Phrasal verbs",
  comparacoes: "Comparações",
  interpretacao: "Interpretação de texto",
  falsos: "Falsos cognatos"
};

const RECENT_PER_TOPIC = 10; // quantas respostas recentes contam para a nota
const MIN_ANSWERS = 3;       // abaixo disso ainda não dá para julgar
const LOG_LIMIT = 2000;      // evita o LocalStorage crescer para sempre

// Embaralha uma cópia da lista (algoritmo Fisher–Yates). Usado no teste e no treino.
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function logAnswer(data, qid, topic, correct) {
  if (!Array.isArray(data.answerLog)) data.answerLog = [];
  data.answerLog.push({ qid, topic, correct, date: toISODate(new Date()) });
  if (data.answerLog.length > LOG_LIMIT) data.answerLog.splice(0, data.answerLog.length - LOG_LIMIT);
}

// Para cada categoria: acertos nas últimas respostas e % de acerto
function topicStats(data) {
  const log = Array.isArray(data.answerLog) ? data.answerLog : [];
  const stats = {};
  Object.keys(TOPICS).forEach((t) => {
    const recent = log.filter((a) => a.topic === t).slice(-RECENT_PER_TOPIC);
    const ok = recent.filter((a) => a.correct).length;
    stats[t] = { ok, total: recent.length, pct: recent.length ? ok / recent.length : null };
  });
  return stats;
}

// Categoria com menor % (precisa ter pelo menos MIN_ANSWERS respostas)
function weakestTopic(data) {
  const stats = topicStats(data);
  const candidates = Object.entries(stats)
    .filter(([, s]) => s.total >= MIN_ANSWERS && s.pct < 1)
    .sort((a, b) => a[1].pct - b[1].pct || b[1].total - a[1].total);
  return candidates.length ? { topic: candidates[0][0], ...candidates[0][1] } : null;
}

// Situação de cada pergunta: errada na última vez? quando foi vista?
function questionHistory(data) {
  const log = Array.isArray(data.answerLog) ? data.answerLog : [];
  const history = {};
  log.forEach((a, i) => { history[a.qid] = { lastCorrect: a.correct, lastIndex: i }; });
  return history;
}
