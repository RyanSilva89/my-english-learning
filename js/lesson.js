/* =========================================================
   lesson.js — página de UMA aula (V3): player + anotações
   Qual aula? Vem na URL: aula.html?id=l-abc123
   ========================================================= */

/* ---------- YouTube ---------- */

// Aceita youtube.com/watch?v=ID, youtu.be/ID, /shorts/ID, /embed/ID
function getYouTubeId(url) {
  if (!url) return null;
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
    // IDs do YouTube têm 11 caracteres: letras, números, - e _
    return /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

// Nome amigável da plataforma a partir do link (p/ aulas que não são do YouTube).
function getPlatformName(url) {
  try {
    const host = new URL(url).hostname.replace("www.", "");
    if (host.includes("udemy")) return "Udemy";
    if (host.includes("coursera")) return "Coursera";
    if (host.includes("alura")) return "Alura";
    if (host.includes("origamid")) return "Origamid";
    // Último caso: usa o domínio principal (ex.: "exemplo" de exemplo.com)
    return host.split(".")[0].replace(/^\w/, (c) => c.toUpperCase());
  } catch {
    return "site externo";
  }
}

function renderPlayer(lesson) {
  const box = document.querySelector("#player");
  const empty = document.querySelector("#player-empty");
  const link = document.querySelector("#youtube-link");
  const videoId = getYouTubeId(lesson.youtubeUrl);
  const hasUrl = !!lesson.youtubeUrl;
  const isExternal = hasUrl && !videoId; // tem link, mas não é YouTube (ex.: Udemy)

  box.hidden = !videoId;

  // Botão "Abrir em ..." no rodapé: ajusta o texto conforme a plataforma.
  link.hidden = !hasUrl;
  if (hasUrl) {
    link.href = lesson.youtubeUrl;
    const platform = videoId ? "YouTube" : getPlatformName(lesson.youtubeUrl);
    link.textContent = `Abrir no ${platform} ↗`;
  }

  // Aviso no lugar do player.
  if (!videoId) {
    empty.hidden = false;
    if (isExternal) {
      const platform = getPlatformName(lesson.youtubeUrl);
      empty.innerHTML = "";
      empty.append(
        `Esta aula é no ${platform} e não pode tocar aqui dentro. Use o botão abaixo para abri-la (vai pedir seu login normal do ${platform}). Suas anotações e o desafio de escrita continuam salvos aqui.`
      );
    } else {
      empty.innerHTML =
        `Esta aula não tem link. <a class="link" href="nova-aula.html?id=${encodeURIComponent(lesson.id)}">Editar a aula</a> para adicionar um.`;
    }
    return;
  }
  empty.hidden = true;

  // youtube.com/embed = player normal; usa o login do YouTube do navegador,
  // o que evita o "faça login para confirmar que não é um robô" dos vídeos.
  // (Antes era youtube-nocookie.com, que, sem o login, disparava esse pedido.)
  const iframe = document.createElement("iframe");
  // playsinline=1 faz o vídeo tocar DENTRO da página no iPhone, em vez de
  // abrir o app do YouTube em tela cheia.
  iframe.src = `https://www.youtube.com/embed/${videoId}?rel=0&playsinline=1`;
  iframe.title = `Vídeo: ${lesson.title}`;
  iframe.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  box.replaceChildren(iframe);
}

/* ---------- Anotações ---------- */

function formatDateTime(iso) {
  // Intl formata no padrão do Brasil: 26/11/2026, 14:30
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" })
    .format(new Date(iso));
}

function renderNotes(data, lessonId) {
  const list = document.querySelector("#note-list");
  const notes = getLessonNotes(data, lessonId);

  list.innerHTML = "";
  notes.forEach((note) => {
    const li = document.createElement("li");
    li.className = "note";
    li.dataset.id = note.id;
    li.innerHTML = `
      <p class="note__text"></p>
      <footer class="note__footer">
        <time class="note__date"></time>
        <button type="button" class="btn btn--danger btn--sm" data-action="delete-note">Excluir</button>
      </footer>`;
    li.querySelector(".note__text").textContent = note.text;
    const time = li.querySelector("time");
    time.dateTime = note.createdAt;
    time.textContent = formatDateTime(note.createdAt);
    list.appendChild(li);
  });

  document.querySelector("#notes-empty").hidden = notes.length > 0;
  document.querySelector('[data-field="notes-count"]').textContent = `${notes.length} nota(s)`;
}

/* ---------- Desafio de escrita (prática sobre o vídeo) ---------- */

// Prompts curtos para praticar escrita em inglês a partir do vídeo.
const WRITING_PROMPTS = [
  "Escreva 2-3 frases em inglês resumindo o que o vídeo ensinou.",
  "Anote 3 palavras ou expressões novas do vídeo e escreva uma frase com cada uma.",
  "Responda em inglês: What is the main topic of this video?",
  "Escreva 2 frases em inglês com a sua opinião sobre o tema.",
  "Descreva em inglês uma situação do seu dia a dia em que usaria o que aprendeu.",
  "Escreva 3 perguntas em inglês que você faria sobre esse tema.",
  "Reconte em inglês, com suas palavras, uma parte do vídeo."
];

function pickPrompt() {
  return WRITING_PROMPTS[Math.floor(Math.random() * WRITING_PROMPTS.length)];
}

function renderWriting(data, lesson) {
  const promptEl = document.querySelector("#writing-prompt");
  const textarea = document.querySelector("#writing-text");
  const form = document.querySelector("#writing-form");
  const shuffle = document.querySelector("#writing-shuffle");
  const saved = document.querySelector("#writing-saved");

  // Carrega o que já foi salvo; senão, sorteia um desafio novo.
  const stored = getWriting(data, lesson.id);
  promptEl.textContent = stored ? stored.prompt : pickPrompt();
  textarea.value = stored ? stored.text : "";
  if (stored) {
    saved.hidden = false;
    saved.textContent = `Salvo em ${formatDateTime(stored.updatedAt)}`;
  }

  // Sortear outro desafio (não apaga o que você escreveu).
  shuffle.addEventListener("click", () => {
    promptEl.textContent = pickPrompt();
    textarea.focus();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = textarea.value.trim();
    if (!text) return textarea.focus();
    saveWriting(data, lesson.id, promptEl.textContent, text);
    saveData(data);
    saved.hidden = false;
    saved.textContent = `Salvo em ${formatDateTime(new Date().toISOString())}`;
  });
}

/* ---------- Pergunte ao professor (Gemini) ----------
   O site não conversa com o Gemini: ele só copia o pedido e abre a página.
   Assim não precisa de chave de acesso, que ficaria visível no código. */

const TEACHER_DEFAULT_URL = "https://gemini.google.com/app";

// Só aceita endereço do Gemini, para o botão nunca abrir outro site
function isGeminiUrl(text) {
  try {
    const u = new URL(text);
    return u.protocol === "https:" && u.hostname === "gemini.google.com";
  } catch {
    return false;
  }
}

// Pedidos prontos. São só um começo: o texto pode ser editado antes de copiar.
const TEACHER_REQUESTS = [
  { id: "perguntas", label: "❓ Perguntas",
    text: (level) => `Faça 5 perguntas simples em inglês (nível ${level}) e não mostre as respostas. Espere eu responder e depois corrija.` },
  { id: "explicacao", label: "📖 Explicação",
    text: (level) => `Explique esta aula em português simples: o assunto, os pontos principais e exemplos em inglês (nível ${level}). Depois me faça 5 perguntas, sem mostrar as respostas.` },
  { id: "anotacoes", label: "📝 Anotações",
    text: () => "Preciso fazer anotações desta aula. Primeiro me faça 3 perguntas curtas para eu lembrar o que entendi. Depois das minhas respostas, sugira anotações curtas para eu guardar." },
  { id: "desafio", label: "✍️ Desafio",
    text: (level) => `Sugira um desafio curto de escrita em inglês sobre esta aula (nível ${level}). Não mostre a resposta. Espere eu escrever e depois corrija.` },
  { id: "duvida", label: "💭 Minha dúvida",
    text: () => "Tenho uma dúvida sobre esta aula: " }
];

function teacherMessage(request, lesson, videoId) {
  return `Aula: https://www.youtube.com/watch?v=${videoId}\n${request.text(lesson.level)}`;
}

function renderTeacher(data, lesson) {
  const videoId = getYouTubeId(lesson.youtubeUrl);
  if (!videoId) return; // o Gemini não consegue ver aulas de outros sites
  const card = document.querySelector("#perguntas");
  const options = document.querySelector("#teacher-options");
  const message = document.querySelector("#teacher-message");
  const open = document.querySelector("#teacher-open");
  const hint = document.querySelector("#teacher-hint");
  const form = document.querySelector("#teacher-form");
  const saved = document.querySelector("#teacher-saved");

  const teacherUrl = () => (isGeminiUrl(data.profile.teacherUrl) ? data.profile.teacherUrl : TEACHER_DEFAULT_URL);

  // Cada pedido guarda o que você editou, mesmo depois de fechar o navegador (rascunhos em data.js)
  const drafts = loadTeacherDrafts(lesson.id);
  let current = null;
  const choose = (request) => {
    current = request;
    message.value = drafts[request.id] ?? teacherMessage(request, lesson, videoId);
    options.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.request === request.id)));
  };
  TEACHER_REQUESTS.forEach((request) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn--ghost btn--sm";
    button.dataset.request = request.id;
    button.textContent = request.label;
    button.addEventListener("click", () => {
      choose(request);
      if (request.id !== "duvida") return;
      message.focus(); // cursor no fim, pronto para escrever a dúvida
      message.setSelectionRange(message.value.length, message.value.length);
    });
    options.append(button);
  });
  // Texto igual ao original ou vazio não é rascunho: o pedido volta ao padrão
  message.addEventListener("input", () => {
    const text = message.value;
    if (!text.trim() || text === teacherMessage(current, lesson, videoId)) delete drafts[current.id];
    else drafts[current.id] = text;
    saveTeacherDrafts(lesson.id, drafts);
  });
  choose(TEACHER_REQUESTS[0]);

  open.href = teacherUrl();
  form.elements.url.value = data.profile.teacherUrl || "";
  card.hidden = false;

  open.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(message.value);
      hint.textContent = "Pedido copiado! Cole na conversa do Gemini (Ctrl + V).";
    } catch {
      // Alguns navegadores bloqueiam o clipboard: tenta o jeito antigo, com o texto selecionado
      message.select();
      hint.textContent = document.execCommand("copy")
        ? "Pedido copiado! Cole na conversa do Gemini (Ctrl + V)."
        : "Não consegui copiar sozinho. Copie o texto acima e cole no Gemini.";
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const url = form.elements.url.value.trim();
    if (url && !isGeminiUrl(url)) {
      saved.textContent = "Use um link que comece com https://gemini.google.com/";
      return form.elements.url.focus();
    }
    data.profile.teacherUrl = url; // vazio = volta para a página inicial do Gemini
    saveData(data);
    open.href = teacherUrl();
    saved.textContent = url ? "Link salvo." : "Link removido.";
  });

  // Veio do Dashboard ("Responder perguntas")? O cartão nasce escondido, então a rolagem é feita aqui.
  if (location.hash === "#perguntas") card.scrollIntoView();
}

