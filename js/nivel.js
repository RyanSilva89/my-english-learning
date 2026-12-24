/* =========================================================
   nivel.js — Teste de nível (A1 → B2)
   - 10 perguntas por nível, em 4 áreas: uso, leitura, escuta e montar.
   - Acertou 8 ou mais → nível completo, sobe para o próximo.
   - Acertou menos → o teste para, e esse é o nível "em andamento".
   - "Não sei" conta como erro, mas evita que o chute aumente a nota.
   - As perguntas vêm do teste-banco.js: primeiro as que você nunca viu.
   Testes feitos antes desta versão não têm "v: 2" (6 perguntas por nível).
   ========================================================= */

const TEST_VERSION = 2;
const PASS_MARK = 8;        // acertos mínimos (de 10) para completar o nível
const RETEST_DAYS = 30;     // sugestão para refazer (não bloqueia)
const TEST_MIX = { uso: 4, leitura: 2, escuta: 2, montar: 2 }; // perguntas por nível
const LEVEL_SIZE = Object.values(TEST_MIX).reduce((a, b) => a + b, 0);

const AREAS = {
  uso:     { name: "Vocabulário e gramática", train: "treino.html",      trainText: "Treinar categorias" },
  leitura: { name: "Leitura",                 train: "treino.html?topic=interpretacao", trainText: "Treinar leitura" },
  escuta:  { name: "Escuta",                  train: "vocabulario.html", trainText: "Ouvir uma história" },
  montar:  { name: "Montar frases",           train: "montar.html",      trainText: "Montar frases" }
};

/* ---------- 1. Cálculos (não mexem na tela) ---------- */

const findQuestion = (id) => TEST_BANK.find((q) => q.id === id);

// Quantas vezes cada pergunta já caiu nos testes anteriores
function timesSeen(tests) {
  const seen = {};
  tests.filter((t) => t.v === TEST_VERSION).forEach((t) =>
    t.answers.forEach((a) => { seen[a.id] = (seen[a.id] || 0) + 1; }));
  return seen;
}

// Sorteia as perguntas de um nível. As menos vistas têm prioridade.
function pickLevel(level, tests) {
  const seen = timesSeen(tests);
  return Object.entries(TEST_MIX).flatMap(([area, amount]) =>
    shuffle(TEST_BANK.filter((q) => q.level === level && q.area === area))
      .sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0))
      .slice(0, amount)
      .map((q) => q.id));
}

function newProgress(tests) {
  return { v: TEST_VERSION, levelIdx: 0, order: pickLevel(LEVEL_TEST_LEVELS[0], tests), qIdx: 0, answers: [] };
}

// Acertos por nível ou por área: { A1: { ok, total } }
function scoreBy(answers, field) {
  const score = {};
  answers.forEach((a) => {
    const key = findQuestion(a.id)[field];
    if (!score[key]) score[key] = { ok: 0, total: 0 };
    score[key].total++;
    if (a.correct) score[key].ok++;
  });
  return score;
}

// done = último nível completo (null se nenhum) | next = nível em andamento (null se terminou o B2)
function readLevels(byLevel) {
  let done = null;
  for (const level of LEVEL_TEST_LEVELS) {
    if ((byLevel[level]?.ok || 0) < PASS_MARK) return { done, next: level };
    done = level;
  }
  return { done, next: null };
}

// "She is not here." → ["she", "is", "not", "here"] (sem maiúscula nem ponto, para não entregar a ordem)
const plainTiles = (en) => en.replace(/[.,?!]/g, "").split(" ")
  .map((w) => (["I", "London"].includes(w) ? w : w.toLowerCase()));

function isRightOrder(q, words) {
  return [q.en, ...q.also].some((option) => plainTiles(option).join(" ") === words.join(" "));
}

