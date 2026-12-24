/* =========================================================
   treino.js — página Treinar (igual ao "Treinar meu ponto fraco"
   do simulado de direção)
   - Sem ?topic na URL: mostra as categorias com a nota de cada uma.
   - Com ?topic=tempos: treino de 10 perguntas daquela categoria.
   Ordem das perguntas: primeiro as que você ERROU da última vez,
   depois as que nunca viu, depois as vistas há mais tempo.
   Diferente do teste, aqui a correção aparece na hora.
   ========================================================= */

const SESSION_SIZE = 10;

/* ---------- 1. Cálculos ---------- */

const MIX = "mix";          // "categoria" especial do treino misturado
const MIX_MAX_PER_TOPIC = 3; // no misturado, no máximo 3 perguntas de cada categoria

// Todas as perguntas de uma categoria (ou de todas, no misturado): treino + teste de nível
function poolOf(topic) {
  return [...PRACTICE_QUESTIONS, ...LEVEL_TEST_QUESTIONS]
    .filter((q) => topic === MIX || q.topic === topic);
}

/* Prática misturada (interleaving): perguntas de várias categorias na mesma
   rodada. Obriga você a reconhecer QUAL regra usar, como acontece numa
   conversa de verdade. Só entram categorias que você já estudou. */
function studiedTopics(data) {
  const meta = data.practiceMeta || {};
  const answered = new Set((data.answerLog || []).map((a) => a.topic));
  return Object.keys(TOPICS).filter((t) => meta[t]?.explained || answered.has(t));
}

function pickMixed(data) {
  const stats = topicStats(data);
  // categorias mais fracas primeiro
  const topics = studiedTopics(data).sort((a, b) => (stats[a].pct ?? 0) - (stats[b].pct ?? 0));
  const queues = topics.map((t) => pickSession(data, t)); // cada fila já vem com os erros na frente
  const picked = [];
  // Rodízio: 1 de cada categoria por volta, até completar a rodada
  for (let turn = 0; turn < MIX_MAX_PER_TOPIC && picked.length < SESSION_SIZE; turn++) {
    queues.forEach((queue) => { if (queue[turn] && picked.length < SESSION_SIZE) picked.push(queue[turn]); });
  }
  return shuffle(picked); // embaralha para a ordem das categorias não ficar previsível
}

function pickSession(data, topic, onlyIds) {
  const history = questionHistory(data);
  let pool = poolOf(topic);
  if (onlyIds) pool = pool.filter((q) => onlyIds.includes(q.id));
  const group = (q) => {
    const h = history[q.id];
    if (h && !h.lastCorrect) return 0; // errou da última vez
    if (!h) return 1;                   // nunca viu
    return 2;                           // já acertou
  };
  return shuffle(pool) // embaralha antes para variar dentro de cada grupo
    .sort((a, b) => group(a) - group(b) ||
      ((history[a.id]?.lastIndex ?? -1) - (history[b.id]?.lastIndex ?? -1)))
    .slice(0, SESSION_SIZE);
}

/* ---------- 2. Desenho ---------- */

let practiceData = null;
let session = null; // { topic, questions, i, wrongIds, ok }
const practiceRoot = () => document.querySelector("#practice-root");

function initPracticePage(data) {
  practiceData = data;
  const topic = new URLSearchParams(location.search).get("topic");
  if (topic && TOPICS[topic]) startSession(topic);
  else if (topic === MIX && studiedTopics(practiceData).length >= 2) startSession(MIX);
  else renderTopics();
}

