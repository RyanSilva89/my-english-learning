/* =========================================================
   gerador.js — "Gerador de exercícios" (Nível 1, sem IA)
   A partir de um texto em inglês, gera por REGRAS:
   - lista de vocabulário
   - complete as lacunas (cloze)
   - perguntas de compreensão
   - desafio de escrita
   Tudo no navegador, offline. Nada é enviado para fora.
   ========================================================= */

// Palavras comuns que NÃO viram vocabulário nem lacuna.
const STOPWORDS = new Set((
  "a an the and or but if of to in on at for with as by from up out is are was were " +
  "be been being am do does did have has had i you he she it we they me him her us them " +
  "my your his its our their this that these those there here what which who whom when " +
  "where why how not no yes so than then too very can could will would shall should may " +
  "might must just don now also into over under after before about because while more most " +
  "some any all each every other such only own same down off again once new get got go goes " +
  "one two three like well make made want need know think see say said come came take " +
  "them they're it's i'm you're we're he's she's that's " +
  "many much things thing really maybe something someone anything everything " +
  "people lot lots kind sort able going being even still back around"
).split(" "));

// Quebra o texto em palavras "limpas" (mantém apóstrofo interno: don't, it's).
function tokenize(text) {
  return (text.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || []);
}

// É uma palavra "de conteúdo" (candidata a vocabulário/lacuna)?
function isContentWord(word) {
  return word.length >= 4 && !STOPWORDS.has(word);
}

// Divide em frases (simples: por . ! ? e quebras de linha).
function splitSentences(text) {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.split(" ").length >= 3);
}

/* ---------- Geradores ---------- */

// Vocabulário: palavras de conteúdo mais frequentes (e mais longas), com um exemplo.
function buildVocabulary(text, sentences, max = 12) {
  const freq = new Map();
  tokenize(text).forEach((w) => {
    if (isContentWord(w)) freq.set(w, (freq.get(w) || 0) + 1);
  });

  const ranked = [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)
    .slice(0, max)
    .map(([word, count]) => {
      const example = sentences.find((s) =>
        new RegExp(`\\b${word}\\b`, "i").test(s)
      );
      return { word, count, example: example || "" };
    });

  return ranked;
}

// Cloze: escolhe frases e apaga a palavra de conteúdo mais longa de cada uma.
function buildCloze(sentences, max = 6) {
  const items = [];
  for (const sentence of sentences) {
    if (items.length >= max) break;
    const words = sentence.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || [];
    // candidata = palavra de conteúdo mais longa da frase
    const candidate = words
      .filter((w) => isContentWord(w.toLowerCase()))
      .sort((a, b) => b.length - a.length)[0];
    if (!candidate) continue;
    // apaga só a 1ª ocorrência da candidata
    const blanked = sentence.replace(
      new RegExp(`\\b${candidate}\\b`),
      "_____"
    );
    if (blanked === sentence) continue;
    items.push({ sentence: blanked, answer: candidate });
  }
  return items;
}

// Perguntas de compreensão: modelos fixos, úteis para qualquer texto.
const COMPREHENSION = [
  "What is the main idea of the text? (Responda em 1 frase em inglês.)",
  "Encontre 3 palavras novas no texto e escreva o que elas significam.",
  "Resuma o texto em 2 frases em inglês, com suas próprias palavras.",
  "Escolha a frase mais importante do texto e explique por quê (em inglês).",
  "Escreva 2 perguntas em inglês que você faria sobre esse texto."
];

/* ---------- Desenho ---------- */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function renderVocabulary(vocab) {
  const list = document.querySelector("#gen-vocab");
  list.innerHTML = "";
  vocab.forEach((v) => {
    const li = el("li", "gen-vocab__item");
    li.appendChild(el("span", "gen-vocab__word", v.word));
    if (v.example) li.appendChild(el("span", "gen-vocab__ex", v.example));
    list.appendChild(li);
  });
}