/* ---------- Materiais da aula ---------- */

function renderMaterials(data, lessonId) {
  const list = document.querySelector("#material-list");
  const materials = getMaterials(data, lessonId);

  list.innerHTML = "";
  materials.forEach((mat) => {
    const li = document.createElement("li");
    li.className = "material";
    li.dataset.id = mat.id;
    li.innerHTML = `
      <a class="material__link" target="_blank" rel="noopener">
        <span class="material__icon" aria-hidden="true">🔗</span>
        <span class="material__title"></span>
      </a>
      <button type="button" class="btn btn--danger btn--sm" data-action="delete-material">Excluir</button>`;
    const link = li.querySelector(".material__link");
    link.href = mat.url;
    li.querySelector(".material__title").textContent = mat.title || mat.url;
    list.appendChild(li);
  });

  document.querySelector("#materials-empty").hidden = materials.length > 0;
  setText("materials-count", `${materials.length} material(is)`);
}

function isValidHttpUrl(text) {
  try {
    const u = new URL(text);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

/* ---------- Início da página ---------- */

function setText(name, value) {
  const el = document.querySelector(`[data-field="${name}"]`);
  if (el) el.textContent = value;
}

function initLessonPage(data) {
  // URLSearchParams lê o "?id=..." da barra de endereço
  const id = new URLSearchParams(location.search).get("id");
  const lesson = data.lessons.find((l) => l.id === id);

  if (!lesson) {
    document.querySelector("#lesson-not-found").hidden = false;
    return;
  }

  document.querySelector("#lesson-content").hidden = false;
  document.title = `${lesson.title} · My English Learning`;
  setText("category", lesson.category);
  setText("level", lesson.level);
  setText("title", lesson.title);
  setText("description", lesson.description || "");
  setText("duration", `${lesson.durationMin} min`);
  renderPlayer(lesson);
  // Atalho: abre o Vocabulário já no formulário, com esta aula marcada como origem
  document.querySelector("#save-word-link").href =
    `vocabulario.html?add=1&from=${encodeURIComponent(lesson.id)}`;

  // Status: mesma regra da V2 (concluir registra sessão de estudo)
  const status = document.querySelector("#lesson-status");
  Object.entries(STATUSES).forEach(([value, label]) => status.add(new Option(label, value)));
  status.value = lesson.status;
  status.dataset.status = lesson.status;
  status.addEventListener("change", () => {
    setLessonStatus(data, lesson.id, status.value);
    saveData(data);
    status.dataset.status = status.value;
  });

  // Anotações
  const form = document.querySelector("#note-form");
  const textarea = form.elements.text;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = textarea.value.trim();
    if (!text) return textarea.focus();
    addNote(data, lesson.id, text);
    saveData(data);
    form.reset();
    renderNotes(data, lesson.id);
    textarea.focus();
  });

  textarea.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.ctrlKey) form.requestSubmit();
  });

  document.querySelector("#note-list").addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="delete-note"]');
    if (!button || !confirm("Excluir esta anotação?")) return;
    deleteNote(data, button.closest(".note").dataset.id);
    saveData(data);
    renderNotes(data, lesson.id);
  });

  // Materiais da aula (links de apoio)
  const matForm = document.querySelector("#material-form");
  const matError = document.querySelector("#material-error");

  matForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = matForm.elements.title.value.trim();
    const url = matForm.elements.url.value.trim();
    if (!isValidHttpUrl(url)) {
      matError.textContent = "Informe um link válido (começando com http:// ou https://).";
      matError.hidden = false;
      return matForm.elements.url.focus();
    }
    matError.hidden = true;
    addMaterial(data, lesson.id, title, url);
    saveData(data);
    matForm.reset();
    renderMaterials(data, lesson.id);
    matForm.elements.title.focus();
  });

  document.querySelector("#material-list").addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="delete-material"]');
    if (!button || !confirm("Excluir este material?")) return;
    deleteMaterial(data, lesson.id, button.closest(".material").dataset.id);
    saveData(data);
    renderMaterials(data, lesson.id);
  });

  renderNotes(data, lesson.id);
  renderWriting(data, lesson);
  renderMaterials(data, lesson.id);
  renderMiniQuiz(data, lesson);
  if (getYouTubeId(lesson.youtubeUrl)) renderResultCard(data, lesson);
  renderTeacher(data, lesson);
}
