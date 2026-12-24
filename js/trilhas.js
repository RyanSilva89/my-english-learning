/* =========================================================
   trilhas.js — página "Trilhas"
   Agrupa as aulas por trilha (categoria) e mostra o progresso de cada uma.
   ========================================================= */

// Junta as aulas de cada trilha e calcula quantas foram concluídas.
function calcTracks(data) {
  return CATEGORIES.map((category) => {
    const lessons = data.lessons.filter((l) => l.category === category);
    const done = lessons.filter((l) => l.status === "done").length;
    const total = lessons.length;
    const minutes = lessons.reduce((sum, l) => sum + (l.durationMin || 0), 0);
    return {
      category,
      total,
      done,
      minutes,
      progress: total === 0 ? 0 : Math.round((done / total) * 100)
    };
  });
}

function renderTracksPage(data) {
  const list = document.querySelector("#tracks-list");
  const empty = document.querySelector("#tracks-empty");
  const tracks = calcTracks(data);

  const hasAny = tracks.some((t) => t.total > 0);
  empty.hidden = hasAny;

  list.innerHTML = "";
  tracks.forEach((t) => {
    const li = document.createElement("li");
    li.className = "card track";
    li.innerHTML = `
      <header class="card__header">
        <h2 class="card__title"></h2>
        <span class="tag tag--muted"></span>
      </header>
      <div class="track__bar" role="img">
        <span class="track__fill"></span>
      </div>
      <p class="card__meta track__meta"></p>
      <a class="btn btn--ghost btn--sm track__link">Ver aulas</a>`;

    li.querySelector(".card__title").textContent = t.category;
    li.querySelector(".track__link").href =
      `aulas.html?trilha=${encodeURIComponent(t.category)}`;
    li.querySelector(".tag").textContent = `${t.progress}%`;
    const fill = li.querySelector(".track__fill");
    fill.style.width = `${t.progress}%`;
    li.querySelector(".track__bar").setAttribute(
      "aria-label",
      `${t.progress}% concluído`
    );

    const meta =
      t.total === 0
        ? "Nenhuma aula nesta trilha ainda."
        : `${t.done} de ${t.total} aula(s) concluída(s) · ${t.minutes} min no total`;
    li.querySelector(".track__meta").textContent = meta;

    list.appendChild(li);
  });
}
