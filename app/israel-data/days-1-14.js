window.ISRAEL_PRACTICES = window.ISRAEL_PRACTICES || {};
Object.assign(window.ISRAEL_PRACTICES, {
  1: {
    p1: {
      partner: "Hannah · Compañera en CCBC",
      voice: "f",
      intro: "Es tu primer día en el campus de CCBC Jerusalem. Hannah se presenta contigo. Escucha cada pregunta y responde en inglés (sin traductor).",
      aiPrompt: "Act as Hannah, a warm American student on our first day at CCBC Jerusalem. I am Eli from Mexico (A2-B1). Ask me 6 short questions one by one about my name, where I am from, why I came to Jerusalem, and what I am excited about. Correct me gently at the end.",
      turns: [
        { q: "Hi! I'm Hannah. I just arrived from California. What's your name?", hint: "Saluda y di tu nombre.", model: "Hi Hannah! I'm Eli. It's so nice to meet you!" },
        { q: "Nice to meet you, Eli! Where are you from?", hint: "Di de qué país vienes.", model: "I'm from Mexico. It was a long flight, so I'm a little tired, but very happy to be here." },
        { q: "Wow, Mexico! Is this your first time in Israel?", hint: "Responde sí/no y cómo te sientes.", model: "Yes, it's my very first time in Israel! Everything here looks amazing." },
        { q: "What made you decide to come to CCBC Jerusalem?", hint: "Cuenta en 1–2 frases por qué viniste.", model: "I wanted to study the Bible deeply in the place where it happened and grow closer to God." },
        { q: "What do you do back home in Mexico?", hint: "Menciona tu profesión (accountant / lawyer).", model: "I'm a public accountant and lawyer in Mexico, and I just finished a one-year Bible institute." },
        { q: "Awesome! Would you like to grab coffee after orientation?", hint: "Acepta con entusiasmo.", model: "Yes, I'd love to! I definitely need an iced coffee right now." }
      ]
    },
    p2: {
      title: "Welcome to CCBC Jerusalem",
      voice: "f",
      intro: "Escucha el mensaje de bienvenida de una estudiante veterana en CCBC. Puedes bajar la velocidad si lo necesitas.",
      passage: "Welcome to Jerusalem! My first week at Bible College was exciting and a little overwhelming. Every morning we have breakfast together at eight, and then we walk to class with our Bibles and coffee. At first I was shy about speaking English, but everyone here is patient and kind. By the second week, the campus already feels like home.",
      questions: [
        { q: "What time do students have breakfast?", opts: ["At seven", "At eight", "At nine"], ans: 1, why: "Dice: 'Every morning we have breakfast together at eight'." },
        { q: "How did the speaker feel about speaking English at first?", opts: ["Shy", "Angry", "Bored"], ans: 0, why: "Dice: 'At first I was shy about speaking English'." },
        { q: "When did the campus start to feel like home?", opts: ["On the first day", "By the second week", "After two months"], ans: 1, why: "Dice: 'By the second week, the campus already feels like home'." }
      ],
      shadowing: [
        { en: "My first week was exciting and a little overwhelming.", es: "Mi primera semana fue emocionante y un poco abrumadora." },
        { en: "Every morning we have breakfast together at eight.", es: "Cada mañana desayunamos juntas a las ocho." },
        { en: "Everyone here is patient and kind.", es: "Todos aquí son pacientes y amables." },
        { en: "The campus already feels like home.", es: "El campus ya se siente como casa." }
      ]
    },
    p3: {
      topic: "Verb 'to be' + Presente para presentarte",
      intro: "Para presentarte sin trabarte usa 'I'm from…', 'I'm here to…' y 'This is my first time…'.",
      appLink: { label: "Abrir Como nativo: En una sola", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "Elige la forma natural: '___ my first time in Jerusalem.'", opts: ["This is", "It are", "There is"], ans: 0, tip: "Siempre decimos 'This is my first time in…' o 'It's my first time…'." },
        { type: "fill", before: "I'm from Mexico, and I ", after: " very excited to be here.", answers: ["am", "'m"], tip: "Con 'I' siempre va 'am'." },
        { type: "order", es: "Ordena: 'Vengo a estudiar la Biblia.'", words: ["I'm", "here", "to", "study", "the", "Bible."], answer: "I'm here to study the Bible.", tip: "'I'm here to + verbo' es la frase clave para presentar tu propósito." },
        { type: "mc", q: "¿Cuál suena más natural para aceptar un café?", opts: ["Yes, I'd love to!", "Yes, I want it.", "Yes, I am agree."], ans: 0, tip: "'I'd love to!' es cálido y natural." }
      ],
      native: [
        { expr: "wasn't he?", sounds: "wun-ny", es: "¿verdad? (pasado)", ex: "He was so friendly, wasn't he?" },
        { expr: "I'd love to!", sounds: "aid lov tu", es: "¡Me encantaría!", ex: "Grab coffee? Yes, I'd love to!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe tu presentación personal en inglés (6–8 líneas, sin traductor): quién eres, de dónde vienes, a qué te dedicas y por qué vas a CCBC Jerusalem.",
      starters: ["Hi! My name is Eli and I'm from…", "Back home in Mexico, I work as…", "I'm coming to Jerusalem because…", "This semester, I'm excited to…"],
      checklist: [
        { label: "Al menos 45 palabras en inglés", minWords: 45 },
        { label: "Incluye tu ciudad/país y tu propósito en CCBC" },
        { label: "Léelo en voz alta una vez" }
      ],
      example: "Hi! My name is Eli and I'm from Mexico. Back home I'm a public accountant and lawyer, and I recently graduated from a one-year Bible institute. I'm coming to CCBC Jerusalem to study the Bible deeply and grow in my faith. This is my first time in Israel, and I'm excited to meet new friends and practice my English every day."
    }
  },

  2: {
    p1: {
      partner: "Rachel · Amiga de estudio",
      voice: "f",
      intro: "Platica con Rachel sobre tu rutina diaria en México usando presente simple (wake up, work, study, go to bed).",
      aiPrompt: "Act as Rachel, a friendly student asking about my daily routine in Mexico (A2-B1). Ask 6 short questions one by one in simple present. Correct my verb endings (-s, do/does) gently at the end.",
      turns: [
        { q: "Hey Eli! What time do you usually wake up on weekdays?", hint: "Usa 'I usually wake up at…'", model: "I usually wake up at seven in the morning, and I always start with prayer and coffee." },
        { q: "Nice! Do you drink coffee or tea in the morning?", hint: "Di qué tomas y si sin lácteos (oat milk / black).", model: "I drink black coffee or coffee with oat milk, because I don't eat dairy." },
        { q: "What do you do during the morning?", hint: "Cuenta tu trabajo o estudio.", model: "In the morning I check my messages, work on client cases, and study English for an hour." },
        { q: "Where do you usually have lunch?", hint: "En casa o en la oficina.", model: "I usually eat lunch at home around two o'clock. I like simple, healthy meals." },
        { q: "How do you relax in the evening?", hint: "Música, leer, caminar, familia.", model: "In the evening I read my Bible, spend time with my sisters, or watch a short video in English." },
        { q: "What time do you normally go to sleep?", hint: "Usa 'I usually go to bed around…'", model: "I normally go to bed around eleven, though sometimes I stay up a bit later studying." }
      ]
    },
    p2: {
      title: "A Peaceful Morning Routine",
      voice: "f",
      intro: "Escucha cómo describe una estudiante su mañana antes de clases y responde las preguntas.",
      passage: "My morning routine is very simple. I wake up at six thirty and open the window to get fresh air. First, I make a cup of coffee and read one chapter of the Bible. Then I stretch for ten minutes and get ready for the day. When I start my morning calmly, I feel focused and grateful all afternoon.",
      questions: [
        { q: "What does she do right after waking up?", opts: ["Checks her phone", "Opens the window", "Takes a bus"], ans: 1, why: "Dice: 'I wake up at six thirty and open the window'." },
        { q: "How much of the Bible does she read?", opts: ["One verse", "One chapter", "Three chapters"], ans: 1, why: "Dice: 'read one chapter of the Bible'." },
        { q: "How does a calm morning make her feel?", opts: ["Sleepy", "Focused and grateful", "Rushed"], ans: 1, why: "Dice: 'I feel focused and grateful all afternoon'." }
      ],
      shadowing: [
        { en: "My morning routine is very simple.", es: "Mi rutina de mañana es muy sencilla." },
        { en: "First, I make a cup of coffee.", es: "Primero, preparo una taza de café." },
        { en: "Then I stretch for ten minutes.", es: "Luego me estiro diez minutos." },
        { en: "I feel focused and grateful all afternoon.", es: "Me siento enfocada y agradecida toda la tarde." }
      ]
    },
    p3: {
      topic: "Presente simple + adverbios de frecuencia",
      intro: "Recuerda: con he/she/it el verbo lleva -s ('She wakes up'). Los adverbios (always, usually, never) van ANTES del verbo normal.",
      appLink: { label: "Abrir Como nativo: Del día a día", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "Completa: 'My sister ___ coffee every morning.'", opts: ["drink", "drinks", "drinking"], ans: 1, tip: "Con 'my sister' (she) el verbo lleva -s: drinks." },
        { type: "order", es: "Ordena: 'Siempre estudio inglés en la mañana.'", words: ["I", "always", "study", "English", "in", "the", "morning."], answer: "I always study English in the morning.", tip: "'Always' va justo antes del verbo 'study'." },
        { type: "fill", before: "I ", after: " eat dairy because it makes me feel unwell.", answers: ["don't", "do not", "never"], tip: "Negación en presente con 'I': don't + verbo base." },
        { type: "mc", q: "¿Cuál pregunta está correcta?", opts: ["What time you wake up?", "What time do you wake up?", "What time does you wake up?"], ans: 1, tip: "Con 'you' siempre usamos el auxiliar 'do'." }
      ],
      native: [
        { expr: "grab a coffee", sounds: "grab a co-fi", es: "ir por un café rápido", ex: "I usually grab a coffee before class." },
        { expr: "get ready", sounds: "guet re-di", es: "alistarse / arreglarse", ex: "It takes me thirty minutes to get ready." }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz de 1–2 minutos (o escríbela abajo) describiendo tu mañana y tu noche en presente simple usando always, usually y sometimes.",
      starters: ["On a normal day, I usually wake up at…", "First, I always…", "In the afternoon, I…", "Before I go to bed, I sometimes…"],
      checklist: [
        { label: "Incluye al menos 5 verbos de rutina diaria" },
        { label: "Usa always, usually o sometimes" },
        { label: "Escucha tu grabación o léelo en voz alta" }
      ],
      example: "On a normal day, I usually wake up around seven. First, I always drink water and make black coffee. Then I study English for an hour before I start working. In the afternoon, I eat a simple lunch without dairy and finish my tasks. At night, I read my Bible and go to bed around eleven."
    }
  },

  3: {
    p1: {
      partner: "Daniel · Maestro de conversación",
      voice: "m",
      intro: "Cuéntale a Daniel en pasado simple sobre tu graduación del Instituto Bíblico y un recuerdo especial de diciembre.",
      aiPrompt: "Act as Daniel, an encouraging English conversation partner. Ask me 6 questions in simple past about my Bible institute graduation and a special memory from December. Help me fix irregular past verbs gently at the end.",
      turns: [
        { q: "Hey Eli! Tell me about something special that happened in December.", hint: "Usa verbos en pasado (graduated, celebrated, went).", model: "In December I celebrated a huge milestone—I finished my one-year Bible institute!" },
        { q: "Congratulations! How did you feel at the graduation?", hint: "Usa 'I felt…' (pasado de feel).", model: "I felt so grateful and proud, because it took a lot of discipline all year." },
        { q: "Who went with you to celebrate?", hint: "Usa 'went' o 'came'.", model: "My family and close friends came to celebrate with me, and we took lots of photos." },
        { q: "What was your favorite class during that year?", hint: "Usa 'My favorite class was…'", model: "My favorite class was studying the Gospels, because I learned so much about Jesus's life." },
        { q: "Did you do anything fun for Christmas?", hint: "Responde con 'Yes, we…'", model: "Yes, we had a warm dinner with my sisters and my dad, and we talked for hours." },
        { q: "What did you learn about yourself last year?", hint: "Usa 'I learned that…'", model: "I learned that when I stay consistent, I can reach big goals—like going to Israel!" }
      ]
    },
    p2: {
      title: "A December to Remember",
      voice: "m",
      intro: "Escucha esta historia corta en pasado y pon atención a los verbos regulares (-ed) e irregulares (went, felt, bought).",
      passage: "Last December, my friend Sofia decided to visit her grandparents in the mountains. She packed her warmest sweater and took an early morning bus. When she arrived, the air was cold and crisp, and her grandmother cooked hot soup. They spent the whole weekend talking, laughing, and looking at old family photos. Sofia came back home feeling refreshed and thankful.",
      questions: [
        { q: "How did Sofia travel to the mountains?", opts: ["By plane", "By bus", "By train"], ans: 1, why: "Dice: 'took an early morning bus'." },
        { q: "What did her grandmother cook?", opts: ["Hot soup", "Pasta", "Tacos"], ans: 0, why: "Dice: 'her grandmother cooked hot soup'." },
        { q: "How did Sofia feel when she came back?", opts: ["Stressed", "Refreshed and thankful", "Tired"], ans: 1, why: "Dice: 'feeling refreshed and thankful'." }
      ],
      shadowing: [
        { en: "She packed her warmest sweater.", es: "Empacó su suéter más calientito." },
        { en: "When she arrived, the air was cold and crisp.", es: "Cuando llegó, el aire estaba frío y fresco." },
        { en: "They spent the whole weekend talking and laughing.", es: "Pasaron todo el fin de semana platicando y riendo." },
        { en: "She came back home feeling thankful.", es: "Regresó a casa sintiéndose agradecida." }
      ]
    },
    p3: {
      topic: "Pasado simple: regulares (-ed) e irregulares",
      intro: "En afirmativo el verbo va en pasado ('I went'). En pregunta o negación usa DID y el verbo vuelve a su forma base ('Did you go?').",
      appLink: { label: "Abrir Como nativo: Debí haber", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "Completa: 'Last week I ___ a great book.'", opts: ["buyed", "bought", "buy"], ans: 1, tip: "El pasado irregular de 'buy' es 'bought'." },
        { type: "fill", before: "I ", after: " very happy at my graduation.", answers: ["felt", "was"], tip: "Pasado de 'feel' = felt; de 'be' = was." },
        { type: "mc", q: "Elige la pregunta correcta en pasado:", opts: ["Did you went to church?", "Did you go to church?", "Went you to church?"], ans: 1, tip: "Con 'Did', el verbo principal queda en forma base: 'go'." },
        { type: "order", es: "Ordena: 'Pasamos un gran momento juntas.'", words: ["We", "had", "a", "great", "time", "together."], answer: "We had a great time together.", tip: "'Have a great time' → en pasado 'had a great time'." }
      ],
      native: [
        { expr: "I should've known", sounds: "ai shud-ov noun", es: "Debí haberlo sabido", ex: "It rained again—I should've known!" },
        { expr: "didn't he?", sounds: "did-nee", es: "¿verdad? (pasado)", ex: "He told you the story, didn't he?" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe un párrafo de 6–8 líneas en pasado simple sobre el mejor momento de tu último mes (quién estuvo, qué pasó y cómo te sentiste).",
      starters: ["The best moment of my last month was…", "First, we went to…", "I felt so grateful because…", "I'll never forget when…"],
      checklist: [
        { label: "Al menos 50 palabras en pasado", minWords: 50 },
        { label: "Usa al menos 3 verbos irregulares (went, felt, had, took, spent)" },
        { label: "Léelo en voz alta cuidando la terminación -ed" }
      ],
      example: "The best moment of my last month was celebrating the end of the year with my family. First, we had a cozy dinner at home and talked about all our plans for 2027. I felt so grateful because we laughed a lot and prayed together for my trip to Israel. I took many pictures, and I realized how ready I am for this new chapter."
    }
  },

  4: {
    p1: {
      partner: "Sarah · Estudiante veterana de CCBC",
      voice: "f",
      intro: "Hoy practicas preguntas rápidas con DO, DOES y DID. Sarah ya estudió un semestre en Jerusalén: ¡entrevístala!",
      aiPrompt: "Act as Sarah, a returning student at CCBC Jerusalem. Let me interview you by asking fast questions with do, does, and did (A2-B1). Answer warmly in 2 sentences and invite my next question. Correct my question structure at the end.",
      turns: [
        { q: "Hey Eli! I studied at CCBC last semester. Ask me anything! Do you want to know about the classes first?", hint: "Pregúntale a qué hora empiezan las clases (What time do…?).", model: "Yes! What time do classes usually start in the morning?" },
        { q: "Classes start at nine, right after breakfast. What else do you want to ask about the teachers?", hint: "Pregunta usando DOES (Does the school… / Do the teachers…?).", model: "Do the teachers speak fast, or is it easy to follow them?" },
        { q: "They speak clearly and love helping international students! Ask me something about living in Jerusalem.", hint: "Pregunta con DO o DID sobre el clima o el transporte.", model: "Did you use the light rail every day, or did you walk to the Old City?" },
        { q: "We walked a lot and took the light rail too! Now ask me about the food on campus.", hint: "Pregunta usando DOES (Does the campus have…?).", model: "Does the campus kitchen have options without dairy?" },
        { q: "Yes, there are always salads, eggs, hummus, and fruit! What did you want to ask about weekend trips?", hint: "Pregunta usando DID (Where did you go…?).", model: "Where did you go on your favorite weekend trip in Israel?" },
        { q: "Galilee was my favorite! One last question—what do you want to ask me about making friends?", hint: "Haz una pregunta libre con DO/DID.", model: "Did you make friends from different countries quickly?" }
      ]
    },
    p2: {
      title: "Q&A with a Returning Student",
      voice: "f",
      intro: "Escucha este diálogo rápido de preguntas con do, does y did. Fíjate en cómo sube la voz al final de las preguntas de sí/no.",
      passage: "Do you need a jacket in Jerusalem in February? Yes, you definitely do! The mornings are sunny, but the evenings get chilly. Did I pack enough warm clothes? Not really, so I bought a cozy sweater in town. Does the campus have good Wi-Fi? Yes, it works great in the study lounge, so you can call your family anytime.",
      questions: [
        { q: "What is the weather like in Jerusalem evenings in February?", opts: ["Very hot", "Chilly", "Rainy all day"], ans: 1, why: "Dice: 'the evenings get chilly'." },
        { q: "What did the speaker buy in town?", opts: ["Boots", "A cozy sweater", "An umbrella"], ans: 1, why: "Dice: 'I bought a cozy sweater in town'." },
        { q: "Where does the Wi-Fi work great?", opts: ["In the study lounge", "Only outside", "At the bus stop"], ans: 0, why: "Dice: 'it works great in the study lounge'." }
      ],
      shadowing: [
        { en: "Do you need a jacket in February?", es: "¿Necesitas chamarra en febrero?" },
        { en: "Did I pack enough warm clothes?", es: "¿Empaqué suficiente ropa calientita?" },
        { en: "Does the campus have good Wi-Fi?", es: "¿El campus tiene buen Wi-Fi?" },
        { en: "You can call your family anytime.", es: "Puedes llamar a tu familia cuando quieras." }
      ]
    },
    p3: {
      topic: "Preguntas rápidas con DO / DOES / DID",
      intro: "Fórmula infalible: (Palabra WH) + DO / DOES / DID + persona + verbo en forma base. ¡Nunca pongas -s ni pasado en el verbo principal!",
      appLink: { label: "Abrir Gramática 5A en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "Completa: '___ your roommate speak Spanish?'", opts: ["Do", "Does", "Is"], ans: 1, tip: "'Your roommate' es tercera persona (she/he) → Does." },
        { type: "order", es: "Ordena: '¿Dónde compraste ese café?'", words: ["Where", "did", "you", "buy", "that", "coffee?"], answer: "Where did you buy that coffee?", tip: "WH (Where) + did + persona (you) + verbo base (buy)." },
        { type: "fill", before: "What time ", after: " the morning class start?", answers: ["does"], tip: "'The morning class' = it → does." },
        { type: "mc", q: "Detecta la oración CORRECTA:", opts: ["Did you liked the class?", "Did you like the class?", "Do you liked the class?"], ans: 1, tip: "Con 'Did', el verbo va sin -ed: 'like'." },
        { type: "order", es: "Ordena: '¿Te gusta estudiar aquí?'", words: ["Do", "you", "like", "studying", "here?"], answer: "Do you like studying here?", tip: "Pregunta sí/no en presente con 'you' → Do you…?" }
      ],
      native: [
        { expr: "Do you mind if…?", sounds: "du yu maind if", es: "¿Te molesta si…?", ex: "Do you mind if I sit here?" },
        { expr: "Did you catch that?", sounds: "did-yu cach dat", es: "¿Escuchaste / entendiste eso?", ex: "He spoke fast—did you catch that?" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe 8 preguntas reales que le harías a tus futuras compañeras o maestros en CCBC Jerusalem (mezcla DO, DOES y DID).",
      starters: ["Do you usually…?", "Does the campus have…?", "Where do you…?", "Did you visit…?"],
      checklist: [
        { label: "Al menos 45 palabras (8 preguntas)", minWords: 45 },
        { label: "Incluye al menos 2 preguntas con DO, 2 con DOES y 2 con DID" },
        { label: "Lee las 8 preguntas en voz alta con entonación de pregunta" }
      ],
      example: "1. Where are you from, and do you like living in Jerusalem? 2. What time do classes start every day? 3. Does the cafeteria have dairy-free options? 4. Does the campus have a laundry room? 5. Did you bring a warm coat for February? 6. Where did you buy your SIM card? 7. Do students usually study together at night? 8. Did you visit the Old City on your first weekend?"
    }
  },

  5: {
    p1: {
      partner: "David · Consejero de viaje",
      voice: "m",
      intro: "Habla con David sobre tus planes para enero, tu vuelo y tus metas en Israel usando 'going to' (planes) y 'will' (decisiones al momento / promesas).",
      aiPrompt: "Act as David, a travel mentor. Ask me 6 short questions about my plans for January, my flight to Israel, and what I'm going to do in Jerusalem (A2-B1). Help me distinguish 'going to' vs 'will' at the end.",
      turns: [
        { q: "Hey Eli! Your trip is coming up fast. What are you going to focus on in January?", hint: "Usa 'I'm going to…'", model: "In January I'm going to practice English two hours every day and prepare all my travel documents." },
        { q: "Smart plan! What are you going to pack for the weather in Jerusalem?", hint: "Ropa en capas (layers, warm coat, comfortable shoes).", model: "I'm going to pack warm layers, a good coat, and very comfortable walking shoes." },
        { q: "What is the first place you're going to visit when you arrive?", hint: "Old City, Western Wall, Garden Tomb…", model: "I'm going to walk through the Old City and visit the Garden Tomb as soon as I can." },
        { q: "If you get nervous at the airport, what will you do?", hint: "Usa 'I'll…' (I will).", model: "I'll take a deep breath, smile, and speak slowly and clearly." },
        { q: "Are you going to keep a journal during your semester?", hint: "Di sí y qué vas a anotar.", model: "Yes, I'm going to write down my notes from Bible class and new English words every night." },
        { q: "Promise me one thing: will you enjoy every single day there?", hint: "Usa 'I promise I will!'", model: "I promise I will! I'm going to make the most of every moment." }
      ]
    },
    p2: {
      title: "Plans for My First Week in Israel",
      voice: "m",
      intro: "Escucha cómo suenan 'going to' y su reducción hablada 'gonna' en inglés real.",
      passage: "Next month I'm going to fly to Tel Aviv for the spring semester. As soon as I land, I'm gonna get a local SIM card so I can message my family. On my first weekend, I'm going to explore the Old City with my new roommates. I know some things will feel unfamiliar at first, so I'll stay patient and ask questions whenever I need help.",
      questions: [
        { q: "What is the speaker going to get right after landing?", opts: ["A taxi", "A local SIM card", "A new suitcase"], ans: 1, why: "Dice: 'I'm gonna get a local SIM card'." },
        { q: "Who is the speaker going to explore the Old City with?", opts: ["Alone", "With new roommates", "With a tour guide"], ans: 1, why: "Dice: 'explore the Old City with my new roommates'." },
        { q: "How will the speaker handle unfamiliar things?", opts: ["Stay patient and ask questions", "Stay inside", "Use a translator only"], ans: 0, why: "Dice: 'I'll stay patient and ask questions'." }
      ],
      shadowing: [
        { en: "Next month I'm going to fly to Tel Aviv.", es: "El próximo mes voy a volar a Tel Aviv." },
        { en: "I'm gonna get a local SIM card.", es: "Voy a conseguir una SIM local." },
        { en: "I'll stay patient and ask questions.", es: "Mantendré la paciencia y haré preguntas." },
        { en: "I'm going to make the most of it.", es: "Voy a aprovecharlo al máximo." }
      ]
    },
    p3: {
      topic: "Futuro práctico: going to (gonna) vs. will",
      intro: "'Going to' = plan que ya tienes decidido. 'Will' = decisión espontánea, promesa o predicción. En hablado, 'going to' suele sonar 'gonna'.",
      appLink: { label: "Abrir Como nativo: En el habla", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "Ya compraste tu boleto. Elige la opción natural:", opts: ["I'm going to fly in February.", "I fly in February will.", "I going to fly in February."], ans: 0, tip: "Plan ya decidido: am/is/are + going to + verbo." },
        { type: "fill", before: "Don't worry, I ", after: " text you as soon as I land.", answers: ["will", "'ll"], tip: "Promesa o decisión en el momento → will / 'll." },
        { type: "order", es: "Ordena: 'Voy a estudiar dos horas al día.'", words: ["I'm", "going", "to", "study", "two", "hours", "a", "day."], answer: "I'm going to study two hours a day.", tip: "Recuerda incluir 'to' después de 'going'." },
        { type: "mc", q: "¿Qué significa 'I'm gonna grab coffee'?", opts: ["I'm going to grab coffee", "I went to grab coffee", "I have to grab coffee"], ans: 0, tip: "'Gonna' = 'going to' en inglés hablado informal." }
      ],
      native: [
        { expr: "gonna", sounds: "go-na", es: "going to (voy a…)", ex: "I'm gonna study before dinner." },
        { expr: "wanna", sounds: "wo-na", es: "want to (quiero…)", ex: "Do you wanna walk to the cafe?" },
        { expr: "gotta", sounds: "go-ta", es: "got to (tengo que…)", ex: "I gotta pack my suitcase tonight." }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz de 1–2 min (o escríbelo abajo) sobre: 'What I'm going to do in my first week in Jerusalem'.",
      starters: ["In my first week in Jerusalem, I'm going to…", "First, I'll…", "I'm also going to…", "I know I'll feel…"],
      checklist: [
        { label: "Usa 'I'm going to' al menos 3 veces" },
        { label: "Usa 'I'll' (will) al menos 1 vez" },
        { label: "Dilo con ritmo fluido sin traducir mentalmente" }
      ],
      example: "In my first week in Jerusalem, I'm going to settle into my room and meet my roommates. First, I'll unpack my clothes and organize my Bible study desk. I'm also going to walk around the neighborhood and find a cozy coffee shop. I know I'll feel a little nervous speaking English at first, but I'm going to enjoy every single day."
    }
  },

  6: {
    p1: {
      partner: "Liam · Barista y recepción",
      voice: "m",
      intro: "Practica pedir favores y ordenar con cortesía usando COULD, WOULD y CAN en un café y en recepción.",
      aiPrompt: "Act as Liam, a polite cafe barista and campus desk helper. Practice polite requests using could, would, and can (A2-B1). Give me 6 mini-situations one by one and help me sound warm and natural.",
      turns: [
        { q: "Good morning! Welcome to the cafe. What can I get for you today?", hint: "Usa 'Could I get… please?'", model: "Good morning! Could I get an iced latte with oat milk, please?" },
        { q: "Sure thing! Would you like anything to eat with that?", hint: "Responde amablemente (Yes, I'd like… / No, thank you).", model: "Yes, I'd like a plain croissant, please. Is it dairy-free?" },
        { q: "We have a great vegan almond muffin! Should I warm it up for you?", hint: "Pide que sí con 'Yes, please, if you don't mind.'", model: "Yes, please, that would be wonderful!" },
        { q: "Now imagine you're at the campus desk and need the Wi-Fi password. How would you ask?", hint: "Usa 'Could you tell me…?'", model: "Excuse me, could you tell me the Wi-Fi password, please?" },
        { q: "What if the room is a little cold and you want to close the window?", hint: "Usa 'Would you mind if I…?'", model: "Would you mind if I closed the window? It's a bit chilly." },
        { q: "And how do you ask a teacher to repeat a word slowly?", hint: "Usa 'Could you please repeat…?'", model: "Excuse me, could you repeat that word a little more slowly, please?" }
      ]
    },
    p2: {
      title: "Polite Requests Everywhere",
      voice: "m",
      intro: "Escucha cómo 'could' y 'would' suavizan cualquier petición en inglés y te hacen sonar súper educada.",
      passage: "In English, adding could or would instantly makes your request warmer. Instead of saying 'Give me water,' say 'Could I have a glass of water, please?' At a school or airport, you can say 'Could you help me find room twelve?' or 'Would you mind repeating that?' People respond with a smile when you use polite modals.",
      questions: [
        { q: "Which sentence sounds warmer in English?", opts: ["Give me water.", "Could I have a glass of water, please?", "Water now."], ans: 1, why: "Dice: 'say Could I have a glass of water, please?'." },
        { q: "What phrase can you use to ask someone to repeat?", opts: ["Say again!", "Would you mind repeating that?", "Repeat now."], ans: 1, why: "Dice: 'Would you mind repeating that?'." },
        { q: "How do people respond when you use polite modals?", opts: ["With a smile", "With confusion", "Slowly"], ans: 0, why: "Dice: 'People respond with a smile'." }
      ],
      shadowing: [
        { en: "Could I have a glass of water, please?", es: "¿Me podría dar un vaso de agua, por favor?" },
        { en: "Could you help me find room twelve?", es: "¿Me podría ayudar a encontrar el salón 12?" },
        { en: "Would you mind repeating that?", es: "¿Le importaría repetir eso?" },
        { en: "That would be wonderful, thank you!", es: "¡Sería maravilloso, gracias!" }
      ]
    },
    p3: {
      topic: "Modales amables: could, would, can",
      intro: "Después de can, could y would, el verbo SIEMPRE va en forma base (sin 'to'): 'Could you help me?' (NO 'Could you to help').",
      appLink: { label: "Abrir Como nativo: Habría podido", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "Elige la petición más educada:", opts: ["Could you to help me?", "Could you help me, please?", "Can you helping me?"], ans: 1, tip: "Nunca pongas 'to' después de could/can/would." },
        { type: "order", es: "Ordena: '¿Te importaría hablar más lento?'", words: ["Would", "you", "mind", "speaking", "more", "slowly?"], answer: "Would you mind speaking more slowly?", tip: "Después de 'Would you mind' el verbo lleva -ing." },
        { type: "fill", before: "I ", after: " like an iced coffee with oat milk, please.", answers: ["would", "'d"], tip: "'I would like' / 'I'd like' = Me gustaría." },
        { type: "mc", q: "¿Qué significa 'I could've stayed longer'?", opts: ["Podría haberme quedado más tiempo", "Me quedé más tiempo", "Me voy a quedar"], ans: 0, tip: "'Could've' = could have (habría podido)." }
      ],
      native: [
        { expr: "Could I get…?", sounds: "cud ai guet", es: "¿Me das…? (en café/restaurante)", ex: "Could I get a napkin, please?" },
        { expr: "I could've sworn", sounds: "ai cud-ov sworn", es: "Habría jurado que…", ex: "I could've sworn I put my keys here." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe 6 peticiones reales y educadas que usarás en Israel (café, aeropuerto, clase, campus, farmacia y taxi) usando could, would y can.",
      starters: ["Could I get… please?", "Excuse me, could you tell me…?", "Would you mind…?", "I'd like to…"],
      checklist: [
        { label: "6 frases completas (mínimo 45 palabras)", minWords: 45 },
        { label: "Usa could, would y can sin poner 'to' después del modal" },
        { label: "Léelas en voz alta con tono amable" }
      ],
      example: "1. Could I get an iced Americano with oat milk, please? 2. Excuse me, could you tell me which gate goes to Tel Aviv? 3. Would you mind speaking a little slower, please? 4. Could you show me where the library is? 5. I'd like a gentle, fragrance-free moisturizer, please. 6. Can we pay by credit card here?"
    }
  },

  7: {
    p1: {
      partner: "Hannah · Repaso Semana 1",
      voice: "f",
      intro: "¡Cerramos la Semana 1! Charla libre mezclando presente, pasado y futuro con Hannah.",
      aiPrompt: "Act as Hannah doing a friendly Week 1 review chat with me in English (A2-B1). Mix present, past, future, and polite questions across 6 turns. At the end, list my top 3 strengths and 3 things to watch.",
      turns: [
        { q: "Happy Day 7, Eli! How did your first week of intense English practice go?", hint: "Responde en pasado (It went well / I practiced…).", model: "It went really well! I practiced every day and I already feel more confident speaking." },
        { q: "What was the easiest part for you this week?", hint: "Usa 'The easiest part was…'", model: "The easiest part was talking about my daily routine and my plans for Jerusalem." },
        { q: "And what was the most challenging part?", hint: "Usa 'The hardest part was…'", model: "The hardest part was remembering irregular past verbs when I speak fast." },
        { q: "Do you listen to English every morning now?", hint: "Responde en presente simple.", model: "Yes, I listen to a short video or Bible teaching with English subtitles every morning." },
        { q: "What are you going to improve next week?", hint: "Usa 'Next week I'm going to…'", model: "Next week I'm going to practice connectors and natural listening so I don't freeze." },
        { q: "Could you give yourself one encouraging sentence in English right now?", hint: "Dite algo bonito en inglés.", model: "I'm proud of my discipline, and step by step I'm getting ready for Israel!" }
      ]
    },
    p2: {
      title: "Small Steps Every Day",
      voice: "f",
      intro: "Escucha este audio de cierre de semana. Intenta entender todo primero sin ver el texto, luego verifica.",
      passage: "Learning a language is not about being perfect in one day. Last Monday I felt nervous every time I opened my mouth in English. This week I listened for thirty minutes a day, repeated phrases out loud, and wrote short paragraphs. Now I still make mistakes, and that's okay—because people understand me, and tomorrow I'm going to speak even more smoothly.",
      questions: [
        { q: "How did the speaker feel last Monday?", opts: ["Confident", "Nervous", "Excited"], ans: 1, why: "Dice: 'Last Monday I felt nervous'." },
        { q: "How long did she listen each day?", opts: ["10 minutes", "30 minutes", "2 hours"], ans: 1, why: "Dice: 'listened for thirty minutes a day'." },
        { q: "Why is she okay with making mistakes?", opts: ["Because people understand her", "Because she stopped speaking", "Because she writes in Spanish"], ans: 0, why: "Dice: 'because people understand me'." }
      ],
      shadowing: [
        { en: "It's not about being perfect in one day.", es: "No se trata de ser perfecta en un día." },
        { en: "I still make mistakes, and that's okay.", es: "Todavía cometo errores, y está bien." },
        { en: "People understand me.", es: "La gente me entiende." },
        { en: "Step by step I'm getting ready.", es: "Paso a paso me estoy preparando." }
      ]
    },
    p3: {
      topic: "Repaso mixto Semana 1 (Presente, Pasado, Futuro, Modales)",
      intro: "Mezclamos todo lo de la Semana 1 para que cambies de tiempo sin pensarlo.",
      appLink: { label: "Abrir Quiz de Como nativo", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "'Yesterday I ___ to a Bible teaching in English.'", opts: ["listen", "listened", "listening"], ans: 1, tip: "Yesterday → pasado simple: listened." },
        { type: "mc", q: "'Next week I ___ practice airport conversations.'", opts: ["going to", "am going to", "went to"], ans: 1, tip: "Siempre incluye 'am' antes de 'going to'." },
        { type: "fill", before: "___ ", after: " you like studying with audio?", answers: ["Do", "do"], tip: "Pregunta en presente con 'you' → Do." },
        { type: "order", es: "Ordena: '¿Podrías ayudarme con esto?'", words: ["Could", "you", "help", "me", "with", "this?"], answer: "Could you help me with this?", tip: "Could + persona + verbo base." }
      ],
      native: [
        { expr: "step by step", sounds: "step bai step", es: "paso a paso", ex: "Step by step, my English is improving." },
        { expr: "that's okay", sounds: "dats o-kei", es: "está bien / no pasa nada", ex: "I made a mistake, and that's okay." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Resumen de Semana 1 (6–8 líneas): ¿qué lograste esta semana, qué te gustó más y cuáles fueron tus 5 palabras estrella?",
      starters: ["This week I completed my first seven days of…", "What helped me the most was…", "Next week I'm going to…", "My five favorite new words are:"],
      checklist: [
        { label: "Al menos 50 palabras", minWords: 50 },
        { label: "Mezcla pasado (lo que hiciste) y futuro (lo que harás)" },
        { label: "Incluye tus 5 palabras estrella de la semana" }
      ],
      example: "This week I completed my first seven days of the Israel English plan! I practiced speaking every day, reviewed present, past, and future, and listened to English without Spanish subtitles. What helped me the most was repeating phrases out loud. Next week I'm going to focus on connectors and faster listening. My five favorite words are: grateful, chilly, layover, gentle, and smooth."
    }
  },

  8: {
    p1: {
      partner: "Maya · Compañera de CCBC",
      voice: "f",
      intro: "Juega 'Have you ever…?' con Maya usando Present Perfect (have/has + participio) para hablar de experiencias de vida.",
      aiPrompt: "Act as Maya playing 'Have you ever...?' with me in English (A2-B1) about travel, food, music, and Bible study. Ask 6 fun questions one by one and help me use have/has + past participle naturally.",
      turns: [
        { q: "Let's play 'Have you ever'! First one: Have you ever traveled outside Mexico?", hint: "Usa 'Yes, I have…' o 'No, I haven't…'", model: "Yes, I have! I've visited the United States, and now Israel will be my biggest adventure." },
        { q: "Have you ever tried Middle Eastern food, like hummus or falafel?", hint: "Cuenta si ya lo probaste.", model: "Yes, I've tried hummus and pita bread, and I really liked them!" },
        { q: "Have you ever played an instrument at church?", hint: "Menciona el piano si quieres.", model: "Yes, I've played the piano and I love worship music." },
        { q: "Have you ever read a whole book of the Bible in English?", hint: "Usa 'I haven't… yet' si aún no.", model: "I haven't read a whole book in English yet, but I've started reading short chapters." },
        { q: "Have you ever taken a flight longer than ten hours?", hint: "Responde con 'Yes, I have' o 'No, never, this will be…'", model: "No, I've never taken such a long flight! This will be my first one." },
        { q: "Now ask me one 'Have you ever…?' question!", hint: "Empieza con 'Have you ever…?'", model: "Have you ever visited Mexico or eaten authentic Mexican food?" }
      ]
    },
    p2: {
      title: "Things I Have Never Done Before",
      voice: "f",
      intro: "Escucha cómo se usa 'I've been', 'I've never' y 'yet' en conversación natural.",
      passage: "Have you ever moved to another country for a semester? I've traveled a few times, but I've never lived abroad before. Over the last two weeks, I've practiced English every single day, and I've already noticed a big difference. I haven't packed my suitcase yet, though—I'll do that closer to February!",
      questions: [
        { q: "Has the speaker lived abroad before?", opts: ["Yes, twice", "No, never", "Yes, in Israel"], ans: 1, why: "Dice: 'I've never lived abroad before'." },
        { q: "What has she noticed over the last two weeks?", opts: ["A big difference in her English", "That packing is hard", "Nothing yet"], ans: 0, why: "Dice: 'I've already noticed a big difference'." },
        { q: "Has she packed her suitcase yet?", opts: ["Yes", "Not yet", "Half of it"], ans: 1, why: "Dice: 'I haven't packed my suitcase yet'." }
      ],
      shadowing: [
        { en: "I've never lived abroad before.", es: "Nunca he vivido en el extranjero antes." },
        { en: "I've already noticed a big difference.", es: "Ya noté una gran diferencia." },
        { en: "I haven't packed my suitcase yet.", es: "Todavía no he empacado mi maleta." },
        { en: "Have you ever tried falafel?", es: "¿Alguna vez has probado el falafel?" }
      ]
    },
    p3: {
      topic: "Present Perfect: Have / Has + Participio",
      intro: "Usa 'have/has + participio' para experiencias sin fecha exacta ('I've been to…') y con 'ever', 'never', 'already', 'yet'.",
      appLink: { label: "Abrir Como nativo: Seguro que", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "Completa: 'Have you ever ___ to Jerusalem?'", opts: ["go", "went", "been"], ans: 2, tip: "Para experiencias de viaje usamos 'been' (participio de be)." },
        { type: "fill", before: "I haven't finished packing ", after: ".", answers: ["yet"], tip: "En negación al final de la oración usamos 'yet' (todavía)." },
        { type: "order", es: "Ordena: 'Nunca he tomado un vuelo tan largo.'", words: ["I've", "never", "taken", "such", "a", "long", "flight."], answer: "I've never taken such a long flight.", tip: "'Never' va entre 'have' y el participio 'taken'." },
        { type: "mc", q: "Completa: 'She ___ already finished her homework.'", opts: ["have", "has", "is"], ans: 1, tip: "Con he/she/it usamos 'has'." }
      ],
      native: [
        { expr: "It must've been amazing", sounds: "it must-ov bin", es: "Seguro que estuvo increíble", ex: "Your graduation must've been amazing!" },
        { expr: "not yet", sounds: "not yet", es: "todavía no", ex: "Have you packed? Not yet!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe 7 oraciones sobre tu vida usando Present Perfect: 4 cosas que ya has hecho ('I've already…') y 3 cosas que aún no haces ('I haven't… yet').",
      starters: ["I've already…", "I've visited…", "I've never…", "I haven't… yet."],
      checklist: [
        { label: "7 oraciones completas (mínimo 45 palabras)", minWords: 45 },
        { label: "Usa correctamente 'already', 'never' y 'yet'" },
        { label: "Lee las 7 en voz alta contrayendo 'I've'" }
      ],
      example: "1. I've already graduated from my Bible institute. 2. I've visited the United States before. 3. I've started studying English every single day. 4. I've tried hummus and really enjoyed it. 5. I've never lived in another country. 6. I haven't packed my suitcase for Israel yet. 7. I haven't met my roommates in person yet, but I'm excited!"
    }
  },

  9: {
    p1: {
      partner: "Noah · Coordinador de horario",
      voice: "m",
      intro: "Organiza un itinerario de 3 días con Noah usando bien las preposiciones IN, ON y AT.",
      aiPrompt: "Act as Noah helping me organize a 3-day schedule in Jerusalem using prepositions in, on, and at (A2-B1). Ask 6 short questions about times, days, and places. Correct any in/on/at mistakes at the end.",
      turns: [
        { q: "Hi Eli! Let's plan your first three days. What time do you arrive at the airport?", hint: "Horas exactas llevan AT ('at 3:00 PM').", model: "My flight arrives at Tel Aviv airport at three in the afternoon." },
        { q: "Got it! Which day of the week does orientation start?", hint: "Días llevan ON ('on Thursday').", model: "Orientation starts on Thursday, February eighteenth." },
        { q: "Do you prefer studying in the morning or at night?", hint: "'in the morning' / 'at night'.", model: "I focus much better in the morning, right after coffee." },
        { q: "Where should we meet for lunch on Friday?", hint: "Usa AT para un punto exacto ('at the cafe') o IN para ciudad.", model: "Let's meet at the cafe next to the campus at one o'clock." },
        { q: "What season is it in Jerusalem in February?", hint: "Meses llevan IN ('in February').", model: "In February it's still winter in Jerusalem, so I'll wear a jacket." },
        { q: "What do you want to do on Saturday afternoon?", hint: "'on Saturday afternoon'.", model: "On Saturday afternoon I want to walk in the Old City and take photos." }
      ]
    },
    p2: {
      title: "Three Days in Jerusalem",
      voice: "m",
      intro: "Escucha cómo se combinan AT (horas/puntos), ON (días/fechas) e IN (meses/partes del día).",
      passage: "On Thursday morning, we meet at nine o'clock at the main gate. In the afternoon, we have our first orientation session in the library. On Friday, we visit the market at noon and eat lunch together. In February, the sun sets early, so at six in the evening we come back to campus for dinner and fellowship.",
      questions: [
        { q: "Where do they meet on Thursday morning?", opts: ["In the library", "At the main gate", "At the market"], ans: 1, why: "Dice: 'at nine o'clock at the main gate'." },
        { q: "When do they visit the market?", opts: ["On Thursday", "On Friday at noon", "On Sunday"], ans: 1, why: "Dice: 'On Friday, we visit the market at noon'." },
        { q: "Why do they come back at six in the evening?", opts: ["Because the sun sets early in February", "Because it rains", "Because classes start"], ans: 0, why: "Dice: 'In February, the sun sets early'." }
      ],
      shadowing: [
        { en: "We meet at nine o'clock at the main gate.", es: "Nos vemos a las nueve en la puerta principal." },
        { en: "In the afternoon, we have orientation.", es: "En la tarde tenemos orientación." },
        { en: "On Friday, we visit the market at noon.", es: "El viernes visitamos el mercado al mediodía." },
        { en: "At six in the evening we come back for dinner.", es: "A las seis de la tarde regresamos a cenar." }
      ]
    },
    p3: {
      topic: "Preposiciones IN / ON / AT",
      intro: "Regla de oro: AT = hora exacta / lugar puntual (at 8, at night, at the airport). ON = días y fechas (on Monday, on Feb 18). IN = meses, años, ciudades, mañana/tarde.",
      appLink: { label: "Abrir Preposiciones en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "'My semester starts ___ February 18.'", opts: ["in", "on", "at"], ans: 1, tip: "Fecha exacta (mes + día) siempre lleva ON." },
        { type: "fill", before: "I usually study ", after: " the morning, not at night.", answers: ["in"], tip: "'in the morning / in the afternoon / in the evening', pero 'at night'." },
        { type: "mc", q: "'Let's meet ___ 7:30 ___ the coffee shop.'", opts: ["on / in", "at / at", "in / on"], ans: 1, tip: "Hora exacta = at; punto de reunión = at." },
        { type: "order", es: "Ordena: 'El lunes tenemos clase a las nueve.'", words: ["On", "Monday", "we", "have", "class", "at", "nine."], answer: "On Monday we have class at nine.", tip: "Día = On; hora = at." }
      ],
      native: [
        { expr: "at noon / at midnight", sounds: "at nun", es: "al mediodía / a medianoche", ex: "Let's grab lunch at noon." },
        { expr: "on time", sounds: "on taim", es: "puntual / a tiempo", ex: "I always like to arrive on time." }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz de 1–2 min (o escríbela) explicando tu horario ideal de un día en CCBC usando IN, ON y AT.",
      starters: ["On weekdays, I wake up at…", "In the morning, we have…", "At noon, I'll…", "At night, I usually…"],
      checklist: [
        { label: "Usa al menos 2 veces AT, 2 veces ON y 2 veces IN" },
        { label: "Incluye horarios, días y lugares concretos" },
        { label: "Escúchate o léelo en voz alta" }
      ],
      example: "On weekdays at CCBC, I want to wake up at seven in the morning. At eight o'clock we have breakfast in the dining room, and classes start at nine. In the afternoon, I'll study in the courtyard or at a cozy cafe. On weekends, I want to visit historic places in Jerusalem and call my family at night."
    }
  },

  10: {
    p1: {
      partner: "Chloe · Charla con conectores",
      voice: "f",
      intro: "Entrena para NO quedarte callada: responde cada pregunta de Chloe usando conectores naturales (actually, honestly, I mean, so, by the way).",
      aiPrompt: "Act as Chloe having a casual chat with me (A2-B1). Ask 6 fun opinion questions one by one and encourage me to use natural connectors like actually, honestly, I mean, so, and by the way.",
      turns: [
        { q: "Are you a morning person or a night owl?", hint: "Empieza con 'Honestly,…'", model: "Honestly, I'm more of a morning person—as long as I have my coffee!" },
        { q: "Do you like spicy food?", hint: "Usa 'Actually,…'", model: "Actually, even though I'm Mexican, I prefer mild food because I have a sensitive stomach." },
        { q: "Is English grammar hard for you?", hint: "Usa 'I mean,…' para matizar.", model: "Sometimes! I mean, I understand the rules, I just need more practice speaking fast." },
        { q: "What kind of music do you listen to while studying?", hint: "Usa 'Usually… so…'", model: "I like soft piano or worship instrumentals, so I can focus without getting distracted." },
        { q: "Do you prefer warm weather or cool weather?", hint: "Usa 'To be honest,…'", model: "To be honest, I love cool, sunny mornings where I can wear a cozy sweater." },
        { q: "Anything else you want to tell me before we go?", hint: "Usa 'By the way,…'", model: "By the way, thank you for practicing with me—this really helps my confidence!" }
      ]
    },
    p2: {
      title: "How Native Speakers Buy Time",
      voice: "f",
      intro: "Escucha cómo los nativos usan conectores para pensar sin hacer silencios incómodos.",
      passage: "When you speak English, you don't have to answer in one second. Native speakers use little bridges all the time! They say 'Honestly, I'm not sure,' or 'Let me think for a second.' When they want to explain something better, they say 'What I mean is…' And to change the topic gently, they simply say 'By the way!'",
      questions: [
        { q: "Why do native speakers use connectors like 'Let me think'?", opts: ["To buy time naturally", "To end the call", "To sound formal"], ans: 0, why: "Les ayuda a pensar sin silencios incómodos." },
        { q: "Which phrase helps explain an idea more clearly?", opts: ["By the way", "What I mean is…", "See you later"], ans: 1, why: "Dice: 'When they want to explain something better, they say What I mean is…'." },
        { q: "What do you say to gently change the topic?", opts: ["Actually", "By the way", "Honestly"], ans: 1, why: "Dice: 'to change the topic gently, they simply say By the way'." }
      ],
      shadowing: [
        { en: "Honestly, I'm not sure yet.", es: "Honestamente, todavía no estoy segura." },
        { en: "Let me think for a second.", es: "Déjame pensar un segundo." },
        { en: "What I mean is, it's really meaningful.", es: "Lo que quiero decir es que es muy significativo." },
        { en: "By the way, where did you get that?", es: "Por cierto, ¿dónde conseguiste eso?" }
      ]
    },
    p3: {
      topic: "Conectores naturales para sonar fluida",
      intro: "Ojo con el falso amigo: 'Actually' NO significa 'actualmente', significa 'de hecho / en realidad'.",
      appLink: { label: "Abrir Como nativo: En una sola", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "¿Qué significa 'Actually, I'm from Mexico'?", opts: ["Actualmente soy de México", "De hecho, soy de México", "Activamente soy de México"], ans: 1, tip: "'Actually' = de hecho / en realidad. 'Actualmente' = currently." },
        { type: "mc", q: "Quieres cambiar de tema suavemente. ¿Qué usas?", opts: ["By the way,…", "Because of…", "However,…"], ans: 0, tip: "'By the way' = Por cierto." },
        { type: "fill", before: "Let me ", after: " for a second…", answers: ["think"], tip: "Frase oro para ganar 3 segundos mientras piensas." },
        { type: "order", es: "Ordena: 'Honestamente, me encanta estudiar aquí.'", words: ["Honestly,", "I", "really", "love", "studying", "here."], answer: "Honestly, I really love studying here.", tip: "'Honestly,' al inicio suena súper natural." }
      ],
      native: [
        { expr: "Actually…", sounds: "ak-chu-a-li", es: "De hecho / en realidad", ex: "Actually, I prefer iced coffee." },
        { expr: "By the way…", sounds: "bai da uei", es: "Por cierto…", ex: "By the way, what time is class tomorrow?" }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba 1–2 minutos (o escribe) opinando sobre un tema sencillo (tu café favorito, por qué te gusta estudiar o tu estación favorita) usando al menos 4 conectores: actually, honestly, I mean, so, by the way.",
      starters: ["Honestly, my favorite…", "Actually, people think…", "What I mean is…", "By the way,…"],
      checklist: [
        { label: "Usa al menos 4 conectores distintos" },
        { label: "Evita traducir 'actually' como actualmente" },
        { label: "Habla con pausas naturales usando conectores" }
      ],
      example: "Honestly, I love cozy coffee shops more than noisy restaurants. Actually, I do my best studying when I have a quiet table and an iced latte. What I mean is, a calm environment helps me think clearly in English. So whenever I arrive in a new city, I look for a nice cafe first. By the way, I can't wait to try coffee in Jerusalem!"
    }
  },

  11: {
    p1: {
      partner: "Grace · Amiga curiosa",
      voice: "f",
      intro: "Describe a tu familia, tu ciudad y lo que sientes por Israel usando adjetivos ricos (evita decir siempre 'nice' o 'good').",
      aiPrompt: "Act as Grace asking me to describe my family, my city in Mexico, and how I picture Jerusalem (A2-B1). Ask 6 questions one by one and suggest richer adjectives beyond 'nice' and 'good'.",
      turns: [
        { q: "Tell me about your sisters, Eli! How would you describe them?", hint: "Usa adjetivos como close, supportive, funny, warm.", model: "We are very close! My sisters are warm, funny, and supportive, and I feel very protective of them." },
        { q: "How would you describe your church back home?", hint: "Welcoming, joyful, encouraging, peaceful.", model: "My church is very welcoming and encouraging—it truly feels like a big family." },
        { q: "What is your city in Mexico like?", hint: "Lively, colorful, sunny, busy.", model: "It's lively, colorful, and full of amazing food, though the traffic can be pretty busy!" },
        { q: "How do you imagine the streets of Jerusalem?", hint: "Historic, peaceful, golden, inspiring.", model: "I imagine golden limestone walls, narrow peaceful alleys, and an inspiring atmosphere everywhere." },
        { q: "How do you feel right now about moving there for a semester?", hint: "Excited, grateful, a little nervous.", model: "I feel deeply grateful and excited—maybe a tiny bit nervous, which is normal!" },
        { q: "What kind of atmosphere helps you study best?", hint: "Cozy, bright, quiet, organized.", model: "A bright, cozy, and organized desk with soft lighting helps me focus best." }
      ]
    },
    p2: {
      title: "Walking Through the Old City",
      voice: "f",
      intro: "Escucha cómo los adjetivos pintan la escena de Jerusalén.",
      passage: "Walking through the Old City of Jerusalem is unforgettable. In the early morning, the narrow stone streets are quiet and peaceful, and the sunlight turns the limestone walls a warm golden color. Later in the day, the market becomes lively, colorful, and fragrant with fresh spices and baked bread. Every corner feels historic and meaningful.",
      questions: [
        { q: "What are the streets like in the early morning?", opts: ["Noisy and crowded", "Quiet and peaceful", "Dark and cold"], ans: 1, why: "Dice: 'quiet and peaceful'." },
        { q: "What color does the sunlight turn the walls?", opts: ["Warm golden", "Bright blue", "Dark gray"], ans: 0, why: "Dice: 'a warm golden color'." },
        { q: "How does the market feel later in the day?", opts: ["Empty", "Lively, colorful, and fragrant", "Boring"], ans: 1, why: "Dice: 'lively, colorful, and fragrant'." }
      ],
      shadowing: [
        { en: "The narrow stone streets are quiet and peaceful.", es: "Las estrechas calles de piedra son tranquilas y pacíficas." },
        { en: "The sunlight turns the walls a warm golden color.", es: "La luz del sol vuelve los muros de un dorado cálido." },
        { en: "The market becomes lively and colorful.", es: "El mercado se vuelve animado y colorido." },
        { en: "Every corner feels historic and meaningful.", es: "Cada rincón se siente histórico y significativo." }
      ]
    },
    p3: {
      topic: "Adjetivos expresivos + orden en inglés",
      intro: "En inglés el adjetivo va ANTES del sustantivo ('a cozy cafe', NO 'a cafe cozy'). Y recuerda: -ed para cómo te sientes ('excited'), -ing para lo que causa la emoción ('exciting').",
      appLink: { label: "Abrir Libro 5A en mi app", href: "./#libro" },
      drills: [
        { type: "mc", q: "'I am so ___ about this trip!'", opts: ["exciting", "excited", "excite"], ans: 1, tip: "Emoción de una persona → -ed (excited)." },
        { type: "order", es: "Ordena: 'Una cafetería acogedora y luminosa.'", words: ["a", "bright,", "cozy", "coffee", "shop."], answer: "a bright, cozy coffee shop.", tip: "Los adjetivos van antes de 'coffee shop'." },
        { type: "mc", q: "'The Bible class was really ___.'", opts: ["inspired", "inspiring", "inspire"], ans: 1, tip: "La clase causa la emoción → -ing (inspiring)." },
        { type: "fill", before: "My sisters are very warm and ", after: " (que apoyan).", answers: ["supportive"], tip: "'Supportive' = que apoya / solidaria." }
      ],
      native: [
        { expr: "cozy", sounds: "kou-zi", es: "acogedor / calientito", ex: "What a cozy little cafe!" },
        { expr: "welcoming", sounds: "wel-co-ming", es: "hospitalario / cálido", ex: "Everyone at CCBC is so welcoming." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe un párrafo de 6–8 líneas describiendo cómo imaginas tu vida y tus lugares favoritos en Jerusalén usando al menos 6 adjetivos ricos (golden, peaceful, cozy, lively, welcoming, inspiring, grateful…).",
      starters: ["I imagine Jerusalem as a…", "In the morning, the streets will feel…", "I picture a cozy…", "Most of all, I feel…"],
      checklist: [
        { label: "Al menos 50 palabras", minWords: 50 },
        { label: "Incluye 6+ adjetivos distintos (sin repetir 'nice/good')" },
        { label: "Revisa que cada adjetivo vaya ANTES del sustantivo" }
      ],
      example: "I imagine Jerusalem as a golden, historic, and deeply inspiring city. In the early morning, the stone streets will feel quiet and peaceful while I walk to class with a warm cup of coffee. I picture a bright, welcoming campus full of encouraging friends from many countries. Later, I'll explore lively markets and cozy cafes. Most of all, I feel grateful and excited for this unforgettable season."
    }
  },

  12: {
    p1: {
      partner: "Tom · Entrenador de oído real",
      voice: "m",
      intro: "Hoy entrenamos palabras que se juntan (linking): 'didn't he', 'call her', 'kind of', 'want to'. Escucha a Tom y responde natural.",
      aiPrompt: "Act as Tom, a native speaker using natural connected speech (gonna, wanna, kinda, didn't he, call'er). Have a 6-turn casual chat with me (A2-B1) and explain any linked phrases I miss.",
      turns: [
        { q: "Hey Eli! You wanna grab a quick coffee before we practice?", hint: "'You wanna' = Do you want to. Responde natural.", model: "Sure, I'd love to! I kinda need a coffee right now." },
        { q: "He told you about the orientation schedule, didn't he?", hint: "'didn't he' suena 'did-nee'.", model: "Yes, he did! He sent me the whole schedule by email." },
        { q: "Are you gonna call your sister when you land in Tel Aviv?", hint: "'call her' en británico/rápido suena 'call'er'.", model: "Yes, I'm gonna call her as soon as I connect to Wi-Fi!" },
        { q: "It's kinda chilly outside today, isn't it?", hint: "'kinda' = kind of; 'isn't it' = iz-nit.", model: "Yeah, it's kinda chilly, so I brought my warm sweater." },
        { q: "What do you gotta finish before your flight?", hint: "'gotta' = have got to (tienes que).", model: "I gotta finish packing and double-check all my documents." },
        { q: "Getting used to fast English is fun once you hear the pattern, isn't it?", hint: "Responde confirmando.", model: "Yes, it really is! Once you know how words link, it makes so much sense." }
      ]
    },
    p2: {
      title: "How Words Connect in Real Speech",
      voice: "m",
      intro: "Escucha el pasaje primero a velocidad normal y luego en Lento para notar cómo se enlazan las palabras.",
      passage: "When native speakers talk quickly, words blend together like music. 'Want to' becomes 'wanna,' 'going to' becomes 'gonna,' and 'kind of' sounds like 'kinda.' In tag questions, 'wasn't he' can sound like 'wunny,' and 'didn't he' sounds like 'didnee.' You don't have to speak super fast, but recognizing these patterns makes listening ten times easier!",
      questions: [
        { q: "What does 'kind of' often sound like in fast speech?", opts: ["kinda", "gotta", "wanna"], ans: 0, why: "Dice: 'kind of sounds like kinda'." },
        { q: "What does 'didn't he' often sound like?", opts: ["didnee", "wunny", "gonna"], ans: 0, why: "Dice: 'didn't he sounds like didnee'." },
        { q: "Do you have to speak super fast yourself?", opts: ["Yes, always", "No, recognizing the patterns is enough", "Only in class"], ans: 1, why: "Dice: 'You don't have to speak super fast, but recognizing these patterns makes listening ten times easier'." }
      ],
      shadowing: [
        { en: "Words blend together like music.", es: "Las palabras se mezclan como música." },
        { en: "It's kinda chilly today, isn't it?", es: "Hace algo de frío hoy, ¿verdad?" },
        { en: "I'm gonna call her when I land.", es: "La voy a llamar cuando aterrice." },
        { en: "Recognizing these patterns makes listening easier.", es: "Reconocer estos patrones facilita escuchar." }
      ]
    },
    p3: {
      topic: "Reducciones y Tag Questions en el habla",
      intro: "Relaciona el inglés escrito con cómo suena en la vida real para que tu oído no se sorprenda.",
      appLink: { label: "Abrir Como nativo: todos los grupos", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "¿Qué significa 'I kinda like it'?", opts: ["I kind of like it (me gusta un poco)", "I can't like it", "I never like it"], ans: 0, tip: "'Kinda' = kind of (algo / un poco)." },
        { type: "mc", q: "Si escuchas 'He was funny, wunny?', ¿qué dijo realmente?", opts: ["wasn't he?", "won't he?", "wants he?"], ans: 0, tip: "'Wasn't he?' en habla rápida suena 'wunny'." },
        { type: "fill", before: "I ", after: " go now, class starts in five minutes! (have got to)", answers: ["gotta", "have to"], tip: "'Gotta' = (have) got to." },
        { type: "order", es: "Ordena: 'Ella era muy amable, ¿verdad?'", words: ["She", "was", "so", "kind,", "wasn't", "she?"], answer: "She was so kind, wasn't she?", tip: "Oración afirmativa (was) → tag negativa (wasn't she?)." }
      ],
      native: [
        { expr: "kinda", sounds: "kain-da", es: "un poco / algo (kind of)", ex: "I'm kinda tired after the flight." },
        { expr: "call her", sounds: "co-ler", es: "llámala (cae la H)", ex: "I'll call her tonight." },
        { expr: "isn't it?", sounds: "iz-nit", es: "¿verdad? (presente)", ex: "Jerusalem is gorgeous, isn't it?" }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz leyendo estas 6 frases enlazando las palabras con ritmo natural (o escribe 6 frases tuyas usando gonna, wanna, kinda, gotta).",
      starters: ["I'm gonna…", "Do you wanna…?", "It's kinda…", "I gotta…"],
      checklist: [
        { label: "Practica las 4 reducciones: gonna, wanna, kinda, gotta" },
        { label: "Enlaza las palabras sin hacer pausa robotizada entre cada una" },
        { label: "Escucha tu audio y compáralo con el ritmo natural" }
      ],
      example: "1. I'm gonna grab an iced coffee before class. 2. Do you wanna walk to the Old City later? 3. It's kinda chilly in the evening, isn't it? 4. I gotta call her as soon as I get Wi-Fi. 5. That teacher was so clear, wasn't he? 6. I kinda love how natural this sounds!"
    }
  },

  13: {
    p1: {
      partner: "Mark · Hablante rápido",
      voice: "m",
      intro: "Mark habla un poco rápido a propósito. Tu misión: pedirle con calma y educación que repita, hable más lento o explique con otras palabras.",
      aiPrompt: "Act as Mark speaking slightly fast in English. Give me 6 short moments where I need to politely ask you to repeat, slow down, spell a word, or explain what an idiom means (A2-B1).",
      turns: [
        { q: "Hey Eli, orientation got moved to the upstairs courtyard behind the annex right after lunch!", hint: "Pídele que lo diga un poco más lento.", model: "Sorry, could you say that a little more slowly, please?" },
        { q: "Sure! Orientation is in the upstairs courtyard right after lunch. Did you get the name of the street—Jaffa Road?", hint: "Pídele que deletree el nombre.", model: "Could you spell that street name for me, please?" },
        { q: "J-A-F-F-A, Jaffa Road! Also, don't forget to bring a cardigan because it gets nippy at dusk.", hint: "Pregunta qué significa 'nippy'.", model: "Excuse me, what does 'nippy' mean?" },
        { q: "'Nippy' just means a little cold! And if you get lost, just shoot me a text.", hint: "Confirma si entendiste bien ('Do you mean…?').", model: "Do you mean I should send you a text message?" },
        { q: "Exactly! Send me a text anytime. One more thing—the shuttle leaves at seven forty-five sharp.", hint: "Repite el dato para confirmar.", model: "Just to make sure—did you say seven forty-five?" },
        { q: "Yes, 7:45! You handled that like a pro. Never feel shy asking people to repeat!", hint: "Agradece por su paciencia.", model: "Thank you so much for being patient with me!" }
      ]
    },
    p2: {
      title: "Never Freeze When You Don't Understand",
      voice: "m",
      intro: "Escucha estas frases salvavidas que te quitan el miedo cuando alguien habla rápido.",
      passage: "Every language learner has moments when someone speaks too fast. Instead of just nodding and pretending you understood, use a confident clarification phrase! You can say, 'Sorry, I didn't catch that,' or 'Could you repeat that a bit slower?' If you don't know a word, simply ask, 'What does that mean?' People appreciate honesty and are almost always happy to help.",
      questions: [
        { q: "What should you avoid doing when you don't understand?", opts: ["Asking politely", "Pretending you understood", "Asking for spelling"], ans: 1, why: "Dice: 'Instead of just nodding and pretending you understood'." },
        { q: "What is a natural way to say 'No escuché bien'?", opts: ["Sorry, I didn't catch that.", "Stop talking.", "No understand."], ans: 0, why: "Dice: 'Sorry, I didn't catch that'." },
        { q: "How do people usually react when you ask clearly?", opts: ["They get upset", "They are happy to help", "They walk away"], ans: 1, why: "Dice: 'People appreciate honesty and are almost always happy to help'." }
      ],
      shadowing: [
        { en: "Sorry, I didn't catch that.", es: "Disculpa, no alcancé a escuchar eso." },
        { en: "Could you say that a bit slower, please?", es: "¿Podrías decirlo un poco más lento, por favor?" },
        { en: "What does that word mean?", es: "¿Qué significa esa palabra?" },
        { en: "Just to make sure, did you say…?", es: "Solo para confirmar, ¿dijiste…?" }
      ]
    },
    p3: {
      topic: "Frases salvavidas para aclarar y confirmar",
      intro: "Domina estas 5 estructuras y nunca más te quedarás en blanco frente a un nativo.",
      appLink: { label: "Abrir Frases útiles en mi app", href: "./#frases" },
      drills: [
        { type: "mc", q: "No entendiste una palabra nueva. ¿Qué preguntas?", opts: ["What means that?", "What does that mean?", "What is mean?"], ans: 1, tip: "Siempre usa el auxiliar 'does': What does that mean?" },
        { type: "order", es: "Ordena: 'Disculpa, no capté eso.'", words: ["Sorry,", "I", "didn't", "catch", "that."], answer: "Sorry, I didn't catch that.", tip: "'Catch' aquí significa captar / escuchar bien." },
        { type: "fill", before: "Could you ", after: " that name for me, please? (deletrear)", answers: ["spell"], tip: "'Spell' = deletrear." },
        { type: "mc", q: "¿Cuál sirve para confirmar un horario?", opts: ["Just to make sure, did you say 8:30?", "Sure 8:30?", "Make sure 8:30?"], ans: 0, tip: "'Just to make sure…' = Solo para asegurarme…" }
      ],
      native: [
        { expr: "I didn't catch that", sounds: "ai didnt cach dat", es: "No alcancé a escuchar / captar eso", ex: "Sorry, it's noisy—I didn't catch that." },
        { expr: "Just to make sure…", sounds: "yost tu meik shur", es: "Solo para confirmar…", ex: "Just to make sure, class is in room 4?" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe tus 6 frases salvavidas favoritas en inglés con la situación en la que las usarías (aeropuerto, clase, calle, café, teléfono, farmacia).",
      starters: ["Sorry, I didn't catch that…", "Could you say that a bit slower…?", "What does… mean?", "Just to make sure…"],
      checklist: [
        { label: "6 frases completas (mínimo 45 palabras)", minWords: 45 },
        { label: "Incluye pedir repetición, deletreo y confirmación" },
        { label: "Memorízalas repitiéndolas en voz alta" }
      ],
      example: "1. At the airport: Sorry, I didn't catch the gate number—could you repeat it, please? 2. In class: Excuse me, what does 'covenant' mean? 3. On the street: Could you write that address down for me, please? 4. At a cafe: Just to make sure, is this oat milk? 5. With a new friend: Could you spell your last name? 6. On the phone: Could you speak a bit slower, please? The signal is weak."
    }
  },

  14: {
    p1: {
      partner: "Hannah · Check-in Fase 1",
      voice: "f",
      intro: "¡Fin de la Fase 1 (2 semanas)! Simulación fluida mezclando presentación, rutina, pasado, futuro, conectores y aclaraciones.",
      aiPrompt: "Act as Hannah doing a 15-minute Phase 1 graduation chat with me in English (A2-B1) covering my life, faith, plans for Jerusalem, and what I learned in the first 2 weeks. Give me a warm fluency score at the end.",
      turns: [
        { q: "Two full weeks done, Eli! How are you feeling about your English compared to Day 1?", hint: "Usa Present Perfect o pasado + emoción.", model: "Honestly, I feel so much more relaxed! I've practiced every day and I don't freeze as much anymore." },
        { q: "Tell me something you did this week that made you proud.", hint: "Pasado simple.", model: "I listened to a whole English teaching without Spanish subtitles, and I understood the main idea!" },
        { q: "Have you ever noticed yourself thinking in English during the day?", hint: "Present Perfect + conector.", model: "Actually, yes! Sometimes I think of short sentences in English while I make coffee." },
        { q: "What are you going to focus on in Phase 2 next week?", hint: "Futuro con 'going to'.", model: "In Phase 2 I'm going to practice real travel situations—especially Ben Gurion airport and daily life in Jerusalem." },
        { q: "If a border officer asks why you're visiting Israel, what will you say?", hint: "Respuesta clara y corta.", model: "I'm here to study for one semester at Calvary Chapel Bible College Jerusalem, from February 18 to May 2." },
        { q: "That sounded super confident! Ready for Phase 2?", hint: "Cierra con entusiasmo.", model: "Yes, I'm totally ready! Let's keep going!" }
      ]
    },
    p2: {
      title: "Ready for Phase 2",
      voice: "f",
      intro: "Escucha este audio de cierre de Fase 1 y toma notas mentales de las 3 ideas principales.",
      passage: "Completing the first two weeks is a huge win. You've trained your ear to listen in English, reviewed the core tenses, and learned how to keep a conversation going without panicking. Next comes Phase Two: real-world travel and daily life in Israel. From airport check-in to ordering coffee in Jerusalem, you're going to turn your foundation into everyday confidence.",
      questions: [
        { q: "What have you trained in the first two weeks?", opts: ["Your ear and core tenses", "Only writing essays", "Hebrew grammar"], ans: 0, why: "Dice: 'trained your ear to listen in English, reviewed the core tenses'." },
        { q: "What is Phase Two about?", opts: ["Academic essays", "Real-world travel and daily life in Israel", "Business finance"], ans: 1, why: "Dice: 'real-world travel and daily life in Israel'." },
        { q: "What is the goal of Phase Two?", opts: ["Turning your foundation into everyday confidence", "Memorizing a dictionary", "Speaking super fast"], ans: 0, why: "Dice: 'turn your foundation into everyday confidence'." }
      ],
      shadowing: [
        { en: "Completing two weeks is a huge win.", es: "Completar dos semanas es un gran logro." },
        { en: "Keep a conversation going without panicking.", es: "Mantener una conversación sin entrar en pánico." },
        { en: "Turn your foundation into everyday confidence.", es: "Convierte tu base en confianza diaria." },
        { en: "I'm ready for Phase Two!", es: "¡Estoy lista para la Fase Dos!" }
      ]
    },
    p3: {
      topic: "Repaso general Fase 1",
      intro: "Último chequeo de base antes de pasar a viajes y migración.",
      appLink: { label: "Abrir Quiz de Como nativo", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "'I ___ studied English every day for two weeks.'", opts: ["am", "have", "did"], ans: 1, tip: "Acción que empezó y sigue vigente → Present Perfect (have studied)." },
        { type: "mc", q: "'My flight leaves ___ Thursday ___ 10:00 PM.'", opts: ["in / at", "on / at", "at / on"], ans: 1, tip: "Día = on; hora = at." },
        { type: "fill", before: "Sorry, I didn't ", after: " that. Could you repeat it?", answers: ["catch", "hear"], tip: "'Didn't catch that' = no alcancé a escucharlo." },
        { type: "order", es: "Ordena: 'De hecho, me siento mucho más segura.'", words: ["Actually,", "I", "feel", "much", "more", "confident."], answer: "Actually, I feel much more confident.", tip: "'Actually' = de hecho." }
      ],
      native: [
        { expr: "a huge win", sounds: "a hiuy uin", es: "un gran logro", ex: "Finishing Phase 1 is a huge win!" },
        { expr: "keep going", sounds: "kip gou-ing", es: "seguir adelante", ex: "You're doing great—keep going!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Balance de Fase 1 (6–8 líneas en inglés): ¿qué sientes que ya te sale mucho más fácil hoy que el 26 de diciembre, y qué quieres dominar en Fase 2?",
      starters: ["Compared to Day 1, I feel…", "I've noticed that it's much easier to…", "My favorite habit has been…", "In Phase 2, I'm going to focus on…"],
      checklist: [
        { label: "Al menos 55 palabras", minWords: 55 },
        { label: "Usa al menos 3 tiempos distintos (presente, pasado, present perfect o futuro)" },
        { label: "Celebra tu constancia de 14 días" }
      ],
      example: "Compared to Day 1, I feel much more confident speaking and listening in English. I've noticed that it's much easier to ask questions with do, does, and did without pausing too long. My favorite habit has been shadowing short phrases every morning with my coffee. In Phase 2, I'm going to focus on Ben Gurion airport, shopping, and daily life in Jerusalem!"
    }
  }
});
