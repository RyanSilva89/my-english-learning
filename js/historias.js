/* =========================================================
   historias.js — textos das histórias (só conteúdo, sem tela)
   A ideia: ver a frase em uma situação ANTES de revisar no cartão.

   lines:     [quem fala, inglês, português, id do cartão (opcional)]
              "" em quem fala = narrador
   questions: answer é a posição da opção certa (começa em 0)
   build:     frases para montar; tip aparece depois de acertar
   ========================================================= */

const STORIES = [
  {
    id: "maquina-parou",
    listId: "fabrica",
    title: "The machine stopped",
    level: "A1",
    lines: [
      ["", "Ana works at a factory in Japan. Mr. Sato is her supervisor.", "Ana trabalha em uma fábrica no Japão. O Sr. Sato é o supervisor dela."],
      ["", "Ana is working. Suddenly, there is a loud noise.", "Ana está trabalhando. De repente, há um barulho alto."],
      ["Ana", "Mr. Sato! The machine stopped.", "Sr. Sato! A máquina parou.", "fabrica-6"],
      ["Mr. Sato", "Be careful! Don't touch it.", "Cuidado! Não toque nela.", "fabrica-11"],
      ["Ana", "Should I stop the line?", "Devo parar a linha?", "fabrica-10"],
      ["Mr. Sato", "Yes, please.", "Sim, por favor."],
      ["", "He opens the machine and looks inside.", "Ele abre a máquina e olha dentro."],
      ["Mr. Sato", "Look. There's a defect in this part. I need a new one.", "Olhe. Tem um defeito nesta peça. Preciso de uma nova.", "fabrica-8"],
      ["Ana", "OK. But we're running out of parts.", "Certo. Mas as peças estão acabando.", "fabrica-9"],
      ["", "She gives him the last part. The machine works again!", "Ela dá a última peça para ele. A máquina funciona de novo!"],
      ["", "Then, Ana cleans her table.", "Depois, Ana limpa a mesa dela."],
      ["Ana", "I finished this. What's next?", "Terminei isto. O que faço agora?", "fabrica-5"],
      ["Mr. Sato", "Now, take a break. Good job, Ana!", "Agora, faça um intervalo. Bom trabalho, Ana!"]
    ],
    questions: [
      {
        text: "Why did the machine stop?",
        options: ["It was break time.", "There was a defect in a part.", "Ana cleaned the machine."],
        answer: 1,
        why: "O Sr. Sato olha dentro da máquina e diz: \"There's a defect in this part.\""
      },
      {
        text: "\"We're running out of parts\" means:",
        options: ["The parts are almost finished.", "The parts are running fast.", "There are many parts."],
        answer: 0,
        why: "\"Run out of\" não tem a ver com correr: significa que algo está acabando. Por isso Ana dá a última peça."
      }
    ],
    build: [
      { en: "Should I stop the line?", pt: "Devo parar a linha?", tip: "Na pergunta, should vem antes de I: Should I...?" },
      { en: "There's a defect in this part.", pt: "Tem um defeito nesta peça.", tip: "There's = There is. É o nosso \"tem\" ou \"há\"." },
      { en: "We're running out of parts.", pt: "As peças estão acabando.", tip: "We're = We are. Em inglês dizemos \"nós estamos ficando sem peças\"." },
      { en: "She gives him the last part.", pt: "Ela dá a última peça para ele.", tip: "She vem antes do verbo e him depois. E last (adjetivo) vem antes de part (noun)." }
    ]
  }
];
