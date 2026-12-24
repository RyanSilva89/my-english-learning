/* =========================================================
   montar-frases.js — frases do treino Montar frases (só conteúdo)
   topic: categoria do "Meu ponto fraco" (ver pontos-fracos.js)
   O id nunca deve mudar: é por ele que o site lembra o que você errou.
   Escolha frases com UMA só ordem certa.
   ========================================================= */

const BUILD_ROUND_SIZE = 8;

const BUILD_THEMES = [
  {
    id: "pronomes", name: "🙋 Pronomes", topic: "estrutura",
    rule: "Antes do verbo: I, he, she, we, they. Depois: me, him, her, us, them.",
    items: [
      { id: "m-pronomes-1", en: "She called me.", pt: "Ela me ligou.", tip: "She faz a ação; me recebe." },
      { id: "m-pronomes-2", en: "I called her.", pt: "Eu liguei para ela.", tip: "Depois do verbo, she vira her." },
      { id: "m-pronomes-3", en: "I work with him.", pt: "Eu trabalho com ele.", tip: "Depois de with, he vira him." },
      { id: "m-pronomes-4", en: "They went with us.", pt: "Eles foram com a gente.", tip: "Depois de with, we vira us." },
      { id: "m-pronomes-5", en: "We help them every day.", pt: "Nós os ajudamos todos os dias.", tip: "Depois do verbo, they vira them. O tempo costuma ir no final." },
      { id: "m-pronomes-6", en: "He gave me his phone.", pt: "Ele me deu o celular dele.", tip: "me recebe. his = dele e vem antes do noun." },
      { id: "m-pronomes-7", en: "Can you help me?", pt: "Você pode me ajudar?", tip: "Em português o \"me\" vem antes; em inglês, depois do verbo." },
      { id: "m-pronomes-8", en: "She likes him.", pt: "Ela gosta dele.", tip: "like não usa preposição: likes him, nunca \"likes of him\"." }
    ]
  },
  {
    id: "tobe", name: "🔵 Verbo to be", topic: "estrutura",
    rule: "am, is, are = ser ou estar. Na pergunta, o verbo vai para a frente.",
    items: [
      { id: "m-tobe-1", en: "I am at home.", pt: "Eu estou em casa.", tip: "I usa sempre am." },
      { id: "m-tobe-2", en: "She is at work.", pt: "Ela está no trabalho.", tip: "he, she e it usam is." },
      { id: "m-tobe-3", en: "They are not here.", pt: "Eles não estão aqui.", tip: "Para negar, not vem depois do verbo." },
      { id: "m-tobe-4", en: "Are you busy?", pt: "Você está ocupado(a)?", tip: "Pergunta: o verbo vai para a frente do pronome." },
      { id: "m-tobe-5", en: "Is he your supervisor?", pt: "Ele é seu supervisor?", tip: "He is vira Is he na pergunta." },
      { id: "m-tobe-6", en: "The store is not open.", pt: "A loja não está aberta.", tip: "The store = it, então usa is." },
      { id: "m-tobe-7", en: "Where is my phone?", pt: "Onde está meu celular?", tip: "Where + is + quem ou o quê." },
      { id: "m-tobe-8", en: "This is not the same.", pt: "Isto não é igual.", tip: "Não esqueça o is e o the: is not the same." }
    ]
  },
  {
    id: "adjetivos", name: "🎨 Adjetivos", topic: "estrutura",
    rule: "Antes do noun ou depois do to be. Nunca ganham s.",
    items: [
      { id: "m-adjetivos-1", en: "I have a new phone.", pt: "Eu tenho um celular novo.", tip: "new vem antes de phone." },
      { id: "m-adjetivos-2", en: "He lives in a small house.", pt: "Ele mora em uma casa pequena.", tip: "a + adjetivo + noun." },
      { id: "m-adjetivos-3", en: "They are good friends.", pt: "Eles são bons amigos.", tip: "good não muda no plural; só friends ganha s." },
      { id: "m-adjetivos-4", en: "I need two black pens.", pt: "Preciso de duas canetas pretas.", tip: "black fica sem s: two black pens." },
      { id: "m-adjetivos-5", en: "It is a big red car.", pt: "É um carro vermelho grande.", tip: "Tamanho antes da cor: big red." },
      { id: "m-adjetivos-6", en: "This coffee is very hot.", pt: "Este café está muito quente.", tip: "Depois do to be. very vem antes do adjetivo." },
      { id: "m-adjetivos-7", en: "My old car is white.", pt: "Meu carro velho é branco.", tip: "Um antes do noun (old), outro depois do is (white)." },
      { id: "m-adjetivos-8", en: "Those boxes are heavy.", pt: "Aquelas caixas são pesadas.", tip: "heavy não ganha s, mesmo com boxes." }
    ]
  },
  {
    id: "comparacoes", name: "⚖️ Comparações", topic: "comparacoes",
    rule: "Curto: -er than. Longo: more ... than. Igual: the same as.",
    items: [
      { id: "m-comparacoes-1", en: "He is taller than me.", pt: "Ele é mais alto que eu.", tip: "tall → taller than. Nunca \"more tall\"." },
      { id: "m-comparacoes-2", en: "My phone is cheaper than yours.", pt: "Meu celular é mais barato que o seu.", tip: "cheap → cheaper than. yours = o seu." },
      { id: "m-comparacoes-3", en: "Today is colder than yesterday.", pt: "Hoje está mais frio que ontem.", tip: "cold → colder than." },
      { id: "m-comparacoes-4", en: "This book is better than that one.", pt: "Este livro é melhor que aquele.", tip: "good → better: é irregular." },
      { id: "m-comparacoes-5", en: "This car is more expensive than mine.", pt: "Este carro é mais caro que o meu.", tip: "Palavra longa usa more. mine = o meu." },
      { id: "m-comparacoes-6", en: "My phone is the same as yours.", pt: "Meu celular é igual ao seu.", tip: "the same as = igual a." },
      { id: "m-comparacoes-7", en: "She is as tall as him.", pt: "Ela é tão alta quanto ele.", tip: "as ... as = tão ... quanto." },
      { id: "m-comparacoes-8", en: "This is the best store here.", pt: "Esta é a melhor loja daqui.", tip: "good → better → the best." }
    ]
  }
];