function renderTopics() {
  history.replaceState(null, "", "treino.html");
  const stats = topicStats(practiceData);
  const weak = weakestTopic(practiceData);
  const studied = studiedTopics(practiceData);

  practiceRoot().innerHTML = `
    ${weak ? `<section class="card practice-weak">
      <p class="card__meta">🎯 Seu ponto fraco agora</p>
      <p class="practice-weak__name">${TOPICS[weak.topic]}</p>
      <p class="card__meta">${weak.ok} de ${weak.total} certas nas últimas respostas</p>
      <button class="btn" data-topic="${weak.topic}">Treinar ${TOPICS[weak.topic]}</button>
    </section>` : `<section class="card">
      <p class="empty">Ainda não há respostas suficientes para achar seu ponto fraco.
      Faça o <a class="link" href="teste.html">teste de nível</a> ou treine uma categoria abaixo.</p>
    </section>`}

    <section class="card practice-mix">
      <div>
        <h2 class="card__title">🧩 Montar frases</h2>
        <p class="card__meta">Coloque as palavras na ordem certa: pronomes, verbo to be, adjetivos e comparações.</p>
      </div>
      <a class="btn" href="montar.html">Montar frases</a>
    </section>

    <section class="card practice-mix">
      <div>
        <h2 class="card__title">🔀 Treino misturado</h2>
        <p class="card__meta">${studied.length >= 2
          ? `Mistura as ${studied.length} categorias que você já estudou, com as mais fracas aparecendo mais. É o mais parecido com usar o inglês de verdade: você precisa descobrir qual regra usar.`
          : "Libera quando você tiver estudado pelo menos 2 categorias."}</p>
      </div>
      <button class="btn ${studied.length >= 2 ? "" : "btn--ghost"}" id="practice-mix" ${studied.length >= 2 ? "" : "disabled"}>Treinar misturado</button>
    </section>

    <section class="card">
      <header class="card__header">
        <h2 class="card__title">Categorias</h2>
        <p class="card__meta">nota das últimas ${RECENT_PER_TOPIC} respostas</p>
      </header>
      <ul class="practice-topics">${Object.entries(TOPICS).map(([key, name]) => {
        const s = stats[key];
        return `<li class="practice-topic">
          <span class="practice-topic__name">${name}</span>
          <span class="dist__track"><span class="dist__fill" style="width:${(s.pct ?? 0) * 100}%"></span></span>
          <span class="dist__value">${s.total ? `${s.ok}/${s.total}` : "–"}</span>
          <button class="btn btn--ghost btn--sm" data-topic="${key}">Treinar</button>
        </li>`;
      }).join("")}</ul>
    </section>`;

  practiceRoot().querySelectorAll("[data-topic]").forEach((b) =>
    b.addEventListener("click", () => startSession(b.dataset.topic))
  );
  if (studied.length >= 2) document.querySelector("#practice-mix").addEventListener("click", () => startSession(MIX));
}

/* ---------- Regra "primeiro entender, depois treinar" ----------
   A explicação aparece antes das perguntas quando:
   - é a primeira vez que você treina a categoria, ou
   - na última rodada dela você acertou menos da metade.
   data.practiceMeta = { [categoria]: { explained: true, lastPct: 0.4 } } */

function topicMeta(topic) {
  if (!practiceData.practiceMeta) practiceData.practiceMeta = {};
  if (!practiceData.practiceMeta[topic]) practiceData.practiceMeta[topic] = {};
  return practiceData.practiceMeta[topic];
}

function needsExplanation(topic) {
  const meta = topicMeta(topic);
  return !meta.explained || (meta.lastPct !== undefined && meta.lastPct < 0.5);
}

function startSession(topic, onlyIds) {
  history.replaceState(null, "", `treino.html?topic=${topic}`);
  const begin = () => {
    const questions = topic === MIX && !onlyIds ? pickMixed(practiceData) : pickSession(practiceData, topic, onlyIds);
    session = { topic, questions, i: 0, ok: 0, wrongIds: [], results: [] };
    renderPracticeQuestion();
  };
  // "Repetir os que errei" e o misturado vão direto; as outras rodadas passam pela regra
  if (!onlyIds && topic !== MIX && needsExplanation(topic)) renderExplanation(topic, begin, "Entendi, treinar →");
  else begin();
}

// Tela "Aprenda primeiro": regra, exemplos, erro comum e as suas aulas do assunto
function renderExplanation(topic, onContinue, continueLabel) {
  const ex = TOPIC_LESSONS[topic];
  const lessons = practiceData.lessons.filter((l) => l.category === ex.trilha).slice(0, 3);
  const meta = topicMeta(topic);
  const why = !meta.explained ? "Primeira vez nesta categoria: veja a regra antes de responder."
    : meta.lastPct !== undefined && meta.lastPct < 0.5 ? `Na última rodada você acertou ${Math.round(meta.lastPct * 100)}%. Vale rever a regra.`
    : "";

  practiceRoot().innerHTML = `
    <section class="card explain">
      <header class="card__header">
        <span class="tag">📖 Aprenda primeiro</span>
        <p class="card__meta">${why}</p>
      </header>
      <h2 class="explain__title">${TOPICS[topic]}</h2>
      <ul class="explain__rules">${ex.regra.map((r) => `<li>${r}</li>`).join("")}</ul>

      <h3 class="explain__subtitle">Exemplos</h3>
      <ul class="explain__examples">${ex.exemplos.map(([en, pt]) => `
        <li><span class="explain__en">${en}</span><span class="explain__pt">${pt}</span></li>`).join("")}</ul>

      <p class="explain__warning">⚠️ <strong>Erro comum:</strong> ${ex.erro}</p>

      <h3 class="explain__subtitle">Suas aulas de ${ex.trilha}</h3>
      ${lessons.length
        ? `<ul class="explain__lessons">${lessons.map((l) =>
            `<li><a class="link" href="aula.html?id=${encodeURIComponent(l.id)}"></a></li>`).join("")}</ul>`
        : `<p class="card__meta">Nenhuma aula de ${ex.trilha} cadastrada. <a class="link" href="nova-aula.html?trilha=${ex.trilha}">Adicionar uma aula</a></p>`}

      <div class="form__actions test-actions">
        <button class="btn" id="explain-continue">${continueLabel}</button>
        <button class="btn btn--ghost" id="explain-back">Ver categorias</button>
      </div>
    </section>`;

  // Títulos das aulas são texto do usuário: entram via textContent
  practiceRoot().querySelectorAll(".explain__lessons a").forEach((a, i) => { a.textContent = lessons[i].title; });

  document.querySelector("#explain-continue").addEventListener("click", () => {
    meta.explained = true;
    saveData(practiceData);
    onContinue();
  });
  document.querySelector("#explain-back").addEventListener("click", renderTopics);
}

