/* =========================================================
   correcao.js — compara a frase que você escreveu com a certa
   Não é inteligência artificial: compara palavra por palavra com a
   frase do cartão. Por isso a tela avisa que pode haver outro jeito certo.
   ========================================================= */

/* ---------- 1. Preparar as palavras ---------- */

// I'm = I am, don't = do not... assim as duas formas contam como certas
const SHORT_FORMS = [
  [/^(do|does|did|is|are|ca|wo)nt$/, "$1n't"], [/^im$/, "i'm"], [/^its$/, "it's"], // esqueceu só o apóstrofo
  [/^can't$/, "can not"], [/^cannot$/, "can not"], [/^won't$/, "will not"],
  [/^(\w+)n't$/, "$1 not"], [/^(\w+)'m$/, "$1 am"], [/^(\w+)'re$/, "$1 are"],
  [/^(\w+)'ll$/, "$1 will"], [/^(\w+)'d$/, "$1 would"], [/^(\w+)'ve$/, "$1 have"],
  [/^(it|he|she|that|there|what|where|who|let)'s$/, (all, w) => (w === "let" ? "let us" : `${w} is`)]
];

function plainWords(word) {
  let w = word.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9'-]/g, "");
  SHORT_FORMS.forEach(([from, to]) => { w = w.replace(from, to); });
  return w.split(" ").filter(Boolean);
}

// "I'm sick." vira [{ w: "i", at: 0 }, { w: "am", at: 0 }, { w: "sick", at: 1 }]
// at = posição da palavra como foi escrita, para poder marcar na tela
function splitSentence(text) {
  const shown = text.trim().split(/\s+/).filter((w) => plainWords(w).length);
  return { shown, plain: shown.flatMap((word, at) => plainWords(word).map((w) => ({ w, at }))) };
}

/* ---------- 2. Comparar ---------- */

// Maior sequência de palavras em comum, na mesma ordem (LCS)
function commonWords(a, b) {
  const size = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let k = b.length - 1; k >= 0; k--)
      size[i][k] = a[i].w === b[k].w ? size[i + 1][k + 1] + 1 : Math.max(size[i + 1][k], size[i][k + 1]);
  const inA = new Set(), inB = new Set();
  let i = 0, k = 0;
  while (i < a.length && k < b.length) {
    if (a[i].w === b[k].w) { inA.add(i++); inB.add(k++); }
    else if (size[i + 1][k] >= size[i][k + 1]) i++; else k++;
  }
  return { inA, inB };
}

function compareSentences(mine, right) {
  // "shift / night shift": vale a opção mais parecida com a sua
  const options = right.split(" / ").map((option) => {
    const a = splitSentence(mine), b = splitSentence(option);
    const { inA, inB } = commonWords(a.plain, b.plain);
    return { a, b, inA, inB, errors: a.plain.length + b.plain.length - 2 * inA.size };
  });
  const { a, b, inA, inB, errors } = options.sort((x, y) => x.errors - y.errors)[0];
  const extra = a.plain.filter((_, i) => !inA.has(i)).map((p) => p.w);
  const missing = b.plain.filter((_, i) => !inB.has(i)).map((p) => p.w);
  const mark = (side, found) => side.shown.map((word, at) =>
    ({ word, ok: side.plain.every((p, i) => p.at !== at || found.has(i)) }));
  return { correct: errors === 0, mine: mark(a, inA), right: mark(b, inB), extra, missing, hint: explain(extra, missing) };
}

/* ---------- 3. Explicar o erro mais comum ---------- */

function explain(extra, missing) {
  if (!extra.length && !missing.length) return "";
  const has = (words, list) => words.find((w) => list.includes(w));
  const same = [...extra].sort().join(" ") === [...missing].sort().join(" ");
  if (same) return "As palavras estão certas. O que muda é a ordem.";
  const be = has(missing, ["am", "is", "are"]);
  if (be && has(extra, ["am", "is", "are"])) return `O verbo to be aqui é ${be}: I am, he/she/it is, we/you/they are.`;
  if (extra.length === 1 && missing.length === 1) return `No lugar de "${extra[0]}", use "${missing[0]}".`;
  if (be) return `Faltou o verbo to be (${be}). Em inglês ele não pode sumir.`;
  const aux = has(missing, ["do", "does"]);
  if (aux && !has(extra, ["do", "does"])) return `Faltou o ${aux}, que ajuda a fazer pergunta ou negação.`;
  const article = has(missing, ["a", "an", "the"]);
  if (article && missing.length === 1) return `Faltou o "${article}" antes do substantivo.`;
  if (!extra.length) return `Faltou: ${missing.join(", ")}.`;
  if (!missing.length) return `Sobrou: ${extra.join(", ")}.`;
  return "";
}

/* ---------- 4. Mostrar na tela ---------- */

function markedWords(words, okClass, badClass) {
  return words.map(({ word, ok }) => `<span class="${ok ? okClass : badClass}">${escapeHtml(word)}</span>`).join(" ");
}

function correctionHtml(mine, right, tip) {
  const c = compareSentences(mine, right);
  return `
    <div class="fix">
      <p class="fix__label">Você escreveu</p>
      <p class="fix__text" lang="en">${markedWords(c.mine, "", "fix__bad")}</p>
      <p class="fix__label">O certo do cartão</p>
      <p class="fix__text" lang="en">${markedWords(c.right, "", "fix__good")}</p>
      ${c.hint ? `<p class="fix__hint"><strong>O que mudou:</strong> ${escapeHtml(c.hint)}</p>` : ""}
      ${tip ? `<p class="fix__hint">💡 ${escapeHtml(tip)}</p>` : ""}
    </div>`;
}
