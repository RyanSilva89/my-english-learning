/* =========================================================
   estatisticas.js — página "Estatísticas"
   Visão mais detalhada: totais, tempo por trilha, por nível e a semana.
   Reaproveita calcWeek/renderWeek e os formatadores do dashboard.js.
   ========================================================= */

// Soma os minutos estudados agrupando por uma propriedade da aula (trilha ou nível).
function minutesBy(data, key) {
  const map = new Map();
  data.sessions.forEach((s) => {
    const lesson = data.lessons.find((l) => l.id === s.lessonId);
    // Para sessões ligadas a uma aula usamos a prop da aula; senão, a categoria da sessão.
    const value = lesson ? lesson[key] : key === "category" ? s.category : "—";
    map.set(value, (map.get(value) || 0) + s.minutes);
  });
  return map;
}

function renderDistribution(selector, map) {
  const list = document.querySelector(selector);
  list.innerHTML = "";
  const entries = [...map.entries()].sort((a, b) => b[1] - a[1]);
  const max = Math.max(...entries.map((e) => e[1]), 1);

  if (entries.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "Sem dados ainda.";
    list.appendChild(li);
    return;
  }

  entries.forEach(([label, minutes]) => {
    const li = document.createElement("li");
    li.className = "dist__item";
    li.innerHTML = `
      <span class="dist__label"></span>
      <span class="dist__track"><span class="dist__fill"></span></span>
      <span class="dist__value"></span>`;
    li.querySelector(".dist__label").textContent = label;
    li.querySelector(".dist__fill").style.width = `${(minutes / max) * 100}%`;
    li.querySelector(".dist__value").textContent = `${minutes} min`;
    list.appendChild(li);
  });
}

function renderStatsPage(data) {
  const totalMin = data.sessions.reduce((sum, s) => sum + s.minutes, 0);
  const done = data.lessons.filter((l) => l.status === "done").length;
  const total = data.lessons.length;

  setField("stats-hours", formatHours(totalMin / 60));
  setField("stats-sessions", data.sessions.length);
  setField("stats-done", `${done}/${total}`);
  setField("stats-notes", data.notes.length);

  // Semana (reaproveita o desenho do dashboard)
  renderWeek(calcWeek(data.sessions));

  // Distribuições
  renderDistribution("#dist-tracks", minutesBy(data, "category"));
  renderDistribution("#dist-levels", minutesBy(data, "level"));
}
