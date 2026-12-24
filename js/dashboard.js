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
      `pelo teste de ${d}/${m}/${y} · <a href="teste.html">refazer</a>`;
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
  document.querySelector("#next-link").href = `aula.html?id=${encodeURIComponent(lesson.id)}`;
}

function renderRecent(data) {
  const list = document.querySelector("#recent-list");
  const empty = document.querySelector("#recent-empty");

  const lessonTitle = (id) => data.lessons.find((l) => l.id === id)?.title;

  const items = [...data.sessions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  list.innerHTML = "";
  empty.hidden = items.length > 0;

  items.forEach((s) => {
    const li = document.createElement("li");
    li.className = "timeline__item";
    li.innerHTML = `<p class="timeline__text">Estudou <strong></strong> por ${s.minutes} min</p>
                    <time class="timeline__date"></time>`;
    li.querySelector("strong").textContent = lessonTitle(s.lessonId) || s.category;
    const time = li.querySelector("time");
    time.dateTime = s.date;
    time.textContent = formatRelativeDate(s.date);
    list.appendChild(li);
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