function renderPracticeQuestion() {
  const q = session.questions[session.i];
  const order = shuffle(q.options.map((_, i) => i));
  const total = session.questions.length;

  practiceRoot().innerHTML = `
    <section class="card test-question">
      <header class="card__header">
        <span class="tag">${session.topic === MIX ? "🔀 " : ""}${TOPICS[q.topic]} · ${q.level}</span>
        <p class="card__meta">${session.i + 1} de ${total}</p>
      </header>
      <div class="test-bar"><span style="width:${(session.i / total) * 100}%"></span></div>
      ${q.text ? `<blockquote class="test-text">${q.text}</blockquote>` : ""}
      <p class="test-q">${q.q}</p>
      <div class="test-options">
        ${order.map((i) => `<button class="test-option" data-option="${i}">${q.options[i]}</button>`).join("")}
      </div>
      <button class="test-option test-option--dontknow" id="practice-dontknow">🤷 Não sei</button>
      <div id="practice-feedback" hidden></div>
      <div class="form__actions">
        <button class="btn btn--ghost btn--sm" id="practice-rule">📖 Ver a regra</button>
        <button class="btn btn--ghost btn--sm" id="practice-stop">Parar</button>
      </div>
    </section>`;

  practiceRoot().querySelectorAll(".test-options .test-option").forEach((b) =>
    b.addEventListener("click", () => checkAnswer(q, Number(b.dataset.option)))
  );
  // "Não sei" conta como erro, mas mostra a resposta certa sem você precisar chutar
  document.querySelector("#practice-dontknow").addEventListener("click", () => checkAnswer(q, -1));
  document.querySelector("#practice-rule").addEventListener("click", () =>
    renderExplanation(q.topic, renderPracticeQuestion, "← Voltar à pergunta")); // regra da categoria DESTA pergunta
  document.querySelector("#practice-stop").addEventListener("click", finishSession);
}

// Correção na hora: pinta certo/errado, mostra a explicação e o botão Próxima
function checkAnswer(q, chosen) {
  const correct = chosen === q.answer;
  logAnswer(practiceData, q.id, q.topic, correct);
  saveData(practiceData);
  if (correct) session.ok++; else session.wrongIds.push(q.id);
  session.results.push({ topic: q.topic, correct }); // usado no resultado do misturado

  practiceRoot().querySelectorAll(".test-options .test-option").forEach((b) => {
    const i = Number(b.dataset.option);
    b.disabled = true;
    if (i === q.answer) b.classList.add("is-right");
    else if (i === chosen) b.classList.add("is-wrong");
  });
  const dontKnow = document.querySelector("#practice-dontknow");
  dontKnow.disabled = true;
  if (chosen === -1) dontKnow.classList.add("is-wrong");

  const last = session.i === session.questions.length - 1;
  const box = document.querySelector("#practice-feedback");
  box.hidden = false;
  box.className = `practice-feedback ${correct ? "is-right" : "is-wrong"}`;
  const title = correct ? "✅ Certo!" : chosen === -1 ? `A resposta é: ${q.options[q.answer]}.` : "❌ Errado.";
  box.innerHTML = `
    <p><strong>${title}</strong> ${q.explain}</p>
    <button class="btn" id="practice-next">${last ? "Ver resultado" : "Próxima →"}</button>`;
  document.querySelector("#practice-next").addEventListener("click", () => {
    session.i++;
    if (last) finishSession(); else renderPracticeQuestion();
  });
  document.querySelector("#practice-next").focus();
}

