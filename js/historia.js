/* =========================================================
   historia.js — mostra uma história de historias.js em 4 passos:
   1. ler e ouvir → 2. perguntas → 3. montar a frase → 4. cartões
   Usa a tela e os cartões do vocab.js e o montador do montar.js.
   data.storiesDone = { [id da história]: "AAAA-MM-DD" }
   ========================================================= */

const STORY_STEPS = ["Ler e ouvir", "Entender", "Montar", "Cartões"];

let story = null; // { data: história, qi: pergunta atual, bi: frase atual, ok, total }

const storiesOfList = (listId) => STORIES.filter((s) => s.listId === listId);

const storyOfCard = (itemId) => STORIES.find((s) => s.lines.some((l) => l[3] === itemId));
const isStoryRead = (data, s) => Boolean(data.storiesDone?.[s.id]);

// Ordem dos cartões novos: histórias lidas, depois as não lidas (uma por vez), depois os sem história
function storyOrder(data, itemId) {
  const s = storyOfCard(itemId);
  if (!s) return 2 * STORIES.length;
  return STORIES.indexOf(s) + (isStoryRead(data, s) ? 0 : STORIES.length);
}

// História que ainda falta ler para os cartões novos desta fila (ou undefined)
function storyToReadFirst(data, queue) {
  const item = queue.find((i) => !reviewOf(data, i.id) && storyOfCard(i.id) && !isStoryRead(data, storyOfCard(i.id)));
  return item && storyOfCard(item.id);
}

// O que veio logo ANTES desta frase na história: ajuda a lembrar da situação ao virar o cartão
function storyLineOf(itemId) {
  for (const s of STORIES) {
    if (!isStoryRead(vocabData, s)) continue; // só faz sentido se você já leu
    const i = s.lines.findIndex((l) => l[3] === itemId);
    if (i > 0) return { speaker: s.lines[i - 1][0], text: s.lines[i - 1][1] };
  }
  return null;
}

function startStory(data) {
  story = { data, qi: 0, bi: 0, ok: 0, total: 0 };
  renderStoryRead();
}

// Cada exercício conta uma única vez para o "Meu ponto fraco", mesmo repetindo a história
function logStoryAnswer(qid, topic, correct) {
  story.total++;
  if (correct) story.ok++;
  if ((vocabData.answerLog || []).some((a) => a.qid === qid)) return;
  logAnswer(vocabData, qid, topic, correct);
  saveData(vocabData);
}

// Moldura igual em todos os passos: título, passo atual e botão de sair
function drawStory(step, body) {
  stopVoice();
  vocabRoot().innerHTML = `
    <section class="card story">
      <header class="card__header">
        <h2 class="card__title">📖 ${escapeHtml(story.data.title)}</h2>
        <button class="btn btn--ghost btn--sm" id="story-exit">Sair</button>
      </header>
      <p class="card__meta">Passo ${step} de ${STORY_STEPS.length}: <strong>${STORY_STEPS[step - 1]}</strong></p>
      ${body}
    </section>`;
  document.querySelector("#story-exit").addEventListener("click", () => { stopVoice(); renderLists(); });
}

/* ---------- Passo 1: ler e ouvir ---------- */

function renderStoryRead() {
  const { lines } = story.data;
  drawStory(1, `
    <p class="story__help">Ouça tudo uma vez. Depois leia em voz alta. Toque em uma frase só se precisar da tradução.
      As frases em <span class="story__key">azul</span> viram cartões no final.</p>
    <div class="form__actions">
      <button class="btn" id="story-play">🔊 Ouvir tudo</button>
      <button class="btn btn--ghost" id="story-slow">🐢 Ouvir devagar</button>
      <button class="btn btn--ghost" id="story-stop">Parar o áudio</button>
    </div>
    <ol class="story__lines">${lines.map(([who, en, pt, card], i) => `
      <li class="story__line" data-line="${i}">
        <button class="vocab-speak" data-say="${i}" aria-label="Ouvir esta frase">🔊</button>
        <button class="story__text" data-show="${i}" aria-expanded="false">
          ${who ? `<strong class="story__who">${escapeHtml(who)}</strong>` : ""}
          <span class="${card ? "story__key" : ""}" lang="en">${escapeHtml(en)}</span>
          <span class="story__pt" hidden>${escapeHtml(pt)}</span>
        </button>
      </li>`).join("")}</ol>
    <div class="form__actions"><button class="btn" id="story-next">Entendi, ir para as perguntas →</button></div>`);

  const root = vocabRoot();
  root.querySelectorAll("[data-show]").forEach((b) => b.addEventListener("click", () => {
    const pt = b.querySelector(".story__pt");
    pt.hidden = !pt.hidden;
    b.setAttribute("aria-expanded", String(!pt.hidden));
  }));
  root.querySelectorAll("[data-say]").forEach((b) =>
    b.addEventListener("click", () => playLines([Number(b.dataset.say)], 0.9)));
  const all = lines.map((_, i) => i);
  document.querySelector("#story-play").addEventListener("click", () => playLines(all, 0.9));
  document.querySelector("#story-slow").addEventListener("click", () => playLines(all, 0.65));
  document.querySelector("#story-stop").addEventListener("click", () => { stopVoice(); markPlaying(null); });
  document.querySelector("#story-next").addEventListener("click", renderStoryQuestion);
}

