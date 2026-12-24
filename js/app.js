/* =========================================================
   app.js — ponto de partida
   Cada página diz quem é em <body data-page="...">.
   O app carrega os dados e chama a função daquela página.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  if (importDataFromHash()) return;                   // chegou do modo arquivo com dados
  if (location.protocol === "file:") showLocalServerBanner(); // vídeo não toca em file://
  const data = loadData();
  const page = document.body.dataset.page;

  if (page === "dashboard") {
    renderDashboard(data);
    initBackup();
  }
  if (page === "lessons") initLessonsPage(data);
  if (page === "lesson-form") initLessonFormPage(data);
  if (page === "lesson") initLessonPage(data);
  if (page === "tracks") renderTracksPage(data);
  if (page === "history") renderHistoryPage(data);
  if (page === "notebook") renderNotebookPage(data);
  if (page === "stats") renderStatsPage(data);
  if (page === "generator") initGeneratorPage();
  if (page === "level-test") initLevelTestPage(data);
  if (page === "practice") initPracticePage(data);
  if (page === "vocab") initVocabPage(data);
  if (page === "build") initBuildPage(data);
});
