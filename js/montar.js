/* =========================================================
   montar.js — montar frases com palavras embaralhadas
   renderBuilder() é usado aqui e no passo 3 das histórias.
   ========================================================= */

/* ---------- 1. O montador ---------- */

function showFeedback(box, title, text, onNext) {
  box.innerHTML = `
    <p class="story__feedback"><strong>${escapeHtml(title)}</strong> ${escapeHtml(text)}</p>
    <div class="form__actions"><button type="button" class="btn">Continuar →</button></div>`;
  const next = box.querySelector("button");
  next.addEventListener("click", onNext);
  next.focus();
}

function shuffleWords(words) {
  let mixed = shuffle(words);
  while (mixed.join(" ") === words.join(" ")) mixed = shuffle(words); // nunca já na ordem certa
  return mixed;
}

/* box:  elemento onde desenhar
   item: { en, pt, tip }
   onFirstTry(acertou): só a primeira tentativa conta | onNext(): botão Continuar */
function renderBuilder(box, item, { onFirstTry, onNext }) {
  const words = item.en.split(" ");
  const tiles = shuffleWords(words);
  let chosen = [];     // posições em "tiles", na ordem em que você tocou
  let counted = false; // a primeira tentativa já foi registrada?

  box.className = "builder";
  box.innerHTML = `
    <p class="story__question">${escapeHtml(item.pt)}</p>
    <p class="card__meta">Toque nas palavras na ordem certa.</p>
    <div class="story__answer" data-part="answer" role="group" aria-label="Sua frase"></div>
    <div class="story__tiles" data-part="bank" role="group" aria-label="Palavras"></div>
    <div class="form__actions" data-part="actions">
      <button type="button" class="btn" data-part="check">Conferir</button>
      <button type="button" class="btn btn--ghost" data-part="reveal">Ver a resposta</button>
    </div>
    <div data-part="feedback" role="status"></div>`;
  const part = (name) => box.querySelector(`[data-part="${name}"]`);

  const count = (correct) => {
    if (!counted) onFirstTry(correct);
    counted = true;
  };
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
    part("answer").replaceChildren(...chosen.map((i) =>
      tile(i, () => { chosen = chosen.filter((c) => c !== i); draw(); })));
    part("bank").replaceChildren(...tiles.map((_, i) => i).filter((i) => !chosen.includes(i))
      .map((i) => tile(i, () => { chosen.push(i); draw(); })));
    part("check").disabled = chosen.length !== tiles.length;
  };
  const finish = (title) => {
    part("answer").innerHTML = `<p class="story__done" lang="en">${escapeHtml(item.en)}</p>`;
    part("bank").replaceChildren();
    part("actions").hidden = true;
    speak(item.en);
    showFeedback(part("feedback"), title, item.tip, onNext);
  };

  part("check").addEventListener("click", () => {
    const right = chosen.findIndex((i, pos) => tiles[i] !== words[pos]); // -1 = tudo certo
    count(right === -1);
    if (right === -1) return finish("✓ Certo!");
    part("feedback").innerHTML = `<p class="story__feedback"><strong>Quase!</strong> ${
      right ? `Até "${escapeHtml(words.slice(0, right).join(" "))}" está certo.` : `A frase começa com "${escapeHtml(words[0])}".`
    } Toque em uma palavra para tirar e tente de novo.</p>`;
  });
  part("reveal").addEventListener("click", () => { count(false); finish("Veja como fica:"); });
  draw();
}

/* ---------- 2. Página Montar frases (montar.html) ---------- */

let buildData = null;
let buildRound = null; // { name, items, i, wrong }
const buildRoot = () => document.querySelector("#build-root");
const buildItems = (theme) => theme.items.map((item) => ({ ...item, topic: theme.topic }));

function initBuildPage(data) {
  buildData = data;
  renderBuildThemes();
}

// Primeiro as que errou, depois as que nunca viu, depois as que já acertou
function sortBuildItems(items) {
  const past = questionHistory(buildData); // pontos-fracos.js
  const group = (item) => (!past[item.id] ? 1 : past[item.id].lastCorrect ? 2 : 0);
  return shuffle(items).sort((a, b) => group(a) - group(b));
}

