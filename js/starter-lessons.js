/* =========================================================
   starter-lessons.js — pacote de aulas sugeridas
   Vídeos públicos do YouTube, 2 por trilha. A duração é uma
   ESTIMATIVA: confira no vídeo e corrija com o botão Editar.
   ========================================================= */

const STARTER_LESSONS = [
  // Vocabulary
  { title: "Phrasal verbs: o que são e como usar", category: "Vocabulary", level: "A2", durationMin: 10,
    youtubeUrl: "https://www.youtube.com/watch?v=JntXxLHTO5U",
    description: "Introdução aos phrasal verbs, com dicas de uso." },
  { title: "Common phrasal verbs (call off, hand in...)", category: "Vocabulary", level: "B1", durationMin: 10,
    youtubeUrl: "https://www.youtube.com/watch?v=5d0O4BCJvdA",
    description: "Phrasal verbs comuns do dia a dia com exemplos." },

  // Grammar
  { title: "Present Perfect Tense Made Easy", category: "Grammar", level: "A2", durationMin: 15,
    youtubeUrl: "https://www.youtube.com/watch?v=tqJdNykLVss",
    description: "Present Perfect explicado para iniciantes." },
  { title: "Learn English Tenses: The Present Perfect", category: "Grammar", level: "B1", durationMin: 15,
    youtubeUrl: "https://www.youtube.com/watch?v=XySNOXSiBMo",
    description: "Visão geral do Present Perfect: forma e quando usar." },

  // Listening
  { title: "Beginner English Listening Practice", category: "Listening", level: "A1", durationMin: 20,
    youtubeUrl: "https://www.youtube.com/watch?v=rXIn5ekX2Eo",
    description: "Histórias e conversas simples para treinar o ouvido." },
  { title: "Improve Your English Just by Listening (B1-B2)", category: "Listening", level: "B1", durationMin: 40,
    youtubeUrl: "https://www.youtube.com/watch?v=pyOC7HwDgj0",
    description: "Sessão no estilo podcast, nível intermediário." },

  // Speaking
  { title: "Improve Your English Speaking Skills (shadowing)", category: "Speaking", level: "A2", durationMin: 20,
    youtubeUrl: "https://www.youtube.com/watch?v=ySyPIeBxYBo",
    description: "Diálogo entre duas pessoas com exercício de repetir junto (shadowing)." },
  { title: "18 phrasal verbs para falar de forma mais natural", category: "Speaking", level: "B2", durationMin: 20,
    youtubeUrl: "https://www.youtube.com/watch?v=XaRCUW__Ak4",
    description: "Phrasal verbs aplicados à fala, nível intermediário/avançado." },

  // Reading
  { title: "Reading and Pronunciation Practice", category: "Reading", level: "B1", durationMin: 20,
    youtubeUrl: "https://www.youtube.com/watch?v=lRkLTJTnvYw",
    description: "Leitura guiada de um artigo com foco em vocabulário e pronúncia." },
  { title: "English Reading Pronunciation Practice", category: "Reading", level: "A2", durationMin: 15,
    youtubeUrl: "https://www.youtube.com/watch?v=4voLza0Shvw",
    description: "Leitura em voz alta para treinar pronúncia." },

  // Writing
  { title: "How to Improve Your English Writing", category: "Writing", level: "B1", durationMin: 15,
    youtubeUrl: "https://www.youtube.com/watch?v=VgTqZOZ1UMQ",
    description: "Pensar no leitor, planejar antes de escrever, uma ideia por parágrafo." },
  { title: "English Writing Practice", category: "Writing", level: "A2", durationMin: 15,
    youtubeUrl: "https://www.youtube.com/watch?v=V3rx3em-ZKE",
    description: "Exercícios práticos de escrita." },

  /* ===== Inglês do dia a dia (progressivo A1 → B1) — links verificados no YouTube =====
     Duração é estimativa; confira no vídeo e ajuste pelo botão Editar. */

  // Vocabulary — dia a dia
  { title: "75 English Phrases for Daily Conversation", category: "Vocabulary", level: "A2", durationMin: 30,
    youtubeUrl: "https://www.youtube.com/watch?v=md3HfH0SWOI",
    description: "75 frases do cotidiano com prática de escuta e fala." },
  { title: "I Use These Words Every Day: Daily English Vocabulary", category: "Vocabulary", level: "A2", durationMin: 15,
    youtubeUrl: "https://www.youtube.com/watch?v=Yie6Dv5QU8U",
    description: "Palavras que falantes nativos usam todos os dias." },
  { title: "Phrases English Speakers Use Every Day", category: "Vocabulary", level: "B1", durationMin: 15,
    youtubeUrl: "https://www.youtube.com/watch?v=wgWIlZV1OII",
    description: "Expressões comuns do dia a dia, nível intermediário." },

  // Speaking — conversação do dia a dia
  { title: "50 Simple English Conversations for Beginners (A1-A2)", category: "Speaking", level: "A1", durationMin: 30,
    youtubeUrl: "https://www.youtube.com/watch?v=XSxZGrBn0Vo",
    description: "Diálogos reais e simples do dia a dia, bem devagar." },
  { title: "Daily Routine — Easy English Conversations (Ep. 4)", category: "Speaking", level: "A2", durationMin: 12,
    youtubeUrl: "https://www.youtube.com/watch?v=bq6GBbh3uhU",
    description: "Como falar da sua rotina diária em inglês." },
  { title: "Shadowing Conversation — Listening & Speaking", category: "Speaking", level: "A2", durationMin: 20,
    youtubeUrl: "https://www.youtube.com/watch?v=BgSctw8YmS0",
    description: "Pratique repetindo junto com o áudio (shadowing)." },
  { title: "30 Min of Real English Conversation You'll Actually Use", category: "Speaking", level: "B1", durationMin: 30,
    youtubeUrl: "https://www.youtube.com/watch?v=v07kPyPkLYw",
    description: "Conversas reais e úteis do dia a dia (A2-B2)." },

  // Listening — escuta do dia a dia
  { title: "Everyday English Conversation Practice (30 min)", category: "Listening", level: "A2", durationMin: 30,
    youtubeUrl: "https://www.youtube.com/watch?v=henIVlCPVIY",
    description: "30 minutos de escuta com conversas do cotidiano." },
  { title: "B1 English Listening Practice — Podcast", category: "Listening", level: "B1", durationMin: 25,
    youtubeUrl: "https://www.youtube.com/watch?v=3d1RP1DwOos",
    description: "Podcast de escuta nível intermediário." },
  { title: "30 Min of English Listening Practice (B1-B2)", category: "Listening", level: "B1", durationMin: 30,
    youtubeUrl: "https://www.youtube.com/watch?v=OACLOAZilBE",
    description: "Sessão de escuta intermediária B1-B2." },

  // Grammar — para a conversa do dia a dia
  { title: "Basic English Grammar: Parts of Speech", category: "Grammar", level: "A1", durationMin: 25,
    youtubeUrl: "https://www.youtube.com/watch?v=SceDmiBEESI",
    description: "Classes de palavras (noun, verb, adjective...) — base da fala." },
  { title: "Gramática básica de inglês em 1 hora (explicada em PT)", category: "Grammar", level: "A2", durationMin: 60,
    youtubeUrl: "https://www.youtube.com/watch?v=QXVzmzhxWWc",
    description: "Revisão da gramática básica, explicada em português." },

  /* ===== Foco em VOCABULÁRIO (geral + temas do dia a dia) — links verificados no YouTube ===== */

  // Vocabulário geral
  { title: "English Vocabulary Masterclass: 250 Important Words", category: "Vocabulary", level: "A2", durationMin: 20,
    youtubeUrl: "https://www.youtube.com/watch?v=S9wJ2TJdiq0",
    description: "250 palavras importantes do inglês, com exemplos." },
  { title: "1000 English Words For Daily Speech", category: "Vocabulary", level: "B1", durationMin: 40,
    youtubeUrl: "https://www.youtube.com/watch?v=g50sjKXugwo",
    description: "Mil palavras usadas na fala do dia a dia." },
  { title: "Sinônimos de 10 palavras comuns em inglês (em PT)", category: "Vocabulary", level: "B1", durationMin: 15,
    youtubeUrl: "https://www.youtube.com/watch?v=AfBOIEROBI8",
    description: "Amplie o vocabulário aprendendo sinônimos, explicado em português." },

  // Vocabulário — comida e restaurante
  { title: "Restaurant Vocabulary — Slow and Easy English", category: "Vocabulary", level: "A1", durationMin: 15,
    youtubeUrl: "https://www.youtube.com/watch?v=2B_LCxxSAGA",
    description: "Palavras de restaurante, bem devagar para iniciantes." },
  { title: "100+ Common Foods & Dishes in English", category: "Vocabulary", level: "A2", durationMin: 20,
    youtubeUrl: "https://www.youtube.com/watch?v=iRUWzeEGI44",
    description: "Mais de 100 comidas e pratos em inglês." },
  { title: "Going to a Restaurant — Phrases & Vocabulary", category: "Vocabulary", level: "A2", durationMin: 12,
    youtubeUrl: "https://www.youtube.com/watch?v=A0ijMECipUY",
    description: "Frases e vocabulário que você precisa num restaurante." },

  // Vocabulário — viagem e aeroporto
  { title: "English Conversation at the Airport (Easy)", category: "Vocabulary", level: "A1", durationMin: 20,
    youtubeUrl: "https://www.youtube.com/watch?v=_yOyPuJ3sEs",
    description: "Inglês de viagem no aeroporto, para iniciantes." },
  { title: "At the Airport: Travel English Vocabulary", category: "Vocabulary", level: "A2", durationMin: 10,
    youtubeUrl: "https://www.youtube.com/watch?v=fC-ZZflVfcE",
    description: "Vocabulário de viagem no aeroporto." },
  { title: "Airport Vocabulary — Speak English at the Airport", category: "Vocabulary", level: "A2", durationMin: 12,
    youtubeUrl: "https://www.youtube.com/watch?v=-IRIJpA7FzY",
    description: "Palavras e frases para se virar no aeroporto." },

  // Vlogs — inglês real do dia a dia (todos com legenda em inglês)
  // Listening: entender fala natural em contexto
  { title: "Vlog: What are you doing today? (Easy English 8)", category: "Listening", level: "A2", durationMin: 4,
    youtubeUrl: "https://www.youtube.com/watch?v=G2xWg2ckKHI",
    description: "Entrevistas de rua curtas: pessoas reais contando sua rotina. Ótimo para começar." },
  { title: "Vlog: Talking about the future (Easy English 29)", category: "Listening", level: "A2", durationMin: 6,
    youtubeUrl: "https://www.youtube.com/watch?v=OlyYE6USuO0",
    description: "Pessoas na rua falando dos seus planos. Fala natural com legenda." },
  { title: "Walking Vlog: An English Lesson About Walking", category: "Listening", level: "A2", durationMin: 7,
    youtubeUrl: "https://www.youtube.com/watch?v=wEF7qof1DyU",
    description: "Bob, o canadense, passeia e ensina inglês devagar e claro." },
  { title: "Vlog: English Conversation Practice (Easy English 239)", category: "Listening", level: "B1", durationMin: 11,
    youtubeUrl: "https://www.youtube.com/watch?v=rueXDmgCKCY",
    description: "Várias conversas reais na rua, nível intermediário." },
  { title: "Vlog: Conversations with Couples (Easy English 241)", category: "Listening", level: "B1", durationMin: 11,
    youtubeUrl: "https://www.youtube.com/watch?v=ePUNaOW8EZQ",
    description: "Casais conversando em inglês natural. Bom para pegar expressões." },

  // Vocabulary: aprender palavras em contexto real (vlog)
  { title: "Vlog: 10 English Phrases with 'Walk' (Town Tour)", category: "Vocabulary", level: "A2", durationMin: 7,
    youtubeUrl: "https://www.youtube.com/watch?v=rlmudmnG0_U",
    description: "Passeio pela cidade ensinando expressões com a palavra 'walk'." },
  { title: "Vlog: Learn English Around the House and Home", category: "Vocabulary", level: "A2", durationMin: 10,
    youtubeUrl: "https://www.youtube.com/watch?v=WHYMGNbPv2U",
    description: "Tour pela casa aprendendo o vocabulário dos cômodos e objetos." },
  { title: "Vlog: Learn English While Baking Cookies", category: "Vocabulary", level: "B1", durationMin: 8,
    youtubeUrl: "https://www.youtube.com/watch?v=iUDfTbBg1bc",
    description: "Receita na cozinha ensinando vocabulário de comida e preparo." },

  // Vocabulary: trabalho, compras, saúde, casa e programação (duração conferida no YouTube)
  { title: "Na fábrica: vocabulário de trabalho (In the factory)", category: "Vocabulary", level: "A2", durationMin: 4,
    youtubeUrl: "https://www.youtube.com/watch?v=Ou3SSWflBec",
    description: "Um falante britânico conta como é trabalhar em uma fábrica." },
  { title: "Health and Safety Tools: equipamentos de segurança", category: "Vocabulary", level: "A1", durationMin: 2,
    youtubeUrl: "https://www.youtube.com/watch?v=JuyQkO8SAHw",
    description: "Luvas, protetor de ouvido, extintor e outros itens, com imagem e pronúncia." },
  { title: "English at the Supermarket: Easy Conversations", category: "Vocabulary", level: "A1", durationMin: 8,
    youtubeUrl: "https://www.youtube.com/watch?v=IGDBCk4tGHw",
    description: "Conversas fáceis sobre ir ao mercado e comprar comida e roupas." },
  { title: "Clothes Shopping: 26 Words and Phrases (BBC)", category: "Vocabulary", level: "A2", durationMin: 10,
    youtubeUrl: "https://www.youtube.com/watch?v=v9aRRuovJFQ",
    description: "Palavras e frases para comprar roupas, da BBC Learning English." },
  { title: "English at the Doctor Clinic", category: "Vocabulary", level: "A2", durationMin: 17,
    youtubeUrl: "https://www.youtube.com/watch?v=Wl0xwSKIXxg",
    description: "Inglês para uma consulta médica: dizer o que você sente." },
  { title: "100 Everyday Home Words", category: "Vocabulary", level: "A1", durationMin: 24,
    youtubeUrl: "https://www.youtube.com/watch?v=GTNc0d3Gg_I",
    description: "100 palavras de objetos da casa, para iniciantes." },
  { title: "English Office and Job Vocabulary", category: "Vocabulary", level: "A2", durationMin: 15,
    youtubeUrl: "https://www.youtube.com/watch?v=Tie9Rpqkooc",
    description: "Bob, o canadense, ensina palavras de escritório e de trabalho." },
  { title: "English for Devs: Must-Know Vocabulary", category: "Vocabulary", level: "B1", durationMin: 6,
    youtubeUrl: "https://www.youtube.com/watch?v=0duanS8eLyU",
    description: "Vocabulário essencial para desenvolvedores e web designers." },
  { title: "8 Key Tech Phrases for Describing Software", category: "Vocabulary", level: "B1", durationMin: 12,
    youtubeUrl: "https://www.youtube.com/watch?v=nkhMzHAzVNg",
    description: "Frases para descrever um software." },
  { title: "IT Job Interview: English for Developers", category: "Vocabulary", level: "B1", durationMin: 6,
    youtubeUrl: "https://www.youtube.com/watch?v=aZwi0Ab79w4",
    description: "Vocabulário e frases para entrevista de emprego em TI." },

  // Listening: vlog em inglês fácil, bom para as "Perguntas da aula"
  { title: "REAL English in New York City! (Jayden Lamb)", category: "Listening", level: "A2", durationMin: 24,
    youtubeUrl: "https://www.youtube.com/watch?v=APKIcO4Uk6U",
    description: "Passeio por Nova York em inglês simples: comida, clima, parques e prédios." }
];
