/* =========================================================
   historico.js — página "Histórico"
   Lista todas as sessões de estudo registradas, da mais nova para a mais antiga.
   (Concluir uma aula registra uma sessão automática — veja data.js.)
   ========================================================= */

function renderHistoryPage(data) {
  const list = document.querySelector("#history-list");
  const empty = document.querySelector("#history-empty");
  const lessonTitle = (id) => data.lessons.find((l) => l.id === id)?.title;

  const items = [...data.sessions].sort((a, b) => b.date.localeCompare(a.date));

  // Resumo no topo
  const totalMin = items.reduce((sum, s) => sum + s.minutes, 0);
  setField("history-count", `${items.length} sessão(ões)`);
  setField("history-total", `${formatHours(totalMin / 60)} no total`);

  empty.hidden = items.length > 0;
  list.innerHTML = "";

  items.forEach((s) => {
    const li = document.createElement("li");
    li.className = "timeline__item";
    li.innerHTML = `
      <p class="timeline__text">Estudou <strong></strong> por ${s.minutes} min
        <span class="tag tag--muted"></span></p>
      <time class="timeline__date"></time>`;
    li.querySelector("strong").textContent = lessonTitle(s.lessonId) || s.category;
    li.querySelector(".tag").textContent = s.category;
    const time = li.querySelector("time");
    time.dateTime = s.date;
    time.textContent = formatRelativeDate(s.date);
    list.appendChild(li);
  });
}
