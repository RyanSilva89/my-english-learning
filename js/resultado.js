/* =========================================================
   resultado.js — traz o resultado do professor (Gemini) para a aula
   1. No Gemini você escreve DASHBOARD e ele responde com um JSON.
   2. Você cola aqui, confere e escolhe o que salvar.
   3. As palavras vão para o Vocabulário e as perguntas viram um miniquiz.

   data.vocabCustom = [{ id, en, pt, lessonId, createdAt, listId, group, example }]
   lesson.quiz = { questions: [{ q, options, answer, explain, minute }], createdAt,
                   last: { ok, total, date } }
   O texto vem de fora do site: nada é salvo sem conferir e tudo passa por escapeHtml.
   ========================================================= */

const RESULT_MAX_WORDS = 20;
const RESULT_MAX_QUESTIONS = 10;

/* ---------- 1. Ler o JSON ---------- */

const cleanText = (value, max = 300) =>
  (typeof value === "string" || typeof value === "number" ? String(value).trim().slice(0, max) : "");

// "Fábrica" → lista fabrica. O que não couber em nenhuma lista fica em Minhas palavras.
function listIdFromName(name) {
  const plain = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const rules = { fabrica: /^fabrica/, tramites: /^tramite/, dia: /^dia a dia/, dev: /^(dev|programacao)/ };
  return Object.keys(rules).find((id) => rules[id].test(plain)) || "";
}

function readWord(raw) {
  const en = cleanText(raw?.en, 200);
  const pt = cleanText(raw?.pt, 200);
  if (!en || !pt) return null;
  const group = cleanText(raw.lista, 60);
  return { en, pt, example: cleanText(raw.exemplo), group, listId: listIdFromName(group) };
}

function readQuestion(raw) {
  const q = cleanText(raw?.pergunta);
  const options = Array.isArray(raw?.opcoes) ? raw.opcoes.map((o) => cleanText(o)) : [];
  const answer = raw?.certa === "" || raw?.certa == null ? -1 : Number(raw.certa);
  const goodOptions = options.length >= 2 && options.length <= 6 &&
    options.every(Boolean) && new Set(options).size === options.length;
  if (!q || !goodOptions || !Number.isInteger(answer) || answer < 0 || answer >= options.length) return null;
  const minute = cleanText(raw.minuto, 8);
  return { q, options, answer, explain: cleanText(raw.explicacao, 500), minute: /^\d+(:\d{2}){1,2}$/.test(minute) ? minute : "" };
}