function renderBuildThemes() {
  stopVoice();
  const past = questionHistory(buildData);
  buildRoot().innerHTML = `
    <section class="card practice-mix">
      <div>
        <h2 class="card__title">🔀 Misturado</h2>
        <p class="card__meta">${BUILD_ROUND_SIZE} frases de todos os temas. Faça depois de treinar cada tema uma vez.</p>
      </div>
      <button class="btn btn--ghost" id="build-mix">Treinar misturado</button>
    </section>
    <div class="cards-grid">${BUILD_THEMES.map((theme) => {
      const ok = theme.items.filter((item) => past[item.id]?.lastCorrect).length;
      return `<section class="card vocab-list">
        <h2 class="vocab-list__name">${theme.name}</h2>
        <p class="card__meta">${theme.rule}</p>
        <p class="card__meta"><strong>${ok}</strong> de ${theme.items.length} certas na última vez</p>
        <div class="dist__track"><span class="dist__fill" style="width:${(ok / theme.items.length) * 100}%"></span></div>
        <div class="form__actions"><button class="btn" data-theme="${theme.id}">Montar ${theme.items.length} frases</button></div>
      </section>`;
    }).join("")}</div>`;

  buildRoot().querySelectorAll("[data-theme]").forEach((b) => b.addEventListener("click", () => {
    const theme = BUILD_THEMES.find((t) => t.id === b.dataset.theme);
    startBuildRound(theme.name, sortBuildItems(buildItems(theme)));
  }));
  document.querySelector("#build-mix").addEventListener("click", () =>
    startBuildRound("🔀 Misturado", sortBuildItems(BUILD_THEMES.flatMap(buildItems)).slice(0, BUILD_ROUND_SIZE)));
}

function startBuildRound(name, items) {
  buildRound = { name, items, i: 0, wrong: [] };
  renderBuildItem();
}

function renderBuildItem() {
  const { name, items, i } = buildRound;
  const item = items[i];
  stopVoice();
  buildRoot().innerHTML = `
    <section class="card story">
      <header class="card__header">
        <h2 class="card__title">${name}</h2>
        <button class="btn btn--ghost btn--sm" id="build-exit">Sair</button>
      </header>
      <p class="card__meta">Frase ${i + 1} de ${items.length}</p>
      <div id="builder"></div>
    </section>`;
  document.querySelector("#build-exit").addEventListener("click", renderBuildThemes);
  renderBuilder(document.querySelector("#builder"), item, {
    onFirstTry: (correct) => {
      if (!correct) buildRound.wrong.push(item);
      logAnswer(buildData, item.id, item.topic, correct);
      saveData(buildData);
    },
    onNext: () => {
      buildRound.i++;
      if (buildRound.i < items.length) renderBuildItem(); else renderBuildEnd();
    }
  });
}

function renderBuildEnd() {
  const { name, items, wrong } = buildRound;
  stopVoice();
  buildRoot().innerHTML = `
    <section class="card story">
      <p class="card__meta">${name}</p>
      <p class="test-level">${items.length - wrong.length}/${items.length}</p>
      ${wrong.length ? `<p class="story__help">Leia em voz alta as que você errou:</p>
        <ul class="story__cards">${wrong.map((w) =>
          `<li><strong lang="en">${escapeHtml(w.en)}</strong><br><span class="card__meta">${escapeHtml(w.pt)}</span></li>`).join("")}</ul>`
        : `<p class="story__help">Todas certas de primeira! 👏 Agora invente uma frase sua parecida.</p>`}
      <div class="form__actions">
        ${wrong.length ? `<button class="btn" id="build-again">Repetir ${wrong.length === 1 ? "a que errei" : `as ${wrong.length} que errei`}</button>` : ""}
        <button class="btn ${wrong.length ? "btn--ghost" : ""}" id="build-home">Voltar aos temas</button>
      </div>
    </section>`;
  document.querySelector("#build-again")?.addEventListener("click", () => startBuildRound(name, shuffle(wrong)));
  document.querySelector("#build-home").addEventListener("click", renderBuildThemes);
}