function markPlaying(index) {
  document.querySelectorAll(".story__line").forEach((li) =>
    li.classList.toggle("is-playing", Number(li.dataset.line) === index));
}

function playLines(indexes, rate) {
  if (!("speechSynthesis" in window)) return alert("Este navegador não tem voz para ler em voz alta.");
  stopVoice();
  const voice = speechSynthesis.getVoices().find((v) => v.lang.startsWith("en"));
  indexes.forEach((i) => {
    const [who, en] = story.data.lines[i];
    const u = new SpeechSynthesisUtterance(en);
    u.lang = "en-US";
    if (voice) u.voice = voice;
    u.rate = rate;
    u.pitch = story.data.pitch[who] || 1;
    u.onstart = () => markPlaying(i);
    u.onend = () => markPlaying(null);
    speechSynthesis.speak(u);
  });
}

/* ---------- Passo 2: perguntas ---------- */

function renderStoryQuestion() {
  const q = story.data.questions[story.qi];
  const order = shuffle(q.options.map((_, i) => i)); // a certa não fica sempre no mesmo lugar
  drawStory(2, `
    <p class="card__meta">Pergunta ${story.qi + 1} de ${story.data.questions.length}</p>
    <p class="story__question" lang="en">${escapeHtml(q.text)}</p>
    <div class="story__options">${order.map((i) =>
      `<button class="btn btn--ghost story__option" data-option="${i}" lang="en">${escapeHtml(q.options[i])}</button>`).join("")}</div>
    <div id="story-feedback" role="status"></div>`);

  const buttons = vocabRoot().querySelectorAll("[data-option]");
  buttons.forEach((b) => b.addEventListener("click", () => {
    const correct = Number(b.dataset.option) === q.answer;
    logStoryAnswer(`h-${story.data.id}-q${story.qi}`, "interpretacao", correct);
    buttons.forEach((x) => {
      x.disabled = true;
      if (Number(x.dataset.option) === q.answer) x.classList.add("is-right");
      else if (x === b) x.classList.add("is-wrong");
    });
    showFeedback(document.querySelector("#story-feedback"), correct ? "✓ Certo!" : "✗ Ainda não.", q.why, () => {
      story.qi++;
      if (story.qi < story.data.questions.length) renderStoryQuestion(); else renderStoryBuild();
    });
  }));
}

/* ---------- Passo 3: montar a frase ---------- */

function renderStoryBuild() {
  const item = story.data.build[story.bi];
  drawStory(3, `
    <p class="card__meta">Frase ${story.bi + 1} de ${story.data.build.length}</p>
    <div id="story-builder"></div>`);
  renderBuilder(document.querySelector("#story-builder"), item, {
    onFirstTry: (correct) => logStoryAnswer(`h-${story.data.id}-b${story.bi}`, "estrutura", correct),
    onNext: () => {
      story.bi++;
      if (story.bi < story.data.build.length) renderStoryBuild(); else renderStoryEnd();
    }
  });
}

/* ---------- Passo 4: cartões ---------- */

// A lista original, só com os cartões desta história (a agenda de revisão é a mesma)
function storyCardList() {
  const ids = story.data.lines.map((l) => l[3]).filter(Boolean);
  const list = findList(story.data.listId);
  return { ...list, name: `📖 ${story.data.title}`, items: list.items.filter((i) => ids.includes(i.id)) };
}

function renderStoryEnd() {
  if (!vocabData.storiesDone) vocabData.storiesDone = {};
  vocabData.storiesDone[story.data.id] = toISODate(new Date());
  saveData(vocabData);

  const list = storyCardList();
  const queue = buildQueue(vocabData, list).length;
  drawStory(4, `
    <p class="story__question">Você acertou ${story.ok} de ${story.total} 👏</p>
    <p class="story__help">${queue
      ? "Agora tente lembrar das frases da história. Fale em voz alta antes de virar o cartão."
      : "Os cartões desta história não têm revisão para hoje. Eles voltam no dia certo."}</p>
    <ul class="story__cards" lang="en">${list.items.map((i) => `<li>${escapeHtml(i.en)}</li>`).join("")}</ul>
    <div class="form__actions">
      ${queue ? `<button class="btn" id="story-cards">Estudar ${queue} ${queue === 1 ? "cartão" : "cartões"} →</button>` : ""}
      <button class="btn btn--ghost" id="story-home">Voltar às listas</button>
    </div>`);
  document.querySelector("#story-cards")?.addEventListener("click", () => startRound(list));
  document.querySelector("#story-home").addEventListener("click", renderLists);
}