function renderCloze(cloze) {
  const form = document.querySelector("#gen-cloze");
  form.innerHTML = "";
  cloze.forEach((item, i) => {
    const row = el("div", "gen-cloze__row");
    const parts = item.sentence.split("_____");
    row.append(document.createTextNode(parts[0]));
    const input = el("input", "gen-cloze__input");
    input.type = "text";
    input.dataset.answer = item.answer.toLowerCase();
    input.setAttribute("aria-label", `Lacuna ${i + 1}`);
    row.appendChild(input);
    row.append(document.createTextNode(parts[1] || ""));
    form.appendChild(row);
  });
}

function checkCloze() {
  const inputs = document.querySelectorAll(".gen-cloze__input");
  let ok = 0;
  inputs.forEach((inp) => {
    const correct = inp.value.trim().toLowerCase() === inp.dataset.answer;
    inp.classList.toggle("is-correct", correct);
    inp.classList.toggle("is-wrong", !correct && inp.value.trim() !== "");
    if (correct) ok++;
  });
  const result = document.querySelector("#gen-cloze-result");
  result.hidden = false;
  result.textContent = `Você acertou ${ok} de ${inputs.length}.`;
}

function revealCloze() {
  document.querySelectorAll(".gen-cloze__input").forEach((inp) => {
    inp.value = inp.dataset.answer;
    inp.classList.add("is-correct");
    inp.classList.remove("is-wrong");
  });
}

function renderComprehension() {
  const list = document.querySelector("#gen-questions");
  list.innerHTML = "";
  COMPREHENSION.forEach((q) => list.appendChild(el("li", "gen-question", q)));
}

function renderWritingPrompt() {
  document.querySelector("#gen-writing").textContent =
    "Escreva um parágrafo em inglês resumindo o texto e dizendo o que você aprendeu com ele.";
}

/* ---------- Fluxo ---------- */

function generate(text) {
  const clean = text.trim();
  const warn = document.querySelector("#gen-warning");
  const results = document.querySelector("#gen-results");

  if (clean.split(/\s+/).length < 20) {
    warn.hidden = false;
    results.hidden = true;
    return;
  }
  warn.hidden = true;

  const sentences = splitSentences(clean);
  renderVocabulary(buildVocabulary(clean, sentences));
  renderCloze(buildCloze(sentences));
  renderComprehension();
  renderWritingPrompt();

  document.querySelector("#gen-cloze-result").hidden = true;
  results.hidden = false;
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

const GEN_KEY = "mel-gen-text"; // lembra o último texto (comodidade)

// Lê o texto de um PDF usando a pdf.js (carregada no gerador.html).
async function extractPdfText(file) {
  if (typeof pdfjsLib === "undefined") {
    throw new Error(
      "A leitura de PDF não carregou (precisa de internet). Você pode colar o texto manualmente."
    );
  }
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

  const buffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  let text = "";
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    text += content.items.map((item) => item.str).join(" ") + "\n";
  }
  return text.trim();
}

function initGeneratorPage() {
  const textarea = document.querySelector("#gen-input");
  const status = document.querySelector("#gen-file-status");
  const saved = localStorage.getItem(GEN_KEY);
  if (saved) textarea.value = saved;

  const setStatus = (msg, isError = false) => {
    status.hidden = !msg;
    status.textContent = msg || "";
    status.style.color = isError ? "#EF4444" : "";
  };

  document.querySelector("#gen-form").addEventListener("submit", (event) => {
    event.preventDefault();
    localStorage.setItem(GEN_KEY, textarea.value);
    generate(textarea.value);
  });

  // Upload de .txt ou .pdf → coloca o conteúdo no textarea
  document.querySelector("#gen-file").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);

    if (isPdf) {
      setStatus("Lendo o PDF…");
      try {
        const text = await extractPdfText(file);
        textarea.value = text;
        setStatus(
          text ? `PDF lido: ${text.split(/\s+/).length} palavras.` : "O PDF não tem texto selecionável (pode ser imagem escaneada)."
        );
        textarea.focus();
      } catch (err) {
        setStatus(err.message, true);
      }
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        textarea.value = reader.result;
        setStatus("Arquivo .txt carregado.");
        textarea.focus();
      };
      reader.readAsText(file);
    }
    event.target.value = ""; // permite reenviar o mesmo arquivo
  });

  document.querySelector("#gen-cloze-check").addEventListener("click", checkCloze);
  document.querySelector("#gen-cloze-reveal").addEventListener("click", revealCloze);
}
