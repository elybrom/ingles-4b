window.ISRAEL_PRACTICES = window.ISRAEL_PRACTICES || {};
Object.assign(window.ISRAEL_PRACTICES, {
  15: {
    p1: {
      partner: "Agente de aerolínea · Check-in",
      voice: "f",
      intro: "Estás en el mostrador de la aerolínea documentando tu maleta rumbo a Tel Aviv. Responde con claridad y calma.",
      aiPrompt: "Act as an airline check-in agent for my international flight to Tel Aviv (A2-B1). Ask 6 realistic questions one by one: passport, checked bag, carry-on, seat preference, connecting flight, and boarding gate.",
      turns: [
        { q: "Good evening! May I see your passport and flight confirmation, please?", hint: "Entrégalos diciendo 'Here you go.'", model: "Good evening! Yes, here is my passport and my booking confirmation." },
        { q: "Thank you, Elisa. Are you checking any bags today?", hint: "Di cuántas maletas documentas y tu equipaje de mano.", model: "Yes, I'm checking one large suitcase, and I have one carry-on bag." },
        { q: "Please place your suitcase on the scale. Did you pack your bags yourself?", hint: "Pregunta estándar de seguridad aérea.", model: "Yes, I packed all my bags myself, and they've been with me the whole time." },
        { q: "Would you prefer an aisle seat or a window seat for the long flight?", hint: "'aisle' (pasillo) o 'window' (ventana).", model: "I'd prefer an aisle seat, please, if one is available." },
        { q: "Your bag is checked all the way through to Tel Aviv. Do you have any questions about your layover?", hint: "Pregunta si necesitas recoger la maleta en la escala.", model: "Just to confirm—do I need to pick up my suitcase during my layover?" },
        { q: "No, it goes straight to Tel Aviv! Here is your boarding pass—Gate B14, boarding at 9:15. Have a safe flight!", hint: "Agradece amablemente.", model: "Thank you so much! Have a great evening." }
      ]
    },
    p2: {
      title: "At the Airport Check-in Counter",
      voice: "f",
      intro: "Escucha este diálogo de aeropuerto y presta atención a palabras clave: scale, carry-on, aisle, layover, gate.",
      passage: "When you arrive at the airport for an international flight, try to get there three hours early. At the check-in counter, the agent weighs your checked suitcase on the scale and gives you your boarding pass. Always double-check whether your luggage goes straight to your final destination or if you need to re-check it during a layover. Then follow the signs to security and find your boarding gate.",
      questions: [
        { q: "How early should you arrive for an international flight?", opts: ["One hour early", "Two hours early", "Three hours early"], ans: 2, why: "Dice: 'try to get there three hours early'." },
        { q: "Where does the agent weigh your checked suitcase?", opts: ["On the scale", "At the gate", "At customs"], ans: 0, why: "Dice: 'weighs your checked suitcase on the scale'." },
        { q: "What should you double-check about your luggage?", opts: ["Its color", "If it goes straight to your final destination", "Its brand"], ans: 1, why: "Dice: 'whether your luggage goes straight to your final destination'." }
      ],
      shadowing: [
        { en: "Here is my passport and booking confirmation.", es: "Aquí está mi pasaporte y confirmación de reserva." },
        { en: "I'm checking one suitcase and one carry-on.", es: "Documento una maleta y llevo un equipaje de mano." },
        { en: "I'd prefer an aisle seat, please.", es: "Preferiría un asiento de pasillo, por favor." },
        { en: "Does my luggage go straight to Tel Aviv?", es: "¿Mi maleta va directo hasta Tel Aviv?" }
      ]
    },
    p3: {
      topic: "Vocabulario de aeropuerto y deletreo",
      intro: "Domina la diferencia entre 'checked bag' (documentada), 'carry-on' (de mano), 'aisle' (se pronuncia /ail/, pasillo) y 'layover' (escala).",
      appLink: { label: "Abrir Spelling en mi Libro 5A", href: "./#libro" },
      drills: [
        { type: "mc", q: "¿Qué significa 'carry-on bag'?", opts: ["Maleta que llevas contigo en cabina", "Maleta perdida", "Maleta que va en bodega"], ans: 0, tip: "'Carry-on' = equipaje de mano en cabina." },
        { type: "fill", before: "I would prefer an ", after: " seat (pasillo), please.", answers: ["aisle"], tip: "Se escribe 'aisle' y se pronuncia 'ail'." },
        { type: "order", es: "Ordena: '¿Tengo que recoger mi maleta en la escala?'", words: ["Do", "I", "need", "to", "pick", "up", "my", "bag", "during", "the", "layover?"], answer: "Do I need to pick up my bag during the layover?", tip: "'Pick up' = recoger." },
        { type: "mc", q: "Completa: 'My flight boards ___ Gate B14 ___ 9:15.'", opts: ["in / on", "at / at", "on / in"], ans: 1, tip: "Puerta exacta y hora exacta llevan AT." }
      ],
      native: [
        { expr: "all the way through", sounds: "ol da uei zru", es: "directo hasta el destino final", ex: "Your bag is checked all the way through." },
        { expr: "Here you go", sounds: "hir yu gou", es: "Aquí tiene (al entregar algo)", ex: "Passport? Yes, here you go." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe un diálogo breve (6–8 líneas) entre un agente de aerolínea y tú documentando tu maleta y preguntando por tu escala y puerta de embarque.",
      starters: ["Agent: Good evening, may I see…", "Eli: Yes, here you go…", "Eli: Could I have an aisle seat…", "Eli: Does my suitcase go straight to…?"],
      checklist: [
        { label: "Al menos 50 palabras", minWords: 50 },
        { label: "Usa: passport, checked bag, carry-on, layover, gate" },
        { label: "Léelo en voz alta practicando ambos papeles" }
      ],
      example: "Agent: Good evening! May I see your passport, please? Eli: Good evening, here you go. I'm flying to Tel Aviv with one layover. Agent: Are you checking any bags? Eli: Yes, one checked bag and one carry-on. Could I have an aisle seat, please? Agent: Sure! Your bag goes all the way through to Tel Aviv. Boarding is at Gate B14. Eli: Thank you so much!"
    }
  },

  16: {
    p1: {
      partner: "Oficial de migración · Ben Gurion (Parte 1)",
      voice: "m",
      intro: "Aterrizaste en Tel Aviv (Ben Gurion). Responde al oficial con frases cortas, honestas, directas y sin ponerte nerviosa.",
      aiPrompt: "Act as a polite, direct border control officer at Ben Gurion Airport in Tel Aviv. I am Eli from Mexico arriving to study at CCBC Jerusalem from Feb 18 to May 2. Ask 6 standard immigration questions one by one.",
      turns: [
        { q: "Hello. Passport, please. What is the purpose of your visit to Israel?", hint: "Di que vienes a estudiar un semestre en CCBC Jerusalem.", model: "Hello! I'm here to study for one semester at Calvary Chapel Bible College Jerusalem." },
        { q: "How long are you planning to stay in Israel?", hint: "Menciona fechas exactas (Feb 18 to May 2).", model: "I'm staying from February 18 until May 2—about two and a half months." },
        { q: "Where will you be staying while you are here?", hint: "En el campus / residencia de CCBC Jerusalem.", model: "I'll be staying on campus at CCBC Jerusalem. Here is my acceptance letter with the address." },
        { q: "Do you have a return flight ticket?", hint: "Confirma y menciona que lo traes listo.", model: "Yes, I have my return flight ticket to Mexico for May 2. Would you like to see it?" },
        { q: "What is your occupation back in Mexico?", hint: "Public accountant and lawyer.", model: "I'm a public accountant and lawyer in Mexico." },
        { q: "Thank you. Here is your blue entry card—keep it inside your passport. Welcome to Israel!", hint: "Agradece con una sonrisa.", model: "Thank you very much! I'll keep it safe." }
      ]
    },
    p2: {
      title: "Arriving at Ben Gurion Airport",
      voice: "m",
      intro: "Escucha cómo funciona migración en Ben Gurion y qué es la tarjeta azul de entrada (blue entry card).",
      passage: "When you land at Ben Gurion Airport in Tel Aviv, border control officers ask clear, direct questions. That is completely normal—stay calm and answer simply. Tell the officer the purpose of your visit, your exact dates, and where you are staying. Keep your acceptance letter and return ticket ready in a folder. Instead of stamping your passport, Israel gives you a small blue entry card. Keep it safe until you leave!",
      questions: [
        { q: "How should you answer the border control officer?", opts: ["With long stories", "Calmly and simply", "In Spanish"], ans: 1, why: "Dice: 'stay calm and answer simply'." },
        { q: "What should you keep ready in a folder?", opts: ["Only cash", "Acceptance letter and return ticket", "A map"], ans: 1, why: "Dice: 'Keep your acceptance letter and return ticket ready in a folder'." },
        { q: "What does Israel give you instead of a passport stamp?", opts: ["A sticker", "A small blue entry card", "A red booklet"], ans: 1, why: "Dice: 'Israel gives you a small blue entry card'." }
      ],
      shadowing: [
        { en: "I'm here to study at CCBC Jerusalem.", es: "Vengo a estudiar en CCBC Jerusalén." },
        { en: "I'm staying from February 18 until May 2.", es: "Me quedo del 18 de febrero al 2 de mayo." },
        { en: "Here is my acceptance letter and return ticket.", es: "Aquí está mi carta de aceptación y boleto de regreso." },
        { en: "I'll keep my blue entry card safe.", es: "Guardaré segura mi tarjeta azul de entrada." }
      ]
    },
    p3: {
      topic: "Respuestas claras de migración + fechas",
      intro: "En inglés las fechas se dicen con ordinales: 'February eighteenth' (18th) y 'May second' (2nd).",
      appLink: { label: "Abrir Como nativo: En el habla", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "¿Cómo respondes a 'What is the purpose of your visit?'", opts: ["I'm here to study for one semester.", "I want Jerusalem.", "Because Bible."], ans: 0, tip: "'I'm here to + verbo' es la respuesta estándar y clara." },
        { type: "fill", before: "I'm staying ", after: " February 18 until May 2.", answers: ["from"], tip: "Rango de fechas: from … until / to …" },
        { type: "mc", q: "¿Cómo se lee en voz alta 'May 2'?", opts: ["May two", "May second", "Two of May"], ans: 1, tip: "Las fechas siempre usan números ordinales: second (2nd), eighteenth (18th)." },
        { type: "order", es: "Ordena: 'Aquí está mi carta de aceptación.'", words: ["Here", "is", "my", "acceptance", "letter."], answer: "Here is my acceptance letter.", tip: "Simple, directa y cortés." }
      ],
      native: [
        { expr: "purpose of your visit", sounds: "per-pos ov yor vi-zit", es: "motivo de tu visita", ex: "What's the purpose of your visit?" },
        { expr: "keep it safe", sounds: "kip it seif", es: "guárdalo bien", ex: "Keep this entry card safe." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Prepara tu hoja de respuestas cortas para Ben Gurion: escribe 6 respuestas exactas y seguras (propósito, fechas, dirección/campus, ocupación, boleto de regreso y quién cubre tu viaje).",
      starters: ["1. Purpose: I'm here to…", "2. Dates: I'm staying from…", "3. Stay: I'll be staying at…", "4. Return: My return flight is on…"],
      checklist: [
        { label: "6 respuestas claras (mínimo 50 palabras)", minWords: 50 },
        { label: "Sin rodeos: 1–2 frases por respuesta" },
        { label: "Léelas en voz alta mirando al frente con seguridad" }
      ],
      example: "1. I'm here to study for one semester at Calvary Chapel Bible College Jerusalem. 2. I'm staying from February 18 until May 2. 3. I will stay on campus in the student housing at CCBC. 4. My return flight to Mexico is on May 2, and I have the ticket right here. 5. I'm a public accountant and lawyer in Mexico. 6. I am covering my own trip with my personal savings."
    }
  },

  17: {
    p1: {
      partner: "Oficial de seguridad · Ben Gurion (Bajo presión)",
      voice: "m",
      intro: "Segunda ronda de Ben Gurion: preguntas inesperadas y tono más serio. Respira, sonríe y responde con total calma.",
      aiPrompt: "Act as a thorough Ben Gurion airport security officer asking unexpected follow-up questions with a serious, direct tone (A2-B1): who packed my bag, did anyone give me gifts, how I paid for the trip, if I know anyone in Israel. Give feedback on my calmness and clarity.",
      turns: [
        { q: "Is this your first time in Israel? Why did you choose Jerusalem instead of studying in Mexico?", hint: "Responde con calma: estudiar la Biblia en tierra bíblica.", model: "Yes, it's my first time. I already studied one year in Mexico, and I wanted to learn the Bible in the historical places where it happened." },
        { q: "Do you know anyone living in Israel right now?", hint: "Sé directa: solo la escuela/compañeras que conocerás.", model: "No, I don't know anyone personally yet—only the staff and students I'll meet at CCBC." },
        { q: "How are you paying for your stay and tuition?", hint: "Ahorros personales y tu trabajo en México.", model: "I'm paying with my personal savings from my work as an accountant in Mexico." },
        { q: "Did anyone give you anything to carry in your luggage?", hint: "Responde un 'No' rotundo y claro.", model: "No, nobody gave me anything. Everything in my suitcase is mine." },
        { q: "Have you ever been to any other countries in the Middle East?", hint: "Responde directamente sí o no.", model: "No, this is my first time in the Middle East." },
        { q: "Okay, thank you for your cooperation. You may proceed to baggage claim.", hint: "Agradece serena.", model: "Thank you very much. Have a good day!" }
      ]
    },
    p2: {
      title: "Staying Calm Under Questions",
      voice: "m",
      intro: "Escucha cómo responder con tranquilidad incluso cuando hacen preguntas rápidas de seguridad.",
      passage: "Security officers at Ben Gurion are trained to ask detailed follow-up questions, even to students and tourists. They might ask who paid for your ticket, whether you know anyone in Israel, or why you chose your school. Remember: a serious tone does not mean you did anything wrong! Just keep eye contact, answer honestly in short sentences, and if you don't understand a question, politely ask them to repeat it.",
      questions: [
        { q: "Does a serious tone from security mean you did something wrong?", opts: ["Yes", "No, it's just their training", "Only on weekends"], ans: 1, why: "Dice: 'a serious tone does not mean you did anything wrong'." },
        { q: "How should you answer?", opts: ["Honestly in short sentences", "By guessing", "Very quietly"], ans: 0, why: "Dice: 'answer honestly in short sentences'." },
        { q: "What should you do if you don't understand a question?", opts: ["Say yes to everything", "Politely ask them to repeat it", "Switch to Spanish"], ans: 1, why: "Dice: 'politely ask them to repeat it'." }
      ],
      shadowing: [
        { en: "Everything in my suitcase is mine.", es: "Todo en mi maleta es mío." },
        { en: "I'm paying with my personal savings.", es: "Estoy pagando con mis ahorros personales." },
        { en: "Nobody gave me anything to carry.", es: "Nadie me dio nada para cargar." },
        { en: "Thank you, have a good day.", es: "Gracias, que tenga buen día." }
      ]
    },
    p3: {
      topic: "Negaciones firmes: nobody / nothing / never",
      intro: "En inglés NO uses doble negación: di 'Nobody gave me anything' o 'I have nothing to declare' (NO 'I don't have nothing').",
      appLink: { label: "Abrir Gramática 5A en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "Elige la negación CORRECTA:", opts: ["I don't have nothing to declare.", "I have nothing to declare.", "I no have nothing."], ans: 1, tip: "Nunca mezcles 'don't' + 'nothing'. Di 'I have nothing' o 'I don't have anything'." },
        { type: "fill", before: "Did anyone give you ", after: " to carry? — No, nobody did.", answers: ["anything"], tip: "En pregunta usamos 'anything'." },
        { type: "order", es: "Ordena: 'Todo en mi maleta me pertenece.'", words: ["Everything", "in", "my", "suitcase", "belongs", "to", "me."], answer: "Everything in my suitcase belongs to me.", tip: "'Everything' lleva verbo en singular: belongs." },
        { type: "mc", q: "¿Qué significa 'proceed to baggage claim'?", opts: ["Pasa a reclamo de equipaje", "Regresa a migración", "Abre tu maleta"], ans: 0, tip: "'Baggage claim' = bandas donde recoges tu maleta." }
      ],
      native: [
        { expr: "Nothing to declare", sounds: "na-zing tu di-kler", es: "Nada que declarar (aduana)", ex: "I have nothing to declare." },
        { expr: "personal savings", sounds: "per-so-nal sei-vings", es: "ahorros personales", ex: "I saved up from my work." }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz de 1–2 min (sin leer tus apuntes!) respondiendo: por qué vas a CCBC, dónde te quedas, cuándo regresas, a qué te dedicas y que nadie te dio nada para llevar.",
      starters: ["Hello, I'm here to study…", "I'm staying from…", "I work as…", "Everything in my bags is…"],
      checklist: [
        { label: "Responde sin leer y con voz tranquila y clara" },
        { label: "Sin doble negación ('nobody gave me anything')" },
        { label: "Incluye tus fechas exactas (Feb 18 – May 2)" }
      ],
      example: "Hello! I'm here to study for one semester at Calvary Chapel Bible College Jerusalem, from February eighteenth until May second. I'll be staying on campus in student housing, and I have my acceptance letter and return ticket right here. Back in Mexico I'm a public accountant and lawyer, and I'm paying with my personal savings. I packed my own bags and nobody gave me anything to carry."
    }
  },

  18: {
    p1: {
      partner: "Agente de puerta · Conexión retrasada",
      voice: "f",
      intro: "Tu vuelo de conexión tuvo un retraso o cambio de puerta. Habla con la agente para resolverlo sin estrés.",
      aiPrompt: "Act as an airline gate agent helping me because my connecting flight was delayed and the gate changed (A2-B1). Ask 6 short questions/responses one by one so I practice confirming gates, boarding times, and luggage.",
      turns: [
        { q: "Hi there, how can I help you today?", hint: "Di que tu vuelo se retrasó y quieres confirmar tu conexión.", model: "Hi! My first flight was delayed, and I want to check if I can still make my connecting flight to Tel Aviv." },
        { q: "Let me check your boarding pass… Okay, you still have forty minutes! Your gate changed to C22.", hint: "Confirma la puerta y pregunta cómo llegar.", model: "Gate C22—got it! How long does it take to walk there from here?" },
        { q: "About ten minutes if you follow the signs for Terminal C. Do you need help with your boarding time?", hint: "Pregunta a qué hora empieza el abordaje.", model: "Yes, please! What time does boarding start for Gate C22?" },
        { q: "Boarding starts in fifteen minutes, so you're right on time. Any questions about your checked bag?", hint: "Pregunta si tu maleta alcanzará a subir al vuelo.", model: "Will my checked suitcase make it onto the connecting flight too?" },
        { q: "Yes, our baggage team transfers connecting bags directly. Just keep your baggage claim tag safe!", hint: "Agradece por la tranquilidad.", model: "That's such a relief! Thank you so much for checking." },
        { q: "You're very welcome! Have a wonderful flight to Tel Aviv!", hint: "Despídete amablemente.", model: "Thank you, have a great day!" }
      ]
    },
    p2: {
      title: "Airport Announcements",
      voice: "f",
      intro: "Escucha estos anuncios típicos de aeropuerto y atrapa los datos clave (puerta, retraso, abordaje).",
      passage: "Attention passengers on Flight 408 to Tel Aviv. Please note that there has been a gate change. Your flight will now depart from Gate C22 instead of Gate B14. Due to light rain, boarding has been delayed by twenty minutes and will begin at ten fifteen. Please have your passport and boarding pass ready for final boarding.",
      questions: [
        { q: "What is the NEW boarding gate?", opts: ["Gate B14", "Gate C22", "Gate A10"], ans: 1, why: "Dice: 'will now depart from Gate C22'." },
        { q: "Why was boarding delayed?", opts: ["Heavy snow", "Light rain", "Missing luggage"], ans: 1, why: "Dice: 'Due to light rain'." },
        { q: "What time will boarding begin?", opts: ["At 10:15", "At 10:45", "At 9:15"], ans: 0, why: "Dice: 'will begin at ten fifteen'." }
      ],
      shadowing: [
        { en: "My first flight was delayed.", es: "Mi primer vuelo se retrasó." },
        { en: "Can I still make my connecting flight?", es: "¿Todavía alcanzo mi vuelo de conexión?" },
        { en: "How long does it take to walk there?", es: "¿Cuánto tiempo toma caminar hasta allá?" },
        { en: "That's such a relief, thank you!", es: "¡Qué alivio, muchas gracias!" }
      ]
    },
    p3: {
      topic: "Voz pasiva útil en viajes (was delayed / has changed)",
      intro: "En aeropuertos oirás mucho 'was delayed' (fue retrasado), 'was canceled' (fue cancelado) y 'has changed' (ha cambiado).",
      appLink: { label: "Abrir Gramática 5A en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "'My flight ___ delayed by thirty minutes.'", opts: ["is delay", "was delayed", "delayed was"], ans: 1, tip: "Voz pasiva en pasado: was + participio (delayed)." },
        { type: "fill", before: "How long does it ", after: " to walk to Gate C22?", answers: ["take"], tip: "'How long does it take to…?' = ¿Cuánto tiempo toma…?" },
        { type: "order", es: "Ordena: '¿Cambió mi puerta de embarque?'", words: ["Did", "my", "boarding", "gate", "change?"], answer: "Did my boarding gate change?", tip: "Did + sujeto + verbo base." },
        { type: "mc", q: "¿Qué significa 'make my connecting flight'?", opts: ["Alcanzar mi vuelo de conexión", "Construir un vuelo", "Cancelar mi vuelo"], ans: 0, tip: "'Make a flight/bus/train' = alcanzarlo a tiempo." }
      ],
      native: [
        { expr: "make my flight", sounds: "meik mai flait", es: "alcanzar mi vuelo", ex: "I hope I make my connecting flight." },
        { expr: "That's such a relief", sounds: "dats soch a ri-lif", es: "Qué alivio", ex: "My bag arrived—that's such a relief!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe 6 preguntas urgentes y claras que le harías a un agente de aerolínea si tu vuelo se retrasa, cambia de puerta o se pierde tu maleta.",
      starters: ["Excuse me, my flight was delayed…", "Can I still make…?", "How long does it take to…?", "Where do I go if my suitcase…?"],
      checklist: [
        { label: "6 preguntas completas (mínimo 45 palabras)", minWords: 45 },
        { label: "Incluye delayed, gate, connecting flight y luggage" },
        { label: "Léelas en voz alta con calma y firmeza" }
      ],
      example: "1. Excuse me, my flight was delayed—can I still make my connecting flight to Tel Aviv? 2. Did my boarding gate change? 3. How long does it take to walk to Terminal C? 4. Will my checked suitcase be transferred automatically? 5. If I miss this connection, when is the next flight? 6. Where is the baggage service desk if my bag doesn't arrive?"
    }
  },

  19: {
    p1: {
      partner: "Taquilla / Chofer · Ben Gurion a Jerusalén",
      voice: "m",
      intro: "Ya pasaste migración y vas del aeropuerto Ben Gurion a Jerusalén en tren o taxi. Practica comprar boleto y pedir direcciones.",
      aiPrompt: "Act as a helpful train ticket clerk and then a Jerusalem taxi driver helping me get from Ben Gurion Airport to Jerusalem (A2-B1). Do 6 short turns covering train tickets, platform, Rav-Kav card, and confirming taxi fare.",
      turns: [
        { q: "Welcome to Israel! Are you heading to Jerusalem today?", hint: "Confirma y pregunta por el tren rápido.", model: "Yes! I'm heading to Jerusalem. Where can I buy a ticket for the fast train?" },
        { q: "Right here! You can get a Rav-Kav travel card or a single ticket. Which one would you like?", hint: "Pide una Rav-Kav porque te quedas un semestre.", model: "I'd like a Rav-Kav card, please, because I'll be living in Jerusalem for a semester." },
        { q: "Smart choice! You can load it for both the train and the Jerusalem light rail. Which platform do you need? Platform 1!", hint: "Confirma cuánto dura el viaje.", model: "Awesome! Platform 1—and how long is the train ride to Jerusalem?" },
        { q: "Only about twenty-five minutes! Once you arrive at Jerusalem Navon Station, are you taking a taxi or the light rail?", hint: "Di que tomarás un taxi porque llevas maletas.", model: "I'll take a taxi to CCBC because I have a heavy suitcase." },
        { q: "Imagine you're at the taxi stand now. How do you confirm the price before getting in?", hint: "Pregunta si usa taxímetro (meter) o cuánto cuesta.", model: "Hi! Could you take me to this address? Do you use the meter, or how much is the fare?" },
        { q: "We use the meter, about fifty shekels! Hop in and welcome to Jerusalem!", hint: "Agradece entusiasmada.", model: "Great, thank you so much! I'm so excited to be here." }
      ]
    },
    p2: {
      title: "From Ben Gurion to Jerusalem",
      voice: "m",
      intro: "Escucha cómo llegar fácilmente del aeropuerto a Jerusalén en el tren rápido.",
      passage: "Getting from Ben Gurion Airport to Jerusalem is super easy. Right outside the arrivals hall, follow the signs for the train station. Buy a Rav-Kav card at the kiosk so you can ride trains, buses, and the Jerusalem light rail. The fast train takes about twenty-five minutes and drops you at Jerusalem Yitzhak Navon Station. From there, walk across the street to the light rail or grab a licensed taxi to your campus.",
      questions: [
        { q: "How long does the fast train to Jerusalem take?", opts: ["10 minutes", "About 25 minutes", "Over an hour"], ans: 1, why: "Dice: 'takes about twenty-five minutes'." },
        { q: "What card lets you ride trains, buses, and the light rail?", opts: ["A Rav-Kav card", "A student ID", "A boarding pass"], ans: 0, why: "Dice: 'Buy a Rav-Kav card at the kiosk'." },
        { q: "Where is the light rail from Navon Station?", opts: ["Two miles away", "Across the street", "Inside the airport"], ans: 1, why: "Dice: 'walk across the street to the light rail'." }
      ],
      shadowing: [
        { en: "Where can I buy a ticket for the fast train?", es: "¿Dónde compro boleto para el tren rápido?" },
        { en: "How long is the train ride to Jerusalem?", es: "¿Cuánto dura el viaje en tren a Jerusalén?" },
        { en: "Do you use the meter?", es: "¿Usa taxímetro?" },
        { en: "Walk across the street to the light rail.", es: "Cruza la calle hacia el tren ligero." }
      ]
    },
    p3: {
      topic: "Direcciones y preposiciones de lugar",
      intro: "Claves para ubicarte: 'across from' (enfrente de), 'next to' (al lado de), 'turn left/right' (dobla a la izq/der), 'go straight' (sigue derecho).",
      appLink: { label: "Abrir Como nativo: Del día a día", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "¿Qué significa 'across from the station'?", opts: ["Enfrente de la estación", "Dentro de la estación", "Detrás de la estación"], ans: 0, tip: "'Across from' = cruzando / enfrente de." },
        { type: "order", es: "Ordena: 'Sigue derecho y dobla a la izquierda.'", words: ["Go", "straight", "and", "turn", "left."], answer: "Go straight and turn left.", tip: "Frase básica de direcciones." },
        { type: "fill", before: "Excuse me, ", after: " this tram go to the Old City?", answers: ["does"], tip: "'This tram' (it) → does." },
        { type: "mc", q: "¿Cómo preguntas cuánto cuesta el viaje en taxi?", opts: ["How much is the fare?", "How many is the taxi?", "What price taxi?"], ans: 0, tip: "'Fare' = tarifa de transporte." }
      ],
      native: [
        { expr: "head to…", sounds: "hed tu", es: "dirigirse a…", ex: "I'm heading to Jerusalem now." },
        { expr: "hop in", sounds: "jop in", es: "¡súbete! (a un taxi/auto)", ex: "Hop in, we're ready to go!" }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz de 1 min (o escríbela) dando indicaciones paso a paso de cómo llegar de un lugar a otro (por ejemplo, de tu casa a un café, o de la estación al campus) usando go straight, turn left/right, next to y across from.",
      starters: ["Start at…", "First, go straight for…", "Then turn left at…", "You'll see it across from…"],
      checklist: [
        { label: "Usa go straight, turn left/right, next to y across from" },
        { label: "Indica un tiempo aproximado ('It takes about 5 minutes')" },
        { label: "Escúchate para verificar claridad" }
      ],
      example: "To get from the train station to my favorite cafe, exit the main doors and walk across the street to the light rail stop. Take the tram three stops toward the Old City. When you get off, go straight for two blocks and turn right at the bakery. You'll see the cafe next to a small bookshop, across from the stone archway. It takes about ten minutes!"
    }
  },

  20: {
    p1: {
      partner: "Rebecca · Staff de CCBC",
      voice: "f",
      intro: "Llegaste al campus de CCBC Jerusalem. Rebecca te entrega las llaves y te explica horarios, Wi-Fi, lavandería y reglas.",
      aiPrompt: "Act as Rebecca, a warm staff member welcoming me to CCBC Jerusalem campus (A2-B1). Cover check-in, room keys, meal times, Wi-Fi, laundry, and curfew across 6 turns so I practice have to, must, and can/can't.",
      turns: [
        { q: "Welcome to CCBC Jerusalem, Eli! We're so glad you made it safely. How was your flight?", hint: "Cuenta brevemente cómo estuvo tu vuelo.", model: "Thank you! It was a long flight, but everything went smoothly and I'm so happy to be here." },
        { q: "Here is your room key! You're on the second floor. Do you want to ask about meal times?", hint: "Pregunta a qué hora son desayuno y cena.", model: "Yes, please! What time do we have breakfast and dinner on campus?" },
        { q: "Breakfast is at 8:00 and dinner is at 6:00. Is there anything else you need to know about the rooms?", hint: "Pregunta por el Wi-Fi o la lavandería.", model: "Where is the laundry room, and do we have to pay for the washing machines?" },
        { q: "Laundry is downstairs and it's free—you just bring your own detergent. Also, quiet hours start at 10:30 PM.", hint: "Confirma que entendiste la regla.", model: "That's great! So we have to keep the hallways quiet after ten thirty, right?" },
        { q: "Exactly! And remember, you must carry your student ID and blue entry card when you go out in the city.", hint: "Confirma que los llevarás siempre.", model: "Got it! I'll make sure I always carry both with me." },
        { q: "Go unpack and get some rest—orientation starts tomorrow morning!", hint: "Agradece calurosamente.", model: "Thank you so much for your help, Rebecca! See you tomorrow." }
      ]
    },
    p2: {
      title: "Campus Life & House Rules",
      voice: "f",
      intro: "Escucha las reglas básicas de convivencia en el campus y pon atención a 'have to', 'must' y 'can't'.",
      passage: "Living on campus at a Bible college is a wonderful community experience. To keep everyone comfortable, there are a few simple house rules. Students have to be on time for morning devotions, and quiet hours begin at ten thirty at night. You can't cook inside the bedrooms, but you can use the shared student kitchen anytime. Most importantly, you must lock the main gate when you return in the evening.",
      questions: [
        { q: "When do quiet hours begin?", opts: ["At 9:00 PM", "At 10:30 PM", "At midnight"], ans: 1, why: "Dice: 'quiet hours begin at ten thirty at night'." },
        { q: "Where can students cook?", opts: ["Inside the bedrooms", "In the shared student kitchen", "Nowhere"], ans: 1, why: "Dice: 'you can use the shared student kitchen anytime'." },
        { q: "What must students do when returning in the evening?", opts: ["Lock the main gate", "Call the teacher", "Do laundry"], ans: 0, why: "Dice: 'you must lock the main gate'." }
      ],
      shadowing: [
        { en: "We're so glad you made it safely.", es: "Qué alegría que llegaste con bien." },
        { en: "Quiet hours begin at ten thirty.", es: "Las horas de silencio empiezan a las 10:30." },
        { en: "You can use the shared kitchen anytime.", es: "Puedes usar la cocina compartida cuando quieras." },
        { en: "I'll make sure I always carry my ID.", es: "Me aseguraré de llevar siempre mi identificación." }
      ]
    },
    p3: {
      topic: "Obligación y permiso: have to / must / can't",
      intro: "'Have to' y 'must' expresan obligación ('We have to be on time'). 'Don't have to' = NO es necesario (¡ojo: no significa prohibido!). 'Can't / mustn't' = prohibido.",
      appLink: { label: "Abrir Gramática 5A en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "La lavandería es gratis. Elige la frase correcta:", opts: ["You don't have to pay.", "You mustn't pay.", "You have to not pay."], ans: 0, tip: "'Don't have to' = no necesitas / no es obligatorio." },
        { type: "fill", before: "You ", after: " cook inside the bedroom—it's against the rules.", answers: ["can't", "cannot", "mustn't"], tip: "Prohibición → can't / mustn't." },
        { type: "order", es: "Ordena: 'Tenemos que llegar a tiempo a clase.'", words: ["We", "have", "to", "be", "on", "time", "for", "class."], answer: "We have to be on time for class.", tip: "'Have to + verbo base'." },
        { type: "mc", q: "¿Qué significa 'You made it safely'?", opts: ["Llegaste con bien", "Lo hiciste rápido", "Lo construiste bien"], ans: 0, tip: "'Make it safely' = llegar sano y salvo." }
      ],
      native: [
        { expr: "made it safely", sounds: "meid it seif-li", es: "llegaste con bien", ex: "I'm so glad you made it safely!" },
        { expr: "make sure", sounds: "meik shur", es: "asegurarse de", ex: "Make sure you lock the gate." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe 7 preguntas prácticas que le harías al staff de CCBC en tu primer día (cuarto, llaves, Wi-Fi, cocina, lavandería, horarios y seguridad).",
      starters: ["Excuse me, where is…?", "What time do we have to…?", "Can I use…?", "Do we have to…?"],
      checklist: [
        { label: "7 preguntas completas (mínimo 45 palabras)", minWords: 45 },
        { label: "Usa 'have to', 'can' y 'what time'" },
        { label: "Léelas en voz alta" }
      ],
      example: "1. Where is the laundry room, and do we have to bring our own detergent? 2. What is the Wi-Fi password for students? 3. Can I store dairy-free milk in the shared student kitchen fridge? 4. What time do we have to be back on campus at night? 5. Where can I print documents if I need to? 6. Do we have to sign out when we leave for the weekend? 7. Who should I call if I accidentally lock myself out?"
    }
  },

  21: {
    p1: {
      partner: "Simulacro completo · México → Jerusalén",
      voice: "m",
      intro: "¡Simulacro encadenado de Semana 3! Aeropuerto → Migración Ben Gurion → Tren a Jerusalén → Llegada a CCBC.",
      aiPrompt: "Run a continuous 6-turn travel simulation from Mexico airport check-in -> Ben Gurion immigration -> Jerusalem train/taxi -> CCBC campus arrival (A2-B1). Switch roles seamlessly and score my travel readiness at the end.",
      turns: [
        { q: "[Check-in] Good evening! Flying to Tel Aviv? Are you checking any bags today?", hint: "Responde con maleta documentada + carry-on.", model: "Yes! I'm checking one suitcase and taking one carry-on. Could I have an aisle seat, please?" },
        { q: "[Gate] Attention! Your connection moved to Gate C22. Any questions?", hint: "Pregunta cuánto toma caminar allá.", model: "Got it—how long does it take to walk to Gate C22, and will my bag transfer automatically?" },
        { q: "[Ben Gurion Immigration] Passport, please. What is the purpose of your visit and how long are you staying?", hint: "Respuesta clara, directa y con fechas exactas.", model: "I'm here to study for one semester at CCBC Jerusalem, from February 18 until May 2. Here is my acceptance letter." },
        { q: "[Train Kiosk] Welcome to Israel! Do you need a ticket to Jerusalem?", hint: "Pide una tarjeta Rav-Kav.", model: "Yes, please! I'd like a Rav-Kav card so I can use the fast train and the Jerusalem light rail." },
        { q: "[Taxi] Going to CCBC? Let me see the address.", hint: "Confirma tarifa / taxímetro.", model: "Here is the address! Do you use the meter, or how much is the fare?" },
        { q: "[CCBC Campus] Welcome home, Eli! How do you feel finally arriving in Jerusalem?", hint: "Expresa tu emoción en 2 frases.", model: "I'm exhausted from the flight, but honestly I feel so grateful and excited to finally be here!" }
      ]
    },
    p2: {
      title: "Travel Day Complete",
      voice: "f",
      intro: "Escucha el relato de un día completo de viaje desde el despegue hasta acostarte en Jerusalén.",
      passage: "Travel day felt like a dream. At check-in, my suitcase was under the weight limit and I got an aisle seat. During my layover, the gate changed, so I politely asked an agent for directions and made my flight easily. At Ben Gurion, I stayed calm, showed my acceptance letter, and received my blue entry card. Twenty-five minutes later on the fast train, I stepped out into the cool Jerusalem air and smiled—I made it!",
      questions: [
        { q: "What seat did she get on the plane?", opts: ["Middle seat", "Aisle seat", "Window seat"], ans: 1, why: "Dice: 'I got an aisle seat'." },
        { q: "How did she handle the gate change?", opts: ["She panicked", "She politely asked an agent for directions", "She missed the flight"], ans: 1, why: "Dice: 'politely asked an agent for directions'." },
        { q: "What was the air like when she stepped out in Jerusalem?", opts: ["Hot and humid", "Cool", "Rainy"], ans: 1, why: "Dice: 'stepped out into the cool Jerusalem air'." }
      ],
      shadowing: [
        { en: "Travel day felt like a dream.", es: "El día de viaje se sintió como un sueño." },
        { en: "I stayed calm and showed my acceptance letter.", es: "Mantuve la calma y mostré mi carta de aceptación." },
        { en: "I stepped out into the cool Jerusalem air.", es: "Salí al aire fresco de Jerusalén." },
        { en: "I smiled—I finally made it!", es: "Sonreí: ¡por fin llegué!" }
      ]
    },
    p3: {
      topic: "Repaso Semana 3 (Viaje y Migración)",
      intro: "Chequeo rápido de todo tu inglés de aeropuerto, migración y transporte.",
      appLink: { label: "Abrir Quiz de Como nativo", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "'I have ___ to declare.'", opts: ["anything", "nothing", "no thing"], ans: 1, tip: "En afirmativo usamos 'nothing'." },
        { type: "mc", q: "'The train station is ___ from the bus stop.'", opts: ["across", "next", "between"], ans: 0, tip: "'Across from' = enfrente de." },
        { type: "fill", before: "My flight ", after: " delayed by one hour. (pasado)", answers: ["was"], tip: "Pasiva en pasado: was delayed." },
        { type: "order", es: "Ordena: 'No tienes que pagar por la lavandería.'", words: ["You", "don't", "have", "to", "pay", "for", "laundry."], answer: "You don't have to pay for laundry.", tip: "'Don't have to' = no es necesario." }
      ],
      native: [
        { expr: "right on time", sounds: "rait on taim", es: "justo a tiempo", ex: "We arrived at the gate right on time." },
        { expr: "I made it!", sounds: "ai meid it", es: "¡Lo logré / llegué!", ex: "Mom, I made it to Jerusalem!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Balance de Semana 3 (6–8 líneas): escribe qué parte del viaje ya te hace sentir más segura y qué 3 frases clave quieres recordar sí o sí en el aeropuerto.",
      starters: ["After practicing Week 3, I feel much calmer about…", "My three must-remember travel phrases are…", "If anything unexpected happens, I'll…"],
      checklist: [
        { label: "Al menos 50 palabras", minWords: 50 },
        { label: "Incluye tus 3 frases clave de aeropuerto/migración" },
        { label: "Léelo en voz alta con confianza" }
      ],
      example: "After practicing Week 3, I feel much calmer about flying internationally and going through Ben Gurion immigration. Practicing the exact questions out loud took away a lot of my nervousness. My three must-remember phrases are: 'I'm here to study for one semester at CCBC Jerusalem,' 'Does my luggage go all the way through?' and 'Could you repeat that a bit slower, please?' If anything unexpected happens, I'll breathe, smile, and ask politely."
    }
  },

  22: {
    p1: {
      partner: "Avi · Vendedor en Mahane Yehuda",
      voice: "m",
      intro: "Estás en el famoso mercado Mahane Yehuda de Jerusalén comprando fruta, nueces y snacks. Practica precios y cantidades.",
      aiPrompt: "Act as Avi, a lively vendor at Mahane Yehuda market in Jerusalem (A2-B1). Let me practice asking prices, quantities (how much / how many), tasting fruit, and paying across 6 turns.",
      turns: [
        { q: "Shalom! Welcome to Mahane Yehuda! Fresh strawberries, dates, and nuts today—what are you looking for?", hint: "Saluda y pregunta el precio de las fresas o dátiles.", model: "Shalom! Everything looks so fresh. How much are the strawberries per kilo?" },
        { q: "Twenty shekels a kilo, super sweet! Would you like to try one?", hint: "Acepta o pide medio kilo.", model: "Yes, please! Mmm, they're delicious! Could I get half a kilo, please?" },
        { q: "Half a kilo—coming right up! How about some almonds or Medjool dates for studying?", hint: "Pregunta cuánto cuestan los dátiles.", model: "How much are the Medjool dates? I'd like a small bag of those too." },
        { q: "Fifteen shekels for a small bag! Anything else—fresh pita or hummus?", hint: "Pide un poco de hummus o di que es todo.", model: "That's all for today, thank you! How much is the total?" },
        { q: "That comes to twenty-five shekels total. Cash or card?", hint: "Pregunta si aceptan tarjeta.", model: "Can I pay by card, please?" },
        { q: "Of course! Tap right here. Enjoy your fruit and have a great week!", hint: "Agradece sonriendo.", model: "Thank you so much! Have a wonderful day!" }
      ]
    },
    p2: {
      title: "Shopping at Mahane Yehuda",
      voice: "m",
      intro: "Escucha cómo es comprar en el mercado más famoso de Jerusalén y nota el uso de 'how much' vs 'how many'.",
      passage: "Mahane Yehuda is the heart of daily shopping in Jerusalem. On Thursday afternoons and Friday mornings before Shabbat, the market is full of music, aromas, and friendly vendors. You can buy fresh vegetables, warm pita bread, olives, dates, and spices. Always check how much items cost per kilo, and carry a reusable tote bag. Most stalls take credit cards now, though having a little cash is still helpful.",
      questions: [
        { q: "When is the market especially lively?", opts: ["Monday nights", "Thursday afternoons and Friday mornings", "Sunday afternoons"], ans: 1, why: "Dice: 'On Thursday afternoons and Friday mornings before Shabbat'." },
        { q: "What is helpful to carry when shopping there?", opts: ["A reusable tote bag and a little cash", "A passport only", "A heavy suitcase"], ans: 0, why: "Dice: 'carry a reusable tote bag... having a little cash is still helpful'." },
        { q: "How are fruit and nuts usually priced?", opts: ["Per kilo", "Per piece only", "Per box only"], ans: 0, why: "Dice: 'how much items cost per kilo'." }
      ],
      shadowing: [
        { en: "How much are the strawberries per kilo?", es: "¿Cuánto cuesta el kilo de fresas?" },
        { en: "Could I get half a kilo, please?", es: "¿Me das medio kilo, por favor?" },
        { en: "How much is the total?", es: "¿Cuánto es en total?" },
        { en: "Can I pay by card?", es: "¿Puedo pagar con tarjeta?" }
      ]
    },
    p3: {
      topic: "How much vs. How many + Contables / Incontables",
      intro: "'How much' = precios y cosas incontables (water, coffee, hummus, bread). 'How many' = cosas que cuentas una por una en plural (apples, bananas, bottles).",
      appLink: { label: "Abrir Libro 5A en mi app", href: "./#libro" },
      drills: [
        { type: "mc", q: "'___ does this bag of dates cost?'", opts: ["How many", "How much", "How long"], ans: 1, tip: "Para dinero/precio siempre usamos 'How much'." },
        { type: "fill", before: "How ", after: " apples would you like? (3 or 4?)", answers: ["many"], tip: "'Apples' es contable plural → How many." },
        { type: "mc", q: "'I need ___ oat milk and ___ eggs.'", opts: ["some / some", "a / an", "many / much"], ans: 0, tip: "'Some' funciona genial tanto con incontables (some milk) como con plurales (some eggs)." },
        { type: "order", es: "Ordena: 'Solo estoy mirando, gracias.'", words: ["I'm", "just", "looking,", "thank", "you."], answer: "I'm just looking, thank you.", tip: "Frase súper útil en cualquier tienda." }
      ],
      native: [
        { expr: "That comes to…", sounds: "dat coms tu", es: "En total son…", ex: "That comes to twenty-five shekels." },
        { expr: "coming right up!", sounds: "co-ming rait op", es: "¡enseguida sale!", ex: "Half a kilo—coming right up!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe tu lista de compras real para tu primera semana en Jerusalén (sin lácteos, sin aguacate, cosas simples y ricas) y 4 preguntas que harías en el mercado.",
      starters: ["My first-week grocery list:", "I need some…", "How much is…?", "Could I get…?"],
      checklist: [
        { label: "Lista de 8+ alimentos en inglés + 4 preguntas (mínimo 45 palabras)", minWords: 45 },
        { label: "Usa correctly 'how much', 'how many' y 'some'" },
        { label: "Lee tu lista en voz alta" }
      ],
      example: "My first-week grocery list: eggs, chicken breast, oat milk, fresh strawberries, bananas, spinach, hummus, rice cakes, almonds, and bottled water. Questions for the market: 1. How much are the strawberries per kilo? 2. How many eggs come in this carton? 3. Do you have any dairy-free snacks? 4. Could I get a small bag of almonds, please?"
    }
  },

  23: {
    p1: {
      partner: "Noa · Barista en café de Jerusalén",
      voice: "f",
      intro: "Entras a una cafetería linda en Jerusalén. Pide tu café (sin lácteos!) y algo ligero sonando 100% natural.",
      aiPrompt: "Act as Noa, a friendly barista at a stylish Jerusalem cafe (A2-B1). Take my order for coffee and food, asking about hot/iced, milk alternatives (no dairy), for here or to go, and splitting the bill across 6 turns.",
      turns: [
        { q: "Hi! Welcome in! What can I get started for you today?", hint: "Usa 'Could I get an iced latte with oat milk, please?'", model: "Hi! Could I get an iced latte with oat milk, please?" },
        { q: "Oat milk, sure thing! Do you want it sweetened or unsweetened?", hint: "Di cómo prefieres tu café.", model: "Unsweetened, please—or just a tiny bit of vanilla if it's dairy-free." },
        { q: "Our vanilla syrup is dairy-free! Would you like anything to eat? We have shakshuka, salads, and toast.", hint: "Pregunta ingredientes (sin lácteos ni aguacate!).", model: "Does the salad come with cheese or avocado? I can't eat dairy and I don't like avocado." },
        { q: "Good to know! We can make a fresh Mediterranean salad with grilled chicken, tomatoes, cucumber, and olive oil—no cheese, no avocado.", hint: "Acepta encantada.", model: "That sounds perfect! I'll have that, please." },
        { q: "Is this for here or to go?", hint: "'For here' (aquí) o 'to go' (para llevar).", model: "For here, please! We're going to sit outside on the patio." },
        { q: "Awesome! Grab a table and I'll bring it right out. Would you like separate checks with your friend?", hint: "Confirma si pagan separado.", model: "Yes, please—could we split the check? Thank you!" }
      ]
    },
    p2: {
      title: "Ordering Like a Local",
      voice: "f",
      intro: "Escucha cómo ordenar comida y especificar restricciones alimentarias con naturalidad y cortesía.",
      passage: "Ordering food in English feels effortless once you know three phrases. Start with 'Could I get…' or 'I'll have…' instead of 'I want.' If you have food sensitivities, simply say, 'I can't eat dairy—could you make it without cheese or butter?' And when you finish eating, smile and ask, 'Could we get the check, please?' Baristas and servers love clear, polite requests.",
      questions: [
        { q: "What phrases sound more natural than 'I want'?", opts: ["Give me", "Could I get… / I'll have…", "Bring now"], ans: 1, why: "Dice: 'Start with Could I get… or I'll have…'." },
        { q: "How can you politely ask for no dairy?", opts: ["Could you make it without cheese or butter?", "No milk ever!", "I hate cheese."], ans: 0, why: "Dice: 'could you make it without cheese or butter?'." },
        { q: "How do you ask for the bill at the end?", opts: ["Give me money.", "Could we get the check, please?", "How much food?"], ans: 1, why: "Dice: 'Could we get the check, please?'." }
      ],
      shadowing: [
        { en: "Could I get an iced latte with oat milk?", es: "¿Me das un latte helado con leche de avena?" },
        { en: "I can't eat dairy—no cheese or butter, please.", es: "No puedo comer lácteos—sin queso ni mantequilla, por favor." },
        { en: "Is this for here or to go?", es: "¿Es para comer aquí o para llevar?" },
        { en: "Could we split the check, please?", es: "¿Podemos dividir la cuenta, por favor?" }
      ]
    },
    p3: {
      topic: "Pedir sin ingredientes + 'I'll have…'",
      intro: "Usa 'without…' o 'no … please' para quitar ingredientes, y 'on the side' si quieres aderezo/salsa aparte.",
      appLink: { label: "Abrir Como nativo: En una sola", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "Ya decidiste qué pedir del menú. ¿Qué dices?", opts: ["I'll have the grilled chicken salad.", "I will eat chicken.", "I having salad."], ans: 0, tip: "'I'll have…' es la frase #1 para ordenar en inglés." },
        { type: "fill", before: "Could I have the dressing ", after: " the side, please?", answers: ["on"], tip: "'On the side' = aparte." },
        { type: "order", es: "Ordena: '¿Podrías hacerlo sin queso?'", words: ["Could", "you", "make", "it", "without", "cheese?"], answer: "Could you make it without cheese?", tip: "Cortés y súper clara." },
        { type: "mc", q: "¿Qué significa 'for here or to go'?", opts: ["¿Para comer aquí o para llevar?", "¿Frío o caliente?", "¿Efectivo o tarjeta?"], ans: 0, tip: "En cafeterías de EE. UU. e Israel lo preguntarás diario." }
      ],
      native: [
        { expr: "I'll have…", sounds: "ail jav", es: "Voy a pedir…", ex: "I'll have the grilled chicken salad." },
        { expr: "on the side", sounds: "on da said", es: "aparte (salsa/aderezo)", ex: "Could I get the sauce on the side?" }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz de 1–2 min (o escríbela) pidiendo un desayuno completo en un café de Jerusalén: tu café con leche vegetal, tu comida sin lácteos ni aguacate, y pidiendo la cuenta.",
      starters: ["Hi! Could I get…", "I can't eat dairy, so…", "For here, please…", "Excuse me, could we get the check…?"],
      checklist: [
        { label: "Usa 'Could I get…' y 'I'll have…'" },
        { label: "Especifica sin lácteos ('dairy-free / without cheese')" },
        { label: "Pide la cuenta al final" }
      ],
      example: "Hi! Could I get an iced latte with oat milk, unsweetened please? And for breakfast, I'll have scrambled eggs with toast and a side of tomatoes. Just a quick note—I can't eat dairy, so could you cook the eggs with olive oil instead of butter, and no avocado please? It's for here. Thank you so much! Later: Excuse me, could we get the check, please?"
    }
  },

  24: {
    p1: {
      partner: "Tamar · Farmacéutica en Jerusalén",
      voice: "f",
      intro: "Vas a una farmacia (como Super-Pharm) a explicar que tienes piel muy sensible o molestia digestiva y pedir productos suaves.",
      aiPrompt: "Act as Tamar, a helpful pharmacist in Jerusalem (A2-B1). Help me explain sensitive facial skin (fragrance-free, gentle soothing cream) and mild digestive sensitivity across 6 turns.",
      turns: [
        { q: "Hello! Welcome to the pharmacy. How can I help you today?", hint: "Di que tienes piel muy sensible y buscas algo suave.", model: "Hi! I have very sensitive skin on my face, so I'm looking for a gentle, fragrance-free moisturizer." },
        { q: "I understand completely. Does your skin get red or feel dry in the cold air?", hint: "Explica tus síntomas brevemente (redness, dryness, burning).", model: "Yes, it gets dry and red easily, especially when the weather changes." },
        { q: "We have this soothing barrier cream—zero fragrance and made for sensitive skin. Do you need sunscreen too?", hint: "Pide un bloqueador mineral suave para piel sensible.", model: "Yes, please! Do you have a gentle mineral sunscreen that won't irritate my face?" },
        { q: "Right here—SPF 50, very lightweight. Is there anything else you need today?", hint: "Pregunta por algo suave para digestión / estómago sensible.", model: "Yes, I also have a sensitive stomach—especially if I accidentally eat dairy. What do you recommend for mild indigestion?" },
        { q: "These chewable tablets work quickly and are very gentle on the stomach. Would you like me to explain how to take them?", hint: "Pregunta cada cuánto se toman.", model: "Yes, please! How often should I take them, and should I take them with food?" },
        { q: "Take one after meals if needed, up to three a day. I hope you feel great all semester!", hint: "Agradece mucho su ayuda.", model: "Thank you so much for your help! That's really clear." }
      ]
    },
    p2: {
      title: "At a Pharmacy in Israel",
      voice: "f",
      intro: "Escucha cómo explicar síntomas simples y pedir productos suaves en una farmacia.",
      passage: "Super-Pharm is the biggest pharmacy chain in Israel, and almost every pharmacist speaks clear English. If you have sensitive skin, look for labels that say 'fragrance-free,' 'hypoallergenic,' or 'gentle.' For stomach discomfort, you can tell the pharmacist, 'I have a sensitive stomach' or 'I'm dairy-intolerant.' Always ask, 'How often should I take this?' so you feel completely safe.",
      questions: [
        { q: "What words should you look for on skincare labels for sensitive skin?", opts: ["Strong scent", "Fragrance-free and gentle", "Extra spicy"], ans: 1, why: "Dice: 'fragrance-free, hypoallergenic, or gentle'." },
        { q: "What can you say about dairy?", opts: ["I'm dairy-intolerant.", "I love cheese.", "No water."], ans: 0, why: "Dice: 'I'm dairy-intolerant'." },
        { q: "What question helps you know the dosage?", opts: ["Where is the bus?", "How often should I take this?", "Is it blue?"], ans: 1, why: "Dice: 'How often should I take this?'." }
      ],
      shadowing: [
        { en: "I have very sensitive skin on my face.", es: "Tengo la piel del rostro muy sensible." },
        { en: "I need something gentle and fragrance-free.", es: "Necesito algo suave y sin fragancia." },
        { en: "I'm dairy-intolerant and have a sensitive stomach.", es: "Soy intolerante a los lácteos y tengo estómago sensible." },
        { en: "How often should I apply or take this?", es: "¿Cada cuánto debo aplicar o tomar esto?" }
      ]
    },
    p3: {
      topic: "Salud y recomendaciones con SHOULD",
      intro: "Para pedir consejo médico o de farmacia usa 'What do you recommend?' y 'Should I…?' ('How often should I take this?').",
      appLink: { label: "Abrir Gramática 5A en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "¿Qué significa 'fragrance-free'?", opts: ["Sin fragancia / sin perfume", "Con perfume gratis", "Muy fresco"], ans: 0, tip: "'-free' al final significa 'sin' (dairy-free, fragrance-free)." },
        { type: "order", es: "Ordena: '¿Cada cuánto debo tomar esto?'", words: ["How", "often", "should", "I", "take", "this?"], answer: "How often should I take this?", tip: "'How often' = cada cuánto / con qué frecuencia." },
        { type: "fill", before: "What do you ", after: " for a sensitive stomach? (recomendar)", answers: ["recommend", "suggest"], tip: "'What do you recommend for…?' es clave en farmacia." },
        { type: "mc", q: "'I need a ___ cream that won't irritate my skin.'", opts: ["gentle", "heavy", "spicy"], ans: 0, tip: "'Gentle' = suave / delicado." }
      ],
      native: [
        { expr: "dairy-free / fragrance-free", sounds: "de-ri fri", es: "sin lácteos / sin fragancia", ex: "Is this cream fragrance-free?" },
        { expr: "soothing", sounds: "su-ding", es: "calmante (para piel)", ex: "Do you have a soothing moisturizer?" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe tu ficha personal de salud en inglés (5–6 líneas) para tenerla lista si vas a una farmacia o médico en Israel: piel sensible, intolerancia a lácteos y preguntas clave.",
      starters: ["Hello, I have very sensitive facial skin…", "I need products that are…", "I am also dairy-intolerant, so…", "Could you recommend…?"],
      checklist: [
        { label: "Al menos 45 palabras claras", minWords: 45 },
        { label: "Usa: sensitive skin, fragrance-free, gentle, dairy-intolerant" },
        { label: "Léela en voz alta para que salga natural" }
      ],
      example: "Hello! I have very sensitive facial skin that gets red and dry easily, so I only use gentle, fragrance-free products. I am also completely dairy-intolerant and have a sensitive stomach. Could you recommend a soothing barrier moisturizer and a lightweight mineral sunscreen? Also, what gentle medicine do you recommend for mild indigestion, and how often should I take it?"
    }
  },

  25: {
    p1: {
      partner: "Emily · Tu compañera de cuarto",
      voice: "f",
      intro: "Vives con Emily en la residencia de CCBC. Acuerden horarios de sueño, orden y música con empatía y tacto.",
      aiPrompt: "Act as Emily, my friendly CCBC roommate (A2-B1). Let's talk politely about sleep schedules, keeping the room tidy, using headphones for calls, and solving a small misunderstanding warmly across 6 turns.",
      turns: [
        { q: "Hey Eli! Since we're roommates this semester, should we chat about our room habits so we both feel comfortable?", hint: "Di que sí, que te parece súper buena idea.", model: "Yes, I'd love that! Talking about our habits early makes living together so much easier." },
        { q: "Awesome! What time do you usually like to turn off the main lights at night?", hint: "Di tu horario ideal (ej. 10:30 o 11:00).", model: "I usually like to turn off the big lights around eleven, and I can use a small reading lamp if I'm still studying." },
        { q: "That works great for me! How do you feel about music or phone calls in the room?", hint: "Sugiere usar audífonos si alguien está estudiando o durmiendo.", model: "I don't mind quiet music during the day, and if one of us is studying or sleeping, we can just use headphones!" },
        { q: "Totally fair! Oh—sorry I left my shoes near the door yesterday, I should've put them away.", hint: "Responde con amabilidad (No worries!).", model: "No worries at all! Thank you for saying that—let's just keep a little corner for shoes." },
        { q: "Do you prefer opening the window in the morning for fresh air?", hint: "Responde lo que prefieras.", model: "Yes, I love fresh air in the morning for ten minutes, as long as we close it before it gets too chilly." },
        { q: "I think we're going to be awesome roommates! Anything else you want to add?", hint: "Di que cualquier cosa la hablen con confianza.", model: "Just that if anything ever bothers you, please feel free to tell me—I'm so glad we're roommates!" }
      ]
    },
    p2: {
      title: "Living Happily with Roommates",
      voice: "f",
      intro: "Escucha cómo poner límites sanos en inglés con tono dulce y directo.",
      passage: "Sharing a dorm room with someone from another country can be one of the sweetest parts of Bible college. The secret is gentle, honest communication. Instead of waiting until you feel annoyed, use friendly phrases like, 'Would you mind using headphones after ten?' or 'Could we keep the desk clear?' When both roommates feel respected, your room becomes a peaceful place to rest and recharge.",
      questions: [
        { q: "What is the secret to happy roommate life?", opts: ["Never talking", "Gentle, honest communication", "Staying out all night"], ans: 1, why: "Dice: 'The secret is gentle, honest communication'." },
        { q: "What is a friendly way to ask for quiet after ten?", opts: ["Turn it off now!", "Would you mind using headphones after ten?", "No music ever."], ans: 1, why: "Dice: 'Would you mind using headphones after ten?'." },
        { q: "What does your room become when both feel respected?", opts: ["A peaceful place to rest and recharge", "A noisy lounge", "A library"], ans: 0, why: "Dice: 'a peaceful place to rest and recharge'." }
      ],
      shadowing: [
        { en: "Would you mind using headphones after ten?", es: "¿Te importaría usar audífonos después de las diez?" },
        { en: "No worries at all!", es: "¡No te preocupes para nada!" },
        { en: "Please feel free to tell me.", es: "Por favor siéntete con la confianza de decirme." },
        { en: "I'm so glad we're roommates!", es: "¡Qué alegría que seamos compañeras de cuarto!" }
      ]
    },
    p3: {
      topic: "Poner límites amables: 'I don't mind…' / 'Would you mind…?'",
      intro: "Ojo: 'No, I don't mind' significa 'No me molesta (sí, adelante)'. 'Feel free to…' = siéntete libre de…",
      appLink: { label: "Abrir Como nativo: Habría podido / Debí haber", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "Tu roommate pregunta 'Do you mind if I open the window?' y a ti NO te molesta. ¿Qué dices?", opts: ["No, I don't mind at all!", "Yes, I mind.", "No, open not."], ans: 0, tip: "'No, I don't mind' = no me molesta, adelante." },
        { type: "fill", before: "If anything bothers you, please ", after: " free to tell me.", answers: ["feel"], tip: "'Feel free to…' = siéntete en confianza de…" },
        { type: "order", es: "Ordena: 'No te preocupes para nada.'", words: ["No", "worries", "at", "all!"], answer: "No worries at all!", tip: "Expresión súper cálida y cotidiana." },
        { type: "mc", q: "¿Qué significa 'I should've put my shoes away'?", opts: ["Debí haber guardado mis zapatos", "Voy a guardar mis zapatos", "No tengo zapatos"], ans: 0, tip: "'Should've' = debí haber." }
      ],
      native: [
        { expr: "No worries at all", sounds: "no uo-ris at ol", es: "No te preocupes para nada", ex: "Sorry I'm late! — No worries at all!" },
        { expr: "feel free to…", sounds: "fil fri tu", es: "siéntete con la confianza de…", ex: "Feel free to use my lamp anytime." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe 6 frases amables y respetuosas para convivir en armonía con tu compañera de cuarto en CCBC (luz, ruido, orden, llamadas y confianza).",
      starters: ["Would you mind if…?", "I don't mind…", "Could we agree on…?", "Please feel free to…"],
      checklist: [
        { label: "6 frases completas (mínimo 45 palabras)", minWords: 45 },
        { label: "Tono cálido, cero brusco" },
        { label: "Léelas en voz alta sonriendo" }
      ],
      example: "1. Would you mind if we turn off the main lights around eleven on school nights? 2. I don't mind music during the day, and we can use headphones while studying. 3. Could we agree on a quick five-minute tidy-up on Sundays? 4. No worries at all if you need to wake up early—I'm a pretty good sleeper. 5. Please feel free to tell me if my alarm is too loud. 6. I'm really excited to share a room with you!"
    }
  },

  26: {
    p1: {
      partner: "Yonatan · Tienda de celular / SIM",
      voice: "m",
      intro: "Vas a comprar una eSIM/SIM local en Israel y preguntar por gigas, llamadas, cobertura y precios en shekels.",
      aiPrompt: "Act as Yonatan at a mobile store in Jerusalem helping me buy a prepaid SIM/eSIM card and asking about data, calls, and currency (A2-B1). Do 6 short turns.",
      turns: [
        { q: "Hi! Looking for a SIM card or eSIM for Israel?", hint: "Di que te quedas 2.5 meses y necesitas internet.", model: "Hi! Yes, I'm staying in Jerusalem for two and a half months, and I need an eSIM with good data." },
        { q: "We have a 50-gigabyte monthly plan for sixty shekels, or 100 gigabytes for eighty shekels. Which works better for you?", hint: "Pregunta si incluye WhatsApp y llamadas locales.", model: "Does the 50-gigabyte plan include local calls and unlimited WhatsApp?" },
        { q: "Yes! Unlimited local calls and plenty of data for WhatsApp, maps, and video calls home.", hint: "Di que ese te funciona perfecto.", model: "Fifty gigabytes sounds great! How do I renew it next month?" },
        { q: "You can renew it right from your phone with a credit card, or pop back into the shop. Want me to activate it now?", hint: "Pide que te ayude a activarlo.", model: "Yes, please! Could you help me activate it so I can make sure it works?" },
        { q: "All set—you have 5G signal now! That's sixty shekels. Would you like a receipt?", hint: "Di que sí y paga con tarjeta.", model: "Yes, I'd like a receipt, please. Can I pay by credit card?" },
        { q: "Sure thing! Enjoy your stay in Jerusalem!", hint: "Agradece amablemente.", model: "Thank you so much for setting it up! Have a great day." }
      ]
    },
    p2: {
      title: "Money & SIM Cards in Israel",
      voice: "m",
      intro: "Escucha estos tips prácticos sobre shekels, tarjetas y datos móviles en Israel.",
      passage: "The currency in Israel is the New Israeli Shekel, or NIS. Almost everywhere in Jerusalem—from cafes to the light rail—accepts contactless credit cards and Apple Pay. Still, it's smart to withdraw a small amount of cash from an official bank ATM for market stalls. For your phone, a local prepaid SIM or eSIM is affordable and gives you fast data for Google Maps and calling your family.",
      questions: [
        { q: "What is the currency in Israel?", opts: ["Euro", "New Israeli Shekel", "Dollar"], ans: 1, why: "Dice: 'The currency in Israel is the New Israeli Shekel'." },
        { q: "Where is it smart to withdraw cash?", opts: ["From an official bank ATM", "From a street vendor", "On the bus"], ans: 0, why: "Dice: 'from an official bank ATM'." },
        { q: "Why is a local SIM/eSIM helpful?", opts: ["For fast data for maps and calling family", "To buy groceries", "For free flights"], ans: 0, why: "Dice: 'fast data for Google Maps and calling your family'." }
      ],
      shadowing: [
        { en: "I need an eSIM with good data.", es: "Necesito una eSIM con buenos datos." },
        { en: "Does this plan include local calls?", es: "¿Este plan incluye llamadas locales?" },
        { en: "Could you help me activate it?", es: "¿Me podría ayudar a activarla?" },
        { en: "Can I pay by credit card and get a receipt?", es: "¿Puedo pagar con tarjeta y pedir recibo?" }
      ]
    },
    p3: {
      topic: "Preguntas indirectas educadas ('Could you tell me…?')",
      intro: "En preguntas indirectas NO inviertes el verbo al final: di 'Could you tell me how much IT IS?' (NO 'how much is it').",
      appLink: { label: "Abrir Gramática 5A en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "Elige la pregunta indirecta CORRECTA:", opts: ["Could you tell me how much is it?", "Could you tell me how much it is?", "Could you tell me how much it?"], ans: 1, tip: "Después de 'Could you tell me…' el orden es sujeto + verbo: 'it is'." },
        { type: "fill", before: "Do you know ", after: " there is an ATM nearby? (si)", answers: ["if", "whether"], tip: "'Do you know if…?' = ¿Sabes si…?" },
        { type: "order", es: "Ordena: '¿Me puedes ayudar a activarlo?'", words: ["Could", "you", "help", "me", "activate", "it?"], answer: "Could you help me activate it?", tip: "Help + persona + verbo base." },
        { type: "mc", q: "¿Qué significa 'set it up'?", opts: ["Configurarlo / dejarlo listo", "Apagarlo", "Devolverlo"], ans: 0, tip: "'Set up' = configurar / instalar." }
      ],
      native: [
        { expr: "All set!", sounds: "ol set", es: "¡Todo listo!", ex: "Your eSIM is activated—you're all set!" },
        { expr: "set it up", sounds: "set it op", es: "configurarlo", ex: "Thanks for helping me set it up!" }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz de 1 min (o escríbela) simulando que entras a una tienda en Jerusalén a comprar tu eSIM de 50 GB, preguntas qué incluye, cómo renovarla y pides recibo.",
      starters: ["Hi! I'm staying in Jerusalem for…", "Does this plan include…?", "Could you tell me how I…?", "Could you help me set it up?"],
      checklist: [
        { label: "Usa al menos 1 pregunta indirecta ('Could you tell me…?')" },
        { label: "Menciona data, local calls, renew y receipt" },
        { label: "Habla claro con los números (50, 60, 100)" }
      ],
      example: "Hi! I'm staying in Jerusalem for two and a half months, and I need a prepaid eSIM with good data. Does the fifty-gigabyte plan include local calls and WhatsApp? Could you tell me how much it is per month, and how I renew it later? Awesome—could you help me set it up right now? I'd like to pay by credit card and get a receipt, please. Thank you!"
    }
  },

  27: {
    p1: {
      partner: "Local amable · Resolver imprevistos",
      voice: "f",
      intro: "Te subiste al camión equivocado o perdiste tu llave: practica explicar qué estaba pasando (Past Continuous) y pedir ayuda con calma.",
      aiPrompt: "Act as a kind local in Jerusalem helping me when I got on the wrong bus and realized I left my room key inside (A2-B1). Do 6 supportive turns so I practice past continuous (I was walking when...) and calm problem-solving.",
      turns: [
        { q: "Hey, are you okay? You look a little lost!", hint: "Explica con calma que tomaste el camión equivocado.", model: "Hi! Thank you for asking—I think I got on the wrong bus. I'm trying to get back to Jaffa Road." },
        { q: "No problem at all! How did it happen?", hint: "Usa Past Continuous ('I was looking at… when…').", model: "I was checking my map when the bus pulled up, and I hopped on too fast!" },
        { q: "Haha, that happens to everyone! Just get off at the next stop and cross the street to take Bus 18 back.", hint: "Confirma la indicación para estar segura.", model: "So I get off at the next stop, cross the street, and take Bus 18—right?" },
        { q: "Exactly! Wait—you look like you just remembered something else. Everything okay?", hint: "Di que crees que dejaste tu llave en el cuarto.", model: "Oh! I just realized I left my room key on my desk when I rushed out this morning." },
        { q: "Good thing you noticed now! Do you have your roommate's or campus staff's phone number?", hint: "Confirma que sí y que les escribirás por WhatsApp.", model: "Yes! I'm going to text my roommate right now so she can let me in." },
        { q: "See? Problem solved! Have a safe ride back!", hint: "Agradece de corazón.", model: "Thank you so much for being so kind! You really helped me." }
      ]
    },
    p2: {
      title: "Handling Unexpected Moments",
      voice: "f",
      intro: "Escucha cómo se combinan Past Continuous ('was walking') y Past Simple ('realized') para contar un imprevisto.",
      passage: "Every traveler runs into a small hiccup eventually. Last week I was walking back from the market when it suddenly started to pour. I didn't have an umbrella, so I stepped into a bakery, ordered hot tea, and waited ten minutes until the rain stopped. When something unexpected happens, take a breath—most problems have a simple solution, and locals in Jerusalem are usually very willing to help.",
      questions: [
        { q: "What was the speaker doing when it started to rain?", opts: ["Taking a train", "Walking back from the market", "Studying in class"], ans: 1, why: "Dice: 'I was walking back from the market when it suddenly started to pour'." },
        { q: "Where did she wait for the rain to stop?", opts: ["In a bakery", "At the airport", "In a taxi"], ans: 0, why: "Dice: 'stepped into a bakery, ordered hot tea'." },
        { q: "What is the main advice for unexpected moments?", opts: ["Go home immediately", "Take a breath—most problems have a simple solution", "Never go out"], ans: 1, why: "Dice: 'take a breath—most problems have a simple solution'." }
      ],
      shadowing: [
        { en: "I think I got on the wrong bus.", es: "Creo que me subí al camión equivocado." },
        { en: "I was checking my map when the bus arrived.", es: "Estaba viendo mi mapa cuando llegó el camión." },
        { en: "I just realized I left my key inside.", es: "Me acabo de dar cuenta de que dejé mi llave adentro." },
        { en: "Thank you so much for being so kind.", es: "Muchas gracias por ser tan amable." }
      ]
    },
    p3: {
      topic: "Past Continuous + Past Simple (was …-ing WHEN …)",
      intro: "Usa 'was/were + verbo-ing' para la acción que estaba en curso, y 'when + pasado simple' para la interrupción: 'I was walking when it started to rain.'",
      appLink: { label: "Abrir Gramática 5A en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "'I ___ walking to class when I ___ my friend.'", opts: ["was / saw", "were / see", "am / saw"], ans: 0, tip: "Acción en curso = was walking; interrupción = saw." },
        { type: "fill", before: "I think I ", after: " on the wrong bus! (subí)", answers: ["got", "hopped"], tip: "'Get on a bus' → en pasado 'got on'." },
        { type: "order", es: "Ordena: 'Me bajé en la siguiente parada.'", words: ["I", "got", "off", "at", "the", "next", "stop."], answer: "I got off at the next stop.", tip: "'Get off' = bajarse de camión/tren." },
        { type: "mc", q: "¿Qué significa 'a small hiccup'?", opts: ["Un pequeño contratiempo", "Un gran desastre", "Una comida rica"], ans: 0, tip: "Expresión muy natural para un pequeño tropiezo." }
      ],
      native: [
        { expr: "I just realized…", sounds: "ai yost ri-a-laizd", es: "Me acabo de dar cuenta de que…", ex: "I just realized I left my sweater!" },
        { expr: "get on / get off", sounds: "guet on / guet of", es: "subirse / bajarse (bus/tren)", ex: "Get off at the third stop." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe un párrafo corto (6 líneas) contando cómo resolverías un pequeño imprevisto en Jerusalén (perder el camión, lluvia repentina o llave olvidada) usando Past Continuous (was …-ing when…).",
      starters: ["If I run into a small hiccup…", "Last time I was… when…", "First, I would calmly ask…", "Then I'll…"],
      checklist: [
        { label: "Al menos 50 palabras", minWords: 50 },
        { label: "Usa al menos 1 frase con 'was …-ing when…'" },
        { label: "Usa get on / get off o I just realized" }
      ],
      example: "If I run into a small hiccup in Jerusalem, I will stay calm and ask for help clearly. For example, imagine I was checking my phone when I got on the wrong bus. As soon as I realized my mistake, I would get off at the next stop, look at Google Maps, and ask a local: 'Excuse me, which bus goes back to Jaffa Road?' Most problems are easy to solve when you don't panic!"
    }
  },

  28: {
    p1: {
      partner: "Check-in Fase 2 · Un día entero en Jerusalén",
      voice: "f",
      intro: "¡Fin de la Fase 2 (4 semanas cumplidas)! Simulacro encadenado de un día real en Jerusalén: café → mercado → farmacia → roommate.",
      aiPrompt: "Run a 6-turn Phase 2 graduation simulation of a full day in Jerusalem: ordering dairy-free coffee, buying fruit at Mahane Yehuda, asking a pharmacist for gentle skincare, and chatting with a roommate. Give me a warm Phase 2 progress summary at the end.",
      turns: [
        { q: "[Cafe] Morning! What can I get for you today?", hint: "Pide tu café con leche de avena y comida sin lácteos.", model: "Good morning! Could I get an iced latte with oat milk and scrambled eggs without butter, please?" },
        { q: "[Market] Shalom! Fresh fruit today—how can I help you?", hint: "Pregunta precio por kilo y pide medio kilo.", model: "Hi! How much are the strawberries per kilo? Could I get half a kilo, please?" },
        { q: "[Pharmacy] Hello, what are you looking for today?", hint: "Pide crema hidratante suave sin fragancia.", model: "Hi! I have very sensitive skin—do you recommend a gentle, fragrance-free moisturizer?" },
        { q: "[Light Rail] Excuse me, are you heading toward the Old City?", hint: "Confirma y pregunta cuántas paradas faltan.", model: "Yes! Do you know how many stops it is to the Old City?" },
        { q: "[Roommate] Hey Eli, welcome back! How was your day out in the city?", hint: "Resume tu día en pasado.", model: "It was so fun! I grabbed coffee, went to Mahane Yehuda, and bought everything in English!" },
        { q: "You've finished HALF the 54-day plan! Ready to dive into Bible classes in Phase 3?", hint: "Celebra la mitad del reto.", model: "I can't believe I'm halfway done! Yes, I'm so excited for Phase 3!" }
      ]
    },
    p2: {
      title: "Halfway to Jerusalem!",
      voice: "f",
      intro: "Escucha este mensaje de mitad de camino: ¡ya llevas 28 días de 54!",
      passage: "Congratulations—you are officially halfway through your fifty-four-day journey! Over the last two weeks, you practiced every practical part of arriving and living in Israel: airport check-in, Ben Gurion immigration, buying a Rav-Kav card, shopping at Mahane Yehuda, ordering dairy-free meals, and asking for gentle skincare at the pharmacy. Next comes Phase Three: Bible classes, deeper conversations, and sharing your testimony!",
      questions: [
        { q: "How far are you into the 54-day plan?", opts: ["Just started", "Halfway through", "Finished"], ans: 1, why: "Dice: 'officially halfway through your fifty-four-day journey'." },
        { q: "Which of these did you practice in Phase Two?", opts: ["Immigration, shopping, pharmacy, and ordering food", "Only grammar tables", "Writing novels"], ans: 0, why: "Resume todas las situaciones prácticas de Semanas 3–4." },
        { q: "What is coming next in Phase Three?", opts: ["More airport drills", "Bible classes, deeper conversations, and testimony", "Only vocabulary lists"], ans: 1, why: "Dice: 'Bible classes, deeper conversations, and sharing your testimony'." }
      ],
      shadowing: [
        { en: "I'm officially halfway through my plan!", es: "¡Oficialmente voy a la mitad de mi plan!" },
        { en: "I handled every daily situation in English.", es: "Resolví cada situación diaria en inglés." },
        { en: "Next comes Bible classes and deeper talks.", es: "Lo que sigue son clases bíblicas y pláticas profundas." },
        { en: "I'm proud of how far I've come.", es: "Estoy orgullosa de lo lejos que he llegado." }
      ]
    },
    p3: {
      topic: "Repaso general Fase 2",
      intro: "Verificación rápida antes de entrar a la Fase 3 (Clases bíblicas).",
      appLink: { label: "Abrir Quiz de Como nativo", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "'Could you tell me where the pharmacy ___?'", opts: ["is", "are", "does"], ans: 0, tip: "Pregunta indirecta → sujeto + verbo al final ('the pharmacy is')." },
        { type: "mc", q: "'___ strawberries would you like?'", opts: ["How much", "How many", "How often"], ans: 1, tip: "Contable plural → How many (si es por peso: How much)." },
        { type: "fill", before: "I'll ", after: " the salad without cheese, please.", answers: ["have", "take", "get"], tip: "'I'll have…' para ordenar." },
        { type: "order", es: "Ordena: 'Estaba comprando fruta cuando empezó a llover.'", words: ["I", "was", "buying", "fruit", "when", "it", "started", "to", "rain."], answer: "I was buying fruit when it started to rain.", tip: "Past Continuous + when + Past Simple." }
      ],
      native: [
        { expr: "halfway through", sounds: "jaf-uei zru", es: "a la mitad de", ex: "I'm halfway through my 54-day plan!" },
        { expr: "how far I've come", sounds: "jau far aiv com", es: "lo lejos que he llegado", ex: "Look how far I've come in 4 weeks!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Balance de mitad de camino (6–8 líneas en inglés): ¿qué situación de viaje o vida diaria ya dominas mejor y qué te emociona aprender en Fase 3 (clases bíblicas y testimonio)?",
      starters: ["I can't believe I'm halfway through…", "The travel situation I feel most confident about is…", "In Phase 3, I'm excited to…", "I'm grateful for…"],
      checklist: [
        { label: "Al menos 55 palabras", minWords: 55 },
        { label: "Menciona 2 logros de Fase 2 y 1 meta de Fase 3" },
        { label: "Léelo en voz alta celebrando tus 28 días" }
      ],
      example: "I can't believe I'm officially halfway through my 54-day English plan! Over the last two weeks, I practiced real conversations for the airport, Ben Gurion immigration, Mahane Yehuda, cafes, and the pharmacy. The situation I feel most confident about now is ordering dairy-free food and asking polite questions. In Phase 3, I'm really excited to learn Bible vocabulary and practice sharing my testimony smoothly in English!"
    }
  }
});
