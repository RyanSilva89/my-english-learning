/* =========================================================
   nova-aula.js — página "Nova aula" (cadastrar e editar)
   - nova-aula.html          → cadastra uma aula nova
   - nova-aula.html?id=...   → edita a aula com esse id
   Depois de salvar, volta para Minhas aulas.
   Usa fillSelect, asOptions, statusOptions e isYouTubeUrl do lessons.js.
   ========================================================= */

// Lê o formulário e devolve um objeto. FormData pega todos os campos pelo "name".
function readForm(form) {
  const values = Object.fromEntries(new FormData(form));
  return {
    id: values.id,
    title: values.title.trim(),
    category: values.category,
    level: values.level,
    durationMin: Number(values.durationMin),
    status: values.status,
    youtubeUrl: values.youtubeUrl.trim(),
    description: values.description.trim()
  };
}

// Devolve uma mensagem de erro, ou null se estiver tudo certo
function validateLesson(lesson) {
  if (!lesson.title) return "Informe o título da aula.";
  if (!Number.isInteger(lesson.durationMin) || lesson.durationMin < 1)
    return "Informe a duração em minutos (número inteiro).";
  if (lesson.youtubeUrl && !isYouTubeUrl(lesson.youtubeUrl))
    return "O link precisa ser do YouTube (youtube.com ou youtu.be).";
  return null;
}

function showFormError(message) {
  const el = document.querySelector("#form-error");
  el.textContent = message || "";
  el.hidden = !message;
}

// Modo edição: preenche o formulário com a aula e troca os textos da página
function fillForEdit(form, lesson) {
  ["id", "title", "category", "level", "durationMin", "status", "youtubeUrl", "description"]
    .forEach((field) => { form.elements[field].value = lesson[field] ?? ""; });
  document.title = "Editar aula · My English Learning";
  document.querySelector("#page-eyebrow").textContent = "Editar aula";
  document.querySelector("#page-title").textContent = lesson.title;
  document.querySelector("#submit-btn").textContent = "Salvar alterações";
}

function initLessonFormPage(data) {
  const form = document.querySelector("#lesson-form");
  fillSelect(form.elements.category, asOptions(CATEGORIES));
  fillSelect(form.elements.level, asOptions(LEVELS));
  fillSelect(form.elements.status, statusOptions());

  const params = new URLSearchParams(location.search);
  const editing = data.lessons.find((l) => l.id === params.get("id"));
  if (editing) fillForEdit(form, editing);

  // Veio de uma trilha (?trilha=Grammar)? Já deixa a trilha escolhida.
  const trilha = params.get("trilha");
  if (!editing && CATEGORIES.includes(trilha)) form.elements.category.value = trilha;

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // impede o navegador de recarregar a página
    const lesson = readForm(form);
    const error = validateLesson(lesson);
    if (error) return showFormError(error);

    if (lesson.id) updateLesson(data, lesson.id, lesson);
    else addLesson(data, lesson);
    saveData(data);
    location.href = "aulas.html"; // volta para a lista
  });

  form.elements.title.focus();
}