// Aceita o JSON puro ou com texto em volta. Devolve null se não der para ler.
function parseTeacherResult(text) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end < start) return null;
  let raw;
  try { raw = JSON.parse(text.slice(start, end + 1)); } catch { return null; }

  const rawWords = Array.isArray(raw.palavras) ? raw.palavras.slice(0, RESULT_MAX_WORDS) : [];
  const rawQuestions = Array.isArray(raw.perguntas) ? raw.perguntas.slice(0, RESULT_MAX_QUESTIONS) : [];
  const seen = new Set();
  const words = rawWords.map(readWord).filter((w) => {
    const key = w?.en.toLowerCase();
    if (!w || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const questions = rawQuestions.map(readQuestion).filter(Boolean);
  if (!words.length && !questions.length) return null;
  return {
    videoId: getYouTubeId(cleanText(raw.video)),
    words, questions,
    skipped: rawWords.length + rawQuestions.length - words.length - questions.length
  };
}

/* ---------- 2. Salvar ---------- */

function isWordSaved(data, en) {
  const same = (w) => w.en.toLowerCase() === en.toLowerCase();
  return (data.vocabCustom || []).some(same) || VOCAB_LISTS.some((list) => list.items.some(same));
}

function saveTeacherWords(data, lessonId, words) {
  if (!data.vocabCustom) data.vocabCustom = [];
  const fresh = words.filter((w) => !isWordSaved(data, w.en));
  fresh.forEach((w) => data.vocabCustom.push({ id: generateId("minhas"), ...w, lessonId, createdAt: new Date().toISOString() }));
  return fresh.length;
}

/* ---------- 3. Cartão "Colar resultado" ---------- */

function renderResultCard(data, lesson) {
  const card = document.querySelector("#resultado");
  const input = document.querySelector("#result-text");
  const error = document.querySelector("#result-error");
  const preview = document.querySelector("#result-preview");
  const done = document.querySelector("#result-done");
  card.hidden = false;

  const fail = (message) => { error.textContent = message; error.hidden = !message; };

  document.querySelector("#result-form").addEventListener("submit", (event) => {
    event.preventDefault();
    done.textContent = "";
    preview.innerHTML = "";
    const text = input.value.trim();
    if (!text) { fail("Cole aqui a resposta do professor."); return input.focus(); }
    const result = parseTeacherResult(text);
    if (!result) return fail("Não consegui ler. No Gemini, escreva DASHBOARD, use o botão de copiar do bloco de código e cole tudo aqui.");
    fail("");
    showPreview(result);
  });

  function showPreview(result) {
    const otherVideo = result.videoId && result.videoId !== getYouTubeId(lesson.youtubeUrl);
    const count = result.questions.length;
    preview.innerHTML = `
      <h3 class="result__title">Confira antes de salvar</h3>
      ${otherVideo ? `<p class="form__error">⚠️ Este resultado parece ser de outro vídeo. Confira se você está na aula certa.</p>` : ""}
      ${result.skipped ? `<p class="form__hint">${result.skipped} item(ns) veio incompleto ou repetido e ficou de fora.</p>` : ""}
      ${result.words.length ? `<ul class="result__words">${result.words.map((w, i) => {
        const saved = isWordSaved(data, w.en);
        return `<li class="result__word">
          <label><input type="checkbox" data-word="${i}" ${saved ? "disabled" : "checked"}>
            <span><strong lang="en">${escapeHtml(w.en)}</strong> — ${escapeHtml(w.pt)}
            ${saved ? `<small>Você já tem esta palavra</small>` : w.example ? `<small lang="en">${escapeHtml(w.example)}</small>` : ""}</span></label>
          ${saved ? "" : `<select data-list="${i}" aria-label="Lista de ${escapeHtml(w.en)}">
            ${VOCAB_LISTS.map((l) => `<option value="${l.id}" ${l.id === w.listId ? "selected" : ""}>${escapeHtml(l.name)}</option>`).join("")}
            <option value="" ${w.listId ? "" : "selected"}>⭐ Minhas palavras</option>
          </select>`}
        </li>`;
      }).join("")}</ul>` : ""}
      ${count ? `<label class="result__quiz"><input type="checkbox" id="result-quiz" checked>
        <span>Criar miniquiz com ${count} pergunta${count > 1 ? "s" : ""}${lesson.quiz ? " (troca o miniquiz atual)" : ""}</span></label>` : ""}
      <div class="form__actions">
        <button type="button" class="btn" id="result-save">Salvar escolhidos</button>
        <button type="button" class="btn btn--ghost" id="result-cancel">Cancelar</button>
      </div>`;

    document.querySelector("#result-cancel").addEventListener("click", () => { preview.innerHTML = ""; fail(""); });
    document.querySelector("#result-save").addEventListener("click", () => {
      const chosen = [...preview.querySelectorAll("[data-word]:checked")].map((box) => {
        const word = result.words[box.dataset.word];
        return { ...word, listId: preview.querySelector(`[data-list="${box.dataset.word}"]`).value };
      });
      const withQuiz = !!document.querySelector("#result-quiz")?.checked;
      if (!chosen.length && !withQuiz) return fail("Escolha pelo menos uma palavra ou o miniquiz.");
      fail("");
      const total = saveTeacherWords(data, lesson.id, chosen);
      if (withQuiz) lesson.quiz = { questions: result.questions, createdAt: new Date().toISOString(), last: null };
      saveData(data);
      preview.innerHTML = "";
      input.value = "";
      done.textContent = `✔ Salvo: ${[total ? `${total} palavra(s) no Vocabulário` : "", withQuiz ? "miniquiz desta aula" : ""].filter(Boolean).join(" e ")}.`;
      if (withQuiz) renderMiniQuiz(data, lesson);
      done.scrollIntoView({ block: "center" }); // a lista some e a página encolhe: mantém o aviso à vista
    });
  }
}

/* ---------- 4. Miniquiz da aula ---------- */

function renderMiniQuiz(data, lesson) {
  const card = document.querySelector("#miniquiz");
  const box = document.querySelector("#miniquiz-box");
  const questions = lesson.quiz?.questions || [];
  card.hidden = !questions.length;
  if (!questions.length) return;
  const count = `${questions.length} pergunta${questions.length > 1 ? "s" : ""}`;
  let index = 0;
  let ok = 0;

  function drawStart() {
    const last = lesson.quiz.last;
    box.innerHTML = `
      <p>${last ? `Última vez: <strong>${last.ok} de ${last.total}</strong>, em ${last.date.split("-").reverse().join("/")}.` : "Você ainda não fez este miniquiz."}</p>
      <p class="form__hint">Refaça daqui a alguns dias para ver se você ainda lembra.</p>
      <div class="form__actions">
        <button type="button" class="btn" data-quiz="start">${last ? "Refazer" : "Começar"} (${count})</button>
        <button type="button" class="btn btn--ghost btn--sm" data-quiz="delete">Excluir miniquiz</button>
      </div>`;
    box.querySelector('[data-quiz="start"]').addEventListener("click", () => { index = 0; ok = 0; drawQuestion(); });
    box.querySelector('[data-quiz="delete"]').addEventListener("click", () => {
      if (!confirm("Excluir o miniquiz desta aula? As palavras continuam salvas.")) return;
      delete lesson.quiz;
      saveData(data);
      renderMiniQuiz(data, lesson);
    });
  }

  function drawQuestion() {
    const q = questions[index];
    box.innerHTML = `
      <p class="card__meta">${index + 1} de ${questions.length}${q.minute ? ` · minuto ${escapeHtml(q.minute)}` : ""}</p>
      <p class="test-q">${escapeHtml(q.q)}</p>
      <div class="test-options">${shuffle(q.options.map((_, i) => i)).map((i) =>
        `<button type="button" class="test-option" data-option="${i}">${escapeHtml(q.options[i])}</button>`).join("")}</div>
      <button type="button" class="test-option test-option--dontknow" data-option="-1">🤷 Não sei</button>
      <div class="practice-feedback" role="status" hidden></div>`;
    box.querySelectorAll("[data-option]").forEach((b) =>
      b.addEventListener("click", () => answer(q, Number(b.dataset.option))));
  }

  function answer(q, chosen) {
    const right = chosen === q.answer;
    if (right) ok++;
    box.querySelectorAll("[data-option]").forEach((b) => {
      const i = Number(b.dataset.option);
      b.disabled = true;
      if (i === q.answer) b.classList.add("is-right");
      else if (i === chosen) b.classList.add("is-wrong");
    });
    const last = index === questions.length - 1;
    const feedback = box.querySelector(".practice-feedback");
    feedback.classList.add(right ? "is-right" : "is-wrong");
    feedback.innerHTML = `
      <p><strong>${right ? "✅ Certo!" : `A resposta é: ${escapeHtml(q.options[q.answer])}.`}</strong> ${escapeHtml(q.explain)}</p>
      <button type="button" class="btn">${last ? "Ver resultado" : "Próxima →"}</button>`;
    feedback.hidden = false;
    const next = feedback.querySelector("button");
    next.addEventListener("click", () => {
      if (!last) { index++; return drawQuestion(); }
      lesson.quiz.last = { ok, total: questions.length, date: toISODate(new Date()) };
      saveData(data);
      drawStart();
    });
    next.focus();
  }

  drawStart();
}
