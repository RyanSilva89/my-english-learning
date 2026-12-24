/* =========================================================
   caderno.js — página "Meu caderno"
   Reúne todas as anotações de todas as aulas num lugar só,
   agrupadas por aula, com link para abrir a aula.
   ========================================================= */

function formatDateTimeBR(iso) {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" })
    .format(new Date(iso));
}

function renderNotebookPage(data) {
  const list = document.querySelector("#notebook-list");
  const empty = document.querySelector("#notebook-empty");

  setField("notebook-count", `${data.notes.length} anotação(ões)`);

  empty.hidden = data.notes.length > 0;
  list.innerHTML = "";

  // Agrupa as anotações por aula
  const byLesson = new Map();
  data.notes.forEach((note) => {
    if (!byLesson.has(note.lessonId)) byLesson.set(note.lessonId, []);
    byLesson.get(note.lessonId).push(note);
  });

  // Ordena as aulas pela anotação mais recente de cada uma
  const groups = [...byLesson.entries()].sort((a, b) => {
    const lastA = Math.max(...a[1].map((n) => +new Date(n.createdAt)));
    const lastB = Math.max(...b[1].map((n) => +new Date(n.createdAt)));
    return lastB - lastA;
  });

  groups.forEach(([lessonId, notes]) => {
    const lesson = data.lessons.find((l) => l.id === lessonId);
    const li = document.createElement("li");
    li.className = "card notebook-group";

    const header = document.createElement("header");
    header.className = "card__header";
    const h2 = document.createElement("h2");
    h2.className = "card__title";
    h2.textContent = lesson ? lesson.title : "Aula removida";
    header.appendChild(h2);
    if (lesson) {
      const link = document.createElement("a");
      link.className = "btn btn--ghost btn--sm";
      link.href = `aula.html?id=${encodeURIComponent(lesson.id)}`;
      link.textContent = "Abrir aula ↗";
      header.appendChild(link);
    }
    li.appendChild(header);

    const ul = document.createElement("ul");
    ul.className = "note-list";
    notes
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .forEach((note) => {
        const item = document.createElement("li");
        item.className = "note";
        const p = document.createElement("p");
        p.className = "note__text";
        p.textContent = note.text;
        const time = document.createElement("time");
        time.className = "note__date";
        time.dateTime = note.createdAt;
        time.textContent = formatDateTimeBR(note.createdAt);
        item.append(p, time);
        ul.appendChild(item);
      });
    li.appendChild(ul);

    list.appendChild(li);
  });
}
