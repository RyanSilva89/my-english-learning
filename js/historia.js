/* =========================================================
   historia.js — mostra uma história de historias.js em 4 passos:
   1. ler e ouvir → 2. perguntas → 3. montar a frase → 4. cartões
   Usa a tela, a voz e os cartões do vocab.js.
   data.storiesDone = { [id da história]: "AAAA-MM-DD" }
   ========================================================= */

const STORY_STEPS = ["Ler e ouvir", "Entender", "Montar", "Cartões"];
const VOICE_PITCH = { "Ana": 1.2, "Mr. Sato": 0.7 }; // diferencia quem fala

let story = null; // { data: história, qi: pergunta atual, bi: frase atual, ok, total }

const storyOfList = (listId) => STORIES.find((s) => s.listId === listId);

// O que veio logo ANTES desta frase na história: ajuda a lembrar da situação ao virar o cartão
function storyLineOf(itemId) {
  for (const s of STORIES) {
    const i = s.lines.findIndex((l) => l[3] === itemId);
    if (i > 0) return { speaker: s.lines[i - 1][0], text: s.lines[i - 1][1] };
  }
  return null;
}

function stopVoice() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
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
    u.pitch = VOICE_PITCH[who] || 1;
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
    showStoryFeedback(correct ? "✓ Certo!" : "✗ Ainda não.", q.why, () => {
      story.qi++;
      if (story.qi < story.data.questions.length) renderStoryQuestion(); else renderStoryBuild();
    });
  }));
}

function showStoryFeedback(title, text, onNext) {
  const box = document.querySelector("#story-feedback");
  box.innerHTML = `
    <p class="story__feedback"><strong>${escapeHtml(title)}</strong> ${escapeHtml(text)}</p>
    <div class="form__actions"><button class="btn" id="story-next">Continuar →</button></div>`;
  const next = document.querySelector("#story-next");
  next.addEventListener("click", onNext);
  next.focus();
}

/* ---------- Passo 3: montar a frase ---------- */

function shuffleWords(words) {
  let mixed = shuffle(words);
  while (mixed.join(" ") === words.join(" ")) mixed = shuffle(words); // nunca já na ordem certa
  return mixed;
}

function renderStoryBuild() {
  const item = story.data.build[story.bi];
  const words = item.en.split(" ");
  const tiles = shuffleWords(words);
  let chosen = [];      // posições em "tiles", na ordem em que você tocou
  let firstTry = true;  // só a primeira tentativa conta

  drawStory(3, `
    <p class="card__meta">Frase ${story.bi + 1} de ${story.data.build.length}. Toque nas palavras na ordem certa.</p>
    <p class="story__question">${escapeHtml(item.pt)}</p>
    <div class="story__answer" id="story-answer" aria-label="Sua frase" aria-live="polite"></div>
    <div class="story__tiles" id="story-tiles"></div>
    <div class="form__actions" id="story-build-actions">
      <button class="btn" id="story-check">Conferir</button>
      <button class="btn btn--ghost" id="story-reveal">Ver a resposta</button>
    </div>
    <div id="story-feedback" role="status"></div>`);

  const answer = document.querySelector("#story-answer");
  const bank = document.querySelector("#story-tiles");
  const check = document.querySelector("#story-check");

  const tile = (i, onClick) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "story__tile";
    b.lang = "en";
    b.textContent = tiles[i];
    b.addEventListener("click", onClick);
    return b;
  };
  const draw = () => {
    answer.replaceChildren(...chosen.map((i) => tile(i, () => { chosen = chosen.filter((c) => c !== i); draw(); })));
    bank.replaceChildren(...tiles.map((_, i) => i).filter((i) => !chosen.includes(i))
      .map((i) => tile(i, () => { chosen.push(i); draw(); })));
    check.disabled = chosen.length !== tiles.length;
  };
  const finish = (title) => {
    if (firstTry) logStoryAnswer(`h-${story.data.id}-b${story.bi}`, "estrutura", title.startsWith("✓"));
    chosen = [];
    answer.innerHTML = `<p class="story__done" lang="en">${escapeHtml(item.en)}</p>`;
    bank.replaceChildren();
    document.querySelector("#story-build-actions").hidden = true;
    speak(item.en);
    showStoryFeedback(title, item.tip, () => {
      story.bi++;
      if (story.bi < story.data.build.length) renderStoryBuild(); else renderStoryEnd();
    });
  };

  check.addEventListener("click", () => {
    if (chosen.map((i) => tiles[i]).join(" ") === item.en) return finish("✓ Certo!");
    if (firstTry) logStoryAnswer(`h-${story.data.id}-b${story.bi}`, "estrutura", false);
    firstTry = false;
    const right = chosen.findIndex((i, pos) => tiles[i] !== words[pos]); // quantas certas desde o começo
    document.querySelector("#story-feedback").innerHTML = `<p class="story__feedback"><strong>Quase!</strong> ${
      right ? `Até "${escapeHtml(words.slice(0, right).join(" "))}" está certo.` : `A frase começa com "${escapeHtml(words[0])}".`
    } Toque em uma palavra para tirar e tente de novo.</p>`;
  });
  document.querySelector("#story-reveal").addEventListener("click", () => finish("Veja como fica:"));
  draw();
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
