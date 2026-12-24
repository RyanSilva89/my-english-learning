/* =========================================================
   vocab.js — página Vocabulário: revisão em cartões
   Como funciona (repetição espaçada):
   - O cartão mostra o PORTUGUÊS. Você fala a frase em inglês em voz alta
     e depois vira o cartão para conferir (e ouvir com o 🔊).
   - "Acertei": o cartão volta daqui a 1, 3, 7, 15 e depois 30 dias.
   - "Errei": volta para o começo, aparece de novo no fim desta rodada
     e amanhã.
   - Cartões novos: no máximo NEW_PER_DAY por dia, para não acumular.
   - No "Errei" você escreve como pensou que era, e o correcao.js compara.
     No fim da rodada você monta a frase certa.
   data.vocabReview = { [id do cartão]: { step, due: "AAAA-MM-DD" } }
   data.vocabErrors = { [id do cartão]: { text, date } } (sai quando você acerta)
   ========================================================= */

const INTERVALS = [1, 3, 7, 15, 30]; // dias até a próxima revisão, por etapa
const MASTERED_STEP = 3;             // passou pela revisão de 7 dias = "domina"
const NEW_PER_DAY = 8;

/* ---------- 1. Cálculos ---------- */

function addDays(iso, days) {
  const d = new Date(`${iso}T12:00:00`); // meio-dia evita problema de fuso
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

function reviewOf(data, id) {
  if (!data.vocabReview) data.vocabReview = {};
  return data.vocabReview[id] || null;
}

// Quantos cartões novos desta lista já começaram hoje (limite diário por lista)
function newStartedToday(data, listId) {
  const today = toISODate(new Date());
  return data.vocabNewDay?.date === today ? (data.vocabNewDay.counts?.[listId] || 0) : 0;
}

function listStats(data, list) {
  const today = toISODate(new Date());
  let learning = 0, mastered = 0, due = 0;
  list.items.forEach((item) => {
    const r = reviewOf(data, item.id);
    if (!r) return;
    if (r.step >= MASTERED_STEP) mastered++; else learning++;
    if (r.due <= today) due++;
  });
  const unseen = list.items.length - learning - mastered;
  return { total: list.items.length, learning, mastered, due, unseen };
}

// Fila da rodada: primeiro os que venceram, depois os novos (até o limite do dia)
function buildQueue(data, list) {
  const today = toISODate(new Date());
  const due = list.items.filter((i) => { const r = reviewOf(data, i.id); return r && r.due <= today; });
  const freeNew = Math.max(0, NEW_PER_DAY - newStartedToday(data, list.id));
  const fresh = list.items.filter((i) => !reviewOf(data, i.id))
    .sort((a, b) => !!b.custom - !!a.custom || storyOrder(data, a.id) - storyOrder(data, b.id)) // historia.js
    .slice(0, freeNew);
  return [...shuffle(due), ...fresh];
}

function grade(data, list, item, correct) {
  const today = toISODate(new Date());
  const old = reviewOf(data, item.id);
  if (!old) { // cartão novo entrando na revisão: conta no limite do dia
    if (data.vocabNewDay?.date !== today || !data.vocabNewDay.counts) data.vocabNewDay = { date: today, counts: {} };
    data.vocabNewDay.counts[list.id] = newStartedToday(data, list.id) + 1;
  }
  const step = correct ? Math.min((old ? old.step : -1) + 1, INTERVALS.length - 1) : 0;
  data.vocabReview[item.id] = { step, due: addDays(today, correct ? INTERVALS[step] : 1) };
  // O vocabulário também conta para o ponto fraco "Vocabulário" (pontos-fracos.js)
  if (correct && data.vocabErrors) delete data.vocabErrors[item.id]; // aprendeu: sai de "Minhas frases para corrigir"
  logAnswer(data, `v-${item.id}`, "vocab", correct);
  saveData(data);
}

/* ---------- 2. Minhas palavras (o que você salva dos vídeos) ----------
   data.vocabCustom = [{ id, en, pt, lessonId, createdAt, listId?, group?, example? }]
   Vira uma lista igual às outras, com a mesma revisão em cartões.
   Com listId (veio do professor, resultado.js), a palavra entra na lista daquele tema. */

const CUSTOM_LIST_ID = "minhas";

const customItems = (listId) => (vocabData.vocabCustom || [])
  .filter((w) => (VOCAB_LISTS.some((l) => l.id === w.listId) ? w.listId : "") === listId)
  .map((w) => ({ id: w.id, en: w.en, pt: w.pt, lessonId: w.lessonId, group: w.group, example: w.example, custom: true }));

function customList() {
  return {
    id: CUSTOM_LIST_ID,
    name: "⭐ Minhas palavras",
    description: "O que você salvou dos vídeos e das aulas",
    custom: true,
    items: customItems("")
  };
}

// As suas palavras vêm primeiro: são as que você acabou de ver no vídeo
const allLists = () => [
  ...VOCAB_LISTS.map((l) => ({ ...l, items: [...customItems(l.id), ...l.items] })),
  customList()
];
const findList = (id) => allLists().find((l) => l.id === id);

/* ---------- 3. Desenho ---------- */

let vocabData = null;
let round = null; // { list, queue, firstLen, i, ok, wrong }
const vocabRoot = () => document.querySelector("#vocab-root");

function initVocabPage(data) {
  vocabData = data;
  if (!vocabData.vocabReview) vocabData.vocabReview = {};
  const params = new URLSearchParams(location.search);
  if (params.get("add")) renderAddForm(params.get("from"));
  else renderLists();
}

function renderLists() {
  vocabRoot().innerHTML = `
    <section class="card">
      <ul class="test-rules">
        <li>O cartão mostra a frase em <strong>português</strong>. Fale em inglês, em voz alta, e só depois vire o cartão.</li>
        <li>Seja honesto: se travou ou errou um pedaço, marque <strong>Errei</strong>.</li>
        <li>Errou? Escreva como pensou que era. O site mostra o que mudar, e você monta a frase certa no fim.</li>
        <li>O que você acerta volta em 1, 3, 7, 15 e 30 dias. Até ${NEW_PER_DAY} cartões novos por dia em cada lista.</li>
      </ul>
    </section>
    ${errorItems().length ? `<section class="card practice-mix">
      <div>
        <h2 class="card__title">✍️ Minhas frases para corrigir</h2>
        <p class="card__meta">${errorItems().length === 1 ? "1 frase que você escreveu" : `${errorItems().length} frases que você escreveu`} de outro jeito. Sai daqui quando você acertar o cartão.</p>
      </div>
      <button class="btn" id="vocab-errors">Ver e corrigir</button>
    </section>` : ""}
    <div class="cards-grid">${allLists().map((list) => {
      const s = listStats(vocabData, list);
      const cards = buildQueue(vocabData, list);
      const queue = cards.length;
      const readFirst = storyToReadFirst(vocabData, cards); // história antes dos cartões dela
      const stories = storiesOfList(list.id); // para ver as frases em uma situação antes dos cartões
      const isRead = (story) => isStoryRead(vocabData, story);
      const nextStory = readFirst || stories.find((story) => !isRead(story));
      return `<section class="card vocab-list">
        <h2 class="vocab-list__name">${list.name}</h2>
        <p class="card__meta">${list.description}</p>
        <div class="vocab-list__numbers">
          <span><strong>${s.mastered}</strong> domina</span>
          <span><strong>${s.learning}</strong> aprendendo</span>
          <span><strong>${s.unseen}</strong> novas</span>
        </div>
        <div class="dist__track"><span class="dist__fill" style="width:${s.total ? (s.mastered / s.total) * 100 : 0}%"></span></div>
        ${stories.length ? `<p class="card__meta">${nextStory ? "<strong>1º</strong> leia a história em azul. <strong>2º</strong> estude os cartões dela." : "✔ Histórias lidas. Pode repetir quando quiser."}</p>
        <div class="vocab-list__stories">${stories.map((story) =>
          `<button class="btn btn--sm ${story === nextStory ? "" : "btn--ghost"}" data-story="${story.id}">${isRead(story) ? "✔" : "📖"} ${escapeHtml(story.title)}</button>`).join("")}</div>` : ""}
        <div class="form__actions test-actions">
          ${list.custom && !s.total
            ? `<p class="card__meta">Nenhuma palavra ainda. Salve as que aparecerem nos seus vídeos.</p>`
            : `<button class="btn ${readFirst ? "btn--ghost" : ""}" data-study="${list.id}" ${queue ? "" : "disabled"}>${queue ? `Estudar (${queue})` : "Nada para hoje ✔"}</button>
               <button class="btn btn--ghost" data-see="${list.id}">Ver a lista</button>`}
          ${list.custom ? `<button class="btn btn--ghost" id="vocab-add">+ Adicionar palavra</button>` : ""}
        </div>
      </section>`;
    }).join("")}</div>`;

  vocabRoot().querySelectorAll("[data-study]").forEach((b) =>
    b.addEventListener("click", () => openCards(findList(b.dataset.study))));
  vocabRoot().querySelectorAll("[data-story]").forEach((b) =>
    b.addEventListener("click", () => startStory(STORIES.find((s) => s.id === b.dataset.story))));
  vocabRoot().querySelectorAll("[data-see]").forEach((b) =>
    b.addEventListener("click", () => renderFullList(findList(b.dataset.see))));
  document.querySelector("#vocab-add").addEventListener("click", () => renderAddForm());
  document.querySelector("#vocab-errors")?.addEventListener("click", renderErrors);
}

/* Minhas frases para corrigir: o que você escreveu, o certo e o porquê */
function errorItems() {
  const errors = vocabData.vocabErrors || {};
  return allLists().flatMap((l) => l.items).filter((item) => errors[item.id]);
}

function renderErrors() {
  vocabRoot().innerHTML = `
    <section class="card">
      <header class="card__header">
        <h2 class="card__title">✍️ Minhas frases para corrigir</h2>
        <button class="btn btn--ghost btn--sm" id="vocab-back">← Voltar</button>
      </header>
      <p class="card__meta">Leia a forma certa em voz alta. Pode haver outro jeito certo de dizer.</p>
      <ul class="fix-list">${errorItems().map((item) => `
        <li>
          <p><strong>${escapeHtml(item.pt)}</strong> <button class="vocab-speak" data-speak="${escapeHtml(item.id)}" aria-label="Ouvir a frase certa">🔊</button></p>
          ${correctionHtml(vocabData.vocabErrors[item.id].text, item.en, VOCAB_TIPS[item.id])}
        </li>`).join("")}</ul>
    </section>`;
  document.querySelector("#vocab-back").addEventListener("click", renderLists);
  vocabRoot().querySelectorAll("[data-speak]").forEach((b) =>
    b.addEventListener("click", () => speak(errorItems().find((i) => i.id === b.dataset.speak).en)));
}

function renderFullList(list) {
  vocabRoot().innerHTML = `
    <section class="card">
      <header class="card__header">
        <h2 class="card__title">${list.name}</h2>
        <button class="btn btn--ghost btn--sm" id="vocab-back">← Voltar</button>
      </header>
      <ul class="vocab-table">${list.items.map((item) => {
        const r = reviewOf(vocabData, item.id);
        const status = !r ? "nova" : r.step >= MASTERED_STEP ? "domina" : "aprendendo";
        return `<li class="vocab-row">
          <button class="vocab-speak" data-speak="${item.id}" aria-label="Ouvir">🔊</button>
          <span class="vocab-row__en">${escapeHtml(item.en)}</span>
          <span class="vocab-row__pt">${escapeHtml(item.pt)}${item.example ? `<small class="vocab-row__from" lang="en">${escapeHtml(item.example)}</small>` : ""}${lessonTitle(item.lessonId) ? `<small class="vocab-row__from">de: ${escapeHtml(lessonTitle(item.lessonId))}</small>` : ""}${list.custom && item.group ? `<small class="vocab-row__from">📂 ${escapeHtml(item.group)}</small>` : ""}</span>
          <span class="vocab-row__end">
            <span class="tag ${status === "domina" ? "" : "tag--muted"}">${status}</span>
            ${item.custom ? `<button class="btn btn--danger btn--sm" data-delete="${item.id}">Excluir</button>` : ""}
          </span>
        </li>`;
      }).join("")}</ul>
    </section>`;
  document.querySelector("#vocab-back").addEventListener("click", renderLists);
  vocabRoot().querySelectorAll("[data-speak]").forEach((b) =>
    b.addEventListener("click", () => speak(list.items.find((i) => i.id === b.dataset.speak).en)));
  vocabRoot().querySelectorAll("[data-delete]").forEach((b) =>
    b.addEventListener("click", () => {
      const item = list.items.find((i) => i.id === b.dataset.delete);
      if (!confirm(`Excluir "${item.en}"?`)) return;
      vocabData.vocabCustom = vocabData.vocabCustom.filter((w) => w.id !== item.id);
      if (vocabData.vocabErrors) delete vocabData.vocabErrors[item.id];
      delete vocabData.vocabReview[item.id]; // a agenda de revisão vai junto
      saveData(vocabData);
      renderFullList(findList(list.id));
    }));
}

function lessonTitle(lessonId) {
  return vocabData.lessons.find((l) => l.id === lessonId)?.title || "";
}

// Formulário para salvar uma palavra/frase. fromLessonId já deixa a aula escolhida.
function renderAddForm(fromLessonId) {
  const lessons = vocabData.lessons;
  vocabRoot().innerHTML = `
    <section class="card form-page">
      <header class="card__header">
        <h2 class="card__title">⭐ Adicionar palavra</h2>
        <button class="btn btn--ghost btn--sm" id="vocab-back">← Voltar</button>
      </header>
      <form id="word-form" class="form" novalidate>
        <div class="field">
          <label for="word-en">Em inglês *</label>
          <input id="word-en" name="en" type="text" maxlength="200" required placeholder="Ex.: frame rate  /  It runs smoothly.">
        </div>
        <div class="field">
          <label for="word-pt">Em português *</label>
          <input id="word-pt" name="pt" type="text" maxlength="200" required placeholder="Ex.: taxa de quadros  /  Roda liso.">
        </div>
        <div class="field">
          <label for="word-lesson">De qual vídeo ou aula (opcional)</label>
          <select id="word-lesson" name="lessonId">
            <option value="">—</option>
            ${lessons.map((l) => `<option value="${escapeHtml(l.id)}">${escapeHtml(l.title)}</option>`).join("")}
          </select>
        </div>
        <p class="form__error" id="word-error" role="alert" hidden></p>
        <p class="form__hint" id="word-saved" hidden></p>
        <div class="form__actions">
          <button type="submit" class="btn">Salvar</button>
        </div>
      </form>
    </section>`;

  const form = document.querySelector("#word-form");
  if (fromLessonId) form.elements.lessonId.value = fromLessonId;
  form.elements.en.focus();
  document.querySelector("#vocab-back").addEventListener("click", () => {
    history.replaceState(null, "", "vocabulario.html");
    renderLists();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const en = form.elements.en.value.trim();
    const pt = form.elements.pt.value.trim();
    const error = document.querySelector("#word-error");
    error.hidden = !!(en && pt);
    if (!en || !pt) { error.textContent = "Preencha o inglês e o português."; return; }
    if (!vocabData.vocabCustom) vocabData.vocabCustom = [];
    const repeated = vocabData.vocabCustom.some((w) => w.en.toLowerCase() === en.toLowerCase());
    if (repeated) { error.hidden = false; error.textContent = "Você já salvou essa palavra."; return; }
    vocabData.vocabCustom.push({ id: generateId(CUSTOM_LIST_ID), en, pt, lessonId: form.elements.lessonId.value || null, createdAt: new Date().toISOString() });
    saveData(vocabData);
    // Fica no formulário para salvar várias seguidas (mantém a aula escolhida)
    form.elements.en.value = "";
    form.elements.pt.value = "";
    const saved = document.querySelector("#word-saved");
    saved.hidden = false;
    saved.textContent = `✔ "${en}" salva. Total: ${vocabData.vocabCustom.length}.`;
    form.elements.en.focus();
  });
}

// Se os cartões novos são de uma história que você não leu, oferece a história antes
function openCards(list) {
  const next = storyToReadFirst(vocabData, buildQueue(vocabData, list));
  if (!next) return startRound(list);
  vocabRoot().innerHTML = `
    <section class="card story">
      <h2 class="card__title">📖 Leia a história primeiro</h2>
      <p class="story__help">Os próximos cartões novos vêm de <strong lang="en">${escapeHtml(next.title)}</strong>.
        Com a história na cabeça, você lembra da situação e não precisa decorar frase solta.</p>
      <div class="form__actions">
        <button class="btn" id="gate-story">Ler a história</button>
        <button class="btn btn--ghost" id="gate-skip">Estudar sem ler</button>
        <button class="btn btn--ghost" id="gate-back">Voltar</button>
      </div>
    </section>`;
  document.querySelector("#gate-story").addEventListener("click", () => startStory(next));
  document.querySelector("#gate-skip").addEventListener("click", () => startRound(list));
  document.querySelector("#gate-back").addEventListener("click", renderLists);
}

function startRound(list) {
  const queue = buildQueue(vocabData, list);
  round = { list, queue, firstLen: queue.length, i: 0, ok: 0, wrong: 0 }; // firstLen: o que vem depois é repetição
  renderCard();
}

const cardHeader = (note = "") => `
  <header class="card__header">
    <span class="tag">${round.list.name}${note}</span>
    <p class="card__meta">${round.i + 1} de ${round.queue.length}</p>
  </header>`;

// Pista antes de virar: quantas palavras e como começa
function startHint(en) {
  const words = en.split(" ");
  return words.length > 2 && !en.includes(" / ")
    ? `São ${words.length} palavras e começa com "${words[0]}".`
    : `Começa com a letra "${en.replace(/^to /, "")[0]}".`;
}

function renderCard() {
  const item = round.queue[round.i];
  const isRetry = round.i >= round.firstLen;
  // Errou uma frase nesta rodada: agora monta a forma certa em vez de só virar o cartão
  if (isRetry && item.en.split(" ").length > 2 && !item.en.includes(" / ")) return renderCardBuild(item);
  const tip = VOCAB_TIPS[item.id];
  const old = !isRetry && vocabData.vocabErrors?.[item.id]; // o que escreveu da última vez
  const from = storyLineOf(item.id); // de onde veio esta frase
  vocabRoot().innerHTML = `
    <section class="card vocab-card">
      ${cardHeader(isRetry ? " · de novo" : "")}
      <p class="card__meta">Como se diz em inglês?</p>
      <p class="vocab-card__pt">${escapeHtml(item.pt)}</p>
      <div id="vocab-answer" hidden>
        <p class="vocab-card__en">${escapeHtml(item.en)} <button class="vocab-speak" id="vocab-speak" aria-label="Ouvir">🔊</button></p>
        ${tip ? `<p class="vocab-card__tip">💡 ${escapeHtml(tip)}</p>` : ""}
        ${old ? `<p class="vocab-card__from">✍️ Da última vez você escreveu: <span lang="en">${escapeHtml(old.text)}</span></p>` : ""}
        ${from ? `<p class="vocab-card__from">📖 Na história, logo antes: ${from.speaker ? `${escapeHtml(from.speaker)}: ` : ""}<span lang="en">${escapeHtml(from.text)}</span></p>` : ""}
        <div class="form__actions vocab-card__grade">
          <button class="btn btn--danger" id="vocab-wrong">✗ Errei</button>
          <button class="btn" id="vocab-right">✓ Acertei</button>
        </div>
      </div>
      <p class="vocab-card__tip" id="vocab-hint" role="status"></p>
      <div class="form__actions" id="vocab-flip-row">
        <button class="btn" id="vocab-flip">Ver a resposta</button>
        <button class="btn btn--ghost" id="vocab-hint-btn">💡 Dica</button>
        <button class="btn btn--ghost btn--sm" id="vocab-stop">Parar</button>
      </div>
    </section>`;

  document.querySelector("#vocab-flip").addEventListener("click", () => {
    document.querySelector("#vocab-answer").hidden = false;
    document.querySelector("#vocab-flip").hidden = true;
    document.querySelector("#vocab-hint-btn").hidden = true;
    document.querySelector("#vocab-hint").textContent = "";
    speak(item.en); // já toca a pronúncia ao virar
  });
  document.querySelector("#vocab-hint-btn").addEventListener("click", (event) => {
    document.querySelector("#vocab-hint").textContent = startHint(item.en);
    event.currentTarget.hidden = true;
  });
  document.querySelector("#vocab-speak").addEventListener("click", () => speak(item.en));
  document.querySelector("#vocab-right").addEventListener("click", () => answerCard(item, true));
  document.querySelector("#vocab-wrong").addEventListener("click", () => (isRetry ? answerCard(item, false) : renderMyVersion(item)));
  document.querySelector("#vocab-stop").addEventListener("click", finishRound);
}

/* Errei: escrever como pensou que era e ver a correção */
function renderMyVersion(item) {
  stopVoice();
  vocabRoot().innerHTML = `
    <section class="card vocab-card">
      ${cardHeader()}
      <p class="vocab-card__pt">${escapeHtml(item.pt)}</p>
      <form id="fix-form" class="form" autocomplete="off">
        <div class="field">
          <label for="fix-text">Como você pensou que era? Escreva do seu jeito, mesmo errado.</label>
          <input id="fix-text" name="text" type="text" lang="en" maxlength="200" autocapitalize="off" autocorrect="off" spellcheck="false">
        </div>
        <div class="form__actions">
          <button type="submit" class="btn">Corrigir minha frase</button>
          <button type="button" class="btn btn--ghost" id="fix-skip">Não lembrei nada</button>
        </div>
      </form>
    </section>`;
  const input = document.querySelector("#fix-text");
  input.focus();
  document.querySelector("#fix-skip").addEventListener("click", () => answerCard(item, false));
  document.querySelector("#fix-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!splitSentence(text).plain.length) return input.focus();
    renderCorrection(item, text);
  });
}

