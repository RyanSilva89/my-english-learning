/* =========================================================
   vocab-listas.js — listas de vocabulário (frases e palavras)
   Focadas no seu uso real: fábrica, trâmites no Japão, dia a dia e código.
   Formato: V(id, inglês, português). O id nunca deve mudar, porque
   é por ele que a revisão lembra o que você já sabe.
   Para acrescentar, copie uma linha e use um id novo.
   ========================================================= */

const VOCAB_LISTS = [];
function VList(id, name, description) {
  const list = { id, name, description, items: [] };
  VOCAB_LISTS.push(list);
  return (itemId, en, pt) => list.items.push({ id: `${id}-${itemId}`, en, pt });
}

/* ---------- Fábrica ---------- */
const V1 = VList("fabrica", "🏭 Fábrica", "Turno, instruções, problemas na linha e segurança");
V1(1, "What should I do today?", "O que eu faço hoje?");
V1(2, "Can you show me how to do it?", "Você pode me mostrar como faz?");
V1(3, "So I put this here, right?", "Então eu coloco isto aqui, certo?");
V1(4, "Sorry, could you say that again, slowly?", "Desculpe, pode repetir mais devagar?");
V1(5, "I finished this. What's next?", "Terminei isto. O que faço agora?");
V1(6, "The machine stopped.", "A máquina parou.");
V1(7, "The machine is not working.", "A máquina não está funcionando.");
V1(8, "There's a defect in this part.", "Tem um defeito nesta peça.");
V1(9, "We're running out of parts.", "As peças estão acabando.");
V1(10, "Should I stop the line?", "Devo parar a linha?");
V1(11, "Be careful!", "Cuidado!");
V1(12, "Wear your gloves and safety glasses.", "Use luvas e óculos de proteção.");
V1(13, "Someone got hurt.", "Alguém se machucou.");
V1(14, "Where is the first aid kit?", "Onde fica o kit de primeiros socorros?");
V1(15, "I'll be late today.", "Vou chegar atrasado hoje.");
V1(16, "I can't come tomorrow. I'm sick.", "Não posso vir amanhã. Estou doente.");
V1(17, "Is there overtime today?", "Tem hora extra hoje?");
V1(18, "What time is the break?", "Que horas é o intervalo?");
V1(19, "Can I take a day off next week?", "Posso tirar uma folga na semana que vem?");
V1(20, "line", "linha (de produção)");
V1(21, "shift / night shift", "turno / turno da noite");
V1(22, "supervisor", "supervisor, chefe");
V1(23, "part", "peça");
V1(24, "defect", "defeito");
V1(25, "inspection", "inspeção");
V1(26, "target", "meta");
V1(27, "forklift", "empilhadeira");
V1(28, "break", "intervalo");
V1(29, "overtime", "hora extra");
V1(30, "day off", "folga");

/* ---------- Trâmites ---------- */
const V2 = VList("tramites", "🏛️ Trâmites", "Menkyo center, prefeitura, banco, médico e imigração");
V2(1, "Excuse me, do you speak English?", "Com licença, você fala inglês?");
V2(2, "Which window should I go to?", "Em qual guichê eu devo ir?");
V2(3, "What documents do I need?", "Quais documentos eu preciso?");
V2(4, "Could you write it down, please?", "Pode escrever para mim, por favor?");
V2(5, "I don't understand. Could you explain it again?", "Não entendi. Pode explicar de novo?");
V2(6, "Do I need an appointment?", "Preciso marcar horário?");
V2(7, "How long will it take?", "Quanto tempo vai demorar?");
V2(8, "How much is the fee?", "Quanto é a taxa?");
V2(9, "I'd like to convert my foreign driver's license.", "Quero converter minha carteira de motorista estrangeira.");
V2(10, "When is the written test?", "Quando é a prova escrita?");
V2(11, "Is the test available in English?", "A prova tem em inglês?");
V2(12, "I came to renew my residence card.", "Vim renovar meu cartão de residência.");
V2(13, "I moved. I need to change my address.", "Eu me mudei. Preciso mudar meu endereço.");
V2(14, "I'd like to open a bank account.", "Quero abrir uma conta no banco.");
V2(15, "I have a fever and a headache.", "Estou com febre e dor de cabeça.");
V2(16, "It hurts here.", "Dói aqui.");
V2(17, "Do I need to fill out this form?", "Preciso preencher este formulário?");
V2(18, "Where do I sign?", "Onde eu assino?");
V2(19, "driver's license", "carteira de motorista");
V2(20, "license conversion", "conversão da carteira");
V2(21, "written test / driving test", "prova escrita / prova prática");
V2(22, "eye test", "exame de vista");
V2(23, "residence card", "cartão de residência (zairyu card)");
V2(24, "passport", "passaporte");
V2(25, "appointment", "horário marcado");
V2(26, "application form", "formulário de pedido");
V2(27, "fee", "taxa");
V2(28, "city hall", "prefeitura");
V2(29, "health insurance card", "cartão do seguro de saúde");
V2(30, "receipt", "recibo");

