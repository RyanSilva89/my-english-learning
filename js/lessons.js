/* =========================================================
   lessons.js — página "Minhas aulas" (lista, filtros e status)
   O cadastro e a edição ficam em nova-aula.html / nova-aula.js.
   Fluxo: evento do usuário → altera os dados → salva → redesenha.
   ========================================================= */

let lessonsData; // carregado em initLessonsPage()

/* ---------- Preencher os <select> a partir das listas do data.js ---------- */

function fillSelect(select, options, keepFirst = false) {
  if (!keepFirst) select.innerHTML = "";
  options.forEach(({ value, label }) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.appendChild(option);
  });
}

const asOptions = (list) => list.map((item) => ({ value: item, label: item }));
const statusOptions = () =>
  Object.entries(STATUSES).map(([value, label]) => ({ value, label }));

/* ---------- Links do YouTube (usados aqui e no nova-aula.js) ---------- */

function isYouTubeUrl(text) {
  try {
    const host = new URL(text).hostname.replace("www.", "");
    return ["youtube.com", "m.youtube.com", "youtu.be"].includes(host);
  } catch {
    return false; // new URL() dá erro se o texto não for um link
  }
}

// Extrai o ID de 11 caracteres de um link do YouTube (ou null se não for).
function ytVideoId(url) {
  try {
    const u = new URL(url);
    const host = u.hostname.replace("www.", "").replace("m.", "");
    let id = null;
    if (host === "youtu.be") id = u.pathname.slice(1);
    else if (u.searchParams.get("v")) id = u.searchParams.get("v");
    else {
      const match = u.pathname.match(/^\/(shorts|embed|live)\/([^/]+)/);
      if (match) id = match[2];
    }
    return /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

/* ---------- Lista ---------- */

function getFilteredLessons() {
  const category = document.querySelector("#filter-category").value;
  const status = document.querySelector("#filter-status").value;
  return lessonsData.lessons.filter(
    (l) => (!category || l.category === category) && (!status || l.status === status)
  );
}

function createLessonItem(lesson) {
  const li = document.createElement("li");
  li.className = "lesson-item";
  li.dataset.id = lesson.id; // usado pelos botões para saber qual aula é

  // Estrutura fixa com innerHTML; textos do usuário entram só via textContent
  li.innerHTML = `
    <div class="lesson-item__main">
      <div class="lesson-item__tags">
        <span class="tag" data-slot="category"></span>
        <span class="tag tag--muted" data-slot="level"></span>
      </div>
      <h3 class="lesson-item__title"><a data-slot="title"></a></h3>
      <p class="lesson-item__desc" data-slot="description"></p>
      <p class="lesson-item__meta"><span data-slot="duration"></span></p>
    </div>
    <div class="lesson-item__actions">
      <label class="visually-hidden" for="status-${lesson.id}">Status</label>
      <select class="status-select" id="status-${lesson.id}" data-action="status"></select>
      <button type="button" class="btn btn--ghost btn--sm" data-action="edit">Editar</button>
      <button type="button" class="btn btn--danger btn--sm" data-action="delete">Excluir</button>
    </div>`;

  const slot = (name) => li.querySelector(`[data-slot="${name}"]`);
  slot("category").textContent = lesson.category;
  slot("level").textContent = lesson.level;
  slot("title").textContent = lesson.title;
  // encodeURIComponent protege caracteres especiais dentro da URL
  slot("title").href = `aula.html?id=${encodeURIComponent(lesson.id)}`;
  slot("description").textContent = lesson.description || "";
  slot("description").hidden = !lesson.description;
  slot("duration").textContent = `${lesson.durationMin} min`;

  if (lesson.youtubeUrl) {
    const link = document.createElement("a");
    link.href = lesson.youtubeUrl;
    link.target = "_blank";
    link.rel = "noopener"; // segurança: a aba nova não controla esta
    link.className = "lesson-item__link";
    link.textContent = "Abrir no YouTube ↗";
    li.querySelector(".lesson-item__meta").append(" · ", link);
  }

  // Pré-visualização embutida (aparece só no celular, via CSS).
  // Toca o vídeo DENTRO do site ao tocar na miniatura — sem ir pro YouTube.
  const vid = ytVideoId(lesson.youtubeUrl);
  if (vid) {
    const thumb = document.createElement("div");
    thumb.className = "lesson-thumb";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lesson-thumb__btn";
    btn.dataset.action = "play";
    btn.dataset.vid = vid;
    btn.setAttribute("aria-label", `Pré-visualizar o vídeo: ${lesson.title}`);
    btn.style.backgroundImage = `url(https://i.ytimg.com/vi/${vid}/hqdefault.jpg)`;
    btn.innerHTML = `<span class="lesson-thumb__play" aria-hidden="true">▶</span>`;
    thumb.appendChild(btn);
    li.querySelector(".lesson-item__main").appendChild(thumb);
  }

  const select = li.querySelector(".status-select");
  fillSelect(select, statusOptions());
  select.value = lesson.status;
  select.dataset.status = lesson.status; // o CSS pinta conforme o status

  return li;
}

function renderLessonList() {
  const list = document.querySelector("#lesson-list");
  const lessons = getFilteredLessons();

  list.innerHTML = "";
  lessons.forEach((lesson) => list.appendChild(createLessonItem(lesson)));

  document.querySelector("#lesson-empty").hidden = lessons.length > 0;
  const total = lessonsData.lessons.length;
  document.querySelector('[data-field="lesson-count"]').textContent =
    lessons.length === total ? `${total} aula(s)` : `${lessons.length} de ${total} aula(s)`;
}

/* Delegação de eventos: UM ouvinte na lista inteira, em vez de um por botão.
   Funciona até para itens criados depois. */
function handleListClick(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  // Pré-visualização: troca a miniatura pelo player do YouTube, ali mesmo.
  if (button.dataset.action === "play") {
    const wrap = button.closest(".lesson-thumb");
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${button.dataset.vid}?rel=0&autoplay=1&playsinline=1`;
    iframe.title = "Pré-visualização do vídeo";
    iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    wrap.replaceChildren(iframe);
    return;
  }

  const id = button.closest(".lesson-item").dataset.id;

  // Editar abre a página do formulário com o id da aula
  if (button.dataset.action === "edit") location.href = `nova-aula.html?id=${encodeURIComponent(id)}`;

  if (button.dataset.action === "delete") {
    const lesson = lessonsData.lessons.find((l) => l.id === id);
    if (!confirm(`Excluir a aula "${lesson.title}"?`)) return;
    deleteLesson(lessonsData, id);
    saveData(lessonsData);
    renderLessonList();
  }
}

function handleListChange(event) {
  if (event.target.dataset.action !== "status") return;
  const id = event.target.closest(".lesson-item").dataset.id;
  setLessonStatus(lessonsData, id, event.target.value);
  saveData(lessonsData);
  renderLessonList();
}

/* ---------- Início da página ---------- */

function initLessonsPage(data) {
  lessonsData = data;

  fillSelect(document.querySelector("#filter-category"), asOptions(CATEGORIES), true);
  fillSelect(document.querySelector("#filter-status"), statusOptions(), true);

  document.querySelector("#filter-category").addEventListener("change", renderLessonList);
  document.querySelector("#filter-status").addEventListener("change", renderLessonList);

  const list = document.querySelector("#lesson-list");
  list.addEventListener("click", handleListClick);
  list.addEventListener("change", handleListChange);

  // Veio de "Ver aulas" na página Trilhas? Já abre filtrado por aquela trilha.
  const trilha = new URLSearchParams(location.search).get("trilha");
  if (trilha && CATEGORIES.includes(trilha)) {
    document.querySelector("#filter-category").value = trilha;
    // "+ Nova aula" já abre com essa trilha escolhida
    document.querySelector("#new-lesson-link").href = `nova-aula.html?trilha=${encodeURIComponent(trilha)}`;
  }

  document.querySelector("#import-starter").addEventListener("click", () => {
    const added = importStarterLessons(lessonsData, STARTER_LESSONS);
    saveData(lessonsData);
    renderLessonList();
    alert(added ? `${added} aula(s) adicionada(s)!` : "As aulas sugeridas já estão na sua lista.");
  });

  renderLessonList();
}
