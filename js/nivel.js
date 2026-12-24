/* =========================================================
   nivel.js — Teste de nível (A1 → C1)
   Como funciona (parecido com prova de nivelamento real):
   - Começa no A1. Cada nível tem 6 perguntas.
   - Acertou 4 ou mais → sobe para o próximo nível.
   - Acertou 3 ou menos → o teste para ali.
   - Seu nível é o último que você passou.
   O progresso fica salvo: dá para fechar e continuar depois.
   ========================================================= */

const PASS_MARK = 4; // acertos mínimos (de 6) para passar de nível

/* ---------- 1. Cálculos (não mexem na tela) ---------- */

// Índices (no banco) das perguntas de um nível, em ordem aleatória
function questionsOfLevel(level) {
  const ids = [];
  LEVEL_TEST_QUESTIONS.forEach((q, id) => { if (q.level === level) ids.push(id); });
  return shuffle(ids);
}

function newProgress() {
  return { levelIdx: 0, order: questionsOfLevel(LEVEL_TEST_LEVELS[0]), qIdx: 0, answers: [] };
}

// Acertos por nível, a partir da lista de respostas
function scoreByLevel(answers) {
  const score = {};
  answers.forEach((a) => {
    const level = LEVEL_TEST_QUESTIONS[a.id].level;
    score[level] = (score[level] || 0) + (a.correct ? 1 : 0);
  });
  return score;
}

// Acertos/total por categoria (vocabulário, tempos verbais...)
function scoreByTopic(answers) {
  const score = {};
  answers.forEach((a) => {
    const topic = LEVEL_TEST_QUESTIONS[a.id].topic;
    if (!score[topic]) score[topic] = { ok: 0, total: 0 };
    score[topic].total++;
    if (a.correct) score[topic].ok++;
  });
  return score;
}

// Nível final = último nível com nota >= PASS_MARK, em sequência desde o A1
function finalLevel(byLevel) {
  let result = null;
  for (const level of LEVEL_TEST_LEVELS) {
    if ((byLevel[level] || 0) >= PASS_MARK) result = level;
    else break;
  }
  return result; // null = ainda não passou do A1
}

