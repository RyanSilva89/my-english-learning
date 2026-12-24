/* =========================================================
   comum.js — funções usadas por mais de uma página
   ========================================================= */

/* ---------- Ouvir (voz do próprio navegador, funciona sem internet) ---------- */

function speak(text) {
  if (!("speechSynthesis" in window)) return alert("Este navegador não tem voz para ler em voz alta.");
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  const voice = speechSynthesis.getVoices().find((v) => v.lang.startsWith("en"));
  if (voice) u.voice = voice;
  u.rate = 0.9; // um pouco mais devagar
  speechSynthesis.speak(u);
}

function stopVoice() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}

/* ---------- Texto seguro ---------- */

// Texto digitado por você vai para a tela: escapar evita que vire código HTML
function escapeHtml(text) {
  return String(text ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
