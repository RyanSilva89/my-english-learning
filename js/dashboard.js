/* =========================================================
   dashboard.js — calcula os números e desenha a tela
   Regra: primeiro CALCULAR (funções puras), depois DESENHAR.
   ========================================================= */

const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

/* ---------- 1. Cálculos (não mexem na tela) ---------- */

function calcStats(data) {
  const total = data.lessons.length;
  const done = data.lessons.filter((l) => l.status === "done").length;
  const minutes = data.sessions.reduce((sum, s) => sum + s.minutes, 0);
  const categories = new Set(
    data.lessons.filter((l) => l.status !== "done").map((l) => l.category)
  );

  const tests = Array.isArray(data.levelTests) ? data.levelTests : [];

  return {
    level: data.profile.level,
    lastTestDate: tests.length ? tests[tests.length - 1].date : null,
    lastTestIsOld: tests.length > 0 && !tests[tests.length - 1].v, // versão antiga do teste (ver nivel.js)
    done,
    total,
    pending: total - done,
    pendingCategories: categories.size,
    hours: minutes / 60,
    progress: total === 0 ? 0 : Math.round((done / total) * 100)
  };
}

// Minutos estudados em cada um dos últimos 7 dias (o último é hoje)
function calcWeek(sessions) {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const iso = toISODate(d);
    const minutes = sessions
      .filter((s) => s.date === iso)
      .reduce((sum, s) => sum + s.minutes, 0);
    days.push({ label: WEEKDAYS[d.getDay()], minutes });
  }
  return days;
}

// Próxima aula: a que está em andamento; senão, a primeira pendente
function findNextLesson(lessons) {
  return (
    lessons.find((l) => l.status === "in-progress") ||
    lessons.find((l) => l.status === "pending") ||
    null
  );
}

const MAX_IN_PROGRESS = 2; // aulas em andamento no cartão de recentes
const MAX_RECENT = 4;      // atividades com data no cartão de recentes

// Junta aulas concluídas e respostas (teste + treino, somadas por dia), da mais nova para a mais antiga
function calcRecent(data) {
  const lessons = data.sessions.map((s) => ({
    type: "lesson",
    date: s.date,
    minutes: s.minutes,
    title: data.lessons.find((l) => l.id === s.lessonId)?.title || s.category
  }));

  const byDay = {};
  (data.answerLog || []).forEach((a) => {
    byDay[a.date] ??= { type: "answers", date: a.date, total: 0, correct: 0 };
    byDay[a.date].total++;
    if (a.correct) byDay[a.date].correct++;
  });

  return [...lessons, ...Object.values(byDay)]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, MAX_RECENT);
}

function formatHours(hours) {
  if (hours === 0) return "0h";
  if (hours < 1) return `${Math.round(hours * 60)}min`;
  return `${Math.round(hours * 10) / 10}h`.replace(".", ",");
}

function formatRelativeDate(iso) {
  const today = new Date(toISODate(new Date()));
  const diff = Math.round((today - new Date(iso)) / 86400000);
  if (diff === 0) return "hoje";
  if (diff === 1) return "ontem";
  return `${diff} dias atrás`;
}

/* ---------- 2. Desenho (mexe na tela) ---------- */

// Atalho: escreve um texto no elemento que tem data-field="..."
function setField(name, value) {
  const el = document.querySelector(`[data-field="${name}"]`);
  if (el) el.textContent = value;
}

function renderStats(stats) {
  setField("level", stats.level);
  // Dica embaixo do nível: data do último teste (ou convite para fazer)
  if (stats.lastTestDate) {
    const [y, m, d] = stats.lastTestDate.split("-");
    document.querySelector("#level-hint").innerHTML =
      `${stats.lastTestIsOld ? "teste antigo, pode estar alto" : `pelo teste de ${d}/${m}/${y}`} · <a href="teste.html">refazer</a>`;
  }
  setField("done", stats.done);
  setField("done-hint", `de ${stats.total} cadastradas`);
  setField("pending", stats.pending);
  setField("pending-hint", `em ${stats.pendingCategories} trilha(s)`);
  setField("hours", formatHours(stats.hours));
}

