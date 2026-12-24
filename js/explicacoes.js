/* =========================================================
   explicacoes.js — "Aprenda primeiro": resumo de cada categoria
   Aparece antes do treino (ver treino.js) para você entender a regra
   antes de responder. Cada item tem:
     regra    → a explicação em poucas linhas
     exemplos → [inglês, tradução]
     erro     → o erro mais comum de quem fala português
     trilha   → a trilha de "Minhas aulas" ligada a esse assunto
   ========================================================= */

const TOPIC_LESSONS = {
  vocab: {
    trilha: "Vocabulary",
    regra: [
      "Aprenda palavras em grupos (casa, trabalho, viagem) e sempre dentro de uma frase, não soltas.",
      "Preste atenção nas combinações fixas: em inglês se diz \"do a favor\", \"make a mistake\", \"take a break\".",
      "Adjetivos com -ed falam de como a pessoa se sente; com -ing, da coisa que causa o sentimento."
    ],
    exemplos: [
      ["I'm bored. This film is boring.", "Estou entediado. Este filme é chato."],
      ["Can you do me a favor?", "Você pode me fazer um favor?"],
      ["I made a mistake.", "Eu cometi um erro."]
    ],
    erro: "Traduzir palavra por palavra: \"make a favor\" e \"I'm boring\" (= eu sou chato) estão errados."
  },

  estrutura: {
    trilha: "Grammar",
    regra: [
      "Ordem básica: sujeito + verbo + complemento. O sujeito quase nunca some: \"It is raining\", e não \"Is raining\".",
      "Perguntas e negativas no presente e no passado usam do/does/did: Do you work? She doesn't work. Did you go?",
      "Depois de do/does/did o verbo volta para a forma básica: She doesn't LIKE (sem -s). Did you GO (não went).",
      "Adjetivo vem antes do substantivo: a big car (não \"a car big\")."
    ],
    exemplos: [
      ["Where do you live?", "Onde você mora?"],
      ["She doesn't like coffee.", "Ela não gosta de café."],
      ["Can you tell me where the station is?", "Pode me dizer onde fica a estação?"]
    ],
    erro: "Montar a pergunta só com a entonação, como em português: \"You like pizza?\" em vez de \"Do you like pizza?\"."
  },

  tempos: {
    trilha: "Grammar",
    regra: [
      "Simple present: rotina e fatos. I work / she works.",
      "Present continuous: algo acontecendo agora. I am working.",
      "Simple past: passado terminado, com quando (yesterday, last year, in 2020). I worked / I went.",
      "Present perfect: experiência de vida ou algo que começou no passado e continua (since, for, ever, already). I have lived here since 2020."
    ],
    exemplos: [
      ["I went to Paris last year.", "Eu fui a Paris no ano passado."],
      ["I have been to Paris twice.", "Eu já fui a Paris duas vezes."],
      ["I have worked here for five years.", "Eu trabalho aqui há cinco anos."]
    ],
    erro: "Usar o presente para \"há X anos\": \"I work here for five years\" está errado; o certo é \"I have worked\"."
  },

  condicionais: {
    trilha: "Grammar",
    regra: [
      "Possível no futuro: If + presente, will + verbo. If it rains, I will stay home.",
      "Imaginário (agora): If + passado, would + verbo. If I had money, I would travel.",
      "Passado que não aconteceu: If + had + particípio, would have + particípio. If I had studied, I would have passed.",
      "Depois do if NÃO se usa will: \"If it will rain\" está errado."
    ],
    exemplos: [
      ["If you study, you will pass.", "Se você estudar, vai passar."],
      ["If I were you, I would go.", "Se eu fosse você, eu iria."],
      ["If I had known, I would have helped.", "Se eu soubesse, teria ajudado."]
    ],
    erro: "Copiar o futuro do subjuntivo do português (\"se você estudar\") e colocar will depois do if."
  },

  preposicoes: {
    trilha: "Grammar",
    regra: [
      "Tempo: AT para horas (at 7), ON para dias e datas (on Monday), IN para meses, anos e partes do dia (in May, in the morning).",
      "FOR + quanto tempo (for two years); SINCE + desde quando (since 2020).",
      "Muitos verbos e adjetivos têm preposição fixa: depend ON, interested IN, good AT, arrive AT/IN. Decore junto com a palavra."
    ],
    exemplos: [
      ["The meeting is on Monday at 9.", "A reunião é na segunda às 9."],
      ["I've lived here for two years.", "Moro aqui há dois anos."],
      ["It depends on the weather.", "Depende do tempo."]
    ],
    erro: "Traduzir a preposição do português: \"depend of\", \"arrive to\", \"in Monday\"."
  },

  phrasal: {
    trilha: "Vocabulary",
    regra: [
      "Phrasal verb = verbo + partícula (up, off, out, on...). Juntos ganham um significado novo.",
      "Não tente adivinhar pelas partes: \"put off\" não é \"colocar fora\", é ADIAR.",
      "Aprenda cada um com uma frase de exemplo e revise com frequência."
    ],
    exemplos: [
      ["I get up at 7.", "Eu levanto às 7."],
      ["They called off the meeting.", "Eles cancelaram a reunião."],
      ["I ran out of milk.", "Acabou o meu leite."]
    ],
    erro: "Traduzir a partícula ao pé da letra e confundir pares parecidos: look for (procurar) x look after (cuidar)."
  },

  comparacoes: {
    trilha: "Grammar",
    regra: [
      "Adjetivo curto: + -er / the + -est. tall → taller → the tallest.",
      "Adjetivo longo: more / the most. interesting → more interesting → the most interesting.",
      "Irregulares: good → better → the best; bad → worse → the worst.",
      "Para comparar use THAN (taller than); para igualdade, as ... as (as fast as)."
    ],
    exemplos: [
      ["She is taller than me.", "Ela é mais alta do que eu."],
      ["This is the best day of my life.", "Este é o melhor dia da minha vida."],
      ["My car is not as fast as yours.", "Meu carro não é tão rápido quanto o seu."]
    ],
    erro: "Juntar os dois jeitos: \"more taller\" ou \"more better\" estão errados."
  },

  interpretacao: {
    trilha: "Reading",
    regra: [
      "Leia a pergunta ANTES do texto: assim você sabe o que procurar.",
      "Ideia principal: do que o texto fala no geral, não um detalhe.",
      "Inferência: o que o texto dá a entender sem dizer com todas as letras. Procure palavras como but, although, however, because: elas mudam o sentido da frase.",
      "Palavra que você não conhece: tente entender pelo resto da frase antes de traduzir."
    ],
    exemplos: [
      ["Although the train was late, he arrived on time.", "Embora o trem tenha atrasado, ele chegou na hora."],
      ["Despite good sales, they cut jobs.", "Apesar das boas vendas, cortaram vagas."],
      ["I used to hate it, but now I love it.", "Eu odiava isso, mas agora adoro."]
    ],
    erro: "Escolher a alternativa que repete palavras do texto, sem conferir se o sentido é o mesmo."
  },

  falsos: {
    trilha: "Vocabulary",
    regra: [
      "Falsos cognatos parecem palavras do português, mas significam outra coisa.",
      "Quando uma palavra parecer óbvia demais, desconfie e confira o sentido na frase.",
      "Anote os pares no caderno: a palavra em inglês e a palavra certa para o que você queria dizer."
    ],
    exemplos: [
      ["Actually, I'm Brazilian.", "Na verdade, eu sou brasileiro. (atualmente = currently)"],
      ["I'm going to the library.", "Vou à biblioteca. (livraria = bookstore)"],
      ["He pretended to be sick.", "Ele fingiu estar doente. (pretender = intend)"]
    ],
    erro: "Usar actually, pretend, push, parents, college como se fossem atualmente, pretender, puxar, parentes, colégio."
  }
};