function formatDate(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

/* ---------- 2. Início ---------- */

let testData = null; // dados do app, guardados ao abrir a página
const root = () => document.querySelector("#test-root");
const progressOf = () => (testData.levelTestProgress?.v === TEST_VERSION ? testData.levelTestProgress : null);

function initLevelTestPage(data) {
  testData = data;
  if (!Array.isArray(testData.levelTests)) testData.levelTests = [];
  renderIntro();
}

function historyItem(t) {
  const old = t.v !== TEST_VERSION;
  const text = old
    ? `<strong>${t.level}</strong> · ${t.correct} de ${t.answered} certas <span class="tag tag--muted">versão antiga</span>`
    : `<strong>${levelText(t)}</strong>`;
  return `<li class="timeline__item">
    <p class="timeline__text">${text}</p>
    <p class="timeline__date">${formatDate(t.date)}</p>
  </li>`;
}

function levelText({ done, next, byLevel }) {
  const now = next && `${next} em andamento (${byLevel[next].ok}/${LEVEL_SIZE})`;
  return [done && `${done} completo`, now].filter(Boolean).join(" · ");
}

// Sugere esperar entre um teste e outro, sem impedir
function retestText(last) {
  if (!last) return "";
  if (last.v !== TEST_VERSION) return "Seu último resultado é da versão antiga, que podia dar um nível alto demais. Vale refazer agora.";
  const days = Math.round((new Date(`${toISODate(new Date())}T12:00:00`) - new Date(`${last.date}T12:00:00`)) / 86400000);
  return days >= RETEST_DAYS ? "Já faz um mês. Bom momento para refazer e ver sua evolução."
    : `Sugestão: refazer daqui a ${RETEST_DAYS - days} dia(s). Dá para fazer antes, mas o nível muda devagar.`;
}

function renderIntro() {
  stopVoice();
  const tests = testData.levelTests;
  const last = tests[tests.length - 1];
  const progress = progressOf();

  root().innerHTML = `
    <section class="card">
      <header class="card__header">
        <h2 class="card__title">Como funciona</h2>
        <p class="card__meta">5 a 20 minutos</p>
      </header>
      <ul class="test-rules">
        <li>Começa no A1 e pode ir até o B2. São ${LEVEL_SIZE} perguntas por nível.</li>
        <li>Quatro áreas: vocabulário e gramática, leitura, escuta e montar frases.</li>
        <li>Com ${PASS_MARK} acertos ou mais, você completa o nível e sobe. Com menos, o teste para ali.</li>
        <li>Não sabe? Clique em <strong>Não sei</strong>. Chutar só deixa o resultado errado.</li>
        <li>Use fone ou aumente o som, e não use tradutor.</li>
        <li>É uma estimativa para acompanhar sua evolução, não um certificado.</li>
      </ul>
      ${last ? `<p class="form__hint test-tip">${retestText(last)}</p>` : ""}
      <div class="form__actions test-actions">
        ${progress ? `<button class="btn" id="test-continue">▶️ Continuar (nível ${LEVEL_TEST_LEVELS[progress.levelIdx]}, pergunta ${progress.qIdx + 1} de ${LEVEL_SIZE})</button>
                      <button class="btn btn--ghost" id="test-restart">Começar de novo</button>`
                   : `<button class="btn" id="test-start">${last ? "Fazer o teste de novo" : "Começar o teste"}</button>`}
      </div>
    </section>

    <section class="card">
      <header class="card__header"><h2 class="card__title">Sua evolução</h2></header>
      ${tests.length ? `<ul class="timeline">${tests.slice().reverse().map(historyItem).join("")}</ul>`
                     : `<p class="empty">Você ainda não fez nenhum teste.</p>`}
    </section>`;

  const start = () => { testData.levelTestProgress = newProgress(tests); saveData(testData); renderQuestion(); };
  document.querySelector("#test-start")?.addEventListener("click", start);
  document.querySelector("#test-restart")?.addEventListener("click", start);
  document.querySelector("#test-continue")?.addEventListener("click", renderQuestion);
}

/* ---------- 3. Perguntas ---------- */

function renderQuestion() {
  const p = progressOf();
  const q = findQuestion(p.order[p.qIdx]);
  const level = LEVEL_TEST_LEVELS[p.levelIdx];
  stopVoice();

  root().innerHTML = `
    <section class="card test-question">
      <header class="card__header">
        <span class="tag">Nível ${level} · ${AREAS[q.area].name}</span>
        <p class="card__meta">Pergunta ${p.qIdx + 1} de ${LEVEL_SIZE}</p>
      </header>
      <div class="test-bar" role="progressbar" aria-label="Progresso no nível ${level}" aria-valuemin="0" aria-valuemax="${LEVEL_SIZE}" aria-valuenow="${p.qIdx}">
        <span style="width:${(p.qIdx / LEVEL_SIZE) * 100}%"></span>
      </div>
      ${q.area === "leitura" ? `<blockquote class="test-text" lang="en">${escapeHtml(q.text)}</blockquote>` : ""}
      ${q.area === "escuta" ? `<div class="form__actions test-listen">
        <button class="btn" id="test-play">🔊 Ouvir</button>
        <p class="card__meta">Tente responder ouvindo até duas vezes.</p>
      </div>` : ""}
      <p class="test-q" lang="${q.area === "montar" ? "pt-BR" : "en"}">${escapeHtml(q.q)}</p>
      <div id="test-body"></div>
      <button class="test-option test-option--dontknow" id="test-dontknow">Não sei</button>
      <div class="form__actions">
        <button class="btn btn--ghost btn--sm" id="test-pause">Parar e continuar depois</button>
      </div>
    </section>`;

  if (q.area === "montar") drawTiles(q); else drawOptions(q);
  document.querySelector("#test-play")?.addEventListener("click", () => speak(q.text));
  document.querySelector("#test-dontknow").addEventListener("click", () => answer(null, false));
  document.querySelector("#test-pause").addEventListener("click", renderIntro);
}

function drawOptions(q) {
  const body = document.querySelector("#test-body");
  // Opções embaralhadas; data-option guarda a posição original (0 = certa)
  body.innerHTML = `<div class="test-options" lang="en">${shuffle(q.options.map((_, i) => i)).map((i) =>
    `<button class="test-option" data-option="${i}">${escapeHtml(q.options[i])}</button>`).join("")}</div>`;
  body.querySelectorAll("[data-option]").forEach((btn) => btn.addEventListener("click", () => {
    const i = Number(btn.dataset.option);
    answer(q.options[i], i === 0);
  }));
}

// Diferente do treino, aqui não há correção nem segunda tentativa
function drawTiles(q) {
  const body = document.querySelector("#test-body");
  const right = plainTiles(q.en);
  let tiles = shuffle(right);
  while (isRightOrder(q, tiles)) tiles = shuffle(right);
  let chosen = []; // posições em "tiles", na ordem em que você tocou

  body.innerHTML = `
    <p class="card__meta">Toque nas palavras na ordem certa. Para tirar uma, toque nela de novo.</p>
    <div class="story__answer" id="tiles-answer" role="group" aria-label="Sua frase"></div>
    <div class="story__tiles" id="tiles-bank" role="group" aria-label="Palavras"></div>
    <button class="btn" id="tiles-ok">Confirmar</button>`;
  body.className = "builder test-builder";

  const tile = (i, onClick) => {
    const b = document.createElement("button");
    b.className = "story__tile";
    b.lang = "en";
    b.textContent = tiles[i];
    b.addEventListener("click", onClick);
    return b;
  };
  const draw = () => {
    document.querySelector("#tiles-answer").replaceChildren(...chosen.map((i) =>
      tile(i, () => { chosen = chosen.filter((c) => c !== i); draw(); })));
    document.querySelector("#tiles-bank").replaceChildren(...tiles.map((_, i) => i).filter((i) => !chosen.includes(i))
      .map((i) => tile(i, () => { chosen.push(i); draw(); })));
    document.querySelector("#tiles-ok").disabled = chosen.length !== tiles.length;
  };
  document.querySelector("#tiles-ok").addEventListener("click", () => {
    const words = chosen.map((i) => tiles[i]);
    answer(words.join(" "), isRightOrder(q, words));
  });
  draw();
}

function answer(chosen, correct) { // chosen = texto da resposta, ou null em "Não sei"
  const p = progressOf();
  p.answers.push({ id: p.order[p.qIdx], chosen, correct });
  p.qIdx++;

  if (p.qIdx < p.order.length) { saveData(testData); return renderQuestion(); }

  // Fim do nível: completou? sobe. Não completou ou era o último? termina.
  const level = LEVEL_TEST_LEVELS[p.levelIdx];
  const passed = scoreBy(p.answers, "level")[level].ok >= PASS_MARK;
  if (!passed || p.levelIdx === LEVEL_TEST_LEVELS.length - 1) return finishTest();
  p.levelIdx++;
  p.order = pickLevel(LEVEL_TEST_LEVELS[p.levelIdx], testData.levelTests);
  p.qIdx = 0;
  saveData(testData);
  renderQuestion();
}

/* ---------- 4. Resultado ---------- */

function finishTest() {
  const { answers } = progressOf();
  const byLevel = scoreBy(answers, "level");
  const { done, next } = readLevels(byLevel);
  const result = {
    v: TEST_VERSION,
    date: toISODate(new Date()),
    level: done || "A1", // sem nível completo, o ponto de partida é o A1
    done, next,
    answered: answers.length,
    correct: answers.filter((a) => a.correct).length,
    byLevel,
    byArea: scoreBy(answers, "area"),
    answers
  };
  testData.levelTests.push(result);
  // As respostas do teste também contam para o ponto fraco (pontos-fracos.js)
  answers.forEach((a) => logAnswer(testData, a.id, findQuestion(a.id).topic, a.correct));
  testData.profile.level = result.level; // o Dashboard passa a mostrar este nível
  delete testData.levelTestProgress;
  saveData(testData);
  renderResult(result);
}

const scoreRow = (label, s) => `
  <div class="dist__item">
    <span class="dist__label">${label}</span>
    <span class="dist__track"><span class="dist__fill" style="width:${(s.ok / s.total) * 100}%"></span></span>
    <span class="dist__value">${s.ok}/${s.total}</span>
  </div>`;

function wrongItem(a) {
  const q = findQuestion(a.id);
  return `<li class="test-review__item">
    <span class="tag">${q.level} · ${AREAS[q.area].name}</span>
    ${q.text ? `<p class="test-review__text" lang="en">${q.area === "escuta" ? "🔊 " : ""}${escapeHtml(q.text)}</p>` : ""}
    <p><strong>${escapeHtml(q.q)}</strong></p>
    <p class="test-review__wrong">${a.chosen === null ? "Você marcou: Não sei" : `Sua resposta: ${escapeHtml(a.chosen)}`}</p>
    <p class="test-review__right">Certo: ${escapeHtml(q.en || q.options[0])}</p>
    <p class="card__meta">${escapeHtml(q.explain)}</p>
  </li>`;
}

function renderResult(r) {
  stopVoice();
  const wrong = r.answers.filter((a) => !a.correct);
  const areas = Object.entries(r.byArea).sort(([, a], [, b]) => a.ok / a.total - b.ok / b.total);
  const [weakest, weakScore] = areas[0];

  root().innerHTML = `
    <section class="card test-result">
      <p class="card__meta">${r.done ? "Nível completo" : "Você está construindo o"}</p>
      <p class="test-level">${r.level}</p>
      <p>${r.next ? `<strong>${r.next} em andamento:</strong> ${r.byLevel[r.next].ok} de ${LEVEL_SIZE}. Com ${PASS_MARK} você completa.`
                  : "Você completou todos os níveis deste teste. 🎉"}</p>
    </section>

    <div class="cards-grid">
      <section class="card">
        <header class="card__header"><h2 class="card__title">Acertos por nível</h2></header>
        <div class="dist">${Object.entries(r.byLevel).map(([level, s]) => scoreRow(level, s)).join("")}</div>
      </section>
      <section class="card">
        <header class="card__header"><h2 class="card__title">Acertos por área</h2></header>
        <div class="dist">${areas.map(([area, s]) => scoreRow(AREAS[area].name, s)).join("")}</div>
        ${weakScore.ok < weakScore.total ? `<div class="test-tip">
          <a class="btn" href="${AREAS[weakest].train}">🎯 ${AREAS[weakest].trainText}</a>
        </div>` : ""}
      </section>
    </div>

    <section class="card">
      <header class="card__header">
        <h2 class="card__title">O que revisar</h2>
        <p class="card__meta">${wrong.length} pergunta(s)</p>
      </header>
      ${wrong.length ? `<ol class="test-review">${wrong.map(wrongItem).join("")}</ol>` : `<p class="empty">Nenhum erro. 🎉</p>`}
      <div class="form__actions test-actions">
        <a class="btn" href="index.html">Ver no Dashboard</a>
        <button class="btn btn--ghost" id="test-home">Voltar ao início do teste</button>
      </div>
    </section>`;

  document.querySelector("#test-home").addEventListener("click", renderIntro);
  scrollTo(0, 0);
}