function renderWeek(days) {
  const list = document.querySelector("#weekly-bars");
  const max = Math.max(...days.map((d) => d.minutes), 1); // evita dividir por 0
  list.innerHTML = "";

  days.forEach((day) => {
    const item = document.createElement("li");
    item.className = "bars__item";
    item.style.setProperty("--value", `${(day.minutes / max) * 100}%`);
    item.title = `${day.minutes} min`;
    item.innerHTML = `<span class="bars__bar"></span><span class="bars__label"></span>`;
    item.querySelector(".bars__label").textContent = day.label;
    list.appendChild(item);
  });

  const total = days.reduce((s, d) => s + d.minutes, 0);
  setField("week-total", `${total} min nos últimos 7 dias`);
}

function renderProgress(stats) {
  const ring = document.querySelector("#progress-ring");
  ring.style.setProperty("--progress", stats.progress);
  ring.setAttribute("aria-label", `${stats.progress}% concluído`);
  setField("progress", `${stats.progress}%`);
  setField("progress-hint", `${stats.done} de ${stats.total} aulas concluídas`);
}

function renderNextLesson(lesson) {
  const box = document.querySelector("#next-lesson");
  const empty = document.querySelector("#next-empty");
  box.hidden = !lesson;
  empty.hidden = !!lesson;
  if (!lesson) return;

  setField("next-category", lesson.category);
  setField("next-title", lesson.title);
  setField("next-meta", `Nível ${lesson.level} · ${lesson.durationMin} min`);
  const page = `aula.html?id=${encodeURIComponent(lesson.id)}`;
  document.querySelector("#next-link").href = page;
  // As perguntas são sobre o vídeo: só sugere quando a aula é do YouTube
  document.querySelector("#next-tip").hidden = !/youtu\.?be/.test(lesson.youtubeUrl || "");
  document.querySelector("#next-questions").href = `${page}#perguntas`;
}

// Um item da lista. "strong" entra como texto puro (o título é digitado pelo usuário).
function createRecentItem(before, strong, after) {
  const li = document.createElement("li");
  li.className = "timeline__item";
  const text = document.createElement("p");
  text.className = "timeline__text";
  const bold = document.createElement("strong");
  bold.textContent = strong;
  text.append(before, bold, after);
  li.append(text);
  return li;
}

function renderRecent(data) {
  const list = document.querySelector("#recent-list");
  const empty = document.querySelector("#recent-empty");
  const inProgress = data.lessons.filter((l) => l.status === "in-progress").slice(0, MAX_IN_PROGRESS);
  const activities = calcRecent(data);

  list.innerHTML = "";
  empty.hidden = inProgress.length + activities.length > 0;

  inProgress.forEach((lesson) => {
    const li = createRecentItem("Assistindo ", lesson.title, "");
    li.classList.add("timeline__item--active");
    const link = document.createElement("a");
    link.className = "btn btn--sm";
    link.href = `aula.html?id=${encodeURIComponent(lesson.id)}`;
    link.textContent = "Continuar";
    link.setAttribute("aria-label", `Continuar ${lesson.title}`);
    li.append(link);
    list.append(li);
  });

  activities.forEach((a) => {
    const li = a.type === "lesson"
      ? createRecentItem("Estudou ", a.title, ` por ${a.minutes} min`)
      : createRecentItem("Respondeu ", `${a.total} ${a.total === 1 ? "pergunta" : "perguntas"}`, ` · ${a.correct} de ${a.total} certas`);
    const time = document.createElement("time");
    time.className = "timeline__date";
    time.dateTime = a.date;
    time.textContent = formatRelativeDate(a.date);
    li.append(time);
    list.append(li);
  });
}

function renderDashboard(data) {
  const stats = calcStats(data);
  setField("name", data.profile.name);
  document.querySelector("#demo-badge").hidden = !data.isDemo;
  renderStats(stats);
  renderWeek(calcWeek(data.sessions));
  renderProgress(stats);
  renderNextLesson(findNextLesson(data.lessons));
  renderRecent(data);
  renderWeakPoint(data);
}

// Card "Meu ponto fraco": mostra a categoria com menos acertos e o atalho para treinar
function renderWeakPoint(data) {
  const weak = weakestTopic(data);
  const link = document.querySelector("#weak-link");
  if (weak) {
    setField("weak-name", TOPICS[weak.topic]);
    setField("weak-hint", `${weak.ok} de ${weak.total} certas nas últimas respostas`);
    link.textContent = "Treinar agora";
    link.href = `treino.html?topic=${weak.topic}`;
  } else if ((data.answerLog || []).length) {
    setField("weak-name", "Nenhum por enquanto");
    setField("weak-hint", "Continue treinando para ter mais dados.");
    link.textContent = "Treinar";
    link.href = "treino.html";
  }
}
