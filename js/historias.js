/* =========================================================
   historias.js — textos das histórias (só conteúdo, sem tela)
   A ideia: ver a frase em uma situação ANTES de revisar no cartão.

   lines:     [quem fala, inglês, português, id do cartão (opcional)]
              "" em quem fala = narrador
   pitch:     tom da voz de cada pessoa (1 = normal)
   questions: answer é a posição da opção certa (começa em 0)
   build:     frases para montar; tip aparece depois de acertar
   ========================================================= */

const STORIES = [
  {
    id: "maquina-parou",
    listId: "fabrica",
    title: "The machine stopped",
    level: "A1",
    pitch: { "Ana": 1.2, "Mr. Sato": 0.7 },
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
  },
  {
    id: "primeiro-dia",
    listId: "fabrica",
    title: "A new day at work",
    level: "A1",
    pitch: { "Leo": 1.1, "Mrs. Mori": 1.3 },
    lines: [
      ["", "It is Leo's first day at the factory.", "É o primeiro dia do Leo na fábrica."],
      ["", "He is nervous, but he wants to learn.", "Ele está nervoso, mas quer aprender."],
      ["Leo", "Good morning! What should I do today?", "Bom dia! O que eu faço hoje?", "fabrica-1"],
      ["Mrs. Mori", "Good morning, Leo. First, wear your gloves and safety glasses.", "Bom dia, Leo. Primeiro, use luvas e óculos de proteção.", "fabrica-12"],
      ["", "Leo puts on the gloves and the glasses.", "Leo coloca as luvas e os óculos."],
      ["Leo", "Can you show me how to do it?", "Você pode me mostrar como faz?", "fabrica-2"],
      ["Mrs. Mori", "Of course. Take this part and put it in the blue box.", "Claro. Pegue esta peça e coloque na caixa azul."],
      ["Leo", "Sorry, could you say that again, slowly?", "Desculpe, pode repetir mais devagar?", "fabrica-4"],
      ["Mrs. Mori", "Take this part. Put it in the blue box.", "Pegue esta peça. Coloque na caixa azul."],
      ["Leo", "So I put this here, right?", "Então eu coloco isto aqui, certo?", "fabrica-3"],
      ["Mrs. Mori", "Yes, that's right! You learn fast.", "Sim, isso mesmo! Você aprende rápido."],
      ["Leo", "Thank you. What time is the break?", "Obrigado. Que horas é o intervalo?", "fabrica-18"],
      ["Mrs. Mori", "At ten o'clock. We have coffee together.", "Às dez horas. Nós tomamos café juntos."]
    ],
    questions: [
      {
        text: "What does Leo wear?",
        options: ["Gloves and safety glasses.", "A blue shirt.", "A black hat."],
        answer: 0,
        why: "A Sra. Mori diz: \"wear your gloves and safety glasses\"."
      },
      {
        text: "Where does Leo put the part?",
        options: ["On the table.", "In his bag.", "In the blue box."],
        answer: 2,
        why: "\"Put it in the blue box.\" O it é a peça, para não repetir a palavra."
      }
    ],
    build: [
      { en: "What should I do today?", pt: "O que eu faço hoje?", tip: "Ordem da pergunta: What + should + I + do." },
      { en: "Can you show me how to do it?", pt: "Você pode me mostrar como faz?", tip: "show me: o me vem depois do verbo, porque recebe a ação." },
      { en: "Put it in the blue box.", pt: "Coloque na caixa azul.", tip: "blue (adjetivo) vem antes de box (noun)." },
      { en: "What time is the break?", pt: "Que horas é o intervalo?", tip: "Na pergunta com to be, is vem antes de the break." }
    ]
  },
  {
    id: "estou-doente",
    listId: "fabrica",
    title: "I'm sick today",
    level: "A1",
    pitch: { "Rosa": 1.2, "Mr. Sato": 0.7 },
    lines: [
      ["", "Rosa wakes up at six o'clock. She doesn't feel well.", "Rosa acorda às seis horas. Ela não se sente bem."],
      ["", "She calls Mr. Sato, her supervisor.", "Ela liga para o Sr. Sato, o supervisor dela."],
      ["Rosa", "Good morning, Mr. Sato. I'll be late today.", "Bom dia, Sr. Sato. Vou chegar atrasada hoje.", "fabrica-15"],
      ["Mr. Sato", "OK, Rosa. Are you all right?", "Certo, Rosa. Você está bem?"],
      ["Rosa", "I have a headache, but I can work.", "Estou com dor de cabeça, mas consigo trabalhar."],
      ["", "At work, Rosa feels worse. She talks to Mr. Sato again.", "No trabalho, Rosa se sente pior. Ela fala com o Sr. Sato de novo."],
      ["Rosa", "Is there overtime today?", "Tem hora extra hoje?", "fabrica-17"],
      ["Mr. Sato", "Yes, but not for you. Go home and rest.", "Sim, mas não para você. Vá para casa e descanse."],
      ["Rosa", "Thank you. I can't come tomorrow. I'm sick.", "Obrigada. Não posso vir amanhã. Estou doente.", "fabrica-16"],
      ["Mr. Sato", "No problem. See a doctor, please.", "Sem problema. Vá ao médico, por favor."],
      ["", "Two days later, Rosa feels much better.", "Dois dias depois, Rosa se sente muito melhor."],
      ["Rosa", "Mr. Sato, can I take a day off next week?", "Sr. Sato, posso tirar uma folga na semana que vem?", "fabrica-19"],
      ["Mr. Sato", "Again? Are you still sick?", "De novo? Você ainda está doente?"],
      ["Rosa", "No, it's my birthday!", "Não, é meu aniversário!"]
    ],
    questions: [
      {
        text: "Why does Rosa go home?",
        options: ["There is no work.", "She is sick.", "It is her birthday."],
        answer: 1,
        why: "Ela diz \"I'm sick\", e o Sr. Sato responde \"Go home and rest\"."
      },
      {
        text: "At the end, why does Rosa want a day off?",
        options: ["She has a headache.", "She is late.", "It is her birthday."],
        answer: 2,
        why: "No final ela explica: \"it's my birthday!\""
      }
    ],
    build: [
      { en: "I can't come tomorrow.", pt: "Não posso vir amanhã.", tip: "can't = cannot. Depois dele, o verbo fica simples: come." },
      { en: "Is there overtime today?", pt: "Tem hora extra hoje?", tip: "There is vira pergunta trocando a ordem: Is there...?" },
      { en: "Can I take a day off?", pt: "Posso tirar uma folga?", tip: "take a day off = tirar uma folga." },
      { en: "She feels better than yesterday.", pt: "Ela se sente melhor do que ontem.", tip: "better than = melhor do que. Nunca \"more better\"." }
    ]
  },
  {
    id: "prefeitura",
    listId: "tramites",
    title: "At the city hall",
    level: "A1",
    pitch: { "Paulo": 0.9, "Clerk": 1.1, "Woman": 1.3 },
    lines: [
      ["", "Paulo moved to a new apartment last week.", "Paulo se mudou para um apartamento novo na semana passada."],
      ["", "Today, he goes to the city hall. It is very big.", "Hoje ele vai à prefeitura. Ela é muito grande."],
      ["Paulo", "Excuse me, do you speak English?", "Com licença, você fala inglês?", "tramites-1"],
      ["Clerk", "Yes, a little. How can I help you?", "Sim, um pouco. Como posso ajudar?"],
      ["Paulo", "I moved. I need to change my address.", "Eu me mudei. Preciso mudar meu endereço.", "tramites-13"],
      ["Clerk", "OK. Go to window number three.", "Certo. Vá ao guichê número três."],
      ["", "He waits for ten minutes. Then, a woman calls his number.", "Ele espera dez minutos. Então, uma mulher chama o número dele."],
      ["Paulo", "Hello. What documents do I need?", "Olá. Quais documentos eu preciso?", "tramites-3"],
      ["Woman", "Your residence card, please.", "Seu cartão de residência, por favor.", "tramites-23"],
      ["Paulo", "Here it is. Do I need to fill out this form?", "Aqui está. Preciso preencher este formulário?", "tramites-17"],
      ["Woman", "Yes. Write your new address here.", "Sim. Escreva seu endereço novo aqui."],
      ["Paulo", "OK. Where do I sign?", "Certo. Onde eu assino?", "tramites-18"],
      ["Woman", "Right here. Thank you!", "Bem aqui. Obrigada!"],
      ["Paulo", "How long will it take?", "Quanto tempo vai demorar?", "tramites-7"],
      ["Woman", "About five minutes. Welcome to our city!", "Uns cinco minutos. Bem-vindo à nossa cidade!"]
    ],
    questions: [
      {
        text: "Why is Paulo at the city hall?",
        options: ["To change his address.", "To open a bank account.", "To take a test."],
        answer: 0,
        why: "Ele diz: \"I moved. I need to change my address.\""
      },
      {
        text: "What document does Paulo need?",
        options: ["His passport.", "His driver's license.", "His residence card."],
        answer: 2,
        why: "A mulher pede: \"Your residence card, please.\""
      }
    ],
    build: [
      { en: "I need to change my address.", pt: "Preciso mudar meu endereço.", tip: "need to + verbo = precisar fazer algo." },
      { en: "What documents do I need?", pt: "Quais documentos eu preciso?", tip: "Na pergunta, do vem antes de I: What ... do I need?" },
      { en: "Where do I sign?", pt: "Onde eu assino?", tip: "Mesma ordem: Where + do + I + verbo." },
      { en: "How long will it take?", pt: "Quanto tempo vai demorar?", tip: "will indica futuro. Na pergunta, vem antes de it." }
    ]
  },
  {
    id: "jantar-em-casa",
    listId: "dia",
    title: "Pancakes for dinner",
    level: "A1",
    pitch: { "Tom": 0.8, "Bia": 1.3, "Clerk": 1 },
    lines: [
      ["", "It is Saturday evening. Bia and Tom are at home.", "É sábado à noite. Bia e Tom estão em casa."],
      ["Tom", "What do you want to eat?", "O que você quer comer?", "dia-12"],
      ["Bia", "Pancakes! But we don't have any milk.", "Panquecas! Mas não temos leite.", "dia-5"],
      ["Tom", "No problem. I'm going to the store.", "Sem problema. Estou indo ao mercado.", "dia-3"],
      ["Bia", "Take the umbrella. It's raining.", "Leve o guarda-chuva. Está chovendo.", "dia-17"],
      ["", "At the store, Tom finds a very small bottle of milk.", "No mercado, Tom encontra uma garrafa de leite muito pequena."],
      ["Tom", "Excuse me. Do you have a bigger one?", "Com licença. Você tem uma maior?", "dia-8"],
      ["Clerk", "Yes, here it is.", "Sim, aqui está."],
      ["Tom", "Thank you. How much is this?", "Obrigado. Quanto custa isto?", "dia-6"],
      ["Clerk", "Two hundred yen.", "Duzentos ienes."],
      ["Tom", "Can I pay by card?", "Posso pagar com cartão?", "dia-10"],
      ["Clerk", "Of course.", "Claro."],
      ["", "Tom calls Bia.", "Tom liga para a Bia."],
      ["Tom", "I have the milk! I'm on my way.", "Estou com o leite! Estou a caminho.", "dia-14"],
      ["Bia", "Good! I'm very hungry.", "Que bom! Estou com muita fome."]
    ],
    questions: [
      {
        text: "What does Tom buy?",
        options: ["Bread.", "Milk.", "An umbrella."],
        answer: 1,
        why: "Eles não têm leite: \"we don't have any milk\"."
      },
      {
        text: "Why does Tom ask for a bigger one?",
        options: ["The bottle is very small.", "The milk is old.", "He is hungry."],
        answer: 0,
        why: "small = pequena, bigger = maior. É uma comparação!"
      }
    ],
    build: [
      { en: "What do you want to eat?", pt: "O que você quer comer?", tip: "want to + verbo = querer fazer algo." },
      { en: "We don't have any milk.", pt: "Não temos leite.", tip: "Negativa: don't antes do verbo. any = nenhum." },
      { en: "Do you have a bigger one?", pt: "Você tem uma maior?", tip: "bigger = maior. one evita repetir \"bottle\"." },
      { en: "How much is this?", pt: "Quanto custa isto?", tip: "How much pergunta o preço." }
    ]
  },
  {
    id: "botao-quebrado",
    listId: "dev",
    title: "The button doesn't work",
    level: "A1",
    pitch: { "Nina": 1.2, "Alex": 0.8 },
    lines: [
      ["", "Nina is a junior developer. Today, she has a problem.", "Nina é desenvolvedora júnior. Hoje ela tem um problema."],
      ["Nina", "Alex, the button doesn't work.", "Alex, o botão não funciona.", "dev-1"],
      ["Alex", "Let me check. Can you open the page?", "Deixe-me verificar. Você pode abrir a página?", "dev-16"],
      ["", "Nina clicks the button. Nothing happens.", "Nina clica no botão. Nada acontece."],
      ["Nina", "Look. What does this error mean?", "Olhe. O que este erro significa?", "dev-15"],
      ["Alex", "It means the file is missing.", "Significa que o arquivo está faltando.", "dev-14"],
      ["Nina", "Oh! The name of the file is wrong.", "Ah! O nome do arquivo está errado."],
      ["", "She changes the name and saves the file.", "Ela muda o nome e salva o arquivo."],
      ["Alex", "Now, try to refresh the page.", "Agora, tente recarregar a página.", "dev-7"],
      ["Nina", "It works! I fixed the bug.", "Funciona! Corrigi o bug.", "dev-3"],
      ["Alex", "Great job, Nina!", "Ótimo trabalho, Nina!"],
      ["Nina", "Thank you. Can you review my code?", "Obrigada. Você pode revisar meu código?", "dev-4"],
      ["Alex", "Sure. Wow, your code is cleaner than mine!", "Claro. Uau, seu código é mais limpo que o meu!"]
    ],
    questions: [
      {
        text: "Why doesn't the button work?",
        options: ["The page is slow.", "The computer is old.", "The name of the file is wrong."],
        answer: 2,
        why: "Nina descobre: \"The name of the file is wrong.\" Por isso o arquivo não é encontrado."
      },
      {
        text: "\"Can you review my code?\" Nina wants Alex to:",
        options: ["look at her code.", "write her code.", "delete her code."],
        answer: 0,
        why: "review = revisar. Ela pede para ele olhar o código dela."
      }
    ],
    build: [
      { en: "The button doesn't work.", pt: "O botão não funciona.", tip: "he, she, it (e the button) usam doesn't. Depois dele, work fica sem s." },
      { en: "What does this error mean?", pt: "O que este erro significa?", tip: "Na pergunta, does vem antes de this error, e mean fica sem s." },
      { en: "Can you review my code?", pt: "Você pode revisar meu código?", tip: "Can + you + verbo simples." },
      { en: "Your code is cleaner than mine.", pt: "Seu código é mais limpo que o meu.", tip: "clean → cleaner than. mine = o meu." }
    ]
  }
];