function finishSession() {
  const answered = session.ok + session.wrongIds.length;
  if (!answered) return renderTopics(); // parou antes de responder qualquer pergunta
  if (session.topic === MIX) return finishMixedSession(answered);
  const { topic, wrongIds } = session;
  const s = topicStats(practiceData)[topic];
  const pct = answered ? session.ok / answered : null;
  // Guarda a nota da rodada: abaixo de 50%, a próxima rodada mostra a regra de novo
  if (answered >= 3) { topicMeta(topic).lastPct = pct; saveData(practiceData); }
  const low = pct !== null && pct < 0.5;
  const redoLabel = wrongIds.length === 1 ? "Repetir o que errei" : `Repetir os ${wrongIds.length} que errei`;

  practiceRoot().innerHTML = `
    <section class="card test-result">
      <p class="card__meta">${TOPICS[topic]}</p>
      <p class="test-level">${session.ok}/${answered}</p>
      <p class="card__meta">nesta rodada · nota da categoria agora: ${s.ok}/${s.total}</p>
      ${low ? `<p class="card__meta test-tip">Menos da metade: reveja a regra antes de treinar de novo.</p>` : ""}
      <div class="form__actions test-actions practice-actions">
        ${low ? `<button class="btn" id="practice-rule-end">📖 Rever a explicação</button>` : ""}
        ${wrongIds.length ? `<button class="btn ${low ? "btn--ghost" : ""}" id="practice-redo">${redoLabel}</button>` : ""}
        <button class="btn ${wrongIds.length || low ? "btn--ghost" : ""}" id="practice-again">Treinar mais ${TOPICS[topic]}</button>
        <button class="btn btn--ghost" id="practice-back">Ver categorias</button>
      </div>
    </section>`;

  document.querySelector("#practice-rule-end")?.addEventListener("click", () =>
    renderExplanation(topic, () => startSession(topic, wrongIds.length ? wrongIds : null), wrongIds.length ? "Entendi, refazer os erros →" : "Entendi, treinar →"));
  document.querySelector("#practice-redo")?.addEventListener("click", () => startSession(topic, wrongIds));
  document.querySelector("#practice-again").addEventListener("click", () => startSession(topic));
  document.querySelector("#practice-back").addEventListener("click", renderTopics);
}

// Resultado do misturado: acertos por categoria nesta rodada e atalho para a pior
function finishMixedSession(answered) {
  const byTopic = {};
  session.results.forEach(({ topic, correct }) => {
    if (!byTopic[topic]) byTopic[topic] = { ok: 0, total: 0 };
    byTopic[topic].total++;
    if (correct) byTopic[topic].ok++;
  });
  const rows = Object.entries(byTopic).sort((a, b) => a[1].ok / a[1].total - b[1].ok / b[1].total);
  const [worstTopic, worst] = rows[0];
  const hasWeak = worst.ok < worst.total;
  const { wrongIds } = session;

  practiceRoot().innerHTML = `
    <section class="card test-result">
      <p class="card__meta">🔀 Treino misturado</p>
      <p class="test-level">${session.ok}/${answered}</p>
      <div class="dist mix-result">${rows.map(([t, s]) => `
        <div class="dist__item">
          <span class="dist__label">${TOPICS[t]}</span>
          <span class="dist__track"><span class="dist__fill" style="width:${(s.ok / s.total) * 100}%"></span></span>
          <span class="dist__value">${s.ok}/${s.total}</span>
        </div>`).join("")}</div>
      <div class="form__actions test-actions practice-actions">
        ${hasWeak ? `<button class="btn" id="mix-worst">Treinar ${TOPICS[worstTopic]}</button>` : ""}
        ${wrongIds.length ? `<button class="btn btn--ghost" id="practice-redo">${wrongIds.length === 1 ? "Repetir o que errei" : `Repetir os ${wrongIds.length} que errei`}</button>` : ""}
        <button class="btn ${hasWeak ? "btn--ghost" : ""}" id="practice-again">Outra rodada misturada</button>
        <button class="btn btn--ghost" id="practice-back">Ver categorias</button>
      </div>
    </section>`;

  document.querySelector("#mix-worst")?.addEventListener("click", () => startSession(worstTopic));
  document.querySelector("#practice-redo")?.addEventListener("click", () => startSession(MIX, wrongIds));
  document.querySelector("#practice-again").addEventListener("click", () => startSession(MIX));
  document.querySelector("#practice-back").addEventListener("click", renderTopics);
}
