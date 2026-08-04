(function () {
  const STORAGE_KEY = "portfolio.lang";
  const DEFAULT_LANG = "pt";

  const translations = {
    "home": "home",
    "projetos": "projects",
    "publicações": "publications",
    "sobre": "about",
    "contato": "contact",
    "QUEM SOU EU?": "WHO AM I?",
    "Um pouco sobre": "A little about",
    "mim.": "me.",
    "Product Designer no CESAR, sou mestranda em Design na UFPE. Atuo na criação de produtos digitais para web, mobile e chatbots, com foco em pesquisa com usuários, estratégia de produto e validação de soluções para contextos complexos.": "Product Designer at CESAR and Design MSc student at UFPE. I design digital products for web, mobile and chatbots, with a focus on user research, product strategy and solution validation for complex contexts.",
    "Mestranda @ UFPE": "MSc student @ UFPE",
    "experiência": "experience",
    "out 2021 – presente": "Oct 2021 – present",
    "Lidero pesquisas com usuários, estruturo roadmaps de design e conduzo validações em projetos multidisciplinares para clientes nos setores de energia, financeiro e aeroespacial.": "I lead user research, structure design roadmaps and run validation in multidisciplinary projects for clients in the energy, financial and aerospace sectors.",
    "abr – out 2021": "Apr – Oct 2021",
    "Design de interfaces para chatbots, pesquisa qualitativa, UX writing e facilitação de Lean Inception.": "Interface design for chatbots, qualitative research, UX writing and Lean Inception facilitation.",
    "Pesquisa com usuários, wireframes e protótipos de alta fidelidade para produtos web e mobile.": "User research, wireframes and high-fidelity prototypes for web and mobile products.",
    "formação": "education",
    "Mestrado em Design de Artefatos Digitais": "Master's in Digital Artifact Design",
    "Universidade Federal de Pernambuco — UFPE": "Federal University of Pernambuco — UFPE",
    "Acessibilidade digital em interfaces conversacionais.": "Digital accessibility in conversational interfaces.",
    "MBA em Gerência de Projetos": "MBA in Project Management",
    "Bacharelado em Design": "Bachelor's Degree in Design",
    "Vamos conversar?": "Let's talk?",
    "Me conta no que você está trabalhando.": "Tell me what you are working on.",
    "Enviar email": "Send email",
    "Me encontra também em": "Find me on",
    "Me encontre também": "Find me on",
    "projetos": "projects",
    "DESIGN CONVERSACIONAL": "CONVERSATIONAL DESIGN",
    "Design conversacional": "Conversational design",
    "design conversacional": "conversational design",
    "Produto digital": "Digital product",
    "PRODUTO DIGITAL · PROCESSO AI-DRIVEN": "DIGITAL PRODUCT · AI-DRIVEN PROCESS",
    "UX writing": "UX writing",
    "Chatbot design": "Chatbot design",
    "Educação": "Education",
    "Impacto social": "Social impact",
    "Cliente": "Client",
    "Ano do projeto": "Project year",
    "Objetivo": "Goal",
    "contexto": "context",
    "Contexto": "Context",
    "Contexto do projeto.": "Project context.",
    "Desafio": "Challenge",
    "Solução": "Solution",
    "personas": "personas",
    "Personas.": "Personas.",
    "metodologia": "methodology",
    "Etapas do projeto.": "Project stages.",
    "Pesquisa": "Research",
    "Estrutura": "Structure",
    "Conversa": "Conversation",
    "fluxo conversacional": "conversational flow",
    "Funcionalidades.": "Features.",
    "fluxogramas": "flowcharts",
    "Jornadas principais.": "Main journeys.",
    "tarefas": "tasks",
    "Escopo da": "Scope of",
    "minha atuação.": "my work.",
    "Estrutura do fluxo": "Flow structure",
    "Entrega funcional": "Functional handoff",
    "avaliação": "evaluation",
    "Evolução do projeto.": "Project evolution.",
    "continue explorando": "keep exploring",
    "Outros projetos.": "Other projects.",
    "Ver todos os projetos": "See all projects",
    "Ver todos": "See all",
    "Ver projeto": "View project",
    "Mai,": "Mai,",
    "do AprendiZAP Encceja": "from AprendiZAP Encceja",
    "Democratizando o acesso à educação para parceiros iFood através de uma experiência conversacional simples, humana e acessível.": "Democratizing access to education for iFood partners through a simple, human and accessible conversational experience.",
    "AprendiZAP": "AprendiZAP",
    "Plataforma de estudos voltada a ampliar o acesso à educação para parceiros do iFood.": "A learning platform focused on expanding access to education for iFood partners.",
    "Projeto concebido para o contexto de pré-lançamento do assistente conversacional.": "Project conceived for the pre-launch context of the conversational assistant.",
    "Conduzir a inscrição": "Guide enrollment",
    "Orientar o usuário com uma jornada simples, acolhedora e clara até a lista de espera.": "Guide users through a simple, welcoming and clear journey to the waitlist.",
    "Mai conecta entregadores e parceiros do iFood ao programa Meu Diploma do Ensino Médio, preparando-os para o Encceja por meio de uma jornada personalizada e acolhedora.": "Mai connects iFood couriers and partners to the Meu Diploma do Ensino Médio program, preparing them for Encceja through a personalized and welcoming journey.",
    "Muitos profissionais parceiros não concluíram o ensino médio e enfrentam barreiras de tempo, acesso e informação para retomar os estudos.": "Many partner workers have not completed high school and face barriers around time, access and information when trying to resume their studies.",
    "Um assistente conversacional que orienta a inscrição no programa, adaptando cada passo ao perfil e ao contexto de cada pessoa.": "A conversational assistant that guides enrollment in the program, adapting each step to each person's profile and context.",
    "Três perfis orientaram as decisões de linguagem, fluxo e suporte ao longo da experiência.": "Three profiles guided language, flow and support decisions throughout the experience.",
    "Contexto": "Context",
    "Necessidades": "Needs",
    "28 ANOS · ENTREGADOR PARCEIRO IFOOD": "28 YEARS OLD · IFOOD COURIER PARTNER",
    "35 ANOS · DONA DE RESTAURANTE": "35 YEARS OLD · RESTAURANT OWNER",
    "32 anos · Usuário iniciante": "32 YEARS OLD · BEGINNER USER",
    "Trabalha como entregador há 4 anos. Quer concluir o ensino médio para ter mais oportunidades, mas nunca soube como.": "Has worked as a courier for 4 years. Wants to finish high school to access more opportunities, but never knew how.",
    "Falta de tempo para buscar oportunidades": "Lack of time to look for opportunities",
    "Desconhecimento de programas gratuitos": "Unaware of free programs",
    "Sensação de que \"já passou da hora\" de estudar": "Feeling that it is \"too late\" to study",
    "Assumiu o restaurante da família cedo e abandonou os estudos. Tem rotina intensa e pouco tempo para trâmites burocráticos.": "Took over the family restaurant early and left school. Has an intense routine and little time for bureaucracy.",
    "Rotina intensa do negócio, pouco tempo livre": "Intense business routine, little free time",
    "Quer retomar os estudos e obter o certificado": "Wants to resume studying and earn the certificate",
    "Dúvidas sobre validade e reconhecimento": "Questions about validity and recognition",
    "Usuário iniciante": "Beginner user",
    "Chegou à Mai sem saber exatamente o que é o Encceja. Precisa de orientação clara e linguagem acessível em cada etapa.": "Arrived at Mai without knowing exactly what Encceja is. Needs clear guidance and accessible language at every step.",
    "Não sabe se tem direito aos benefícios": "Does not know whether they are eligible for benefits",
    "Precisa de orientação sobre o programa": "Needs guidance about the program",
    "Tem dúvidas sobre elegibilidade": "Has questions about eligibility",
    "Um processo em três frentes para entender o contexto, organizar a experiência e escrever a conversa com clareza.": "A three-part process to understand the context, organize the experience and write the conversation clearly.",
    "Análise do público e do cenário de uso": "Audience and usage-context analysis",
    "Benchmarks e análise de fluxos conversacionais": "Benchmarks and conversational-flow analysis",
    "Mapeamento de jornadas e requisitos": "Journey and requirements mapping",
    "Organização dos fluxos, diagramas e caminhos": "Organization of flows, diagrams and paths",
    "Definição das transições e ramificações": "Definition of transitions and branches",
    "Pontuação de falhas e estados de erro em cada passo": "Failure points and error states mapped at each step",
    "Escrita das mensagens diretas adaptadas a cada passo": "Writing direct messages adapted to each step",
    "Mensagens de erro e recuperação de abandono": "Error messages and abandonment recovery",
    "Ajuste fino de tom de voz": "Tone-of-voice refinement",
    "Recursos desenhados para guiar a entrada, validar informações e concluir a inscrição.": "Features designed to guide entry, validate information and complete enrollment.",
    "Entrada guiada": "Guided entry",
    "Apresentação ao assistente e ao fluxo pelo primeiro passo, acolhendo o usuário e explicando o que vai acontecer.": "Introduction to the assistant and flow in the first step, welcoming users and explaining what will happen.",
    "Validação": "Validation",
    "Perguntas objetivas para confirmar dados e engajar o usuário na conversa, com mensagens que mantêm o ritmo da jornada.": "Objective questions to confirm data and keep users engaged, with messages that maintain the pace of the journey.",
    "Confirmação final": "Final confirmation",
    "Fechamento da inscrição com uma mensagem final que celebra o momento e reforça o próximo passo do usuário.": "Enrollment closure with a final message that celebrates the moment and reinforces the user's next step.",
    "Três jornadas desenhadas para entender como cada usuário chega e conduzir a conversa com clareza até a inscrição.": "Three journeys designed to understand how each user arrives and guide the conversation clearly through enrollment.",
    "O trabalho concentrou-se na estruturação da jornada inicial, na definição dos fluxos principais e na escrita das mensagens essenciais da experiência.": "The work focused on structuring the initial journey, defining the main flows and writing the essential experience messages.",
    "Definição da jornada inicial, etapas principais e saídas possíveis para cada cenário.": "Definition of the initial journey, main steps and possible exits for each scenario.",
    "Redação das mensagens com a persona da Mai para confirmar e conduzir a jornada.": "Message writing using Mai's persona to confirm and guide the journey.",
    "Material preparado para seguir em evolução com o time do AprendiZAP.": "Material prepared to keep evolving with the AprendiZAP team.",
    "Depois da entrega inicial, a experiência continuou evoluindo com o time do AprendiZAP, incorporando as necessidades pós lançamento e fazendo melhorias na Mai.": "After the initial handoff, the experience kept evolving with the AprendiZAP team, incorporating post-launch needs and improvements to Mai.",
    "Marty,": "Marty,",
    "da Campus Party Nordeste.": "from Campus Party Nordeste.",
    "Um bot não oficial para ajudar campuseiros da Campus Party Nordeste 2024 a encontrar informações sobre programação, dúvidas gerais e contexto do evento.": "An unofficial bot to help Campus Party Nordeste 2024 attendees find schedule information, general answers and event context.",
    "Tom de voz": "Tone of voice",
    "IA generativa": "Generative AI",
    "Campus Party NE": "Campus Party NE",
    "Assistente virtual criado para apoiar participantes durante a Campus Party Nordeste 2024.": "Virtual assistant created to support attendees during Campus Party Nordeste 2024.",
    "Projeto desenvolvido para a edição Nordeste da Campus Party.": "Project developed for the Nordeste edition of Campus Party.",
    "Orientar no evento": "Guide people at the event",
    "Responder dúvidas com rapidez, contexto e uma voz coerente com a comunidade do evento.": "Answer questions quickly, with context and a voice aligned with the event community.",
    "Marty foi desenvolvido como um chatbot para WhatsApp voltado a responder dúvidas sobre a Campus Party Nordeste 2024, com base em cronograma, FAQ e orientações sobre o evento.": "Marty was developed as a WhatsApp chatbot focused on answering questions about Campus Party Nordeste 2024, based on the schedule, FAQ and event guidance.",
    "Oferecer informações úteis para quem estava no evento, sem depender de buscas longas no site ou em redes sociais.": "Offer useful information to people at the event without relying on long searches on the website or social media.",
    "Estruturar o bot com base no cronograma, na FAQ e em temas descobertos durante o uso, mantendo clareza no atendimento.": "Structure the bot around the schedule, FAQ and themes discovered during use, while keeping the service clear.",
    "tom de voz": "tone of voice",
    "Como Marty deveria soar.": "How Marty should sound.",
    "A voz foi definida a partir do material": "The voice was defined from the material",
    "The Four Dimensions of Tone of Voice": "The Four Dimensions of Tone of Voice",
    ", da Nielsen Norman Group, e refinada para deixar o bot próximo, leve e útil em qualquer dúvida.": ", by Nielsen Norman Group, and refined to make the bot approachable, light and useful in any question.",
    "Formal": "Formal",
    "Casual": "Casual",
    "Sério": "Serious",
    "Divertido": "Funny",
    "Respeitoso": "Respectful",
    "Irreverente": "Irreverent",
    "Direto": "Direct",
    "Entusiástico": "Enthusiastic",
    "Próximo e fácil de entender": "Approachable and easy to understand",
    "Informal e acessível, criando proximidade com os usuários e evitando uma comunicação engessada.": "Informal and accessible, creating closeness with users and avoiding stiff communication.",
    "Leve sem perder utilidade": "Light without losing usefulness",
    "Referências culturais e elementos de cultura pop ajudam a manter a conversa leve e envolvente.": "Cultural references and pop-culture elements help keep the conversation light and engaging.",
    "Com humor na medida": "With humor in the right dose",
    "O tom pode ser mais solto e bem-humorado quando fizer sentido, sem perder a confiança da resposta.": "The tone can be looser and humorous when appropriate, without reducing trust in the answer.",
    "Com energia de evento": "With event energy",
    "Respostas animadas e positivas, reforçando a empolgação do evento e mantendo a orientação clara.": "Animated and positive answers, reinforcing the event energy while keeping guidance clear.",
    "Nossa linha do tempo.": "Our timeline.",
    "O projeto evoluiu a partir do contexto do chatbot até a integração com os serviços necessários para o funcionamento no WhatsApp.": "The project evolved from the chatbot context to integration with the services needed for WhatsApp operation.",
    "moderação 🎉🚀.": "moderation 🎉🚀.",
    "- Responda dúvidas sobre programação,": "- Answer questions about the schedule,",
    "horários e estrutura do evento.": "times and event structure.",
    "- Se não souber, diga com honestidade.": "- If you do not know, say so honestly.",
    "- \"Qual a programação de hoje?\"": "- \"What is today's schedule?\"",
    "O contexto do chatbot": "The chatbot context",
    "Definição da necessidade, do canal e do papel do Marty dentro da experiência do evento.": "Definition of the need, channel and Marty role within the event experience.",
    "Definição de tom de voz": "Tone-of-voice definition",
    "Construção da personalidade do bot com base em casualidade, diversão, irreverência e entusiasmo.": "Construction of the bot personality based on casualness, fun, irreverence and enthusiasm.",
    "Configuração do número no WhatsApp Business": "WhatsApp Business number setup",
    "Organização do canal de entrada para que o bot pudesse operar dentro do fluxo esperado.": "Organization of the entry channel so the bot could operate within the expected flow.",
    "Configuração da infra em cloud": "Cloud infrastructure setup",
    "Preparação da base técnica para hospedar e sustentar a operação do assistente.": "Preparation of the technical foundation to host and support the assistant operation.",
    "Integração da API da OpenAI e WhatsApp Cloud API": "OpenAI API and WhatsApp Cloud API integration",
    "Conexão entre o modelo de IA e a interface do WhatsApp para viabilizar o fluxo final da conversa.": "Connection between the AI model and the WhatsApp interface to enable the final conversation flow.",
    "artefatos de design": "design artifacts",
    "O que precisou ser desenhado.": "What needed to be designed.",
    "Os artefatos abaixo mostram como o conteúdo foi sendo ampliado ao longo do uso, incorporando novas dúvidas, respostas e temas que não estavam previstos na primeira versão.": "The artifacts below show how content expanded through use, incorporating new questions, answers and themes that were not planned in the first version.",
    "Conteúdo": "Content",
    "Expansão do conteúdo": "Content expansion",
    "O conjunto de respostas foi ampliado com informações que passaram a aparecer com mais frequência durante o evento.": "The answer set expanded with information that started appearing more frequently during the event.",
    "Uso real": "Real use",
    "Evolução por uso": "Evolution through use",
    "As interações reais ajudaram a identificar lacunas, ajustar a priorização de temas e refinar o conteúdo disponível.": "Real interactions helped identify gaps, adjust topic priority and refine the available content.",
    "Base": "Base",
    "Base de conhecimento": "Knowledge base",
    "Estruturação das informações essenciais do evento, incluindo cronograma, FAQ e orientações práticas para o usuário.": "Structuring the event's essential information, including schedule, FAQ and practical guidance for users.",
    "aprendizados": "learnings",
    "O que esse projeto reforçou.": "What this project reinforced.",
    "A principal aprendizagem foi que o conteúdo do bot não poderia ficar fechado na FAQ inicial. O uso real trouxe temas novos, ajustou prioridades e mostrou que tom, contexto e síntese precisam caminhar juntos.": "The main learning was that the bot content could not stay limited to the initial FAQ. Real use brought new themes, adjusted priorities and showed that tone, context and synthesis need to move together.",
    "Tom de voz também é interface": "Tone of voice is also interface",
    "A forma como o bot responde interfere diretamente na confiança, na clareza e na continuidade da conversa.": "How the bot answers directly affects trust, clarity and conversation continuity.",
    "IA precisa de direção": "AI needs direction",
    "O resultado melhora quando há boas instruções, contexto, limites e exemplos de comportamento esperado.": "The result improves when there are good instructions, context, boundaries and examples of expected behavior.",
    "FAQ nunca nasce completa": "FAQs are never complete at birth",
    "As perguntas reais revelam lacunas de conteúdo e indicam o que precisa entrar primeiro na base de respostas.": "Real questions reveal content gaps and indicate what should enter the answer base first.",
    "WhatsApp pede síntese": "WhatsApp asks for synthesis",
    "Respostas longas ou muito formais quebram o ritmo. O canal pede clareza e resposta rápida.": "Long or overly formal answers break the rhythm. The channel asks for clarity and quick responses.",
    "PRODUTO DIGITAL": "DIGITAL PRODUCT",
    "Velocidade": "Velocidade",
    "Quase Máxima.": "Quase Máxima.",
    "Como uma planilha de campeonato amador de kart virou um produto digital publicado em produção com apoio de IA, em um único dia.": "How an amateur kart championship spreadsheet became a digital product published to production with AI support in a single day.",
    "Open Source": "Open Source",
    "Kart amador": "Amateur karting",
    "Campeonato entre amigos com gestão manual de pontos em planilha.": "A championship among friends with manual point tracking in a spreadsheet.",
    "Papel": "Role",
    "Co-criadora": "Co-creator",
    "Ideação de produto, wireframes, design system e direção do processo AI-driven.": "Product ideation, wireframes, design system and direction of the AI-driven process.",
    "Resultado": "Outcome",
    "MVP em 1 dia": "MVP in 1 day",
    "Do rascunho em caderno ao app publicado na Vercel em uma tarde e noite.": "From notebook sketch to app published on Vercel in one afternoon and evening.",
    "Um problema descoberto em campo.": "A problem discovered in the field.",
    "é um campeonato amador de kart entre amigos. Após cada bateria, o organizador precisava calcular os pontos em planilha e atualizar os resultados no grupo do WhatsApp.": "is an amateur karting championship among friends. After each heat, the organizer had to calculate points in a spreadsheet and update the results in the WhatsApp group.",
    "Otacilio percebeu essa dor na última etapa da temporada 2026.1. No dia seguinte, em parceria, o protótipo estava publicado em produção.": "Otacilio noticed this pain in the last round of the 2026.1 season. The next day, in partnership, the prototype was published to production.",
    "Calcular pontos manualmente, atualizar no WhatsApp e manter todos esperando após cada bateria.": "Manually calculate points, update WhatsApp and keep everyone waiting after each heat.",
    "Um app completo com ranking, perfil do piloto e painel admin, publicado em produção no mesmo dia que a ideia foi gerada.": "A complete app with ranking, driver profile and admin panel, published to production on the same day the idea emerged.",
    "\"É completamente surreal imaginar o que dá pra fazer num domingo inspirado com o auxílio de IA, tirar toda a concepção do zero de um produto e sair production ready com o MVP dele no mesmo dia.\"": "\"It is completely surreal to imagine what you can do on an inspired Sunday with AI support, taking a product concept from zero and leaving production-ready with its MVP on the same day.\"",
    "— Otacilio Maia, co-criador": "— Otacilio Maia, co-creator",
    "o problema": "the problem",
    "Planilha. WhatsApp. Espera.": "Spreadsheet. WhatsApp. Waiting.",
    "A cada bateria, o mesmo fluxo manual se repetia.": "After every heat, the same manual flow repeated.",
    "etapa 01": "step 01",
    "Corrida termina": "Race ends",
    "Pilotos aguardam o resultado ser enviado pelo organizador via WhatsApp.": "Drivers wait for the result to be sent by the organizer through WhatsApp.",
    "etapa 02": "step 02",
    "Planilha manual": "Manual spreadsheet",
    "Calcula pontos de cada piloto, que somam para a classificação geral no campeonato.": "Calculates each driver's points, which add up to the overall championship standings.",
    "etapa 03": "step 03",
    "Post no WhatsApp": "WhatsApp post",
    "Resultados gerados e postados no grupo, sem contexto de evolução individual do corredor.": "Results generated and posted in the group, without context on each driver's individual progress.",
    "etapa 04": "step 04",
    "A planilha é o histórico": "The spreadsheet is the history",
    "O piloto acessa sua evolução individual, pontuação acumulada pela planilha.": "The driver accesses their individual progress and accumulated score through the spreadsheet.",
    "o artefato": "the artifact",
    "planilha de pontuação · 2025": "score spreadsheet · 2025",
    "TABELA DE CLASSIFICAÇÃO 2025": "2025 STANDINGS TABLE",
    "PILOTOS": "DRIVERS",
    "SOMA DOS PONTOS": "TOTAL POINTS",
    "Nomes fictícios · estrutura e dados originais preservados": "Fictional names · original structure and data preserved",
    "a oportunidade": "the opportunity",
    "Da planilha a um app completo.": "From spreadsheet to complete app.",
    "O sistema nasceu para substituir a planilha, mas evoluiu para um app público com identidade própria dando autonomia para o organizador e para cada piloto.": "The system was born to replace the spreadsheet, but evolved into a public app with its own identity, giving autonomy to the organizer and each driver.",
    "Ranking geral": "Overall ranking",
    "Pontuação acumulada e posição por temporada.": "Accumulated score and position by season.",
    "Calendário": "Calendar",
    "Próximas e anteriores baterias com detalhes.": "Upcoming and previous heats with details.",
    "Perfil do piloto": "Driver profile",
    "Nome, posição, melhor volta e evolução.": "Name, position, best lap and progress.",
    "Análise de corrida": "Race analysis",
    "Métricas, gráficos e vídeos da bateria.": "Metrics, charts and videos from the heat.",
    "Lap-to-lap": "Lap-to-lap",
    "Upload e validação de PDF pelo piloto.": "PDF upload and validation by the driver.",
    "Painel admin": "Admin panel",
    "Login simples e upload do PDF oficial.": "Simple login and official PDF upload.",
    "Pontuação automática": "Automatic scoring",
    "Tabela oficial, bônus pole/MV, penalizações.": "Official table, pole/best-lap bonuses and penalties.",
    "Código público no GitHub com documentação do processo.": "Public GitHub code with process documentation.",
    "processo ai-driven": "AI-driven process",
    "De rascunho a MVP em um domingo.": "From sketch to MVP on a Sunday.",
    "Sete etapas conectadas: cada ferramenta recebeu insumos concretos e entregou material para a próxima.": "Seven connected steps: each tool received concrete inputs and delivered material to the next.",
    "Observação da dor real": "Observation of real pain",
    "Otacilio percebeu o esforço manual do organizador para calcular pontos após cada bateria e atualizar o grupo de WhatsApp. A dor era real, concreta e repetível a cada corrida.": "Otacilio noticed the organizer's manual effort to calculate points after each heat and update the WhatsApp group. The pain was real, concrete and repeated in every race.",
    "Ideação em dupla": "Pair ideation",
    "Áudios gravados": "Recorded audios",
    "Amanda trouxe ideias de produto como o perfil do piloto com análises por corrida. As conversas foram gravadas em áudio, gerando material bruto de discovery para a próxima etapa.": "Amanda brought product ideas such as the driver profile with race-by-race analysis. The conversations were recorded as audio, generating raw discovery material for the next step.",
    "Wireframes manuais": "Manual wireframes",
    "Caderno": "Notebook",
    "Amanda desenhou os primeiros fluxos em caderno: Home, Ranking, Calendário, Perfil do Competidor, Detalhe da Corrida e Admin. Rascunhos simples, mas o artefato mais valioso de todo o processo.": "Amanda drew the first flows in a notebook: Home, Ranking, Calendar, Competitor Profile, Race Detail and Admin. Simple sketches became the most valuable artifact in the whole process.",
    "Requisitos e refinamento": "Requirements and refinement",
    "Os áudios e wireframes foram processados pelo ChatGPT para estruturar um documento de requisitos com regras de negócio, fluxos e decisões de produto, incluindo wireframes digitais complementares.": "The audios and wireframes were processed by ChatGPT to structure a requirements document with business rules, flows, product decisions and complementary digital wireframes.",
    "Sistema + Mockups": "System + Mockups",
    "Com os requisitos e wireframes como base, o Claude Design gerou design system completo com tipografia, tokens de cor, componentes e protótipos de todas as telas do app.": "Using requirements and wireframes as a base, Claude Design generated a complete design system with typography, color tokens, components and prototypes for every app screen.",
    "Implementação": "Implementation",
    "Com design system, mockups e requisitos definidos, o Codex implementou o sistema como web app PWA em Next.js. Quando os tokens do Claude acabaram, o Codex assumiu a implementação e entregou.": "With the design system, mockups and requirements defined, Codex implemented the system as a Next.js PWA. When the Claude tokens ran out, Codex took over the implementation and shipped it.",
    "Produto publicado e evolução contínua": "Published product and continuous evolution",
    "Em produção": "In production",
    "Em uma tarde e noite de domingo, o app foi publicado na Vercel e aberto no GitHub com documentação completa. O refinamento acontece de forma incremental, a cada nova etapa do campeonato.": "In one Sunday afternoon and evening, the app was published on Vercel and opened on GitHub with full documentation. Refinement happens incrementally, with each new championship stage.",
    "produto final": "final product",
    "Um app completo, publicado e open source.": "A complete, published and open source app.",
    "O MVP entrega um sistema funcional para organizar, publicar e acompanhar o campeonato, acessível a qualquer piloto pelo navegador.": "The MVP delivers a functional system to organize, publish and follow the championship, accessible to any driver from the browser.",
    "Temporadas": "Seasons",
    "Ranking histórico": "Historical ranking",
    "Detalhes e vídeos da bateria": "Heat details and videos",
    "Perfil do Piloto": "Driver Profile",
    "PERFIL": "PROFILE",
    "Nome, posição, melhor volta e evolução ao longo das etapas.": "Name, position, best lap and progress across stages.",
    "Evolução e melhor volta": "Progress and best lap",
    "Home pública": "Public home",
    "Próximo evento, contagem regressiva e pódio da temporada.": "Next event, countdown and season podium.",
    "Pontuação por etapa, posição geral e histórico da temporada.": "Stage score, overall position and season history.",
    "Próximas e anteriores baterias com local e data.": "Upcoming and previous heats with location and date.",
    "Detalhe da corrida": "Race detail",
    "Métricas, gráficos volta a volta e vídeos da bateria.": "Metrics, lap-by-lap charts and heat videos.",
    "Upload e validação de PDF de tempos pelo próprio piloto.": "Lap-time PDF upload and validation by the driver.",
    "Login simples e upload do PDF oficial da corrida.": "Simple login and official race PDF upload.",
    "Tabela oficial, bônus de pole e melhor volta, penalizações.": "Official table, pole and best-lap bonuses, penalties.",
    "Importação de PDF": "PDF import",
    "Processamento automático do report oficial de resultados.": "Automatic processing of the official results report.",
    "ia como parceira": "AI as a partner",
    "Cada ferramenta com seu papel.": "Each tool with its role.",
    "Discovery e Requisitos": "Discovery and Requirements",
    "Transcrição dos áudios, requisitos, regras de negócio e documento de produto.": "Audio transcription, requirements, business rules and product document.",
    "output → doc de requisitos": "output → requirements doc",
    "Design System e Mockups": "Design System and Mockups",
    "Design system completo e protótipos de todas as telas do app.": "Complete design system and prototypes for every app screen.",
    "output → tokens + mockups": "output → tokens + mockups",
    "PWA em Next.js com os tokens e mockups como base. Publicado na Vercel no mesmo dia.": "PWA in Next.js using tokens and mockups as a base. Published on Vercel the same day.",
    "output → app publicado": "output → published app",
    "Humanos ✦": "Humans ✦",
    "Contexto e Decisões": "Context and Decisions",
    "Problema, ideação, curadoria e refinamento. A IA acelerou o processo; as decisões foram humanas.": "Problem, ideation, curation and refinement. AI accelerated the process; the decisions were human.",
    "sempre presentes": "always present",
    "De um problema de fim de semana a um produto publicado, o VQM comprimiu meses de processo em horas.": "From a weekend problem to a published product, VQM compressed months of process into hours.",
    "Dores específicas geram os melhores produtos": "Specific pains generate the best products",
    "A especificidade de um campeonato entre amigos foi um trunfo, não uma limitação.": "The specificity of a championship among friends was an advantage, not a limitation.",
    "Rascunhos simples são insubstituíveis": "Simple sketches are irreplaceable",
    "Os wireframes em caderno foram mais claros que qualquer descrição em texto e guiaram todo o processo.": "Notebook wireframes were clearer than any text description and guided the whole process.",
    "Requisitos claros reduzem retrabalho com IA": "Clear requirements reduce AI rework",
    "A qualidade do output de cada ferramenta foi diretamente proporcional à clareza dos insumos fornecidos.": "The quality of each tool's output was directly proportional to the clarity of the inputs.",
    "MVP rápido pede refinamento incremental": "A quick MVP needs incremental refinement",
    "O sistema saiu em um dia. O refinamento acontece aos poucos, com uso real após cada bateria do campeonato.": "The system shipped in one day. Refinement happens gradually, through real use after each championship heat.",
    "Documentar o processo tem valor de produto": "Documenting the process has product value",
    "A documentação pública no GitHub sobre o processo com IA se tornou tão relevante quanto o sistema.": "The public GitHub documentation about the AI process became as relevant as the system itself.",
    "✦ fechamento": "✦ closing",
    "De uma planilha atualizada manualmente a um MVP publicado no mesmo dia.": "From a manually updated spreadsheet to an MVP published the same day.",
    "O Velocidade Quase Máxima mostra como IA, contexto real e decisões de produto podem acelerar a criação de soluções digitais úteis, mantendo qualidade, clareza e foco no problema.": "Velocidade Quase Máxima shows how AI, real context and product decisions can accelerate useful digital solutions while preserving quality, clarity and focus on the problem.",
    "Corrida": "Race",
    "Perfil · Corrida": "Profile · Race",
    "Home · Calendário": "Home · Calendar",
    "Wireframe Home + Calendário": "Wireframe Home + Calendar",
    "Wireframe Perfil + Corrida": "Wireframe Profile + Race",
    "Wireframe Calendário": "Wireframe Calendar",
    "Wireframe Perfil do Competidor": "Wireframe Competitor Profile",
    "Wireframe Corrida": "Wireframe Race",
    "Tela de Temporadas e Ranking": "Seasons and Ranking screen",
    "Tela de Detalhe da Corrida": "Race Detail screen",
    "Tela de Perfil do Piloto": "Driver Profile screen",
    "App VQM – Temporadas e Ranking": "VQM app – Seasons and Ranking",
    "App VQM – Perfil do Piloto": "VQM app – Driver Profile",
    "Acessar o app": "Open the app",
    "Ver documentação": "View documentation",
    "GitHub open source": "Open source on GitHub",
    "Catálogo de": "Project",
    "projetos.": "catalog.",
    "Uma visão geral dos cases de produto, design conversacional e experiências digitais.": "An overview of product, conversational design and digital experience case studies.",
    "Mai, do AprendiZAP Encceja": "Mai, from AprendiZAP Encceja",
    "Chatbot para WhatsApp que orienta parceiros iFood em uma jornada educacional simples, humana e acessível.": "WhatsApp chatbot that guides iFood partners through a simple, human and accessible educational journey.",
    "Assistente virtual para a Campus Party Nordeste 2024, criado para responder dúvidas no WhatsApp com clareza e contexto.": "Virtual assistant for Campus Party Nordeste 2024, created to answer questions on WhatsApp with clarity and context.",
    "Assistente virtual para a Campus Party Nordeste 2024 criado para WhatsApp.": "Virtual assistant for Campus Party Nordeste 2024, created for WhatsApp.",
    "Assistente conversacional do AprendiZAP que prepara parceiros iFood para o Encceja.": "AprendiZAP conversational assistant that prepares iFood partners for Encceja.",
    "Bot não oficial para participantes da Campus Party Nordeste 2024.": "Unofficial bot for Campus Party Nordeste 2024 attendees.",
    "Web app para acompanhar ranking, calendário e perfis de pilotos em campeonato amador de kart.": "Web app for tracking rankings, calendars and driver profiles in an amateur karting championship."
  };

  const reverseTranslations = Object.fromEntries(
    Object.entries(translations).map(([pt, en]) => [en, pt])
  );

  function normalizeText(value) {
    return String(value || "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
  }

  function normalizeLang(value) {
    const raw = typeof value === "string"
      ? value
      : value?.target?.value || value?.id || value?.currentTarget?.dataset?.langChoice || value?.target?.textContent || "";
    return String(raw).toLowerCase().startsWith("pt") ? "pt" : "en";
  }

  function getInitialLang() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "pt" || stored === "en") return stored;
    } catch {}
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language || ""];
    return langs.some((lang) => String(lang).toLowerCase().startsWith("pt")) ? "pt" : "en";
  }

  function setStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
  }

  function updateStaticSwitches(lang) {
    document.querySelectorAll("[data-lang-choice]").forEach((button) => {
      const active = normalizeLang(button.dataset.langChoice) === lang;
      button.setAttribute("aria-pressed", String(active));
      button.style.background = active ? "var(--color-primary)" : "transparent";
      button.style.color = active ? "var(--color-on-primary)" : "var(--text-muted)";
      button.style.boxShadow = active ? "var(--shadow-xs)" : "none";
    });
  }

  function translateTextNode(node, lang) {
    const text = node.nodeValue;
    const key = normalizeText(text);
    if (!key) return;
    const next = lang === "en" ? translations[key] : reverseTranslations[key];
    if (!next || next === key) return;
    const leading = text.match(/^\s*/)?.[0] || "";
    const trailing = text.match(/\s*$/)?.[0] || "";
    node.nodeValue = `${leading}${next}${trailing}`;
  }

  function translateAttributes(lang) {
    document.querySelectorAll("[title], [aria-label], [alt]").forEach((el) => {
      ["title", "aria-label", "alt"].forEach((attr) => {
        const value = el.getAttribute(attr);
        const key = normalizeText(value);
        const next = lang === "en" ? translations[key] : reverseTranslations[key];
        if (next) el.setAttribute(attr, next);
      });
    });
  }

  function translateExplicitNodes(lang) {
    document.querySelectorAll("[data-i18n-pt][data-i18n-en]").forEach((el) => {
      const next = lang === "en" ? el.dataset.i18nEn : el.dataset.i18nPt;
      if (typeof next === "string" && normalizeText(el.textContent) !== normalizeText(next)) {
        el.textContent = next;
      }
    });
  }

  function applyTranslations(lang = getInitialLang()) {
    const nextLang = normalizeLang(lang);
    document.documentElement.lang = nextLang === "pt" ? "pt-BR" : "en";
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest("script, style, template, textarea, input, code, pre")) return NodeFilter.FILTER_REJECT;
        return normalizeText(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => translateTextNode(node, nextLang));
    translateExplicitNodes(nextLang);
    translateAttributes(nextLang);
    updateStaticSwitches(nextLang);
  }

  function setLang(value) {
    const lang = normalizeLang(value);
    setStoredLang(lang);
    applyTranslations(lang);
    window.dispatchEvent(new CustomEvent("portfolio:langchange", { detail: { lang } }));
    return lang;
  }

  let scheduled = false;
  function scheduleApply() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(() => {
      scheduled = false;
      applyTranslations(getInitialLang());
    });
  }

  window.PortfolioI18n = {
    getInitialLang,
    normalizeLang,
    setLang,
    applyTranslations,
  };

  document.addEventListener("click", (event) => {
    const choice = event.target.closest("[data-lang-choice]");
    if (!choice) return;
    event.preventDefault();
    setLang(choice.dataset.langChoice);
  }, true);

  document.addEventListener("DOMContentLoaded", () => {
    applyTranslations(getInitialLang());
    setTimeout(scheduleApply, 80);
    setTimeout(scheduleApply, 350);
    const observer = new MutationObserver(scheduleApply);
    observer.observe(document.body, { childList: true, subtree: true });
  });
})();
