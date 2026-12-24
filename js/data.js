/* =========================================================
   data.js — camada de dados
   Única parte do código que conversa com o LocalStorage.
   O resto do app pede e salva dados por aqui.
   ========================================================= */

const STORAGE_KEY = "mel-data-v1";

// Listas fixas usadas em formulários e filtros
const CATEGORIES = ["Vocabulary", "Grammar", "Listening", "Speaking", "Reading", "Writing"];
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const STATUSES = { pending: "Pendente", "in-progress": "Em andamento", done: "Concluída" };

// Formato inicial: tudo vazio. Nada de número inventado.
function createEmptyData() {
  return {
    profile: { name: "estudante", level: "A1" },
    lessons: [],   // { id, title, category, level, youtubeUrl, description, durationMin, status, completedAt }
    sessions: [],  // { id, date: "AAAA-MM-DD", minutes, category, lessonId }
    notes: [],     // { id, lessonId, text, createdAt }
    vocabulary: [],
    levelTests: [], // { date, level, answered, correct, byLevel, byTopic, answers } — ver nivel.js
    answerLog: []   // { qid, topic, correct, date } — teste + treino; ver pontos-fracos.js
  };
}

// LocalStorage só guarda texto, por isso usamos JSON.parse / JSON.stringify.
function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return createEmptyData();
  try {
    return { ...createEmptyData(), ...JSON.parse(saved) };
  } catch (error) {
    console.error("Dados corrompidos no LocalStorage; começando do zero.", error);
    return createEmptyData();
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/* ---------- Operações com aulas ----------
   Recebem o objeto de dados e o alteram. Quem chama decide quando salvar. */

function generateId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function addLesson(data, fields) {
  const lesson = { ...fields, id: generateId("l"), status: "pending", completedAt: null };
  data.lessons.push(lesson);
  setLessonStatus(data, lesson.id, fields.status || "pending");
  return lesson;
}

function updateLesson(data, id, fields) {
  const lesson = data.lessons.find((l) => l.id === id);
  if (!lesson) return;
  const { status, ...rest } = fields; // status passa pela regra abaixo
  Object.assign(lesson, rest);
  setLessonStatus(data, id, status);
  // Se a aula já estava concluída, mantém a sessão automática coerente
  const session = data.sessions.find((s) => s.lessonId === id && s.auto);
  if (session) {
    session.minutes = lesson.durationMin;
    session.category = lesson.category;
  }
}

function deleteLesson(data, id) {
  data.lessons = data.lessons.filter((l) => l.id !== id);
  data.sessions = data.sessions.filter((s) => !(s.lessonId === id && s.auto));
  data.notes = data.notes.filter((n) => n.lessonId !== id); // anotações vão junto
  saveTeacherDrafts(id, {}); // rascunhos também
}

/* Importa as aulas sugeridas (starter-lessons.js) como Pendentes.
   Pula as que já existem (mesmo link), então pode clicar mais de uma vez. */
function importStarterLessons(data, starterList) {
  const existing = new Set(data.lessons.map((l) => l.youtubeUrl));
  let added = 0;
  starterList.forEach((lesson) => {
    if (existing.has(lesson.youtubeUrl)) return;
    addLesson(data, { ...lesson, status: "pending" });
    added++;
  });
  return added;
}

/* ---------- Operações com anotações (V3) ---------- */

function getLessonNotes(data, lessonId) {
  return data.notes
    .filter((n) => n.lessonId === lessonId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt)); // mais nova primeiro
}

function addNote(data, lessonId, text) {
  const note = { id: generateId("n"), lessonId, text, createdAt: new Date().toISOString() };
  data.notes.push(note);
  return note;
}

function deleteNote(data, noteId) {
  data.notes = data.notes.filter((n) => n.id !== noteId);
}

/* ---------- Prática de escrita (V3.1) ----------
   Uma resposta de escrita por aula, guardada na própria aula:
   lesson.writing = { prompt, text, updatedAt }. */

function getWriting(data, lessonId) {
  const lesson = data.lessons.find((l) => l.id === lessonId);
  return lesson ? lesson.writing || null : null;
}

function saveWriting(data, lessonId, prompt, text) {
  const lesson = data.lessons.find((l) => l.id === lessonId);
  if (!lesson) return;
  lesson.writing = { prompt, text, updatedAt: new Date().toISOString() };
}

/* ---------- Rascunhos do pedido ao professor ----------
   Ficam em uma chave separada: salvar a cada letra não mexe no seu progresso.
   { [id da aula]: { [id do pedido]: texto } } */

const DRAFTS_KEY = "mel-teacher-drafts";

function readAllDrafts() {
  try { return JSON.parse(localStorage.getItem(DRAFTS_KEY)) || {}; } catch { return {}; }
}

function loadTeacherDrafts(lessonId) {
  return readAllDrafts()[lessonId] || {};
}

function saveTeacherDrafts(lessonId, drafts) {
  const all = readAllDrafts();
  if (Object.keys(drafts).length) all[lessonId] = drafts;
  else delete all[lessonId];
  localStorage.setItem(DRAFTS_KEY, JSON.stringify(all));
}

/* ---------- Materiais da aula (V3.2) ----------
   Links de apoio (PDF, exercícios, artigo, slide) guardados na própria aula:
   lesson.materials = [{ id, title, url }]. */

function getMaterials(data, lessonId) {
  const lesson = data.lessons.find((l) => l.id === lessonId);
  return lesson && Array.isArray(lesson.materials) ? lesson.materials : [];
}