/* ---------- Dia a dia ---------- */
const V3 = VList("dia", "🏠 Dia a dia", "Casa, compras, comida e horários");
V3(1, "I wake up at six.", "Eu acordo às seis.");
V3(2, "I'm hungry.", "Estou com fome.");
V3(3, "I'm going to the store.", "Estou indo ao mercado.");
V3(4, "Do you need anything?", "Você precisa de alguma coisa?");
V3(5, "We don't have any milk.", "Não temos leite.");
V3(6, "How much is this?", "Quanto custa isto?");
V3(7, "It's too expensive.", "É caro demais.");
V3(8, "Do you have a bigger one?", "Você tem um maior?");
V3(9, "I'm just looking, thanks.", "Só estou olhando, obrigado(a).");
V3(10, "Can I pay by card?", "Posso pagar com cartão?");
V3(11, "I'd like a coffee, please.", "Eu queria um café, por favor.");
V3(12, "What do you want to eat?", "O que você quer comer?");
V3(13, "I'm cooking dinner.", "Estou fazendo o jantar.");
V3(14, "I'm on my way.", "Estou a caminho.");
V3(15, "I'm tired. I'm going to bed.", "Estou cansado(a). Vou dormir.");
V3(16, "See you tomorrow.", "Até amanhã.");
V3(17, "It's raining.", "Está chovendo.");
V3(18, "What are you doing this weekend?", "O que você vai fazer neste fim de semana?");
V3(19, "breakfast", "café da manhã");
V3(20, "lunch", "almoço");
V3(21, "dinner", "jantar");
V3(22, "bread", "pão");
V3(23, "water", "água");
V3(24, "umbrella", "guarda-chuva");
V3(25, "bag", "sacola, bolsa");
V3(26, "key", "chave");
V3(27, "cheap", "barato");
V3(28, "expensive", "caro");
V3(29, "early", "cedo");
V3(30, "late", "tarde, atrasado");

/* ---------- Inglês para dev ---------- */
const V4 = VList("dev", "💻 Inglês para dev", "Erros, revisão de código e termos de HTML, CSS e Git");
V4(1, "The button doesn't work.", "O botão não funciona.");
V4(2, "I found a bug.", "Encontrei um bug.");
V4(3, "I fixed the bug.", "Corrigi o bug.");
V4(4, "Can you review my code?", "Você pode revisar meu código?");
V4(5, "It works on my machine.", "Funciona na minha máquina.");
V4(6, "I need help with this error.", "Preciso de ajuda com este erro.");
V4(7, "Try to refresh the page.", "Tente recarregar a página.");
V4(8, "The page is loading.", "A página está carregando.");
V4(9, "The page is too slow.", "A página está lenta demais.");
V4(10, "I'm still working on it.", "Ainda estou trabalhando nisso.");
V4(11, "It's done.", "Está pronto.");
V4(12, "Click the button to open the menu.", "Clique no botão para abrir o menu.");
V4(13, "This function returns a number.", "Esta função retorna um número.");
V4(14, "The file is missing.", "O arquivo está faltando.");
V4(15, "What does this error mean?", "O que este erro significa?");
V4(16, "Let me check.", "Deixe-me verificar.");
V4(17, "button", "botão");
V4(18, "width", "largura");
V4(19, "height", "altura");
V4(20, "background", "fundo");
V4(21, "file", "arquivo");
V4(22, "folder", "pasta");
V4(23, "form", "formulário");
V4(24, "to add", "adicionar");
V4(25, "to delete", "apagar");
V4(26, "to update", "atualizar");
V4(27, "required", "obrigatório");
V4(28, "default", "padrão");
V4(29, "branch", "ramificação, versão paralela do código");
V4(30, "deadline", "prazo");
