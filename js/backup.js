/* =========================================================
   backup.js — levar os dados de um aparelho para outro
   O LocalStorage fica preso a um navegador e a um endereço.
   "Baixar" salva tudo em um arquivo; "Carregar" lê esse arquivo
   em outro lugar (site online, celular, outro PC).
   ========================================================= */

const BACKUP_LISTS = ["lessons", "sessions", "notes", "vocabulary", "levelTests", "answerLog"];

function downloadBackup() {
  const json = JSON.stringify(loadData(), null, 2);
  const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `my-english-learning-${toISODate(new Date())}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Devolve os dados do arquivo, ou null se não for um backup deste site.
function parseBackup(text) {
  try {
    const data = JSON.parse(text);
    if (!data || !Array.isArray(data.lessons) || !Array.isArray(data.sessions)) return null;
    const valid = BACKUP_LISTS.every((key) => data[key] === undefined || Array.isArray(data[key]));
    return valid ? data : null;
  } catch {
    return null;
  }
}

function hasStudyData(data) {
  return BACKUP_LISTS.some((key) => (data[key] || []).length > 0);
}

async function loadBackup(file, message) {
  const data = parseBackup(await file.text());
  if (!data) {
    message.textContent = "Este arquivo não é um backup do site. Nada foi alterado.";
    return;
  }
  if (hasStudyData(loadData()) &&
      !confirm("Já existem dados neste aparelho. Eles serão TROCADOS pelos do arquivo. Continuar?")) return;
  saveData(data);
  location.reload();
}

function initBackup() {
  const input = document.getElementById("backup-file");
  const message = document.getElementById("backup-message");
  document.getElementById("backup-download").addEventListener("click", downloadBackup);
  document.getElementById("backup-load").addEventListener("click", () => input.click());
  input.addEventListener("change", async () => {
    if (input.files[0]) await loadBackup(input.files[0], message);
    input.value = ""; // permite escolher o mesmo arquivo de novo
  });
}