function renderCorrection(item, text) {
  const { correct } = compareSentences(text, item.en);
  if (!correct) {
    if (!vocabData.vocabErrors) vocabData.vocabErrors = {};
    vocabData.vocabErrors[item.id] = { text, date: toISODate(new Date()) };
    saveData(vocabData);
  }
  vocabRoot().innerHTML = `
    <section class="card vocab-card">
      ${cardHeader()}
      <p class="vocab-card__pt">${escapeHtml(item.pt)}</p>
      ${correct
        ? `<p class="fix__hint" role="status"><strong>✓ Sua frase está certa!</strong> <span lang="en">${escapeHtml(item.en)}</span></p>`
        : `${correctionHtml(text, item.en, VOCAB_TIPS[item.id])}
           <p class="card__meta">A comparação é com a frase do cartão. Pode haver outro jeito certo de dizer.</p>`}
      <div class="form__actions">
        <button class="btn btn--ghost" id="fix-speak">🔊 Ouvir o certo</button>
        ${correct
          ? `<button class="btn btn--ghost" id="fix-next">Continuar como erro</button><button class="btn" id="fix-count">Contar como acerto</button>`
          : `<button class="btn" id="fix-next">Continuar →</button>`}
      </div>
    </section>`;
  document.querySelector("#fix-speak").addEventListener("click", () => speak(item.en));
  document.querySelector("#fix-count")?.addEventListener("click", () => answerCard(item, true));
  const next = document.querySelector("#fix-next");
  next.addEventListener("click", () => answerCard(item, false));
  if (!correct) next.focus();
}