function formatDate(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

/* ---------- 2. Desenho (mexe na tela) ---------- */

let testData = null; // dados do app, guardados ao abrir a página
const root = () => document.querySelector("#test-root");

function initLevelTestPage(data) {
  testData = data;
  if (!Array.isArray(testData.levelTests)) testData.levelTests = [];
  renderIntro();
}

function renderIntro() {
  const tests = testData.levelTests;
  const last = tests[tests.length - 1];
  const progress = testData.levelTestProgress;

  const history = tests.length
    ? `<ul class="timeline">${tests.slice().reverse().map((t) => `
        <li class="timeline__item">
          <p class="timeline__text"><strong>${t.level}</strong> · ${t.correct} de ${t.answered} certas</p>
          <p class="timeline__date">${formatDate(t.date)}</p>
        </li>`).join("")}</ul>`
    : `<p class="empty">Você ainda não fez nenhum teste.</p>`;

  root().innerHTML = `
    <section class="card">
      <header class="card__header">
        <h2 class="card__title">Como funciona</h2>
        <p class="card__meta">5 a 10 minutos</p>
      </header>
      <ul class="test-rules">
        <li>Começa fácil (A1) e vai subindo até o C1.</li>
        <li>Cada nível tem 6 perguntas: vocabulário, estrutura da frase, tempos verbais, interpretação de texto e outras.</li>
        <li>Acertou ${PASS_MARK} ou mais, sobe de nível. Se não, o teste termina ali.</li>
        <li>Não use tradutor: o resultado só ajuda se for o seu nível de verdade.</li>
        <li>No fim você vê o que errou, com a explicação de cada erro.</li>
      </ul>
      <div class="form__actions test-actions">
        ${progress ? `<button class="btn" id="test-continue">▶️ Continuar (nível ${LEVEL_TEST_LEVELS[progress.levelIdx]}, pergunta ${progress.qIdx + 1} de 6)</button>
                      <button class="btn btn--ghost" id="test-restart">Começar de novo</button>`
                   : `<button class="btn" id="test-start">${last ? "Fazer o teste de novo" : "Começar o teste"}</button>`}
      </div>
    </section>

    <section class="card">
      <header class="card__header">
        <h2 class="card__title">Sua evolução</h2>
        <p class="card__meta">${last ? `Nível atual: ${last.level}` : ""}</p>
      </header>
      ${history}
    </section>`;

  const start = () => { testData.levelTestProgress = newProgress(); saveData(testData); renderQuestion(); };
  document.querySelector("#test-start")?.addEventListener("click", start);
  document.querySelector("#test-restart")?.addEventListener("click", start);
  document.querySelector("#test-continue")?.addEventListener("click", renderQuestion);
}

function renderQuestion() {
  const p = testData.levelTestProgress;
  const id = p.order[p.qIdx];
  const q = LEVEL_TEST_QUESTIONS[id];
  const level = LEVEL_TEST_LEVELS[p.levelIdx];
  // Mostra as opções embaralhadas, mas guarda o índice ORIGINAL de cada uma
  const optionOrder = shuffle(q.options.map((_, i) => i));
  const step = p.levelIdx * 6 + p.qIdx + 1;

  root().innerHTML = `
    <section class="card test-question">
      <header class="card__header">
        <span class="tag">Nível ${level} · ${TOPICS[q.topic]}</span>
        <p class="card__meta">Pergunta ${p.qIdx + 1} de 6</p>
      </header>
      <div class="test-bar" role="progressbar" aria-valuemin="0" aria-valuemax="30" aria-valuenow="${step}">
        <span style="width:${(step / 30) * 100}%"></span>
      </div>
      ${q.text ? `<blockquote class="test-text">${q.text}</blockquote>` : ""}
      <p class="test-q">${q.q}</p>
      <div class="test-options">
        ${optionOrder.map((i) => `<button class="test-option" data-option="${i}">${q.options[i]}</button>`).join("")}
      </div>
      <div class="form__actions">
        <button class="btn btn--ghost btn--sm" id="test-pause">Parar e continuar depois</button>
      </div>
    </section>`;

  root().querySelectorAll(".test-option").forEach((btn) =>
    btn.addEventListener("click", () => answer(Number(btn.dataset.option)))
  );
  document.querySelector("#test-pause").addEventListener("click", renderIntro);
}

function answer(chosen) {
  const p = testData.levelTestProgress;
  const id = p.order[p.qIdx];
  p.answers.push({ id, chosen, correct: chosen === LEVEL_TEST_QUESTIONS[id].answer });
  p.qIdx++;

  if (p.qIdx < p.order.length) {          // ainda há perguntas neste nível
    saveData(testData);
    return renderQuestion();
  }

  // Fim do nível: passou? sobe. Não passou ou era o último? termina.
  const level = LEVEL_TEST_LEVELS[p.levelIdx];
  const passed = (scoreByLevel(p.answers)[level] || 0) >= PASS_MARK;
  if (passed && p.levelIdx < LEVEL_TEST_LEVELS.length - 1) {
    p.levelIdx++;
    p.order = questionsOfLevel(LEVEL_TEST_LEVELS[p.levelIdx]);
    p.qIdx = 0;
    saveData(testData);
    return renderQuestion();
  }
  finishTest();
}

function finishTest() {
  const answers = testData.levelTestProgress.answers;
  const byLevel = scoreByLevel(answers);
  const level = finalLevel(byLevel) || "A1";
  const result = {
    date: toISODate(new Date()),
    level,
    passedA1: finalLevel(byLevel) !== null,
    answered: answers.length,
    correct: answers.filter((a) => a.correct).length,
    byLevel,
    byTopic: scoreByTopic(answers),
    answers
  };
  testData.levelTests.push(result);
  // As respostas do teste também contam para o ponto fraco (pontos-fracos.js)
  answers.forEach((a) => {
    const q = LEVEL_TEST_QUESTIONS[a.id];
    logAnswer(testData, q.id, q.topic, a.correct);
  });
  testData.profile.level = level;           // o Dashboard passa a mostrar este nível
  delete testData.levelTestProgress;
  saveData(testData);
  renderResult(result);
}

function renderResult(r) {
  const topics = Object.entries(r.byTopic)
    .map(([topic, s]) => ({ topic, ...s, pct: s.ok / s.total }))
    .sort((a, b) => a.pct - b.pct || b.total - a.total);
  const weakest = topics[0];
  const wrong = r.answers.filter((a) => !a.correct);
  const previous = testData.levelTests[testData.levelTests.length - 2];

  root().innerHTML = `
    <section class="card test-result">
      <p class="card__meta">Seu nível</p>
      <p class="test-level">${r.level}</p>
      <p class="card__meta">${r.passedA1 ? `${r.correct} de ${r.answered} certas`
        : "Você ainda está começando: o A1 é o seu ponto de partida."}
        ${previous ? ` · antes: ${previous.level} (${formatDate(previous.date)})` : ""}</p>
    </section>

    <div class="cards-grid">
      <section class="card">
        <header class="card__header"><h2 class="card__title">Acertos por nível</h2></header>
        <div class="dist">${LEVEL_TEST_LEVELS.filter((l) => r.byLevel[l] !== undefined).map((l) => `
          <div class="dist__item">
            <span class="dist__label">${l}</span>
            <span class="dist__track"><span class="dist__fill" style="width:${(r.byLevel[l] / 6) * 100}%"></span></span>
            <span class="dist__value">${r.byLevel[l]}/6</span>
          </div>`).join("")}</div>
      </section>
      <section class="card">
        <header class="card__header"><h2 class="card__title">🎯 Seu ponto fraco</h2></header>
        <div class="dist">${topics.map((s) => `
          <div class="dist__item">
            <span class="dist__label">${TOPICS[s.topic]}</span>
            <span class="dist__track"><span class="dist__fill" style="width:${s.pct * 100}%"></span></span>
            <span class="dist__value">${s.ok}/${s.total}</span>
          </div>`).join("")}</div>
        ${weakest && weakest.pct < 1 ? `<div class="test-tip">
          <a class="btn" href="treino.html?topic=${weakest.topic}">🎯 Treinar ${TOPICS[weakest.topic]}</a>
        </div>` : ""}
      </section>
    </div>

    <section class="card">
      <header class="card__header">
        <h2 class="card__title">O que você errou</h2>
        <p class="card__meta">${wrong.length} pergunta(s)</p>
      </header>
      ${wrong.length ? `<ol class="test-review">${wrong.map((a) => {
        const q = LEVEL_TEST_QUESTIONS[a.id];
        return `<li class="test-review__item">
          <span class="tag">${q.level} · ${TOPICS[q.topic]}</span>
          ${q.text ? `<p class="test-review__text">${q.text}</p>` : ""}
          <p><strong>${q.q}</strong></p>
          <p class="test-review__wrong">Você marcou: ${q.options[a.chosen]}</p>
          <p class="test-review__right">Certo: ${q.options[q.answer]}</p>
          <p class="card__meta">${q.explain}</p>
        </li>`;
      }).join("")}</ol>` : `<p class="empty">Nenhum erro. 🎉</p>`}
      <div class="form__actions test-actions">
        <a class="btn" href="index.html">Ver no Dashboard</a>
        <button class="btn btn--ghost" id="test-home">Voltar ao início do teste</button>
      </div>
    </section>`;

  document.querySelector("#test-home").addEventListener("click", renderIntro);
}
