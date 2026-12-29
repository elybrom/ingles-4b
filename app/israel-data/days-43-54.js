window.ISRAEL_PRACTICES = window.ISRAEL_PRACTICES || {};
Object.assign(window.ISRAEL_PRACTICES, {
  43: {
    p1: {
      partner: "Coach Mia · Día 1 de inmersión",
      voice: "f",
      intro: "¡Empieza Semana 7! Narras toda tu mañana y tus pendientes de viaje 100% en inglés, sin cambiar a español.",
      aiPrompt: "Act as Coach Mia helping me narrate my whole morning and packing to-dos 100% in English (B1). Ask 6 short prompts and gently keep me from switching to Spanish.",
      turns: [
        { q: "Good morning, Eli! Switch your brain to English mode. What did you do as soon as you woke up today?", hint: "Narra en pasado o present continuous.", model: "As soon as I woke up, I opened the window, made black coffee, and prayed for a focused immersion day." },
        { q: "What's still left on your packing to-do list?", hint: "Usa 'I still need to…' o 'I haven't… yet'.", model: "I still need to pack my toiletries and print my acceptance letter, but I haven't finished my suitcase yet." },
        { q: "How are you going to keep English in your head all day today?", hint: "Notas de voz, subtítulos EN, narrarte en voz alta.", model: "I'm going to narrate my tasks out loud, listen only with English subtitles, and write my notes in English." },
        { q: "What are you making for breakfast or lunch today?", hint: "Describe ingredientes (sin lácteos).", model: "I'm making scrambled eggs with tomatoes and toast—cooked with olive oil, no dairy." },
        { q: "If a Spanish word pops into your mind, what will you do instead of translating?", hint: "Describe the idea with other English words.", model: "I'll describe it with other English words I already know—like saying 'the little paper for the plane' for boarding pass if I freeze!" },
        { q: "Love that mindset! Keep going—English only today!", hint: "Confirma tu compromiso.", model: "Got it! English only for the next twelve days!" }
      ]
    },
    p2: {
      title: "Thinking in English From Morning On",
      voice: "f",
      intro: "Escucha tips prácticos para cambiar el chip a inglés desde la mañana.",
      passage: "The secret to thinking in English is not waiting until you feel fluent—it's starting the day with English habits. Put English-only labels on your packing list, talk to yourself while making coffee, and set your phone language to English for twelve days. When a Spanish word appears first, don't panic. Simply ask yourself, 'How else can I say this?' After a few days, your brain starts offering English words first.",
      questions: [
        { q: "What is the secret to thinking in English?", opts: ["Waiting until you feel fluent", "Starting the day with English habits", "Never speaking"], ans: 1, why: "Dice: 'starting the day with English habits'." },
        { q: "What should you do when a Spanish word appears first?", opts: ["Panic", "Ask yourself, How else can I say this?", "Quit for the day"], ans: 1, why: "Dice: 'How else can I say this?'." },
        { q: "What happens after a few days?", opts: ["Your brain starts offering English words first", "You forget Spanish forever", "Nothing changes"], ans: 0, why: "Dice: 'your brain starts offering English words first'." }
      ],
      shadowing: [
        { en: "Switch your brain to English mode.", es: "Cambia tu chip a modo inglés." },
        { en: "I still need to pack my toiletries.", es: "Todavía necesito empacar mis artículos de aseo." },
        { en: "How else can I say this?", es: "¿De qué otra forma puedo decir esto?" },
        { en: "English only for the next twelve days!", es: "¡Solo inglés durante los próximos doce días!" }
      ]
    },
    p3: {
      topic: "Narración diaria + 'still / yet / already'",
      intro: "Todavía = still (afirmativo) / yet (negativo o pregunta). Ya = already. 'I still need to pack' · 'I haven't packed yet' · 'I've already packed my documents'.",
      appLink: { label: "Abrir Como nativo en mi app", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "'I haven't printed my letter ___.'", opts: ["still", "yet", "already"], ans: 1, tip: "Negación → yet al final." },
        { type: "fill", before: "I ", after: " need to buy a travel adapter. (todavía)", answers: ["still"], tip: "'Still' va antes del verbo principal." },
        { type: "mc", q: "'I've ___ packed my documents!'", opts: ["yet", "already", "still"], ans: 1, tip: "'Already' = ya (afirmativo)." },
        { type: "order", es: "Ordena: 'Todavía no he empacado mi maleta.'", words: ["I", "haven't", "packed", "my", "suitcase", "yet."], answer: "I haven't packed my suitcase yet.", tip: "Present Perfect + yet." }
      ],
      native: [
        { expr: "toiletries", sounds: "toi-le-tris", es: "artículos de aseo", ex: "Don't forget your toiletries!" },
        { expr: "English only", sounds: "ing-lish oun-li", es: "solo inglés", ex: "House rule for twelve days: English only!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe tu lista de pendientes y maleta 100% en inglés (ropa, documentos, higiene, gadgets) y marca qué ya empacaste y qué todavía falta.",
      starters: ["I've already packed…", "I still need to pack…", "I haven't… yet.", "Don't forget:"],
      checklist: [
        { label: "Al menos 55 palabras en inglés", minWords: 55 },
        { label: "Usa already / still / yet correctamente" },
        { label: "Léela en voz alta sin traducir" }
      ],
      example: "I've already packed my warm coat, two sweaters, comfortable walking shoes, and my Bible. I still need to pack my toiletries, chargers, and dairy-free snacks for the flight. I haven't printed my acceptance letter and return ticket yet, but I'll do that tonight. Don't forget: blue entry card folder, earplugs, and a small notebook for class!"
    }
  },

  44: {
    p1: {
      partner: "Oficial Ben Gurion · Simulacro maestro",
      voice: "m",
      intro: "Simulacro maestro de migración: preguntas rápidas, documentos, fechas y motivo del viaje. Responde con total seguridad.",
      aiPrompt: "Act as a serious Ben Gurion border officer doing a demanding but fair final immigration rehearsal (B1). Ask 6 rapid questions covering purpose, dates, housing, finances, return ticket, and luggage.",
      turns: [
        { q: "Passport and purpose of visit?", hint: "Respuesta clara y corta.", model: "I'm here to study for one semester at Calvary Chapel Bible College Jerusalem." },
        { q: "Exact dates?", hint: "February 18 to May 2.", model: "From February eighteenth until May second." },
        { q: "Where are you staying, and who is covering the cost?", hint: "Campus + ahorros personales.", model: "I'll stay on campus at CCBC, and I'm covering the cost with my personal savings." },
        { q: "Return ticket?", hint: "Muéstralo listo.", model: "Yes, here is my return ticket to Mexico for May 2." },
        { q: "Did anyone ask you to carry anything in your luggage?", hint: "Negación firme y clara.", model: "No. I packed everything myself and nobody gave me anything." },
        { q: "Welcome to Israel. Keep your blue entry card safe.", hint: "Agradece serena.", model: "Thank you, officer. Have a good day." }
      ]
    },
    p2: {
      title: "Final Immigration Rehearsal",
      voice: "m",
      intro: "Escucha el flujo ideal de respuestas claras y directas en migración.",
      passage: "Your immigration answers should sound like a calm checklist: purpose, dates, housing, return ticket, occupation, and luggage. You don't need long stories. Speak slowly, make eye contact, and keep your documents in one neat folder. If the officer asks an unexpected question, breathe, smile, and answer in one or two clear sentences. Confidence comes from practice!",
      questions: [
        { q: "What should your immigration answers sound like?", opts: ["A calm checklist", "A long story", "A joke"], ans: 0, why: "Dice: 'sound like a calm checklist'." },
        { q: "Where should you keep your documents?", opts: ["Scattered in your bag", "In one neat folder", "At home"], ans: 1, why: "Dice: 'in one neat folder'." },
        { q: "What should you do if asked an unexpected question?", opts: ["Panic", "Breathe, smile, and answer in one or two clear sentences", "Switch to Spanish"], ans: 1, why: "Dice: 'breathe, smile, and answer in one or two clear sentences'." }
      ],
      shadowing: [
        { en: "I'm here to study for one semester at CCBC Jerusalem.", es: "Vengo a estudiar un semestre en CCBC Jerusalén." },
        { en: "I'll stay on campus, and I'm covering the cost myself.", es: "Me quedo en el campus y yo cubro el costo." },
        { en: "Here is my return ticket for May second.", es: "Aquí está mi boleto de regreso del 2 de mayo." },
        { en: "I packed everything myself.", es: "Empaqué todo yo misma." }
      ]
    },
    p3: {
      topic: "Fechas, números y deletreo bajo presión",
      intro: "Repasa ordinales (eighteenth, second) y números grandes (two and a half months) para que no titubees.",
      appLink: { label: "Abrir Spelling en mi Libro 5A", href: "./#libro" },
      drills: [
        { type: "mc", q: "¿Cómo se dice '18 de febrero' en inglés?", opts: ["February eighteen", "February eighteenth", "Eighteen of February"], ans: 1, tip: "Fechas con ordinal: eighteenth." },
        { type: "fill", before: "I'm staying for two and a ", after: " months.", answers: ["half"], tip: "'Two and a half months' = dos meses y medio." },
        { type: "order", es: "Ordena: 'Empaqué todo yo misma.'", words: ["I", "packed", "everything", "myself."], answer: "I packed everything myself.", tip: "'Myself' refuerza que lo hiciste tú." },
        { type: "mc", q: "¿Cómo se deletrea 'NOGUERON' en inglés?", opts: ["N-O-G-U-E-R-O-N", "N-O-G-W-E-R-O-N", "N-O-J-U-E-R-O-N"], ans: 0, tip: "Útil si te piden deletrear tu apellido." }
      ],
      native: [
        { expr: "make eye contact", sounds: "meik ai con-takt", es: "mantener contacto visual", ex: "Smile and make eye contact." },
        { expr: "neat folder", sounds: "nit fol-der", es: "carpeta ordenada", ex: "Keep your papers in one neat folder." }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz de 1–2 min respondiendo migración SIN apuntes: propósito, fechas, campus, boleto de regreso, ocupación y maleta.",
      starters: ["I'm here to…", "I'm staying from…", "I'll be staying at…", "I packed…"],
      checklist: [
        { label: "Responde sin leer, con voz calmada" },
        { label: "Incluye fechas exactas y 'blue entry card' al final" },
        { label: "Escúchate: ¿suenas segura?" }
      ],
      example: "I'm here to study for one semester at Calvary Chapel Bible College Jerusalem, from February eighteenth until May second. I'll stay on campus in student housing, and I'm covering everything with my personal savings. Here is my acceptance letter and my return ticket. I'm a public accountant and lawyer in Mexico. I packed my bags myself and nobody gave me anything to carry."
    }
  },

  45: {
    p1: {
      partner: "Hannah + Staff · Primer día en CCBC",
      voice: "f",
      intro: "Simulacro maestro del primer día: conocer a 3 personas (roommate, profesora y staff) en una sola sesión fluida.",
      aiPrompt: "Run a continuous first-day campus simulation with three people (roommate Hannah, Professor Luke, and staff Rebecca) across 6 short turns (B1). Keep it warm and realistic.",
      turns: [
        { q: "[Roommate] Hi! You must be Eli—I'm Hannah, your roommate! Where are you from?", hint: "Preséntate con calidez.", model: "Hi Hannah! Yes, I'm Eli from Mexico. I'm so happy to finally meet you!" },
        { q: "[Roommate] Same! Want to grab coffee after we unpack?", hint: "Acepta y sugiere un horario.", model: "I'd love to! How about we go after orientation around four?" },
        { q: "[Professor] Welcome to class, everyone. Eli, where did you study the Bible before coming here?", hint: "Menciona tu instituto bíblico de un año.", model: "I just graduated from a one-year Bible institute back home in Mexico." },
        { q: "[Professor] Wonderful! Do you have a favorite book of the Bible?", hint: "Responde con confianza.", model: "Yes—Psalms and the Book of Acts are my favorites right now!" },
        { q: "[Staff] Hi Eli! Do you need help finding the laundry room or student kitchen?", hint: "Pregunta por Wi-Fi y cocina.", model: "Yes, please! Could you show me the laundry room and tell me the Wi-Fi password?" },
        { q: "[Staff] Of course—follow me! You're going to love it here.", hint: "Agradece entusiasmada.", model: "Thank you so much! I already feel so welcome." }
      ]
    },
    p2: {
      title: "First Day on Campus",
      voice: "f",
      intro: "Escucha cómo se siente el primer día completo en un Bible College internacional.",
      passage: "Your first day at CCBC Jerusalem will fly by! You'll meet your roommate, get your room key, tour the campus, and sit through orientation with students from many countries. Don't worry if you feel a little shy—everyone is in the same boat. Smile, introduce yourself clearly, ask one question in each conversation, and by dinner you'll already feel like part of the family.",
      questions: [
        { q: "What will you do on your first day?", opts: ["Meet your roommate, get keys, and go to orientation", "Take a final exam", "Leave campus"], ans: 0, why: "Resume las actividades del primer día." },
        { q: "What does 'everyone is in the same boat' mean here?", opts: ["Everyone feels a little nervous too", "Everyone is sailing", "Everyone is late"], ans: 0, tip: "Expresión = todos están en la misma situación." },
        { q: "What should you do in each conversation?", opts: ["Ask one question", "Stay silent", "Speak only Spanish"], ans: 0, why: "Dice: 'ask one question in each conversation'." }
      ],
      shadowing: [
        { en: "I'm so happy to finally meet you!", es: "¡Qué alegría conocerte por fin!" },
        { en: "How about we go after orientation?", es: "¿Qué tal si vamos después de la orientación?" },
        { en: "Everyone is in the same boat.", es: "Todos estamos en la misma situación." },
        { en: "I already feel so welcome.", es: "Ya me siento muy bienvenida." }
      ]
    },
    p3: {
      topic: "Preguntas rápidas + presentaciones naturales",
      intro: "Repasa las preguntas más útiles del primer día: Where are you from? What do you study? Want to grab coffee?",
      appLink: { label: "Abrir Como nativo en mi app", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "¿Qué significa 'everyone is in the same boat'?", opts: ["Todos están en la misma situación", "Todos están en un barco literal", "Todos están atrasados"], ans: 0, tip: "Expresión muy usada para tranquilizar." },
        { type: "fill", before: "How ", after: " we grab coffee after orientation?", answers: ["about"], tip: "'How about we…?' = ¿Qué tal si…?" },
        { type: "order", es: "Ordena: '¿Podrías mostrarme la lavandería?'", words: ["Could", "you", "show", "me", "the", "laundry", "room?"], answer: "Could you show me the laundry room?", tip: "Show + persona + lugar." },
        { type: "mc", q: "'I just graduated ___ a Bible institute.'", opts: ["from", "of", "at"], ans: 0, tip: "Graduate FROM a school." }
      ],
      native: [
        { expr: "in the same boat", sounds: "in da seim bout", es: "en la misma situación", ex: "Don't worry—we're all in the same boat!" },
        { expr: "How about we…?", sounds: "jau a-baut ui", es: "¿Qué tal si…?", ex: "How about we walk to the cafe?" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe tu diario imaginario de la primera noche en Jerusalén (6–8 líneas): a quién conociste, qué comiste, cómo te sentiste y qué oraste.",
      starters: ["Dear diary… / Today I finally arrived in Jerusalem…", "I met…", "For dinner we…", "Before bed I prayed…"],
      checklist: [
        { label: "Al menos 55 palabras en pasado", minWords: 55 },
        { label: "Incluye al menos 3 personas o lugares" },
        { label: "Léelo en voz alta con emoción" }
      ],
      example: "Today I finally arrived in Jerusalem! Hannah, my roommate, welcomed me with a huge smile and we unpacked together. Later we grabbed iced coffee and walked around the courtyard under golden evening light. At dinner I met students from Korea, Brazil, and the US—everyone was so welcoming. Before bed I prayed and thanked God for bringing me safely. I already feel at home."
    }
  },

  46: {
    p1: {
      partner: "Día práctico · Mercado + Farmacia + Café",
      voice: "f",
      intro: "Simulacro maestro de vida diaria: combina compras en el mercado, farmacia y pedir café sin lácteos en una sola sesión.",
      aiPrompt: "Run a continuous daily-life simulation in Jerusalem combining market shopping, pharmacy skincare, and ordering dairy-free coffee/food across 6 turns (B1).",
      turns: [
        { q: "[Market] Shalom! Looking for fresh fruit today?", hint: "Pregunta precio por kilo y pide medio kilo.", model: "Shalom! How much are the strawberries per kilo? Could I get half a kilo, please?" },
        { q: "[Market] Twenty shekels! Anything else?", hint: "Pide dátiles o almendras y el total.", model: "Yes, a small bag of dates too. How much is the total?" },
        { q: "[Pharmacy] Hello, how can I help you?", hint: "Pide crema suave sin fragancia.", model: "Hi! I need a gentle, fragrance-free moisturizer for very sensitive skin." },
        { q: "[Pharmacy] This one is perfect. Do you need sunscreen as well?", hint: "Pide un mineral sunscreen suave.", model: "Yes, please—a gentle mineral sunscreen that won't irritate my face." },
        { q: "[Cafe] Hi! What can I get for you?", hint: "Pide latte con oat milk y comida sin lácteos.", model: "Could I get an iced latte with oat milk and a salad without cheese or avocado, please?" },
        { q: "[Cafe] For here or to go?", hint: "Confirma y pide la cuenta al final.", model: "For here, please! And later—could we get the check?" }
      ]
    },
    p2: {
      title: "Errands Around Jerusalem",
      voice: "f",
      intro: "Escucha cómo se siente un día de mandados en Jerusalén hablando inglés todo el tiempo.",
      passage: "A typical errand day in Jerusalem might look like this: stop by Mahane Yehuda for fresh fruit, pick up gentle skincare at Super-Pharm, and reward yourself with an iced oat-milk latte. Doing every interaction in English—asking prices, checking ingredients, and confirming the bill—turns ordinary errands into powerful fluency practice. By the end of the day, you'll realize how natural those phrases already feel.",
      questions: [
        { q: "Which three places are mentioned?", opts: ["Market, pharmacy, and cafe", "Airport, bank, and museum", "Beach, mall, and hotel"], ans: 0, why: "Resume las tres paradas." },
        { q: "What turns ordinary errands into fluency practice?", opts: ["Doing every interaction in English", "Using only Spanish", "Staying silent"], ans: 0, why: "Dice: 'Doing every interaction in English…'." },
        { q: "What will you realize by the end of the day?", opts: ["How natural those phrases already feel", "That English is impossible", "That cafes are closed"], ans: 0, why: "Dice: 'how natural those phrases already feel'." }
      ],
      shadowing: [
        { en: "How much are the strawberries per kilo?", es: "¿Cuánto cuesta el kilo de fresas?" },
        { en: "I need a gentle, fragrance-free moisturizer.", es: "Necesito una crema hidratante suave sin fragancia." },
        { en: "Could I get an iced latte with oat milk?", es: "¿Me das un latte helado con leche de avena?" },
        { en: "Those phrases already feel natural.", es: "Esas frases ya se sienten naturales." }
      ]
    },
    p3: {
      topic: "Repaso práctico de vida diaria",
      intro: "Chequeo rápido de how much, dairy-free y could I get…",
      appLink: { label: "Abrir Como nativo en mi app", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "'___ does this cost?'", opts: ["How many", "How much", "How often"], ans: 1, tip: "Precio → How much." },
        { type: "fill", before: "Could you make it ", after: " cheese, please?", answers: ["without"], tip: "'Without' = sin." },
        { type: "order", es: "Ordena: '¿Podemos dividir la cuenta?'", words: ["Could", "we", "split", "the", "check?"], answer: "Could we split the check?", tip: "Muy natural en cafés." },
        { type: "mc", q: "¿Qué significa 'errands'?", opts: ["Mandados / vueltas del día", "Errores", "Exámenes"], ans: 0, tip: "'Run errands' = hacer mandados." }
      ],
      native: [
        { expr: "run errands", sounds: "ran e-rands", es: "hacer mandados", ex: "I'm going to run a few errands." },
        { expr: "reward yourself", sounds: "ri-uord yor-self", es: "darte un premio / consentirte", ex: "Reward yourself with iced coffee!" }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz de 2 min resolviendo de corrido: 1) pedir fruta en el mercado, 2) pedir crema en farmacia y 3) pedir café + comida sin lácteos.",
      starters: ["First, at the market…", "Then at the pharmacy…", "Finally at the cafe…"],
      checklist: [
        { label: "Incluye las 3 situaciones en un solo audio" },
        { label: "Usa could I get / how much / without / fragrance-free" },
        { label: "Habla fluido sin pausar a traducir" }
      ],
      example: "First, at the market: How much are the strawberries per kilo? Could I get half a kilo and a small bag of almonds? Then at the pharmacy: I need a gentle, fragrance-free moisturizer and a mineral sunscreen for sensitive skin. Finally at the cafe: Could I get an iced latte with oat milk and a salad without cheese or avocado, for here please? Could we get the check when you have a moment?"
    }
  },

  47: {
    p1: {
      partner: "Profesor Luke · Clase + participación",
      voice: "m",
      intro: "Simulacro maestro de clase bíblica: Luke enseña un pasaje, tú tomas nota, preguntas y compartes lo que te llamó la atención.",
      aiPrompt: "Act as Professor Luke teaching a short lesson on John 15 (abiding in the vine) and inviting my questions and personal takeaway across 6 turns (B1).",
      turns: [
        { q: "Today we're in John chapter fifteen—Jesus says, 'I am the vine; you are the branches.' What do you think that image means?", hint: "Usa 'I think it means…'", model: "I think it means we stay spiritually alive and fruitful only when we stay connected to Jesus." },
        { q: "Exactly! He also says that apart from Him we can do nothing. Do you have a clarifying question?", hint: "Haz una pregunta de clase.", model: "I was wondering how 'abiding' looks practically in a busy student schedule?" },
        { q: "Great question! Abiding can look like short morning prayer, worship, and staying aware of God's presence all day. What stood out to you?", hint: "Usa 'What stood out to me…'", model: "What stood out to me is that fruitfulness comes from connection, not from rushing alone." },
        { q: "Could you summarize in one sentence what the teacher said about abiding?", hint: "Indirect speech.", model: "You explained that abiding means staying connected to Jesus through prayer and awareness of His presence." },
        { q: "How will you apply this tomorrow morning in Jerusalem?", hint: "Aplicación concreta.", model: "Tomorrow morning I'll start with ten quiet minutes of prayer and Scripture before checking my phone." },
        { q: "Beautiful application! Thank you for participating so thoughtfully.", hint: "Agradece.", model: "Thank you, Professor Luke—this passage really encourages me!" }
      ]
    },
    p2: {
      title: "Abiding in the Vine (John 15)",
      voice: "m",
      intro: "Escucha esta mini-enseñanza sobre Juan 15 y practica seguir el hilo completo.",
      passage: "In John chapter fifteen, Jesus uses a farming image every student in Israel can picture: a grapevine and its branches. The branch only produces fruit when it remains connected to the vine. In the same way, our spiritual life, joy, and effectiveness come from staying connected to Jesus—through prayer, Scripture, and obedience. Busyness without abiding eventually leaves us dry. Connection comes first; fruit follows.",
      questions: [
        { q: "What farming image does Jesus use?", opts: ["A grapevine and its branches", "Olive oil", "Wheat only"], ans: 0, why: "Dice: 'a grapevine and its branches'." },
        { q: "When does a branch produce fruit?", opts: ["When it remains connected to the vine", "When it works harder alone", "When it leaves the vine"], ans: 0, why: "Dice: 'when it remains connected to the vine'." },
        { q: "What happens if we get busy without abiding?", opts: ["We eventually feel dry", "We produce more fruit", "Nothing"], ans: 0, why: "Dice: 'leaves us dry'." }
      ],
      shadowing: [
        { en: "I am the vine; you are the branches.", es: "Yo soy la vid; ustedes son los pámpanos." },
        { en: "Connection comes first; fruit follows.", es: "Primero la conexión; el fruto viene después." },
        { en: "Abiding can look like short morning prayer.", es: "Permanecer puede verse como una oración corta por la mañana." },
        { en: "Fruitfulness comes from connection.", es: "La fructificación viene de la conexión." }
      ]
    },
    p3: {
      topic: "Indirect speech + conectores de conclusión",
      intro: "Para cerrar una idea: 'In other words…', 'That means…', 'So basically…'.",
      appLink: { label: "Abrir Gramática 5A en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "'The teacher said that connection ___ first.'", opts: ["come", "comes", "coming"], ans: 1, tip: "En reporte de verdades generales el presente suele mantenerse: comes." },
        { type: "fill", before: "In other ", after: ", stay close to Jesus first.", answers: ["words"], tip: "'In other words' = en otras palabras." },
        { type: "order", es: "Ordena: 'Básicamente, el fruto viene después de la conexión.'", words: ["So", "basically,", "fruit", "follows", "connection."], answer: "So basically, fruit follows connection.", tip: "Muy natural para resumir." },
        { type: "mc", q: "¿Qué significa 'abiding' en Juan 15?", opts: ["Permanecer / quedarse conectado", "Correr rápido", "Viajar"], ans: 0, tip: "'Abide' = permanecer / habitar / quedarse." }
      ],
      native: [
        { expr: "In other words…", sounds: "in a-der uerds", es: "En otras palabras…", ex: "In other words, stay connected first." },
        { expr: "So basically…", sounds: "sou bei-sik-li", es: "O sea / básicamente…", ex: "So basically, prayer comes before rushing." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe un resumen limpio de 6–8 líneas de Juan 15 (la vid y los pámpanos) con 1 aplicación personal para tu semestre en CCBC.",
      starters: ["In John chapter fifteen…", "Jesus explained that…", "In other words…", "My personal application is…"],
      checklist: [
        { label: "Al menos 55 palabras", minWords: 55 },
        { label: "Usa Indirect Speech + 'In other words'" },
        { label: "Incluye una aplicación concreta" }
      ],
      example: "In John chapter fifteen, Jesus says He is the vine and we are the branches. He explained that a branch only produces fruit when it stays connected to the vine. In other words, our joy and effectiveness come from abiding in Him through prayer and Scripture—not from rushing alone. My personal application for CCBC is to start every morning with ten quiet minutes with Jesus before I check my phone or run to class."
    }
  },

  48: {
    p1: {
      partner: "Coach Mia · Fluidez rápida sin traductor",
      voice: "f",
      intro: "Día de velocidad: responde temas sorpresa en inglés. Si no sabes una palabra, descríbela con otras.",
      aiPrompt: "Act as Coach Mia firing 6 quick surprise topics (food, travel, dreams, weather, hobbies, faith) one by one (B1). If I don't know a word, make me describe it in English instead of switching to Spanish.",
      turns: [
        { q: "Rapid fire! Describe your perfect Saturday morning in Jerusalem—go!", hint: "Habla 3–4 frases sin pausar a traducir.", model: "I wake up slowly, make an iced oat latte, read Psalm 23 on the balcony, and take a sunny walk through the Old City with a friend." },
        { q: "What's a hobby that always makes you smile?", hint: "Piano, café, caminar, estudiar.", model: "Playing the piano and discovering new cozy cafes always make me smile!" },
        { q: "Describe Mexican food to someone who has never tried it—without using Spanish words!", hint: "Describe sabores y texturas.", model: "It's colorful, fresh, and full of flavor—warm tortillas, grilled meat, bright salsa, and lots of shared laughter around the table." },
        { q: "If your suitcase could only hold five things, what would you bring?", hint: "Lista rápida.", model: "My Bible, a warm coat, comfortable shoes, my laptop, and a family photo." },
        { q: "You forgot the English word for something—how do you explain 'chamarras' without translating?", hint: "Describe: warm clothes for cold weather.", model: "You know… those warm clothes you wear when it's chilly outside—like a coat or thick sweater!" },
        { q: "Amazing recovery! Speed and creativity—that's real fluency!", hint: "Celebra.", model: "Thank you! That felt so freeing!" }
      ]
    },
    p2: {
      title: "Describe It When You Forget a Word",
      voice: "f",
      intro: "Escucha la estrategia #1 de fluidez: describir en vez de trabarte.",
      passage: "Even advanced speakers forget words! The difference is that fluent speakers don't freeze—they describe. If you forget the word 'umbrella,' say 'the thing you hold over your head when it rains.' If you forget 'receipt,' say 'the small paper the store gives you after you pay.' This skill keeps conversations alive and trains your brain to stay in English under pressure.",
      questions: [
        { q: "What do fluent speakers do when they forget a word?", opts: ["Freeze", "Describe it in other English words", "Switch languages immediately"], ans: 1, why: "Dice: 'they describe'." },
        { q: "How could you describe an umbrella?", opts: ["The thing you hold over your head when it rains", "A blue book", "A sandwich"], ans: 0, why: "Ejemplo del pasaje." },
        { q: "What does this skill train your brain to do?", opts: ["Stay in English under pressure", "Memorize dictionaries", "Stop talking"], ans: 0, why: "Dice: 'stay in English under pressure'." }
      ],
      shadowing: [
        { en: "Don't freeze—just describe it!", es: "¡No te trabes—solo descríbelo!" },
        { en: "It's the thing you use when…", es: "Es la cosa que usas cuando…" },
        { en: "That felt so freeing!", es: "¡Se sintió tan liberador!" },
        { en: "Stay in English under pressure.", es: "Quédate en inglés bajo presión." }
      ]
    },
    p3: {
      topic: "Circunlocución (describir cuando no sabes la palabra)",
      intro: "Frases salvavidas: 'It's a kind of…', 'It's the thing you use when…', 'It's like… but…'.",
      appLink: { label: "Abrir Como nativo en mi app", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "Olvidaste la palabra 'receipt'. ¿Qué dices?", opts: ["The small paper you get after you pay", "I don't know forever", "Give me Spanish"], ans: 0, tip: "Describe función + forma." },
        { type: "fill", before: "It's a ", after: " of warm jacket for cold weather. (tipo de)", answers: ["kind", "type"], tip: "'It's a kind of…' = Es un tipo de…" },
        { type: "order", es: "Ordena: 'Es la cosa que usas cuando llueve.'", words: ["It's", "the", "thing", "you", "use", "when", "it", "rains."], answer: "It's the thing you use when it rains.", tip: "Plantilla de oro." },
        { type: "mc", q: "¿Qué significa 'rapid fire'?", opts: ["Preguntas rápidas una tras otra", "Fuego lento", "Hablar bajo"], ans: 0, tip: "Ejercicio de fluidez rápida." }
      ],
      native: [
        { expr: "It's a kind of…", sounds: "its a kaind ov", es: "Es un tipo de…", ex: "It's a kind of soft cheese… wait, dairy-free cream!" },
        { expr: "Don't freeze", sounds: "dount friz", es: "No te quedes trabada", ex: "If you forget a word, don't freeze—describe it!" }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba 2 minutos hablando SIN PARAR sobre lo que más te emociona de Israel. Si se te olvida una palabra, descríbela en inglés y sigue.",
      starters: ["What excites me most about Israel is…", "I can't wait to…", "Another thing I'm looking forward to is…", "Even if I forget a word, I'll just…"],
      checklist: [
        { label: "Habla continuo 90–120 segundos" },
        { label: "Si te trabas, describe y sigue (cero español)" },
        { label: "Escúchate y celebra la fluidez" }
      ],
      example: "What excites me most about Israel is walking through the Old City and studying the Bible right where everything happened. I can't wait to make friends from many countries and share coffee under those golden stone arches. Another thing I'm looking forward to is quiet worship nights and deep conversations. Even if I forget a word, I'll just describe it and keep going—because I'm finally ready!"
    }
  },

  49: {
    p1: {
      partner: "Grupo pequeño · Ensayo final de testimonio",
      voice: "f",
      intro: "Ensayo general: cuentas tu testimonio frente a un grupo pequeño virtual y respondes preguntas con calidez.",
      aiPrompt: "Act as a warm small-group of three CCBC students listening to my testimony and asking gentle follow-up questions across 6 turns (B1).",
      turns: [
        { q: "Hi Eli! Whenever you're ready, we'd love to hear your story.", hint: "Cuenta Before → Turning Point → Now en 45–60 segundos.", model: "Growing up in Mexico as the oldest sister, I always tried to be strong for my family. After a painful season in 2020, God's Word became deeply personal. Since then I've studied Scripture for a full year, and now coming to Jerusalem is my next step of faith." },
        { q: "Thank you for sharing that so openly. What Bible verse carried you through that hard season?", hint: "Cita un versículo.", model: "Psalm 23—especially the part about God walking with us through the valley." },
        { q: "How did your family respond when you decided to come to CCBC?", hint: "Cuenta con cariño.", model: "They were so supportive! Of course we'll miss each other, but they're proud and praying for me every day." },
        { q: "What are you most looking forward to learning this semester?", hint: "Clases, amistades, caminar por Israel.", model: "I'm most looking forward to studying the Gospels on location and building deep friendships with sisters from around the world." },
        { q: "Any advice for someone who feels shy sharing their testimony in English?", hint: "Anima con lo que aprendiste.", model: "Keep it simple, practice out loud twice, and remember people connect with your heart—not perfect grammar!" },
        { q: "That was beautiful, Eli. Thank you!", hint: "Agradece.", model: "Thank you for listening with so much kindness!" }
      ]
    },
    p2: {
      title: "Your Story Blesses Others",
      voice: "f",
      intro: "Escucha por qué un testimonio sencillo en inglés puede animar a toda una sala.",
      passage: "You never know who needs to hear your story. A short, honest testimony in clear English can encourage a classmate who feels far from home, remind a teacher why they teach, and strengthen your own faith as you speak. Perfect grammar is not the goal—presence, warmth, and truth are. Practice your three parts until they feel like a familiar song, then share them freely.",
      questions: [
        { q: "What can a short honest testimony do?", opts: ["Encourage classmates and strengthen your own faith", "Only impress teachers", "Replace studying"], ans: 0, why: "Resume el impacto del testimonio." },
        { q: "What is NOT the goal?", opts: ["Perfect grammar", "Presence, warmth, and truth", "Honesty"], ans: 0, why: "Dice: 'Perfect grammar is not the goal'." },
        { q: "How should your three parts feel before you share?", opts: ["Like a familiar song", "Like a hard exam", "Like a secret"], ans: 0, why: "Dice: 'until they feel like a familiar song'." }
      ],
      shadowing: [
        { en: "People connect with your heart, not perfect grammar.", es: "La gente conecta con tu corazón, no con gramática perfecta." },
        { en: "My family is proud and praying for me every day.", es: "Mi familia está orgullosa y ora por mí todos los días." },
        { en: "Practice until it feels like a familiar song.", es: "Practica hasta que se sienta como una canción familiar." },
        { en: "Thank you for listening with so much kindness.", es: "Gracias por escuchar con tanta amabilidad." }
      ]
    },
    p3: {
      topic: "Repaso narrativo de testimonio",
      intro: "Chequeo final de conectores y verbos irregulares de tu historia.",
      appLink: { label: "Abrir Tabla de verbos en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "'Since then, I ___ Scripture deeply.'", opts: ["have studied", "study have", "am studied"], ans: 0, tip: "Since then → Present Perfect." },
        { type: "fill", before: "Through that hard season, God ", after: " me comfort. (give)", answers: ["gave"], tip: "Give → gave." },
        { type: "order", es: "Ordena: 'La gente conecta con tu corazón.'", words: ["People", "connect", "with", "your", "heart."], answer: "People connect with your heart.", tip: "Frase para recordar siempre." },
        { type: "mc", q: "'I ___ up in Mexico.' (grow)", opts: ["growed", "grew", "grown"], ans: 1, tip: "Grow → grew." }
      ],
      native: [
        { expr: "looking forward to", sounds: "lu-king for-uard tu", es: "tener ganas de / esperar con ilusión", ex: "I'm looking forward to orientation!" },
        { expr: "familiar song", sounds: "fa-mi-liar song", es: "canción conocida", ex: "Practice until your story feels like a familiar song." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Ajusta la versión final de tu testimonio (8–10 líneas) y léela en voz alta dos veces. Déjala lista para compartir en CCBC.",
      starters: ["I'd love to share a little of my story…", "Growing up…", "Through a hard season…", "Since then… Now…"],
      checklist: [
        { label: "70–100 palabras, 3 partes claras", minWords: 70 },
        { label: "Léela en voz alta dos veces con pausas naturales" },
        { label: "Guárdala mentalmente como 'canción familiar'" }
      ],
      example: "I'd love to share a little of my story. Growing up in Mexico as the oldest sister, I worked hard and tried to stay strong for my family. Through a painful season in 2020, I discovered how deeply I needed God, and His Word became my comfort. Since then, I've studied Scripture for a full year at a Bible institute. Now, coming to CCBC Jerusalem is my next step of faith—to grow closer to Jesus and encourage others with His faithfulness."
    }
  },

  50: {
    p1: {
      partner: "Hannah · Café largo de 20 minutos",
      voice: "f",
      intro: "Plática natural de café en Jerusalén: sin guion rígido, con feedback al cierre.",
      aiPrompt: "Act as Hannah having a natural 6-turn cafe conversation in Jerusalem about weekend plans, favorite places, faith, food, and friendship (B1). Give warm feedback at the end.",
      turns: [
        { q: "This iced latte hits differently with Jerusalem sunshine! What are your weekend plans?", hint: "Habla de Old City, mercado o descanso.", model: "I want to walk through the Old City in the morning and then rest with a book and coffee in the afternoon." },
        { q: "Want to go together? I know a quiet lookout with the best view of the Mount of Olives.", hint: "Acepta y pregunta a qué hora.", model: "I'd love that! What time should we meet, and should I bring a light jacket?" },
        { q: "Let's meet at nine outside the campus gate. By the way, have you tried the fresh hummus at Mahane Yehuda yet?", hint: "Responde y sugiere probarlo juntas.", model: "Not yet! Let's grab some after our walk—I've heard it's amazing." },
        { q: "Deal! Random question—what has God been teaching you this week?", hint: "Comparte algo sincero y corto.", model: "Honestly, He's been teaching me to slow down and enjoy each day instead of rushing to the next task." },
        { q: "I needed that reminder too. Want to make Friday coffee walks a tradition?", hint: "Acepta con cariño.", model: "Yes! Let's stay in touch and catch up every Friday—count me in forever." },
        { q: "Your English today sounded so natural, Eli. I'm proud of you!", hint: "Recibe el cumplido.", model: "Thank you, Hannah—that means so much. I'm proud of how far we've both come!" }
      ]
    },
    p2: {
      title: "Natural Cafe Conversation",
      voice: "f",
      intro: "Escucha el ritmo de una plática real entre amigas (conectores, by the way, deal!).",
      passage: "Natural conversation isn't a perfect script—it's a dance of questions, reactions, and little connectors. Friends say things like 'By the way…,' 'Deal!,' 'I needed that reminder,' and 'Count me in.' The more you practice these micro-phrases, the more English feels like hanging out instead of taking a test. Keep your answers warm, ask one follow-up question, and enjoy the moment.",
      questions: [
        { q: "What is natural conversation compared to?", opts: ["A dance of questions and reactions", "A written exam", "A silent meal"], ans: 0, why: "Dice: 'a dance of questions, reactions, and little connectors'." },
        { q: "Which phrase means '¡Trato hecho!'?", opts: ["Deal!", "By the way", "Not yet"], ans: 0, tip: "'Deal!' = ¡Trato hecho!" },
        { q: "What should you do in natural conversation?", opts: ["Ask one follow-up question and enjoy the moment", "Only give one-word answers", "Correct every mistake"], ans: 0, why: "Dice: 'ask one follow-up question, and enjoy the moment'." }
      ],
      shadowing: [
        { en: "This iced latte hits differently today!", es: "¡Este latte helado sabe distinto hoy!" },
        { en: "By the way, have you tried that yet?", es: "Por cierto, ¿ya lo probaste?" },
        { en: "Deal! Let's do it.", es: "¡Trato hecho! Hámoslo." },
        { en: "I needed that reminder too.", es: "Yo también necesitaba ese recordatorio." }
      ]
    },
    p3: {
      topic: "Micro-frases de amistad natural",
      intro: "Guarda estas 4: 'By the way…', 'Deal!', 'I needed that', 'Count me in'.",
      appLink: { label: "Abrir Como nativo: todos los grupos", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "¿Qué significa 'Deal!'?", opts: ["¡Trato hecho!", "¡Problema!", "¡Dinero!"], ans: 0, tip: "Se usa para aceptar un plan." },
        { type: "fill", before: "By the ", after: ", what time should we meet?", answers: ["way"], tip: "'By the way' = por cierto." },
        { type: "order", es: "Ordena: 'Yo también necesitaba ese recordatorio.'", words: ["I", "needed", "that", "reminder", "too."], answer: "I needed that reminder too.", tip: "Muy natural entre amigas." },
        { type: "mc", q: "'This coffee hits differently' significa…", opts: ["Este café pega distinto / sabe especial", "El café está frío", "No me gusta el café"], ans: 0, tip: "Expresión moderna y coloquial." }
      ],
      native: [
        { expr: "Deal!", sounds: "dil", es: "¡Trato hecho!", ex: "Coffee every Friday? Deal!" },
        { expr: "hits differently", sounds: "jits di-frent-li", es: "pega distinto / sabe especial", ex: "Jerusalem sun hits differently!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe 6 expresiones naturales que ya sientes tuyas (de todo el plan) y una situación real en la que las usarás en Jerusalén.",
      starters: ["1. Expression: … → I'll use it when…", "2. …", "3. …"],
      checklist: [
        { label: "6 expresiones + situación (mínimo 55 palabras)", minWords: 55 },
        { label: "Incluye al menos Deal / By the way / Count me in / I see what you mean" },
        { label: "Léelas en voz alta" }
      ],
      example: "1. 'Could I get…?' → when ordering coffee. 2. 'By the way…' → when changing topics gently. 3. 'Deal!' → when making weekend plans. 4. 'I see what you mean' → in Bible discussion. 5. 'Count me in!' → for worship night. 6. 'What stood out to me is…' → when sharing in class. These already feel like my own voice!"
    }
  },

  51: {
    p1: {
      partner: "Coach Mia · Itinerario y documentos",
      voice: "f",
      intro: "Explícale a Mia todo tu itinerario de vuelo, documentos en mano y qué empacaste—como ensayo final práctico.",
      aiPrompt: "Act as Coach Mia checking my full travel itinerary, documents folder, and packing list in English (B1) across 6 precise turns.",
      turns: [
        { q: "Walk me through your flight itinerary from Mexico to Tel Aviv.", hint: "Ciudad, escalas, llegada.", model: "I fly from Mexico with one layover, and I arrive at Ben Gurion Airport in Tel Aviv in the afternoon of February seventeenth or eighteenth." },
        { q: "What documents are in your neat travel folder right now?", hint: "Passport, acceptance letter, return ticket, insurance.", model: "My passport, CCBC acceptance letter, return ticket, travel insurance, and a printed copy of my housing address." },
        { q: "How are you packing for February weather in Jerusalem?", hint: "Layers, coat, comfortable shoes.", model: "I'm packing warm layers, a good coat, scarves, and very comfortable walking shoes for the stone streets." },
        { q: "Any dairy-free snacks for the long flight?", hint: "Lista corta.", model: "Yes—rice cakes, almonds, fruit, and a dairy-free protein bar." },
        { q: "What's your plan right after landing?", hint: "Migración → tren → taxi/campus.", model: "First immigration, then the fast train to Jerusalem Navon, then a taxi or light rail to campus." },
        { q: "Perfect checklist! You're travel-ready.", hint: "Agradece.", model: "Thank you! I feel calm and prepared." }
      ]
    },
    p2: {
      title: "Travel-Ready Checklist",
      voice: "f",
      intro: "Escucha el checklist final de documentos y maleta.",
      passage: "Being travel-ready means your documents and packing decisions are already clear. Keep one neat folder with your passport, acceptance letter, return ticket, insurance, and campus address. Pack layers for cool Jerusalem evenings, comfortable walking shoes, and a few dairy-free snacks for the flight. Know your first three steps after landing: immigration, train to Jerusalem, then campus. Clarity creates calm.",
      questions: [
        { q: "What belongs in your neat travel folder?", opts: ["Passport, acceptance letter, return ticket, insurance, address", "Only cash", "Only clothes"], ans: 0, why: "Lista del pasaje." },
        { q: "What are your first three steps after landing?", opts: ["Immigration, train, campus", "Shopping, beach, nap", "Nothing"], ans: 0, why: "Dice: 'immigration, train to Jerusalem, then campus'." },
        { q: "What creates calm?", opts: ["Clarity", "Rushing", "Guessing"], ans: 0, why: "Dice: 'Clarity creates calm'." }
      ],
      shadowing: [
        { en: "I feel calm and prepared.", es: "Me siento calmada y preparada." },
        { en: "Clarity creates calm.", es: "La claridad crea calma." },
        { en: "I arrive at Ben Gurion in the afternoon.", es: "Llego a Ben Gurion por la tarde." },
        { en: "My neat folder has everything ready.", es: "Mi carpeta ordenada tiene todo listo." }
      ]
    },
    p3: {
      topic: "Repaso ligero de verbos de viaje",
      intro: "Repasa: pack, print, arrive, transfer, settle in.",
      appLink: { label: "Abrir Gramática 5A en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "'After I arrive, I'll ___ into my room.'", opts: ["settle", "settled", "settling"], ans: 0, tip: "'Settle into' = acomodarse / instalarse." },
        { type: "fill", before: "Don't forget to ", after: " your acceptance letter. (imprimir)", answers: ["print"], tip: "Print = imprimir." },
        { type: "order", es: "Ordena: 'La claridad crea calma.'", words: ["Clarity", "creates", "calm."], answer: "Clarity creates calm.", tip: "Frase para recordar." },
        { type: "mc", q: "¿Qué significa 'layover'?", opts: ["Escala / conexión", "Aterrizaje final", "Hotel"], ans: 0, tip: "Layover = escala." }
      ],
      native: [
        { expr: "settle in", sounds: "se-tl in", es: "instalarse / acomodarse", ex: "I'll settle into my room tonight." },
        { expr: "travel-ready", sounds: "tra-vel re-di", es: "lista para viajar", ex: "You're completely travel-ready!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe y lee en voz alta tu hoja final de datos de viaje y salud en inglés (vuelo, documentos, empacado, salud: piel sensible / sin lácteos).",
      starters: ["Flight: …", "Documents folder: …", "Packing: …", "Health notes: …"],
      checklist: [
        { label: "Al menos 55 palabras claras", minWords: 55 },
        { label: "Incluye health notes (sensitive skin / dairy-free)" },
        { label: "Léela completa en voz alta" }
      ],
      example: "Flight: Mexico to Tel Aviv with one layover; arrive afternoon. Documents folder: passport, CCBC acceptance letter, return ticket May 2, insurance, campus address. Packing: warm layers, coat, walking shoes, chargers, dairy-free snacks. Health notes: very sensitive facial skin—only fragrance-free products; completely dairy-intolerant. First steps after landing: immigration, fast train to Jerusalem, then campus."
    }
  },

  52: {
    p1: {
      partner: "Coach Mia · Entrevista final Parte 1",
      voice: "f",
      intro: "Entrevista final de inmersión: resumes un pasaje bíblico y respondes preguntas de fe, metas e Israel.",
      aiPrompt: "Act as an encouraging English coach doing my final pre-departure fluency interview (B1). Ask me to summarize a Bible passage and then ask follow-up questions about faith, goals for Israel, and daily life across 6 turns.",
      turns: [
        { q: "Welcome to your final fluency interview! Please summarize a Bible passage of your choice in English.", hint: "Elige Salmo 23, Hechos 1:8 o Juan 15.", model: "I'd like to summarize Psalm 23: God is my shepherd who leads me beside still waters, walks with me through dark valleys, and restores my soul." },
        { q: "Beautiful. What does that passage mean for your semester in Jerusalem?", hint: "Conéctalo a tu viaje.", model: "It means I don't have to face new places alone—God goes with me every step of the way." },
        { q: "What are your top three goals for this semester at CCBC?", hint: "Fe, inglés, amistades.", model: "Grow deeper in Scripture, become conversationally fluent in English, and build lasting friendships." },
        { q: "How will you handle moments when you feel homesick or overwhelmed?", hint: "Oración, caminar, amigas, café.", model: "I'll pray, take a short walk, call my family, and grab coffee with a friend instead of isolating." },
        { q: "Describe one ordinary day you hope to live in Jerusalem.", hint: "Mañana → clase → tarde → noche.", model: "Morning prayer and coffee, Bible class, lunch with friends, afternoon study or Old City walk, and evening worship or quiet journaling." },
        { q: "Excellent clarity and warmth. Part 2 tomorrow will celebrate your progress!", hint: "Agradece.", model: "Thank you! I'm excited for Part 2." }
      ]
    },
    p2: {
      title: "Final Interview Warm-up",
      voice: "f",
      intro: "Escucha un ejemplo de resumen bíblico claro y natural en inglés B1.",
      passage: "In Psalm twenty-three, David describes God as a caring shepherd. He leads His people beside quiet waters, restores tired souls, and walks with them even through dark valleys. The psalm ends with confidence: goodness and mercy will follow us all our days. When you can explain a passage like this simply and personally, you're ready to participate fully in Bible classes abroad.",
      questions: [
        { q: "How does David describe God?", opts: ["As a caring shepherd", "As a distant king only", "As a storm"], ans: 0, why: "Dice: 'a caring shepherd'." },
        { q: "What follows us all our days according to the psalm?", opts: ["Goodness and mercy", "Fear", "Confusion"], ans: 0, why: "Dice: 'goodness and mercy will follow us'." },
        { q: "What shows you're ready for Bible classes abroad?", opts: ["Explaining a passage simply and personally", "Memorizing every date", "Never speaking"], ans: 0, why: "Dice: 'explain a passage… simply and personally'." }
      ],
      shadowing: [
        { en: "God is my shepherd who restores my soul.", es: "Dios es mi pastor que restaura mi alma." },
        { en: "I don't have to face new places alone.", es: "No tengo que enfrentar lugares nuevos sola." },
        { en: "Grow deeper in Scripture this semester.", es: "Profundizar en las Escrituras este semestre." },
        { en: "I'm ready to participate fully.", es: "Estoy lista para participar de lleno." }
      ]
    },
    p3: {
      topic: "Entrevista: resumir + opinar + planear",
      intro: "Estructura de oro: Summary → Meaning for me → Goals → Daily picture.",
      appLink: { label: "Abrir Quiz de Como nativo", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "'I'd like to ___ Psalm 23.'", opts: ["summary", "summarize", "summarizing"], ans: 1, tip: "Verbo = summarize." },
        { type: "fill", before: "Goodness and mercy will ", after: " me all my days. (seguir)", answers: ["follow"], tip: "Del Salmo 23." },
        { type: "order", es: "Ordena: 'No tengo que enfrentarlo sola.'", words: ["I", "don't", "have", "to", "face", "it", "alone."], answer: "I don't have to face it alone.", tip: "Don't have to = no es necesario / no tengo que." },
        { type: "mc", q: "¿Qué significa 'lasting friendships'?", opts: ["Amistades duraderas", "Amistades cortas", "Enemigos"], ans: 0, tip: "'Lasting' = que dura." }
      ],
      native: [
        { expr: "every step of the way", sounds: "ev-ri step ov da uei", es: "en cada paso del camino", ex: "God is with me every step of the way." },
        { expr: "participate fully", sounds: "par-ti-si-peit fu-li", es: "participar de lleno", ex: "I want to participate fully in class." }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba 2–3 minutos resumiendo tu pasaje bíblico favorito y respondiendo: ¿qué significa para Israel? ¿Cuáles son tus 3 metas? ¿Cómo se ve un día ideal?",
      starters: ["I'd like to summarize…", "For my semester in Jerusalem, this means…", "My three goals are…", "An ordinary day I hope to live looks like…"],
      checklist: [
        { label: "Incluye resumen + significado + 3 metas + día ideal" },
        { label: "Habla 2+ minutos con calma" },
        { label: "Escúchate: ¿suenas lista para CCBC?" }
      ],
      example: "I'd like to summarize Psalm 23: God is my shepherd who leads me beside still waters, walks with me through valleys, and restores my soul. For Jerusalem, this means I never walk alone. My three goals are deeper Scripture, fluent English conversations, and lasting friendships. An ordinary day I hope to live looks like morning prayer, class, coffee with friends, an Old City walk, and quiet journaling at night."
    }
  },

  53: {
    p1: {
      partner: "Coach Mia · Entrevista final Parte 2 (Confianza)",
      voice: "f",
      intro: "Sesión ligera de cierre: repasamos tus frases salvavidas y celebramos todo tu progreso de 53 días.",
      aiPrompt: "Act as Coach Mia doing a light, encouraging final confidence session reviewing my lifesaver phrases and celebrating my 53-day progress across 6 warm turns (B1).",
      turns: [
        { q: "Day 53! How are you feeling the day before your final send-off?", hint: "Emoción + un poquito de nervios normales.", model: "I feel excited, grateful, and only a little nervous—which actually means I care!" },
        { q: "Give me your top three lifesaver phrases for when you don't understand someone.", hint: "Didn't catch that / slower please / what does that mean.", model: "Sorry, I didn't catch that. Could you say that a bit slower, please? And—what does that word mean?" },
        { q: "Now your top three phrases for Ben Gurion immigration.", hint: "Purpose / dates / return ticket.", model: "I'm here to study at CCBC Jerusalem. I'm staying from February 18 to May 2. Here is my acceptance letter and return ticket." },
        { q: "What English habit are you most proud of building these 53 days?", hint: "Shadowing, speaking daily, no Spanish subtitles…", model: "I'm proud that I practiced speaking out loud every day and stopped relying on Spanish subtitles." },
        { q: "If Future Eli could thank Past Eli from December 26, what would she say?", hint: "Mensaje corto y dulce.", model: "Thank you for starting even when it felt hard—those small daily steps brought me all the way here!" },
        { q: "I'm so proud of you. Tomorrow we wrap with peace and joy!", hint: "Agradece.", model: "Thank you for walking with me every single day!" }
      ]
    },
    p2: {
      title: "Your Lifesaver Phrase Kit",
      voice: "f",
      intro: "Escucha tu kit final de frases salvavidas comprimido en un solo audio.",
      passage: "Here is your emergency English kit for Israel. When you don't understand: 'Sorry, I didn't catch that. Could you say that a bit slower?' When ordering: 'Could I get an iced latte with oat milk, please?' When clarifying food: 'I can't eat dairy.' At immigration: 'I'm here to study at CCBC Jerusalem from February 18 to May 2.' And always: 'Thank you so much—that helps a lot!'",
      questions: [
        { q: "What do you say when you don't understand?", opts: ["Sorry, I didn't catch that", "Never mind forever", "Speak Spanish"], ans: 0, why: "Frase salvavidas #1." },
        { q: "What do you say about dairy?", opts: ["I can't eat dairy", "I love cheese", "No water"], ans: 0, why: "Restricción clara." },
        { q: "What is the immigration purpose sentence?", opts: ["I'm here to study at CCBC Jerusalem…", "I'm a tourist forever", "I don't know"], ans: 0, why: "Respuesta estándar." }
      ],
      shadowing: [
        { en: "Sorry, I didn't catch that.", es: "Disculpa, no alcancé a escuchar eso." },
        { en: "I can't eat dairy.", es: "No puedo comer lácteos." },
        { en: "I'm here to study at CCBC Jerusalem.", es: "Vengo a estudiar a CCBC Jerusalén." },
        { en: "Thank you so much—that helps a lot!", es: "¡Muchas gracias—eso ayuda muchísimo!" }
      ]
    },
    p3: {
      topic: "Kit de supervivencia verbal (repaso express)",
      intro: "Último chequeo de tus 8 frases de oro.",
      appLink: { label: "Abrir Como nativo quiz", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "¿Cuál es la forma correcta?", opts: ["Could you say that a bit slower?", "Could you to say slower?", "Say slower now?"], ans: 0, tip: "Could + verbo base." },
        { type: "fill", before: "I can't ", after: " dairy. (comer)", answers: ["eat", "have"], tip: "Restricción clara." },
        { type: "order", es: "Ordena: 'Eso ayuda muchísimo.'", words: ["That", "helps", "a", "lot!"], answer: "That helps a lot!", tip: "Agradecimiento natural." },
        { type: "mc", q: "'I'm only a little nervous—which means I ___!'", opts: ["care", "fail", "quit"], ans: 0, tip: "Nervios sanos = te importa." }
      ],
      native: [
        { expr: "That helps a lot!", sounds: "dat helps a lot", es: "¡Eso ayuda muchísimo!", ex: "Thanks for clarifying—that helps a lot!" },
        { expr: "send-off", sounds: "send of", es: "despedida / envío", ex: "Tomorrow is your final send-off day!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe una carta corta (8 líneas) a la Eli que llega mañana a Jerusalén: anímala, recuérdale 3 frases salvavidas y dile que está lista.",
      starters: ["Dear Eli arriving in Jerusalem…", "You've practiced for 53 days…", "Remember these three phrases…", "You're ready—go enjoy every conversation!"],
      checklist: [
        { label: "Al menos 60 palabras", minWords: 60 },
        { label: "Incluye 3 frases salvavidas" },
        { label: "Léela en voz alta con cariño" }
      ],
      example: "Dear Eli arriving in Jerusalem: you've practiced for fifty-three days with courage and consistency. Remember these three phrases: 'I'm here to study at CCBC Jerusalem,' 'Could you say that a bit slower, please?' and 'I can't eat dairy.' Breathe, smile, and ask questions. You're ready—go enjoy every conversation, every class, and every sunset over those golden stones!"
    }
  },

  54: {
    p1: {
      partner: "Hannah · Víspera del viaje",
      voice: "f",
      intro: "¡Último día del plan! Charla breve y alegre para calentar el oído antes del vuelo. ¡Lo lograste!",
      aiPrompt: "Act as Hannah celebrating my final day before flying to Jerusalem (B1). Keep a light, joyful 6-turn chat warming up my English ear and sending me off with encouragement.",
      turns: [
        { q: "Eli!!! It's Day 54—travel eve! How are you feeling right now?", hint: "Emoción total.", model: "I feel joyful, peaceful, and so ready—I can't believe this day is finally here!" },
        { q: "What are you doing to rest your mind before the flight?", hint: "Empacar con calma, alabanza, oración.", model: "I'm finishing packing slowly, listening to worship in English, and praying with gratitude." },
        { q: "Want to practice one last smile-and-answer for immigration?", hint: "Di tu frase de propósito una vez más.", model: "Absolutely—I'm here to study for one semester at Calvary Chapel Bible College Jerusalem!" },
        { q: "Perfect. Any last coffee order practice before airport coffee?", hint: "Tu pedido de siempre.", model: "Could I get an iced latte with oat milk, please—for here or to go, wherever the adventure takes me!" },
        { q: "I'm so proud of you. Text me when you land!", hint: "Promete escribir.", model: "I will! I'll text you as soon as I have Wi-Fi in Tel Aviv." },
        { q: "Go shine in Jerusalem, Eli. You've got this!", hint: "Cierra con el corazón lleno.", model: "Thank you for everything! See you on the other side—nos vemos en Jerusalén… I mean, see you in Jerusalem!" }
      ]
    },
    p2: {
      title: "See You in Jerusalem",
      voice: "f",
      intro: "Escucha tu mensaje final de despegue: 54 días cumplidos.",
      passage: "Fifty-four days ago you began with a simple commitment: two hours a day toward fluent, confident English for Jerusalem. You practiced conversations, listened deeply, drilled grammar, and produced your own voice. Tomorrow you don't start from zero—you carry fifty-four days of courage in your suitcase. Breathe deep, thank God, board your flight, and enjoy every conversation waiting for you in the city of gold.",
      questions: [
        { q: "What do you carry in your suitcase besides clothes?", opts: ["Fifty-four days of courage", "Only snacks", "Nothing"], ans: 0, why: "Dice: 'fifty-four days of courage in your suitcase'." },
        { q: "Do you start from zero tomorrow?", opts: ["No", "Yes", "Maybe"], ans: 0, why: "Dice: 'you don't start from zero'." },
        { q: "What should you do on the plane / arrival?", opts: ["Breathe deep, thank God, and enjoy every conversation", "Stay silent forever", "Worry all day"], ans: 0, why: "Cierre del pasaje." }
      ],
      shadowing: [
        { en: "I can't believe this day is finally here!", es: "¡No puedo creer que este día por fin llegó!" },
        { en: "I'll text you as soon as I have Wi-Fi.", es: "Te escribo en cuanto tenga Wi-Fi." },
        { en: "You've got this!", es: "¡Tú puedes / vas a lograrlo!" },
        { en: "See you in Jerusalem!", es: "¡Nos vemos en Jerusalén!" }
      ]
    },
    p3: {
      topic: "Cierre total · Frases de despedida y gratitud",
      intro: "Últimas frases: 'You've got this', 'safe flight', 'text me when you land', 'see you on the other side'.",
      appLink: { label: "Abrir mi app de inglés", href: "./" },
      drills: [
        { type: "mc", q: "¿Qué significa 'You've got this'?", opts: ["¡Tú puedes / vas a lograrlo!", "Tienes esto materialmente", "Olvídaio"], ans: 0, tip: "Frase de ánimo #1." },
        { type: "fill", before: "Text me when you ", after: "!", answers: ["land"], tip: "'When you land' = cuando aterrices." },
        { type: "order", es: "Ordena: '¡Que tengas buen vuelo!'", words: ["Have", "a", "safe", "flight!"], answer: "Have a safe flight!", tip: "Despedida clásica de aeropuerto." },
        { type: "mc", q: "'See you on the other side' aquí significa…", opts: ["Nos vemos después de este viaje / en Israel", "Al otro lado de la calle solamente", "Nunca más"], ans: 0, tip: "Expresión cariñosa de despedida antes de un viaje grande." }
      ],
      native: [
        { expr: "You've got this!", sounds: "yuv gat dis", es: "¡Tú puedes!", ex: "Go shine—you've got this!" },
        { expr: "See you on the other side", sounds: "si yu on di a-der said", es: "Nos vemos del otro lado / después del viaje", ex: "Safe flight—see you on the other side!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Nota final (6–8 líneas): respira hondo, dale gracias a Dios en inglés y escribe tu compromiso de disfrutar cada conversación en Israel.",
      starters: ["Lord, thank You for…", "Today I finish 54 days of…", "As I board my flight, I choose to…", "See you in Jerusalem—I've got this!"],
      checklist: [
        { label: "Al menos 50 palabras", minWords: 50 },
        { label: "Incluye gratitud + compromiso + 'I've got this'" },
        { label: "Léela en voz alta y sonríe" }
      ],
      example: "Lord, thank You for fifty-four days of discipline, courage, and growth. Today I finish this English plan with a peaceful heart and a ready voice. As I board my flight, I choose to enjoy every conversation, ask questions without fear, and stay present in each moment. See you in Jerusalem—I've got this!"
    }
  }
});