/* Fim da rodada: montar a frase que errou (montador do montar.js) */
function renderCardBuild(item) {
  vocabRoot().innerHTML = `
    <section class="card story">
      ${cardHeader(" · agora monte a certa")}
      <div id="vocab-builder"></div>
      <div class="form__actions"><button class="btn btn--ghost btn--sm" id="vocab-stop">Parar</button></div>
    </section>`;
  document.querySelector("#vocab-stop").addEventListener("click", finishRound);
  renderBuilder(document.querySelector("#vocab-builder"), { ...item, tip: VOCAB_TIPS[item.id] || "" }, {
    onFirstTry: () => {}, // a agenda já foi marcada no "Errei"
    onNext: () => answerCard(item, true)
  });
}

function answerCard(item, correct) {
  const isRetry = round.i >= round.firstLen;
  // Na repetição dentro da mesma rodada não muda a agenda de novo (já foi marcado)
  if (!isRetry) {
    grade(vocabData, round.list, item, correct);
    if (correct) round.ok++; else round.wrong++;
  }
  if (!correct && !isRetry) round.queue.push(item); // errou: aparece de novo no fim da rodada
  round.i++;
  if (round.i < round.queue.length) renderCard(); else finishRound();
}

function finishRound() {
  speechSynthesis?.cancel?.();
  const answered = round.ok + round.wrong;
  if (!answered) return renderLists();
  const s = listStats(vocabData, round.list);
  vocabRoot().innerHTML = `
    <section class="card test-result">
      <p class="card__meta">${round.list.name}</p>
      <p class="test-level">${round.ok}/${answered}</p>
      <p class="card__meta">Você domina ${s.mastered} de ${s.total}.${round.wrong ? " Os que errou voltam amanhã." : ""}</p>
      <div class="form__actions test-actions practice-actions">
        <button class="btn" id="vocab-home">Voltar às listas</button>
      </div>
    </section>`;
  document.querySelector("#vocab-home").addEventListener("click", renderLists);
}