function addMaterial(data, lessonId, title, url) {
  const lesson = data.lessons.find((l) => l.id === lessonId);
  if (!lesson) return null;
  if (!Array.isArray(lesson.materials)) lesson.materials = [];
  const material = { id: generateId("m"), title, url };
  lesson.materials.push(material);
  return material;
}

function deleteMaterial(data, lessonId, materialId) {
  const lesson = data.lessons.find((l) => l.id === lessonId);
  if (!lesson || !Array.isArray(lesson.materials)) return;
  lesson.materials = lesson.materials.filter((m) => m.id !== materialId);
}

/* Regra de negócio: concluir uma aula registra uma sessão de estudo
   (data de hoje, duração da aula). Desfazer a conclusão remove essa sessão.
   É assim que o Dashboard passa a mostrar horas e atividade reais. */
function setLessonStatus(data, id, status) {
  const lesson = data.lessons.find((l) => l.id === id);
  if (!lesson || lesson.status === status) return;

  if (status === "done") {
    lesson.completedAt = toISODate(new Date());
    data.sessions.push({
      id: generateId("s"),
      date: lesson.completedAt,
      minutes: lesson.durationMin,
      category: lesson.category,
      lessonId: lesson.id,
      auto: true
    });
  } else if (lesson.status === "done") {
    lesson.completedAt = null;
    data.sessions = data.sessions.filter((s) => !(s.lessonId === id && s.auto));
  }
  lesson.status = status;
}

/* ---------- Ferramentas de desenvolvimento ----------
   Use no console do navegador (F12) para testar o visual:
     seedDemoData()  → grava dados ILUSTRATIVOS
     resetData()     → apaga tudo
*/
function seedDemoData() {
  const today = new Date();
  const daysAgo = (n) => {
    const d = new Date(today);
    d.setDate(d.getDate() - n);
    return toISODate(d);
  };

  const data = createEmptyData();
  data.isDemo = true; // marca para a tela avisar que é ilustrativo
  data.profile = { name: "estudante", level: "B1" };
  data.lessons = [
    { id: "l1", title: "Phrasal verbs do dia a dia", category: "Vocabulary", level: "B1", durationMin: 20, status: "done", completedAt: daysAgo(1) },
    { id: "l2", title: "Present Perfect vs Simple Past", category: "Grammar", level: "B1", durationMin: 18, status: "in-progress" },
    { id: "l3", title: "Listening: podcast curto", category: "Listening", level: "B1", durationMin: 25, status: "done", completedAt: daysAgo(3) },
    { id: "l4", title: "Small talk no trabalho", category: "Speaking", level: "B1", durationMin: 15, status: "pending" }
  ];
  data.sessions = [
    { id: "s1", date: daysAgo(1), minutes: 40, category: "Vocabulary", lessonId: "l1" },
    { id: "s2", date: daysAgo(2), minutes: 25, category: "Grammar", lessonId: "l2" },
    { id: "s3", date: daysAgo(3), minutes: 35, category: "Listening", lessonId: "l3" },
    { id: "s4", date: daysAgo(5), minutes: 50, category: "Reading" }
  ];
  saveData(data);
  location.reload();
}

function resetData() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(DRAFTS_KEY);
  location.reload();
}

/* ---------- Abrir pelo endereço local ----------
   O YouTube só toca vídeo embutido quando a página tem um endereço de site.
   Aberto como arquivo (file:///...), o player mostra "Erro 153".
   Por isso o site deve ser aberto pelo "Abrir dashboard.bat" (http://127.0.0.1:8765).
   O navegador guarda o LocalStorage separado por endereço, então os dados
   salvos no modo arquivo são levados pela URL (#importar=...) uma única vez. */

const LOCAL_URL = "http://127.0.0.1:8765/";

function showLocalServerBanner() {
  const bar = document.createElement("div");
  bar.className = "server-banner";
  bar.innerHTML = `
    <p>Os vídeos do YouTube não tocam com o site aberto como arquivo.
       Abra pelo atalho <strong>Abrir dashboard.bat</strong> (na pasta do projeto) e depois clique aqui:</p>
    <button type="button" class="btn btn--sm">Levar meus dados e abrir</button>`;
  bar.querySelector("button").addEventListener("click", () => {
    const raw = localStorage.getItem(STORAGE_KEY) || "";
    location.href = `${LOCAL_URL}index.html#importar=${encodeURIComponent(raw)}`;
  });
  document.body.prepend(bar);
}

// Chamado na abertura de cada página (app.js). Devolve true se recarregou.
function importDataFromHash() {
  if (!location.hash.startsWith("#importar=")) return false;
  const raw = decodeURIComponent(location.hash.slice("#importar=".length));
  history.replaceState(null, "", location.pathname); // tira os dados da barra de endereço
  if (!raw) return false;
  try {
    JSON.parse(raw); // confere se é válido antes de gravar
  } catch {
    alert("Não consegui ler os dados enviados. Nada foi alterado.");
    return false;
  }
  const current = loadData();
  const hasData = current.lessons.length || current.notes.length || current.sessions.length ||
    (current.answerLog || []).length;
  if (hasData && !confirm("Já existem dados aqui. Trocar pelos dados do modo arquivo?")) return false;
  localStorage.setItem(STORAGE_KEY, raw);
  location.reload();
  return true;
}

// Data local no formato AAAA-MM-DD (sem o problema de fuso do toISOString)
function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
