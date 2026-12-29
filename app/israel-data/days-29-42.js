window.ISRAEL_PRACTICES = window.ISRAEL_PRACTICES || {};
Object.assign(window.ISRAEL_PRACTICES, {
  29: {
    p1: {
      partner: "Pastor Ben · Clase de Biblia",
      voice: "m",
      intro: "Entramos a Fase 3 (Clases bíblicas). Practica ubicar libros, capítulos y versículos en inglés rápido con Pastor Ben.",
      aiPrompt: "Act as Pastor Ben in a CCBC Bible class (A2-B1). Practice calling out Bible references (Acts 1:8, Psalms 23, Romans 8:28, Genesis, Ephesians) and asking me to read/locate passages across 6 short turns.",
      turns: [
        { q: "Good morning class! Please open your Bibles to the Book of Acts, chapter one, verse eight. Found it, Eli?", hint: "Confirma en inglés ('Yes, I found it!').", model: "Good morning! Yes, I found Acts chapter one, verse eight." },
        { q: "Awesome! What is your favorite book in the Old Testament?", hint: "Psalms (Salmos), Proverbs, Genesis, Isaiah…", model: "My favorite book in the Old Testament is Psalms, because it feels so honest and comforting." },
        { q: "And which book in the New Testament are you most excited to study in Jerusalem?", hint: "The Gospels (Matthew, Mark, Luke, John) or Acts.", model: "I'm really excited to study the Gospels and the Book of Acts right where they happened!" },
        { q: "Quick check: how do you say 'Filipenses 4:13' in English?", hint: "Philippians chapter four, verse thirteen.", model: "Philippians chapter four, verse thirteen!" },
        { q: "Spot on! What if a teacher says a book name too fast and you missed the chapter?", hint: "Pide con educación que repita el capítulo y versículo.", model: "Excuse me, could you repeat the chapter and verse number, please?" },
        { q: "Of course! We're reading Romans chapter eight, verse twenty-eight. You're doing great!", hint: "Agradece sonriendo.", model: "Thank you, Pastor Ben! I'm right there." }
      ]
    },
    p2: {
      title: "Opening Your Bible in Class",
      voice: "m",
      intro: "Escucha cómo se pronuncian los libros más usados en clase bíblica (Psalms, Isaiah, Ephesians, Philippians, Acts).",
      passage: "In Bible college classes, teachers often say, 'Turn with me to the Book of Acts, chapter one, verse eight.' Some English book names sound different from Spanish: Psalms has a silent P, Isaiah is pronounced Eye-ZAY-ah, and Ephesians starts with an 'ih' sound. Don't worry if it takes a few seconds to find a passage—everyone is flipping pages together, and soon you'll recognize every book instantly.",
      questions: [
        { q: "Which letter is silent in 'Psalms'?", opts: ["The S", "The P", "The M"], ans: 1, why: "Dice: 'Psalms has a silent P' (se pronuncia 'sams')." },
        { q: "What phrase do teachers often use to open a passage?", opts: ["Close your books", "Turn with me to…", "Skip to the end"], ans: 1, why: "Dice: 'Turn with me to the Book of Acts…'." },
        { q: "Should you worry if it takes a few seconds to find a verse?", opts: ["Yes", "No, everyone is flipping pages together", "Only on Fridays"], ans: 1, why: "Dice: 'everyone is flipping pages together'." }
      ],
      shadowing: [
        { en: "Turn with me to Acts chapter one, verse eight.", es: "Acompáñenme a Hechos capítulo 1, versículo 8." },
        { en: "My favorite book in the Old Testament is Psalms.", es: "Mi libro favorito del Antiguo Testamento es Salmos." },
        { en: "Could you repeat the chapter and verse?", es: "¿Podría repetir el capítulo y versículo?" },
        { en: "I'm excited to study the Gospels in Jerusalem.", es: "Me emociona estudiar los Evangelios en Jerusalén." }
      ]
    },
    p3: {
      topic: "Nombres de libros bíblicos + citas en inglés",
      intro: "Fórmula en inglés: [Libro] + chapter [número] + verse [número]. Ej: 'John chapter three, verse sixteen' (o corto: 'John three sixteen').",
      appLink: { label: "Abrir Como nativo en mi app", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "¿Cómo se dice 'Hechos de los Apóstoles' en inglés?", opts: ["Facts", "Acts", "Actions"], ans: 1, tip: "Hechos = The Book of Acts." },
        { type: "fill", before: "Please turn to ", after: " chapter 23, verse 1. (Salmos)", answers: ["Psalms", "Psalm"], tip: "Se escribe con P muda: Psalm / Psalms." },
        { type: "mc", q: "¿Cómo se dice 'Mateo, Marcos, Lucas y Juan'?", opts: ["Matthew, Mark, Luke, and John", "Mateo, Marco, Luca, and Juan", "Mathew, Marc, Luk, and Jon"], ans: 0, tip: "The four Gospels: Matthew, Mark, Luke, and John." },
        { type: "order", es: "Ordena: 'Abran sus Biblias en Romanos 8.'", words: ["Open", "your", "Bibles", "to", "Romans", "chapter", "eight."], answer: "Open your Bibles to Romans chapter eight.", tip: "'Open to + libro/capítulo'." }
      ],
      native: [
        { expr: "Turn with me to…", sounds: "tern uiz mi tu", es: "Acompáñenme en sus Biblias a…", ex: "Turn with me to Psalm 23." },
        { expr: "Spot on!", sounds: "spot on", es: "¡Exacto / diste en el clavo!", ex: "Philippians 4:13 — spot on!" }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz leyendo en voz alta en inglés tu versículo favorito (por ejemplo, Salmo 23:1–3 o Hechos 1:8) y explicando en 3 frases por qué te gusta.",
      starters: ["One of my favorite passages is…", "It says…", "I love this verse because…", "It reminds me that…"],
      checklist: [
        { label: "Di la cita en inglés (book, chapter, verse)" },
        { label: "Lee el pasaje despacio y claro" },
        { label: "Agrega 2–3 frases propias explicando por qué te edifica" }
      ],
      example: "One of my favorite passages is Psalm twenty-three, verse one: 'The Lord is my shepherd; I shall not want.' I love this verse because it reminds me that God guides and provides for every step of my life. Even when I travel far from home to Jerusalem, I know I am never alone."
    }
  },

  30: {
    p1: {
      partner: "Hannah · Estudio de palabras clave",
      voice: "f",
      intro: "Practica explicar con tus propias palabras términos bíblicos que oirás todos los días: grace, mercy, covenant, fellowship, worship, discipleship.",
      aiPrompt: "Act as Hannah chatting with me after Bible class about core biblical words in English (grace, mercy, covenant, fellowship, worship, discipleship) at A2-B1 level across 6 warm turns.",
      turns: [
        { q: "Hey Eli! In your own words, how would you explain what 'grace' means?", hint: "Un regalo inmerecido de Dios (undeserved gift).", model: "To me, grace means God's undeserved gift and kindness—He loves and saves us not because we earned it, but because He is good." },
        { q: "That's so clear! And how is 'mercy' similar or different?", hint: "Compasión / perdón cuando fallamos.", model: "Mercy is God's compassion and forgiveness when we make mistakes and don't get the punishment we deserve." },
        { q: "We hear the word 'fellowship' a lot at Calvary Chapel! What does good fellowship look like to you?", hint: "Comunión, compartir la vida, orar y comer juntas.", model: "Good fellowship means sharing life together—studying the Word, praying for each other, and enjoying meals as a church family." },
        { q: "In Israel we also talk a lot about 'covenant'. How do you translate that?", hint: "Pacto / promesa fiel de Dios.", model: "In Spanish it's 'pacto'—a deep, faithful promise that God makes and always keeps." },
        { q: "What does 'discipleship' mean in everyday life?", hint: "Seguir a Jesús diario y aprender de Él.", model: "Discipleship means following Jesus every day, learning from His Word, and letting Him shape our character." },
        { q: "You explained every single word so naturally! Which one is your favorite today?", hint: "Elige una y di por qué.", model: "Today my favorite is 'grace,' because I'm grateful for God's grace in bringing me to Jerusalem." }
      ]
    },
    p2: {
      title: "Core Words You'll Hear Every Day",
      voice: "f",
      intro: "Escucha cómo se usan en contexto grace, mercy, covenant, fellowship y worship.",
      passage: "During a semester at Calvary Chapel Bible College, five English words will quickly become part of your daily vocabulary: grace, mercy, covenant, fellowship, and worship. Grace is God's unmerited favor, while mercy is His tender compassion. Throughout the Old and New Testaments, we see God's faithful covenant with His people. Outside of class, students build sweet fellowship over coffee and gather for worship every week.",
      questions: [
        { q: "How does the passage define 'grace'?", opts: ["God's unmerited favor", "A strict rule", "A song"], ans: 0, why: "Dice: 'Grace is God's unmerited favor'." },
        { q: "How do students build fellowship outside of class?", opts: ["Over coffee", "By studying alone", "At the airport"], ans: 0, why: "Dice: 'build sweet fellowship over coffee'." },
        { q: "What do we see throughout the Old and New Testaments?", opts: ["God's faithful covenant", "Only history dates", "Modern cities"], ans: 0, why: "Dice: 'God's faithful covenant with His people'." }
      ],
      shadowing: [
        { en: "Grace is God's unmerited favor.", es: "La gracia es el favor inmerecido de Dios." },
        { en: "Mercy is His tender compassion.", es: "La misericordia es Su tierna compasión." },
        { en: "We build sweet fellowship over coffee.", es: "Construimos linda comunión tomando café." },
        { en: "God always keeps His covenant.", es: "Dios siempre cumple Su pacto." }
      ]
    },
    p3: {
      topic: "Vocabulario bíblico esencial EN ↔ ES",
      intro: "Asocia cada término clave con su significado real para entender sermones sin traducir palabra por palabra.",
      appLink: { label: "Abrir Como nativo en mi app", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "¿Qué significa 'fellowship' en el contexto de iglesia/CCBC?", opts: ["Comunión / compañerismo cristiano", "Beca escolar únicamente", "Un barco"], ans: 0, tip: "'Fellowship' = comunión entre creyentes." },
        { type: "fill", before: "God's ", after: " is His faithful promise to His people. (pacto)", answers: ["covenant"], tip: "'Covenant' = pacto." },
        { type: "mc", q: "¿Cómo se dice 'adoración / alabanza' en inglés?", opts: ["Worship", "Workshop", "Worth"], ans: 0, tip: "'Worship' = adoración; 'workshop' = taller." },
        { type: "order", es: "Ordena: 'La misericordia de Dios es nueva cada mañana.'", words: ["God's", "mercy", "is", "new", "every", "morning."], answer: "God's mercy is new every morning.", tip: "Posesivo con 's: God's mercy." }
      ],
      native: [
        { expr: "in your own words", sounds: "in yor oun uerds", es: "con tus propias palabras", ex: "Explain the verse in your own words." },
        { expr: "sweet fellowship", sounds: "suit fe-lo-ship", es: "linda comunión", ex: "We had such sweet fellowship tonight." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe un párrafo de 6–8 líneas en inglés usando al menos 5 palabras bíblicas nuevas (grace, mercy, covenant, fellowship, worship, discipleship, faithful).",
      starters: ["As I prepare for CCBC Jerusalem…", "I am thankful for God's grace and mercy because…", "I'm looking forward to sweet fellowship…", "To me, worship means…"],
      checklist: [
        { label: "Al menos 55 palabras", minWords: 55 },
        { label: "Usa al menos 5 palabras bíblicas en contexto real" },
        { label: "Léelo en voz alta con calma" }
      ],
      example: "As I prepare for CCBC Jerusalem, I am deeply thankful for God's grace and mercy in my life. Studying His covenant in the actual land of Israel is a dream come true. I'm looking forward to sweet fellowship with sisters from around the world, singing together in worship, and growing deeper in discipleship every single day."
    }
  },

  31: {
    p1: {
      partner: "Profesor Luke · Mini-enseñanza y resumen",
      voice: "m",
      intro: "Hoy practicas tomar apuntes y reportar lo que el maestro dijo usando Indirect Speech ('The teacher said that…').",
      aiPrompt: "Act as Professor Luke giving a short 3-part mini-teaching on faith and courage (A2-B1). After each part, ask me to summarize what you said using indirect speech ('You said that...'). 6 turns total.",
      turns: [
        { q: "Part 1: In Joshua 1:9, God tells Joshua to be strong and courageous—not because life is easy, but because God is with him everywhere he goes. Can you summarize that in one sentence?", hint: "Empieza con 'You said that…'", model: "You said that God tells us to be courageous not because life is easy, but because He is always with us." },
        { q: "Great summary! Part 2: Courage does not mean you never feel afraid; it means you take the next step while trusting God. How would you put that in your notes?", hint: "Usa 'The teacher explained that…'", model: "You explained that courage isn't the absence of fear—it's taking the next step while trusting God." },
        { q: "Exactly! Part 3: When we remember God's faithfulness in the past, it gives us peace for the future. What's your takeaway?", hint: "Usa 'My takeaway is that…'", model: "My takeaway is that remembering how faithful God has been in the past gives me peace for my future in Israel." },
        { q: "If a friend missed class today, how would you tell her what we studied?", hint: "Usa 'Today the teacher talked about…'", model: "Today the teacher talked about Joshua 1:9 and reminded us that courage comes from God's presence." },
        { q: "Do you prefer taking notes in bullet points or full sentences?", hint: "Di qué método te ayuda más.", model: "I prefer short bullet points in English, so I can keep listening without falling behind." },
        { q: "Smart habit! Bullet points keep your ears focused on the teaching.", hint: "Agradece por el tip.", model: "Thank you, Professor Luke! That really helps." }
      ]
    },
    p2: {
      title: "Taking Notes in English Class",
      voice: "m",
      intro: "Escucha estos tips prácticos para tomar apuntes en inglés mientras oyes una enseñanza de 15–20 minutos.",
      passage: "When you take notes during a Bible teaching in English, don't try to write down every single word! Instead, listen for the three main points and write short bullet points. Write down the verse reference at the top of the page, circle any new English words you want to look up later, and leave two lines at the bottom for one personal application. That way, you stay engaged instead of stressed.",
      questions: [
        { q: "What should you avoid when taking notes?", opts: ["Writing bullet points", "Trying to write every single word", "Writing the verse reference"], ans: 1, why: "Dice: 'don't try to write down every single word'." },
        { q: "What should you do with new English words?", opts: ["Ignore them", "Circle them to look up later", "Stop the teacher every second"], ans: 1, why: "Dice: 'circle any new English words you want to look up later'." },
        { q: "What goes at the bottom of the page?", opts: ["One personal application", "The weather", "A grocery list"], ans: 0, why: "Dice: 'leave two lines at the bottom for one personal application'." }
      ],
      shadowing: [
        { en: "Don't try to write down every single word.", es: "No intentes escribir cada palabra." },
        { en: "Listen for the three main points.", es: "Escucha los tres puntos principales." },
        { en: "The teacher reminded us that God is faithful.", es: "El maestro nos recordó que Dios es fiel." },
        { en: "My main takeaway from today's class is…", es: "Mi enseñanza clave de la clase de hoy es…" }
      ]
    },
    p3: {
      topic: "Indirect Speech para resumir clases",
      intro: "Para contar lo que alguien enseñó: 'The teacher said that…' / 'He explained that…' / 'She reminded us that…'. Si reportas en pasado, el verbo suele retroceder un tiempo (is → was, can → could).",
      appLink: { label: "Abrir Gramática / Indirect Speech en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "El maestro dijo: 'God is faithful.' Repórtalo:", opts: ["The teacher said that God is faithful.", "The teacher say God faithful.", "The teacher told that God is faithful."], ans: 0, tip: "Con 'said' NO pongas persona sin 'to'. Con 'told' SÍ va persona ('told us that…')." },
        { type: "fill", before: "The teacher ", after: " us that courage comes from trusting God. (dijo a nosotros)", answers: ["told", "reminded"], tip: "'Told us' (sin 'to') o 'reminded us'." },
        { type: "order", es: "Ordena: 'Él explicó que el pasaje trata sobre la gracia.'", words: ["He", "explained", "that", "the", "passage", "is", "about", "grace."], answer: "He explained that the passage is about grace.", tip: "Estructura perfecta para resumir enseñanzas." },
        { type: "mc", q: "¿Qué significa 'takeaway' al final de una clase?", opts: ["La enseñanza clave que te llevas", "Comida rápida solamente", "La tarea"], ans: 0, tip: "En clases y conferencias, 'takeaway' = idea principal que te llevas." }
      ],
      native: [
        { expr: "main takeaway", sounds: "mein teik-a-uei", es: "enseñanza principal", ex: "What was your main takeaway from the sermon?" },
        { expr: "fall behind", sounds: "fol bi-jaind", es: "atrasarse", ex: "Bullet points help me not fall behind." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Resume en 6–8 líneas en inglés una enseñanza bíblica o sermón reciente que hayas escuchado, usando Indirect Speech ('The pastor said that…', 'He reminded us that…', 'My takeaway is…').",
      starters: ["Recently I listened to a teaching on…", "The teacher explained that…", "He also reminded us that…", "My personal takeaway is…"],
      checklist: [
        { label: "Al menos 55 palabras", minWords: 55 },
        { label: "Usa al menos 2 frases de Indirect Speech (said/explained/told us)" },
        { label: "Cierra con 1 aplicación personal ('My takeaway is…')" }
      ],
      example: "Recently I listened to a short teaching on Joshua chapter one, verse nine. The teacher explained that God calls us to be strong and courageous not because life is always easy, but because He walks with us everywhere we go. He also reminded us that courage means taking the next step even when we feel a little nervous. My personal takeaway is to trust God each day as I prepare for CCBC Jerusalem."
    }
  },

  32: {
    p1: {
      partner: "Profesor Luke · Participar en clase",
      voice: "m",
      intro: "Hoy practicas levantar la mano en clase de CCBC para hacer una pregunta clara o compartir lo que te llamó la atención.",
      aiPrompt: "Act as Professor Luke teaching Acts 1:8 at CCBC Jerusalem (A2-B1). Invite me to raise my hand, ask a clarifying question, ask for a practical example, and share what stood out to me across 6 turns.",
      turns: [
        { q: "We just read Acts 1:8—'You will receive power when the Holy Spirit comes on you.' Does anyone have a question?", hint: "Usa 'I have a quick question about…'", model: "Excuse me, I have a quick question about what the word 'witnesses' meant to the first disciples." },
        { q: "Great question! A witness simply tells what they have personally seen and experienced. Would you like a practical example?", hint: "Pide un ejemplo práctico de hoy.", model: "Yes, please! Could you give us a practical example of how that looks in daily life?" },
        { q: "Sure—it's as simple as sharing God's kindness with a classmate over coffee! Now, what stood out to you most in this verse?", hint: "Usa 'What stood out to me is…'", model: "What stood out to me is that we don't have to do it in our own strength—the Holy Spirit gives us power." },
        { q: "I love that! How about if you didn't quite catch a word I wrote on the board?", hint: "Pide aclaración amablemente.", model: "I was wondering if you could clarify that last word on the board?" },
        { q: "That word is 'empowerment'! Does that make sense now?", hint: "Confirma con 'Yes, that makes total sense!'", model: "Yes, that makes total sense now—thank you!" },
        { q: "Thank you for participating, Eli! Your questions always help the whole class.", hint: "Agradece sonriendo.", model: "Thank you, Professor! I really enjoyed this discussion." }
      ]
    },
    p2: {
      title: "Speaking Up in Bible Class",
      voice: "m",
      intro: "Escucha cómo participar en clase con seguridad aunque el inglés no sea tu primer idioma.",
      passage: "Many international students hesitate to raise their hand in class because they worry about grammar mistakes. Here's a secret: teachers love when you ask questions! You can start with simple openers like, 'I have a quick question about verse eight,' 'I was wondering if you could clarify that,' or 'What stood out to me is…' Your voice and perspective from another culture enrich the whole classroom.",
      questions: [
        { q: "Why do many international students hesitate to speak in class?", opts: ["They don't care", "They worry about grammar mistakes", "They are asleep"], ans: 1, why: "Dice: 'they worry about grammar mistakes'." },
        { q: "Which phrase is great for sharing an observation?", opts: ["What stood out to me is…", "I forgot.", "Never mind."], ans: 0, why: "Dice: 'What stood out to me is…'." },
        { q: "How do teachers feel about your questions?", opts: ["They love them", "They ignore them", "They prefer silence"], ans: 0, why: "Dice: 'teachers love when you ask questions'." }
      ],
      shadowing: [
        { en: "I have a quick question about verse eight.", es: "Tengo una pregunta rápida sobre el versículo 8." },
        { en: "What stood out to me in this passage is…", es: "Lo que me llamó la atención en este pasaje es…" },
        { en: "I was wondering if you could clarify that.", es: "Me preguntaba si podría aclarar eso." },
        { en: "That makes total sense now, thank you!", es: "¡Ahora tiene todo el sentido, gracias!" }
      ]
    },
    p3: {
      topic: "Preguntas corteses en clase ('I was wondering if…')",
      intro: "'I was wondering if you could…' (Me preguntaba si podría…) suena educadísimo y súper nativo en clases universitarias.",
      appLink: { label: "Abrir Como nativo en mi app", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "¿Qué significa 'What stood out to me'?", opts: ["Lo que más me llamó la atención", "Lo que me aburrió", "Lo que borré"], ans: 0, tip: "'Stand out' → pasado 'stood out' = destacar / llamar la atención." },
        { type: "order", es: "Ordena: 'Me preguntaba si podría dar un ejemplo.'", words: ["I", "was", "wondering", "if", "you", "could", "give", "an", "example."], answer: "I was wondering if you could give an example.", tip: "Frase nivel B1+ súper natural." },
        { type: "fill", before: "That ", after: " total sense now! (tiene sentido)", answers: ["makes"], tip: "En inglés se dice 'make sense' (NO 'have sense')." },
        { type: "mc", q: "Completa: 'Could you ___ that last point?'", opts: ["clarify", "clarifying", "to clarify"], ans: 0, tip: "Después de 'could' va verbo base: clarify." }
      ],
      native: [
        { expr: "What stood out to me…", sounds: "uat stud aut tu mi", es: "Lo que me llamó la atención…", ex: "What stood out to me is His patience." },
        { expr: "That makes sense!", sounds: "dat meiks sens", es: "¡Tiene sentido / ya entendí!", ex: "Oh, now that makes total sense!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe 6 frases/preguntas modelo que guardarás para usar en tus clases de CCBC Jerusalem (pedir un ejemplo, aclarar un versículo, compartir lo que te llamó la atención y confirmar).",
      starters: ["Excuse me, I have a quick question about…", "I was wondering if you could…", "What stood out to me is…", "Could you give us a practical example of…?"],
      checklist: [
        { label: "6 frases completas (mínimo 45 palabras)", minWords: 45 },
        { label: "Usa 'stood out', 'make sense' y 'I was wondering if'" },
        { label: "Léelas en voz alta como si estuvieras en el salón" }
      ],
      example: "1. Excuse me, I have a quick question about the historical context of this chapter. 2. I was wondering if you could clarify the difference between those two words. 3. Could you give us a practical example of how to apply this verse today? 4. What stood out to me in this passage is how gently Jesus responded. 5. Sorry, could you repeat the verse reference one more time? 6. Oh, that makes total sense now—thank you!"
    }
  },

  33: {
    p1: {
      partner: "Abigail · Grupo pequeño de oración",
      voice: "f",
      intro: "Estás en un grupo pequeño de chicas en CCBC compartiendo motivos de gratitud y peticiones de oración en inglés sencillo y sincero.",
      aiPrompt: "Act as Abigail leading a warm women's prayer group at CCBC Jerusalem (A2-B1). Invite me to share a praise report, a prayer request, and pray a short 3-sentence prayer in English across 6 gentle turns.",
      turns: [
        { q: "Welcome to our small group, Eli! Let's start with praise reports—what are you thanking God for this week?", hint: "Usa 'I'm really thankful for…'", model: "I'm really thankful for my family's support and for the peace God has given me this week." },
        { q: "That's so sweet! How can we pray for you today?", hint: "Comparte 1–2 peticiones (tu inglés, tu familia, tu viaje).", model: "You can pray for my English fluency, my health, and for wisdom as I prepare for everything in Jerusalem." },
        { q: "We'd love to pray for that! Also, could you pray for my sister? She has a big exam tomorrow.", hint: "Di que claro, que orarás por ella.", model: "Of course! I'd be honored to pray for your sister's peace and focus." },
        { q: "Would you like to say a short prayer in English for our group? Even two or three simple sentences is wonderful!", hint: "Empieza con 'Lord, thank You for… Please help us… In Jesus' name, amen.'", model: "Lord, thank You so much for bringing us together today. Please give us peace, wisdom, and strength for this week, and bless Abigail's sister in her exam. In Jesus' name, amen." },
        { q: "Amen! That was such a heartfelt prayer, Eli. How did it feel praying out loud in English?", hint: "Cuenta cómo te sentiste.", model: "Honestly, at first I was a little shy, but praying from the heart felt so peaceful!" },
        { q: "Remember, God cares about your heart, never your accent! See you next week!", hint: "Despídete con cariño.", model: "Thank you, Abigail! I'm so glad to be in this group." }
      ]
    },
    p2: {
      title: "Praying Simply from the Heart",
      voice: "f",
      intro: "Escucha cómo orar y compartir motivos en inglés usando lenguaje natural y sincero.",
      passage: "Praying out loud in a second language can feel intimidating at first, yet it is one of the warmest ways to connect with other believers. You don't need fancy theological words! Simple sentences like, 'Lord, thank You for today,' 'Please give us peace and wisdom,' and 'We lift up our families to You' come straight from the heart. In small groups, you'll also hear 'praise report' for answered prayers and 'prayer request' for needs.",
      questions: [
        { q: "Do you need fancy theological words to pray in English?", opts: ["Yes, always", "No, simple sentences from the heart are best", "Only in class"], ans: 1, why: "Dice: 'You don't need fancy theological words! Simple sentences…'." },
        { q: "What is a 'praise report'?", opts: ["A homework grade", "Sharing gratitude / answered prayers", "A weather report"], ans: 1, why: "Dice: 'praise report for answered prayers'." },
        { q: "What does 'lift up someone' mean in prayer?", opts: ["To pray for someone", "To carry them", "To call them"], ans: 0, why: "'Lift up [someone] to You' = poner a alguien en oración ante Dios." }
      ],
      shadowing: [
        { en: "Lord, thank You for Your faithfulness today.", es: "Señor, gracias por Tu fidelidad hoy." },
        { en: "Please give us peace, wisdom, and strength.", es: "Por favor danos paz, sabiduría y fuerza." },
        { en: "We lift up our families to You.", es: "Ponemos a nuestras familias delante de Ti." },
        { en: "How can I be praying for you this week?", es: "¿Cómo puedo estar orando por ti esta semana?" }
      ]
    },
    p3: {
      topic: "Vocabulario de gratitud y oración",
      intro: "Expresiones cotidianas en grupos cristianos de habla inglesa: 'praise report', 'prayer request', 'thankful for', 'lift up'.",
      appLink: { label: "Abrir Frases en mi app", href: "./#frases" },
      drills: [
        { type: "mc", q: "'I'm so thankful ___ my family.'", opts: ["of", "for", "to"], ans: 1, tip: "Siempre decimos 'thankful / grateful FOR something'." },
        { type: "fill", before: "How can I be ", after: " for you this week? (orando)", answers: ["praying"], tip: "'How can I be praying for you?' es la pregunta más cálida en grupos cristianos." },
        { type: "order", es: "Ordena: 'Señor, gracias por Tu paz hoy.'", words: ["Lord,", "thank", "You", "for", "Your", "peace", "today."], answer: "Lord, thank You for Your peace today.", tip: "Simple, natural y sincera." },
        { type: "mc", q: "¿Qué significa 'praise report'?", opts: ["Motivo de gratitud / oración contestada", "Queja", "Horario"], ans: 0, tip: "'Praise report' = motivo de alabanza / gratitud." }
      ],
      native: [
        { expr: "praise report", sounds: "preis ri-port", es: "motivo de gratitud / testimonio", ex: "Does anyone have a praise report?" },
        { expr: "heartfelt", sounds: "jart-felt", es: "sincero / de corazón", ex: "Thank you for that heartfelt prayer." }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz de 1–2 min (o escríbela) compartiendo 2 motivos de gratitud ('praise reports'), 2 peticiones de oración y una oración cortita de 3 líneas en inglés.",
      starters: ["My praise report today is…", "I'm so grateful for…", "My prayer request is…", "Lord, thank You for…"],
      checklist: [
        { label: "Usa 'grateful/thankful for'" },
        { label: "Incluye 2 motivos de gratitud + 2 peticiones" },
        { label: "Cierra con una oración breve en inglés" }
      ],
      example: "My praise report today is that I've stayed consistent with my English study and feel more confident every week. I'm also so grateful for my sisters and my dad. My prayer requests are for smooth travels to Israel and quick adaptation at CCBC. Lord, thank You for Your faithfulness and love. Please give us peace, health, and open hearts to learn Your Word. In Jesus' name, amen."
    }
  },

  34: {
    p1: {
      partner: "Caleb · Líder de alabanza",
      voice: "m",
      intro: "Platica con Caleb sobre música de adoración, tocar el piano, canciones favoritas y cómo se canta en comunidad.",
      aiPrompt: "Act as Caleb, a worship leader at CCBC Jerusalem chatting with me about worship music, playing piano, favorite songs, and singing together (A2-B1) across 6 friendly turns.",
      turns: [
        { q: "Hey Eli! I heard you love worship music. Do you play an instrument?", hint: "Menciona el piano o cantar si te gusta.", model: "Yes! I love worship music, and I enjoy playing the piano and singing." },
        { q: "No way, we always love having piano players around! What kind of worship songs speak to you the most?", hint: "Acústicas, lentas, con letras basadas en la Biblia.", model: "I really love acoustic and piano-led worship songs with deep biblical lyrics." },
        { q: "Do you have a favorite worship song in English right now?", hint: "Nombra una canción o estilo que te guste.", model: "I love 'Goodness of God' and 'Way Maker'—the lyrics are easy to sing and so encouraging." },
        { q: "Have you ever noticed that singing in English helps your pronunciation?", hint: "Comenta cómo el ritmo y la letra ayudan al oído.", model: "Yes! Singing helps me hear the natural rhythm and melody of English words." },
        { q: "We have a worship night in the courtyard this Friday—would you like to come?", hint: "Acepta encantada.", model: "I'd love to come! Singing under the Jerusalem sky must've been—and will be—amazing!" },
        { q: "Awesome! Bring your favorite song lyrics and we can practice together anytime.", hint: "Agradece sonriendo.", model: "Count me in! Thank you, Caleb!" }
      ]
    },
    p2: {
      title: "Worship Nights in Jerusalem",
      voice: "m",
      intro: "Escucha cómo son las noches de alabanza en comunidad y el vocabulario musical (chords, melody, lyrics, tempo).",
      passage: "Friday worship nights in the courtyard are everyone's favorite tradition at Bible college. Students gather with acoustic guitars, a keyboard, and lyric sheets as the sun sets over the stone walls. Even if you don't know every chord or melody at first, singing together in English builds instant community. The lyrics remind you why you came all the way to Israel, and the peaceful tempo helps you rest after a busy week of classes.",
      questions: [
        { q: "When are the courtyard worship nights?", opts: ["Monday mornings", "Friday evenings", "Wednesday noon"], ans: 1, why: "Dice: 'Friday worship nights in the courtyard'." },
        { q: "What instruments are mentioned?", opts: ["Drums and trumpet", "Acoustic guitars and a keyboard", "Violin only"], ans: 1, why: "Dice: 'acoustic guitars, a keyboard'." },
        { q: "How does singing together help students?", opts: ["It builds instant community and helps them rest", "It replaces classes", "It makes them tired"], ans: 0, why: "Dice: 'builds instant community... helps you rest'." }
      ],
      shadowing: [
        { en: "I love songs with deep biblical lyrics.", es: "Me encantan las canciones con letras bíblicas profundas." },
        { en: "Singing helps me hear the natural rhythm.", es: "Cantar me ayuda a oír el ritmo natural." },
        { en: "Count me in for Friday worship night!", es: "¡Cuenta conmigo para la noche de alabanza del viernes!" },
        { en: "That must've been an unforgettable evening.", es: "Seguro que fue una noche inolvidable." }
      ]
    },
    p3: {
      topic: "Vocabulario musical + 'must have' (Seguro que…)",
      intro: "'Must have + participio' ('must've been') expresa una deducción segura sobre el pasado: 'That must've been amazing!' (¡Seguro estuvo increíble!).",
      appLink: { label: "Abrir Como nativo: Seguro que", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "¿Qué significa 'lyrics' en una canción?", opts: ["La letra de la canción", "El volumen", "El escenario"], ans: 0, tip: "'Lyrics' (siempre en plural) = la letra de una canción." },
        { type: "fill", before: "Singing in Jerusalem ", after: " been so peaceful! (must have)", answers: ["must've", "must have"], tip: "'Must've + participio' = seguro que…" },
        { type: "mc", q: "¿Qué significa la expresión 'Count me in!'?", opts: ["¡Cuenta conmigo!", "Cuéntame dinero", "No voy"], ans: 0, tip: "Forma súper natural de aceptar una invitación." },
        { type: "order", es: "Ordena: 'Me encanta tocar el piano y cantar.'", words: ["I", "love", "playing", "the", "piano", "and", "singing."], answer: "I love playing the piano and singing.", tip: "Instrumentos musicales en inglés llevan 'the' (play the piano)." }
      ],
      native: [
        { expr: "Count me in!", sounds: "caunt mi in", es: "¡Cuenta conmigo!", ex: "Worship night on Friday? Count me in!" },
        { expr: "must've been", sounds: "most-ov bin", es: "seguro que estuvo", ex: "That sunset must've been gorgeous!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe 6–7 líneas en inglés contando qué significa la música de adoración para ti, cuál es tu canción favorita y cómo te ayuda a conectar con Dios y con el inglés.",
      starters: ["Worship music means so much to me because…", "One of my favorite songs is…", "I love the lyrics when they say…", "Singing in English also helps me…"],
      checklist: [
        { label: "Al menos 50 palabras", minWords: 50 },
        { label: "Usa: lyrics, melody o rhythm, y 'play the piano'" },
        { label: "Léelo en voz alta" }
      ],
      example: "Worship music means so much to me because it brings peace to my heart even on busy days. I love acoustic songs and playing the piano when I have quiet time at home. One of my favorite worship songs in English is 'Goodness of God'—the lyrics remind me that God has always been faithful. Singing in English also helps me improve my pronunciation and rhythm naturally!"
    }
  },

  35: {
    p1: {
      partner: "Pastor Ben · Mini-clase en vivo (Repaso Sem 5)",
      voice: "m",
      intro: "Cierre de Semana 5: escucha una mini-enseñanza sobre el Salmo 23, haz preguntas y comparte tu conclusión en inglés.",
      aiPrompt: "Act as Pastor Ben doing a Week 5 live mini-class review on Psalm 23 (A2-B1). Share 2 short insights, invite my questions, and ask for my personal takeaway across 6 turns.",
      turns: [
        { q: "Welcome to our Week 5 review, Eli! Today we're looking at Psalm 23: 'He leads me beside still waters; He restores my soul.' What stands out to you?", hint: "Usa 'What stands out to me is…'", model: "What stands out to me is how peaceful God's leadership is—He doesn't rush us, He restores our soul." },
        { q: "Beautiful! Notice that in ancient Israel, shepherds walked IN FRONT of the sheep so the sheep recognized their voice. Do you have a question about that?", hint: "Haz una pregunta de clase ('I was wondering…').", model: "I was wondering how David's own experience as a shepherd shaped the way he wrote this Psalm?" },
        { q: "Great question! David spent years in the hills around Bethlehem, so he knew firsthand how sheep need protection and rest. Does that make sense?", hint: "Confirma y conecta con Jerusalén.", model: "Yes, that makes total sense! It's amazing to think I'll actually see those hills near Jerusalem." },
        { q: "If a friend asks you what we learned in class today, how would you summarize it using indirect speech?", hint: "'Pastor Ben explained that…'", model: "Pastor Ben explained that shepherds in Israel walked ahead of the sheep, and he reminded us that Jesus restores our soul." },
        { q: "How do you feel now about following Bible classes in English compared to last month?", hint: "Cuenta tu avance real.", model: "I feel so much more comfortable! I recognize biblical words faster and I'm not afraid to raise my hand." },
        { q: "You've made huge progress this week! Ready to work on your personal testimony next week?", hint: "Cierra motivada.", model: "Yes! I can't wait to practice sharing my testimony in English!" }
      ]
    },
    p2: {
      title: "Beside Still Waters (Psalm 23)",
      voice: "m",
      intro: "Escucha esta enseñanza corta de 45 segundos sobre el Salmo 23 intentando seguir todo el hilo sin pausar.",
      passage: "When David wrote Psalm twenty-three, he wasn't sitting in a quiet office—he remembered real years spent caring for sheep in the rocky hills of Judea. Sheep are easily startled by fast, noisy rivers, so a good shepherd leads them beside still, calm waters where they can drink safely. In the same way, Jesus invites us to slow down, listen to His voice, and let Him restore our souls in the middle of busy seasons.",
      questions: [
        { q: "Why does a good shepherd lead sheep beside still waters?", opts: ["Because fast rivers startle sheep", "Because still waters are warmer", "Because sheep can swim"], ans: 0, why: "Dice: 'Sheep are easily startled by fast, noisy rivers'." },
        { q: "Where did David care for sheep?", opts: ["By the ocean", "In the rocky hills of Judea", "In Egypt"], ans: 1, why: "Dice: 'in the rocky hills of Judea'." },
        { q: "What does Jesus invite us to do in busy seasons?", opts: ["Work faster", "Slow down and let Him restore our souls", "Move away"], ans: 1, why: "Dice: 'slow down, listen to His voice, and let Him restore our souls'." }
      ],
      shadowing: [
        { en: "He leads me beside still waters.", es: "Me guía junto a aguas de reposo." },
        { en: "Jesus invites us to slow down.", es: "Jesús nos invita a bajar el ritmo." },
        { en: "He restores our souls in busy seasons.", es: "Él restaura nuestra alma en temporadas ocupadas." },
        { en: "I'm not afraid to raise my hand in class.", es: "No me da miedo levantar la mano en clase." }
      ]
    },
    p3: {
      topic: "Repaso Semana 5 (Clases bíblicas)",
      intro: "Chequeo rápido de vocabulario bíblico, Indirect Speech y participación en clase.",
      appLink: { label: "Abrir Quiz 5A en mi app", href: "./#quiz" },
      drills: [
        { type: "mc", q: "'The pastor ___ us that Jesus is the Good Shepherd.'", opts: ["said", "told", "spoke"], ans: 1, tip: "Con persona directa ('us') usamos 'told us'." },
        { type: "mc", q: "'I'm so grateful ___ this opportunity.'", opts: ["for", "of", "in"], ans: 0, tip: "Grateful / thankful + FOR." },
        { type: "fill", before: "What ", after: " out to me in Psalm 23 is the peace of God.", answers: ["stood", "stands"], tip: "'Stand out' / 'stood out' = llamar la atención." },
        { type: "order", es: "Ordena: '¿Podría repetir el capítulo y el versículo?'", words: ["Could", "you", "repeat", "the", "chapter", "and", "verse?"], answer: "Could you repeat the chapter and verse?", tip: "Útil en cada clase." }
      ],
      native: [
        { expr: "firsthand", sounds: "ferst-jand", es: "de primera mano", ex: "David knew firsthand how shepherds work." },
        { expr: "slow down", sounds: "slou daun", es: "bajar el ritmo / ir más despacio", ex: "God invites us to slow down and rest." }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz de 1–2 min (o escribe) resumiendo lo que más te edificó de la enseñanza del Salmo 23 hoy y cómo se aplica a tu vida esta semana.",
      starters: ["Today I listened to a teaching on Psalm 23…", "The teacher explained that…", "What stood out to me most is…", "My takeaway for this week is…"],
      checklist: [
        { label: "Resume la idea principal con tus propias palabras" },
        { label: "Usa Indirect Speech + 'What stood out to me'" },
        { label: "Cierra con una aplicación personal" }
      ],
      example: "Today I listened to a teaching on Psalm 23. The teacher explained that sheep are easily scared by fast, noisy water, so a good shepherd leads them beside still waters where they can rest and drink safely. What stood out to me most is that Jesus walks ahead of us and restores our souls. My takeaway for this week is to slow down each morning and listen to His voice."
    }
  },

  36: {
    p1: {
      partner: "Abigail · Armando tu testimonio (Parte 1)",
      voice: "f",
      intro: "Hoy estructuramos tu testimonio en inglés en 3 partes claras: ANTES (Before), ENCUENTRO (Then / When), y HOY (Since then / Now).",
      aiPrompt: "Act as Abigail helping me outline my short personal testimony in English in 3 clear parts: Before, Turning Point, and Now (A2-B1). Ask 6 gentle guiding questions and help it sound warm and authentic.",
      turns: [
        { q: "Hey Eli! Let's build your 2-minute testimony in English. First, how would you describe your life or faith growing up?", hint: "Usa 'Growing up…' o 'Before…'", model: "Growing up in Mexico, I always felt a deep responsibility for my family, especially as the oldest sister." },
        { q: "Was there a hard season that made you look closer to God?", hint: "Puedes compartir con calma lo que quieras en pasado.", model: "Yes—when my mom passed away in 2020, it was a very painful season, and I realized how much I needed God's strength." },
        { q: "How did God meet you during that time?", hint: "Usa 'Then… / Through that season, God…'", model: "Through that season, God showed me His comfort and faithfulness, and His Word became real and personal to me." },
        { q: "What changed in your life after that turning point?", hint: "Usa 'Since then, I've…'", model: "Since then, I've wanted to know Scripture deeply—that's why I studied a full year at a Bible institute." },
        { q: "And how does going to CCBC Jerusalem fit into your story now?", hint: "Usa 'Now, I'm…'", model: "Now, going to Jerusalem feels like the next step of faith to keep growing and serving others." },
        { q: "That flows so beautifully! Before → Turning Point → Now. How does it feel hearing your own story in English?", hint: "Responde desde el corazón.", model: "It feels really meaningful—putting my story into simple English makes it feel so real!" }
      ]
    },
    p2: {
      title: "Telling Your Story Simply",
      voice: "f",
      intro: "Escucha cómo los conectores narrativos (before, then, since then, now) le dan claridad a cualquier testimonio.",
      passage: "Sharing your testimony in English doesn't need to be long or complicated. The clearest stories follow three simple steps. First, share a little about life before—using 'Growing up…' or 'In the past…' Next, describe your turning point with 'Then one day…' or 'Through a hard season…' Finally, share how God is working today using 'Since then…' and 'Now…' Three minutes from the heart is always powerful.",
      questions: [
        { q: "How many simple steps make the clearest testimony?", opts: ["Two", "Three", "Ten"], ans: 1, why: "Dice: 'follow three simple steps'." },
        { q: "Which connectors introduce the present part of your story?", opts: ["Since then… and Now…", "Yesterday…", "Tomorrow…"], ans: 0, why: "Dice: 'using Since then… and Now…'." },
        { q: "Does a testimony need to be complicated?", opts: ["Yes", "No, three minutes from the heart is powerful", "Only for teachers"], ans: 1, why: "Dice: 'doesn't need to be long or complicated'." }
      ],
      shadowing: [
        { en: "Growing up, I always loved my family.", es: "Al crecer, siempre amé a mi familia." },
        { en: "Through a hard season, God showed me His faithfulness.", es: "En una etapa difícil, Dios me mostró Su fidelidad." },
        { en: "Since then, His Word has become personal to me.", es: "Desde entonces, Su Palabra se volvió personal para mí." },
        { en: "Now, I'm excited for this next step of faith.", es: "Ahora, estoy emocionada por este siguiente paso de fe." }
      ]
    },
    p3: {
      topic: "Conectores narrativos: before, then, since then, now",
      intro: "'Since then' (desde entonces) casi siempre va con Present Perfect ('Since then, I've grown so much').",
      appLink: { label: "Abrir Como nativo en mi app", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "'___ then, God has been so faithful to me.'", opts: ["Since", "For", "From"], ans: 0, tip: "'Since then' = Desde entonces." },
        { type: "fill", before: "Through that hard ", after: ", I learned to trust God. (etapa/temporada)", answers: ["season", "time"], tip: "En inglés cristiano se usa muchísimo 'season' para etapa de la vida." },
        { type: "order", es: "Ordena: 'Desde entonces, he crecido mucho en mi fe.'", words: ["Since", "then,", "I've", "grown", "so", "much", "in", "my", "faith."], answer: "Since then, I've grown so much in my faith.", tip: "Present Perfect con 'Since then'." },
        { type: "mc", q: "¿Qué significa 'turning point'?", opts: ["Punto de inflexión / momento clave de cambio", "Una curva en la calle", "Un punto final"], ans: 0, tip: "'Turning point' = momento clave que cambió el rumbo." }
      ],
      native: [
        { expr: "hard season", sounds: "jard si-zon", es: "etapa difícil", ex: "God carried me through a hard season." },
        { expr: "turning point", sounds: "ter-ning point", es: "momento clave de cambio", ex: "That year was a real turning point for me." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe el primer borrador de tu testimonio en inglés (8–10 líneas) con las 3 partes: Before / Turning Point / Since then & Now.",
      starters: ["I'd love to share a little bit of my story…", "Growing up in Mexico…", "Through a difficult season, God…", "Since then, I've… Now, coming to Jerusalem…"],
      checklist: [
        { label: "Al menos 70 palabras en 3 partes claras", minWords: 70 },
        { label: "Usa: Growing up, Then / Through, Since then, Now" },
        { label: "Léelo en voz alta y fíjate qué frases te salen más naturales" }
      ],
      example: "I'd love to share a little bit of my story. Growing up in Mexico as the oldest sister, I worked hard and always tried to be strong for my family. In 2020 we went through a very painful season when my mom passed away, and I realized I couldn't carry everything on my own. Through that season, God met me with deep comfort and showed me His faithfulness in Scripture. Since then, I've fallen in love with studying the Bible and just finished a one-year Bible institute. Now, coming to CCBC Jerusalem is my next step of faith to grow even closer to Him."
    }
  },

  37: {
    p1: {
      partner: "Rachel · Pulido de tu testimonio + preguntas",
      voice: "f",
      intro: "Hoy cuentas tu testimonio sin leer y respondes 4 preguntas cálidas de seguimiento de una amiga nueva.",
      aiPrompt: "Act as Rachel listening warmly to my short English testimony (A2-B1) and asking 4 natural follow-up questions across 6 turns. Help me polish irregular past verbs at the end.",
      turns: [
        { q: "Hey Eli! I'd love to hear your story whenever you're ready—how did your walk with God become personal?", hint: "Cuéntalo en 3–4 frases con calma, sin leer.", model: "Growing up in Mexico, I always loved my family, and after a hard season in 2020, God's Word became deeply personal and comforting to me." },
        { q: "Thank you for sharing that, Eli. What Bible verse encouraged you the most during that season?", hint: "Menciona un salmo o versículo que te fortaleció.", model: "Psalm 23 really encouraged me—it reminded me that even in dark valleys, God is right beside me." },
        { q: "How did your family react when you told them you were going to Israel?", hint: "Cuenta cómo reaccionaron tus hermanas y tu papá.", model: "They were so happy and supportive! Of course we'll miss each other, but they're proud of me." },
        { q: "What are you praying God does in your heart during this semester?", hint: "Usa 'I'm praying that…'", model: "I'm praying that God deepens my faith, gives me lasting friendships, and shows me how to serve Him next." },
        { q: "Do you feel more confident sharing your story in English now?", hint: "Responde honestamente.", model: "Yes! Practicing it twice made it flow so much more naturally." },
        { q: "You're going to bless so many people at CCBC with your story!", hint: "Agradece cálidamente.", model: "Thank you so much, Rachel—that means a lot to me!" }
      ]
    },
    p2: {
      title: "Speaking with Warmth and Pauses",
      voice: "f",
      intro: "Escucha cómo las pausas cortas hacen que tu historia suene más natural y emotiva.",
      passage: "When you share something personal in English, remember that slower is better. A short pause between sentences gives you time to breathe and helps your listener really absorb what you're saying. Don't worry if you forget an irregular past verb—just keep going! People connect with your sincerity, your smile, and your heart far more than with perfect grammar.",
      questions: [
        { q: "Why are short pauses helpful when sharing your story?", opts: ["They let you breathe and help listeners absorb it", "They make you forget", "They end the chat"], ans: 0, why: "Dice: 'gives you time to breathe and helps your listener really absorb'." },
        { q: "What should you do if you forget an irregular past verb?", opts: ["Stop completely", "Just keep going", "Start over from the beginning"], ans: 1, why: "Dice: 'just keep going!'." },
        { q: "What do people connect with most?", opts: ["Perfect grammar", "Your sincerity, smile, and heart", "Fast speed"], ans: 1, why: "Dice: 'your sincerity, your smile, and your heart'." }
      ],
      shadowing: [
        { en: "Thank you so much, that means a lot to me.", es: "Muchas gracias, eso significa mucho para mí." },
        { en: "God's Word became deeply personal to me.", es: "La Palabra de Dios se volvió muy personal para mí." },
        { en: "My family has been so supportive.", es: "Mi familia me ha apoyado muchísimo." },
        { en: "I'm praying God deepens my faith this semester.", es: "Oro para que Dios profundice mi fe este semestre." }
      ]
    },
    p3: {
      topic: "Verbos irregulares clave para contar tu historia",
      intro: "Repasa los 6 irregulares que más aparecen en testimonios: feel→felt, grow→grew, find→found, become→became, know→knew, give→gave.",
      appLink: { label: "Abrir Tabla de verbos en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "Pasado de 'become' (volverse/llegar a ser):", opts: ["becomed", "became", "become"], ans: 1, tip: "Become → became → become." },
        { type: "fill", before: "I ", after: " up in Mexico with my sisters. (pasado de grow)", answers: ["grew"], tip: "Grow → grew → grown." },
        { type: "mc", q: "'God ___ me peace when I needed it most.' (give)", opts: ["gived", "gave", "given"], ans: 1, tip: "Give → gave → given." },
        { type: "order", es: "Ordena: 'Encontré verdadera paz en Su Palabra.'", words: ["I", "found", "true", "peace", "in", "His", "Word."], answer: "I found true peace in His Word.", tip: "Find → found." }
      ],
      native: [
        { expr: "That means a lot to me", sounds: "dat mins a lot tu mi", es: "Eso significa mucho para mí", ex: "Thanks for praying—that means a lot to me." },
        { expr: "flow naturally", sounds: "flou na-chu-ra-li", es: "fluir con naturalidad", ex: "My story is starting to flow naturally." }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz de 2 minutos contando tu testimonio completo en inglés SIN leer (puedes tener solo 4 palabras guía: Growing up / Turning point / Since then / Now).",
      starters: ["Growing up…", "A turning point for me was…", "Since then, God has…", "Now, I'm praying that…"],
      checklist: [
        { label: "Habla con pausas tranquilas y voz cálida" },
        { label: "Usa al menos 3 irregulares bien (grew, felt, became, found, gave)" },
        { label: "Escucha tu grabación y siéntete orgullosa" }
      ],
      example: "Growing up in Mexico, I always loved my family and worked very hard. A turning point for me was a painful season in 2020 when I felt how deeply I needed God. Through His Word, I found real comfort, and my faith became truly personal. Since then, God gave me the desire to study Scripture, and I graduated from a Bible institute. Now, I'm praying that this semester in Jerusalem deepens my walk with Him!"
    }
  },

  38: {
    p1: {
      partner: "Daniel · Cultura mexicana y tu profesión",
      voice: "m",
      intro: "En CCBC todos te van a preguntar por México y a qué te dedicas. Practica hablar con orgullo de tu trabajo (contadora y abogada) y de México.",
      aiPrompt: "Act as Daniel, an international student curious about Mexico and my career as a public accountant and tax lawyer (A2-B1). Ask 6 engaging questions one by one.",
      turns: [
        { q: "Hey Eli! Tell me about your career back in Mexico—what do you do?", hint: "Lawyer, public accountant, tax specialist, partner of a firm.", model: "I'm a lawyer, a public accountant, and a tax specialist—I'm actually a partner at our legal-tax firm in Mexico!" },
        { q: "Whoa, that's impressive! What kind of clients do you usually help?", hint: "Empresas internacionales, trámites fiscales y corporativos.", model: "We help companies—especially international ones—with taxes, corporate law, and legal compliance in Mexico." },
        { q: "That sounds like a big responsibility! What do you love most about Mexican culture?", hint: "La calidez familiar, la comida, el humor.", model: "I love how warm and family-oriented Mexican culture is—people welcome you with open arms and amazing food!" },
        { q: "What's one Mexican tradition or dish you'd love to share with us?", hint: "Tacos, pozole, Día de Muertos, pan dulce…", model: "Definitely authentic tacos al pastor and cozy family dinners where everyone talks for hours!" },
        { q: "Is Mexican Spanish very different from Spain's Spanish?", hint: "Explica brevemente con una sonrisa.", model: "A little! We have our own fun expressions and warm tone—and we say 'mande' to be polite!" },
        { q: "I'd love to visit Mexico someday! What city would you recommend first?", hint: "Recomienda tu lugar favorito.", model: "You have to visit Mexico City for its history, museums, and cafes—and then a beach like Oaxaca or Riviera Maya!" }
      ]
    },
    p2: {
      title: "Sharing Your Culture Abroad",
      voice: "m",
      intro: "Escucha cómo explicar tu profesión y tu cultura a amigos de otros países.",
      passage: "At an international Bible college, students come from the United States, Europe, Asia, and Latin America. Everyone loves learning about each other's home countries! Being able to explain your profession—like saying 'I'm a tax specialist and public accountant'—and describing your culture with warmth makes conversations effortless. Sharing a favorite meal, a funny expression, or a family tradition instantly creates connection.",
      questions: [
        { q: "Where do students at an international Bible college come from?", opts: ["Only one city", "Many regions like the US, Europe, Asia, and Latin America", "Only Europe"], ans: 1, why: "Dice: 'the United States, Europe, Asia, and Latin America'." },
        { q: "What instantly creates connection with new friends?", opts: ["Sharing a meal, expression, or family tradition", "Talking only about weather", "Staying quiet"], ans: 0, why: "Dice: 'Sharing a favorite meal, a funny expression, or a family tradition'." },
        { q: "How should you describe your profession?", opts: ["With warmth and clarity", "Using legal jargon only", "In Spanish"], ans: 0, why: "Dice: 'with warmth makes conversations effortless'." }
      ],
      shadowing: [
        { en: "I'm a public accountant and tax lawyer.", es: "Soy contadora pública y abogada fiscalista." },
        { en: "Mexican culture is warm and family-oriented.", es: "La cultura mexicana es cálida y muy familiar." },
        { en: "People welcome you with open arms.", es: "La gente te recibe con los brazos abiertos." },
        { en: "You definitely have to visit Mexico someday!", es: "¡Definitivamente tienes que visitar México algún día!" }
      ]
    },
    p3: {
      topic: "Hablar de profesiones (a / an) y cultura",
      intro: "En inglés las profesiones SIEMPRE llevan artículo 'a' o 'an': 'I'm A lawyer and AN accountant' (NO 'I'm lawyer').",
      appLink: { label: "Abrir Como nativo en mi app", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "Elige la oración CORRECTA:", opts: ["I am accountant.", "I am an accountant.", "I am a accountant."], ans: 1, tip: "Profesión que empieza con sonido vocal → 'an accountant'." },
        { type: "fill", before: "I am ", after: " partner at a legal-tax consulting firm.", answers: ["a"], tip: "'Partner' empieza con consonante → 'a partner'." },
        { type: "order", es: "Ordena: 'Ayudamos a empresas extranjeras con sus impuestos.'", words: ["We", "help", "foreign", "companies", "with", "their", "taxes."], answer: "We help foreign companies with their taxes.", tip: "Clara y profesional." },
        { type: "mc", q: "¿Qué significa 'family-oriented'?", opts: ["Muy enfocado en la familia", "Sin familia", "Solo para niños"], ans: 0, tip: "Adjetivo compuesto súper útil para describir México." }
      ],
      native: [
        { expr: "with open arms", sounds: "uiz ou-pen arms", es: "con los brazos abiertos", ex: "Mexico welcomes visitors with open arms." },
        { expr: "That's impressive!", sounds: "dats im-pre-siv", es: "¡Qué impresionante!", ex: "A lawyer and an accountant? That's impressive!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe 7–8 líneas en inglés presentándole México y tu profesión a una amiga internacional en CCBC (qué haces en tu firma, cómo es México y qué lugar le recomendarías visitar).",
      starters: ["Back home in Mexico, I'm a…", "At our firm, we help…", "What I love most about Mexico is…", "If you ever visit, you should…"],
      checklist: [
        { label: "Al menos 55 palabras", minWords: 55 },
        { label: "Usa 'a / an' correctamente con profesiones" },
        { label: "Léelo en voz alta con orgullo" }
      ],
      example: "Back home in Mexico, I'm a lawyer, a public accountant, and a partner at a tax-legal consulting firm. We help international companies handle their taxes, corporate structure, and legal procedures in Mexico. What I love most about Mexican culture is how warm, joyful, and family-oriented people are—and of course, our amazing food! If you ever visit Mexico, you should explore Mexico City's cafes and history, and enjoy authentic tacos with locals."
    }
  },

  39: {
    p1: {
      partner: "Sarah · Grupo de discusión bíblica",
      voice: "f",
      intro: "Practica opinar, coincidir y matizar con respeto en grupos de estudio usando 'I see what you mean', 'In my view', 'I agree, and…'.",
      aiPrompt: "Act as Sarah in a lively, respectful Bible study discussion group (A2-B1). Share 6 short opinions/questions about faith and daily life so I practice agreeing, politely adding another perspective, and saying 'I see what you mean'.",
      turns: [
        { q: "In our study group today: do you think it's harder to trust God in good times or in difficult times?", hint: "Usa 'In my view…' o 'I think…'", model: "In my view, both can be challenging—in hard times we feel afraid, but in good times it's easy to forget how much we need Him." },
        { q: "Ooh, that's a really good point! I used to think only hard times tested our faith, so I see what you mean.", hint: "Agrega otra idea con 'That's true, and I also think…'", model: "That's true, and I also think hard times actually make our faith roots grow deeper." },
        { q: "Someone in class said studying alone is better than studying in a group. Do you agree?", hint: "Matiza con respeto ('I see their point, however…').", model: "I see their point—studying alone helps you focus—however, in a group you hear insights you would never notice by yourself." },
        { q: "How do you stay disciplined with daily Bible reading when life gets super busy?", hint: "Comparte tu estrategia práctica.", model: "From my experience, keeping it simple and doing it first thing in the morning with coffee works best." },
        { q: "What do you think makes a great discussion group?", hint: "Escuchar, respeto, honestidad.", model: "To me, a great group is one where everyone listens with respect and feels safe asking honest questions." },
        { q: "I totally agree with you! Thanks for sharing your perspective, Eli.", hint: "Cierra amablemente.", model: "Thank you, Sarah! I always love hearing your thoughts too." }
      ]
    },
    p2: {
      title: "Sharing Opinions Gracefully",
      voice: "f",
      intro: "Escucha cómo coincidir y expresar un punto de vista distinto con tacto en inglés.",
      passage: "Great group discussions happen when people share honestly and listen with grace. To agree warmly, say 'I totally agree' or 'That's such a good point.' When you want to offer a slightly different perspective without sounding harsh, start with 'I see what you mean, and at the same time…' or 'From my perspective…' Those gentle bridges keep every conversation respectful and deep.",
      questions: [
        { q: "What is a warm way to agree with someone?", opts: ["That's such a good point.", "Whatever.", "Next topic."], ans: 0, why: "Dice: 'say I totally agree or That's such a good point'." },
        { q: "How can you offer a different perspective gently?", opts: ["You are wrong!", "I see what you mean, and at the same time…", "No way."], ans: 1, why: "Dice: 'I see what you mean, and at the same time…'." },
        { q: "What do those gentle bridges do?", opts: ["Keep every conversation respectful and deep", "Make discussions shorter", "End the class"], ans: 0, why: "Dice: 'keep every conversation respectful and deep'." }
      ],
      shadowing: [
        { en: "That's such a good point!", es: "¡Ese es un muy buen punto!" },
        { en: "I see what you mean, and at the same time…", es: "Entiendo lo que dices, y al mismo tiempo…" },
        { en: "From my perspective, both are important.", es: "Desde mi perspectiva, ambos son importantes." },
        { en: "I always love hearing your thoughts.", es: "Siempre me encanta escuchar tus ideas." }
      ]
    },
    p3: {
      topic: "Expresiones de opinión y acuerdo",
      intro: "Ojo con el error clásico: en inglés se dice 'I agree' (NO 'I am agree'). Y 'In my opinion' / 'From my perspective' / 'I see what you mean'.",
      appLink: { label: "Abrir Gramática 5A en mi app", href: "./#gram" },
      drills: [
        { type: "mc", q: "Elige la forma CORRECTA para decir 'Estoy de acuerdo':", opts: ["I am agree.", "I agree.", "I agreeing."], ans: 1, tip: "'Agree' es un verbo normal, nunca lleva 'am'." },
        { type: "fill", before: "I ", after: " what you mean, and I'd also add one thing.", answers: ["see", "understand"], tip: "'I see what you mean' = entiendo a qué te refieres." },
        { type: "order", es: "Ordena: 'Desde mi experiencia, lo simple funciona mejor.'", words: ["From", "my", "experience,", "keeping", "it", "simple", "works", "best."], answer: "From my experience, keeping it simple works best.", tip: "Muy elegante y natural." },
        { type: "mc", q: "¿Cuál suena más diplomática para matizar?", opts: ["You're wrong.", "I see your point, however…", "Not true."], ans: 1, tip: "'I see your point, however…' muestra respeto antes de dar tu visión." }
      ],
      native: [
        { expr: "I see what you mean", sounds: "ai si uat yu min", es: "Entiendo lo que dices", ex: "I see what you mean about morning habits." },
        { expr: "Good point!", sounds: "gud point", es: "¡Buen punto!", ex: "Oh, good point—I hadn't thought of that!" }
      ]
    },
    p4: {
      mode: "voice",
      prompt: "Graba una nota de voz de 1–2 min (o escribe) dando tu opinión sobre este tema: 'Is it better to study the Bible alone or in a group?' usando I agree, I see what you mean y From my perspective.",
      starters: ["From my perspective…", "I see why people say…", "However, I also think…", "In my experience…"],
      checklist: [
        { label: "Usa 'I agree' (sin 'am') y 'I see what you mean'" },
        { label: "Presenta dos lados del tema y tu conclusión" },
        { label: "Habla con tono reflexivo y natural" }
      ],
      example: "From my perspective, we really need both! I see why people love studying the Bible alone—it gives you quiet space to pray, take notes, and listen closely to God. However, studying in a group at Bible college brings fresh perspectives and encourages you when you feel tired. In my experience, personal morning study plus weekly group discussion works best!"
    }
  },

  40: {
    p1: {
      partner: "Hannah · Plática profunda de café",
      voice: "f",
      intro: "Llevas semanas en Jerusalén y vas por un café largo con Hannah: hablan de sueños, familia, retos y qué extrañan de casa.",
      aiPrompt: "Act as Hannah having a deep, warm coffee chat with me in Jerusalem about dreams, missing home, family, and personal growth (A2-B1) across 6 turns.",
      turns: [
        { q: "I'm so glad we finally had time for a long coffee chat! What do you miss most about home right now?", hint: "Menciona a tus hermanas, tu papá o la comida.", model: "Honestly, I miss my sisters and my dad the most—and maybe authentic Mexican food too!" },
        { q: "Aww, I totally get that! How do you stay close to them while being far away?", hint: "Videollamadas, mensajes de voz, fotos.", model: "We send voice notes every day and do a long video call every Sunday." },
        { q: "What's been your favorite surprise about living in Jerusalem so far?", hint: "Las amistades, los atardeceres, caminar por la ciudad.", model: "My favorite surprise has been how quickly strangers from different countries become like real sisters!" },
        { q: "What's one big dream you have for the next two or three years?", hint: "Tu departamento, tu firma, seguir creciendo en fe.", model: "I'm finishing my own apartment back home, growing my consulting firm, and I want to keep serving in my church." },
        { q: "That's so inspiring, Eli! When you feel homesick, what cheers you up?", hint: "Un café rico, caminar, orar, platicar con amigas.", model: "Going for a sunny walk, grabbing an iced latte, and talking with a friend like this always cheers me up!" },
        { q: "Anytime you need a coffee walk, just text me! I'm so thankful we met.", hint: "Cierra con cariño.", model: "Me too, Hannah! I'm so grateful for our friendship." }
      ]
    },
    p2: {
      title: "Building Deep Friendships Abroad",
      voice: "f",
      intro: "Escucha cómo las conversaciones cotidianas se convierten en amistades para toda la vida.",
      passage: "One of the greatest gifts of studying abroad is making lifelong friends from around the world. Deep friendships don't require huge speeches—they grow over simple coffee walks, honest conversations about missing home, and asking thoughtful questions. When you show genuine curiosity about someone's story, language barriers fade away quickly, and you realize how much you share in common.",
      questions: [
        { q: "How do deep friendships abroad usually grow?", opts: ["Over coffee walks and honest conversations", "Only through exams", "By never asking questions"], ans: 0, why: "Dice: 'over simple coffee walks, honest conversations…'." },
        { q: "What happens when you show genuine curiosity about someone's story?", opts: ["Language barriers fade away quickly", "Conversations stop", "People get shy"], ans: 0, why: "Dice: 'language barriers fade away quickly'." },
        { q: "What do you realize?", opts: ["How much you share in common", "That travel is boring", "That coffee is cold"], ans: 0, why: "Dice: 'how much you share in common'." }
      ],
      shadowing: [
        { en: "I totally get what you're saying.", es: "Entiendo totalmente lo que dices." },
        { en: "That always cheers me up!", es: "¡Eso siempre me levanta el ánimo!" },
        { en: "We have so much in common.", es: "Tenemos muchísimo en común." },
        { en: "I'm so grateful for our friendship.", es: "Estoy muy agradecida por nuestra amistad." }
      ]
    },
    p3: {
      topic: "Phrasal verbs de amistad y emociones",
      intro: "Usa phrasal verbs naturales: 'cheer up' (animar), 'stay in touch' (mantener contacto), 'get along' (llevarse bien), 'catch up' (ponerse al día).",
      appLink: { label: "Abrir Como nativo: todos los grupos", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "¿Qué significa 'Let's catch up over coffee'?", opts: ["Pongámonos al día tomando un café", "Atrapa el café", "Corramos rápido"], ans: 0, tip: "'Catch up' = ponerse al día con alguien." },
        { type: "fill", before: "Talking with a good friend always ", after: " me up! (anima)", answers: ["cheers"], tip: "'Cheer someone up' = levantar el ánimo." },
        { type: "mc", q: "'My roommate and I ___ really well!' (nos llevamos)", opts: ["get along", "get off", "get up"], ans: 0, tip: "'Get along' = llevarse bien." },
        { type: "order", es: "Ordena: 'Vamos a mantenernos en contacto para siempre.'", words: ["Let's", "stay", "in", "touch", "forever."], answer: "Let's stay in touch forever.", tip: "'Stay in touch' = mantenerse en contacto." }
      ],
      native: [
        { expr: "catch up", sounds: "cach op", es: "ponerse al día", ex: "Let's catch up over iced lattes!" },
        { expr: "homesick", sounds: "joum-sik", es: "nostalgia de casa", ex: "I felt a little homesick on Sunday." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe 8 preguntas lindas y profundas en inglés para conocer de verdad a tus nuevas amigas en CCBC Jerusalem (familia, sueños, fe, música, cultura).",
      starters: ["What do you miss most about…?", "What's a big dream you have for…?", "How did you first…?", "What always cheers you up when…?"],
      checklist: [
        { label: "8 preguntas completas (mínimo 50 palabras)", minWords: 50 },
        { label: "Usa al menos 2 phrasal verbs (cheer up, get along, catch up, grow up)" },
        { label: "Léelas en voz alta con tono cálido" }
      ],
      example: "1. Where did you grow up, and what do you love most about your hometown? 2. What do you miss most about home when you travel? 3. What's a big dream you have for the next five years? 4. What Bible book has impacted your life the most? 5. What kind of music always cheers you up? 6. Who in your family are you closest to? 7. What surprised you the most about Jerusalem? 8. Can we catch up over coffee every Friday?"
    }
  },

  41: {
    p1: {
      partner: "Profesor Luke · Resumir una enseñanza completa",
      voice: "m",
      intro: "Entrenamiento de resistencia auditiva: escucha una enseñanza un poco más larga (sin traducir en tu cabeza) y cuéntale a Luke la idea central y tu aplicación.",
      aiPrompt: "Act as Professor Luke asking me to summarize a longer Bible teaching I listened to in English (A2-B1) and discuss one practical application across 6 turns.",
      turns: [
        { q: "Hey Eli! You just listened to a longer teaching in English without stopping every sentence. How did it feel?", hint: "Cuenta cómo te fue siguiendo el hilo general.", model: "It felt awesome! Even when I didn't know every single word, I understood the whole message." },
        { q: "That's the key to real fluency! What was the main topic of the teaching?", hint: "Resume el tema en 1–2 frases.", model: "The main topic was walking by faith instead of fear, based on the disciples crossing the sea with Jesus." },
        { q: "What illustration or story from the teaching stood out to you?", hint: "Usa 'What stood out to me was…'", model: "What stood out to me was that Jesus was right there in the boat with them during the storm." },
        { q: "Were there any new words you understood just from the context?", hint: "Menciona 1–2 palabras (storm, anchor, steady, peace).", model: "Yes—I understood 'steady' and 'anchor' from the context, meaning staying calm and grounded." },
        { q: "What is one practical way you're going to apply that message this week?", hint: "Aplícalo a tu preparación rumbo a Israel.", model: "Whenever I feel overwhelmed before my flight, I'll pause, pray, and remember Jesus is in the boat with me." },
        { q: "You summarized that like a B1+ student! Keep trusting your ear.", hint: "Agradece sonriendo.", model: "Thank you, Professor! My ear is definitely getting stronger!" }
      ]
    },
    p2: {
      title: "Peace in the Middle of the Storm",
      voice: "m",
      intro: "Escucha este pasaje más largo (estilo sermón corto de Calvary Chapel) de corrido a velocidad normal primero, y luego responde.",
      passage: "In Mark chapter four, the disciples are crossing the Sea of Galilee when a fierce storm suddenly hits their boat. The waves crash over the sides, and even experienced fishermen start to panic. Meanwhile, Jesus is sleeping peacefully in the back of the boat. When they wake Him up, Jesus calms the wind with just three words: 'Peace, be still.' Notice two things: first, following Jesus does not mean we never face storms; second, a storm can never sink a boat when Jesus is inside. Whatever uncertain waves you face this year, His presence is your steady anchor.",
      questions: [
        { q: "Where were the disciples crossing when the storm hit?", opts: ["The Red Sea", "The Sea of Galilee", "The Jordan River"], ans: 1, why: "Dice: 'crossing the Sea of Galilee'." },
        { q: "What three words did Jesus speak to the wind?", opts: ["Peace, be still", "Wait for morning", "Row faster"], ans: 0, why: "Dice: 'Peace, be still'." },
        { q: "What are the two main lessons of the teaching?", opts: ["Storms happen, and Jesus' presence keeps us anchored", "Never ride boats", "Fishermen never panic"], ans: 0, why: "Resume los dos puntos centrales del pasaje." }
      ],
      shadowing: [
        { en: "Following Jesus doesn't mean we never face storms.", es: "Seguir a Jesús no significa que nunca enfrentemos tormentas." },
        { en: "Jesus calms the wind with just three words.", es: "Jesús calma el viento con solo tres palabras." },
        { en: "His presence is your steady anchor.", es: "Su presencia es tu ancla firme." },
        { en: "I understood the whole message from context.", es: "Entendí todo el mensaje por contexto." }
      ]
    },
    p3: {
      topic: "Entender por contexto + 'meanwhile / whatever'",
      intro: "'Meanwhile' = mientras tanto. 'Whatever' = lo que sea que ('Whatever waves you face…').",
      appLink: { label: "Abrir Como nativo en mi app", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "¿Qué significa 'meanwhile' en una historia?", opts: ["Mientras tanto", "Por lo tanto", "Finalmente"], ans: 0, tip: "'Meanwhile' conecta dos cosas que ocurren al mismo tiempo." },
        { type: "fill", before: "", after: " happens this year, I know God is with me. (Lo que sea que)", answers: ["Whatever", "whatever"], tip: "'Whatever happens' = Pase lo que pase." },
        { type: "mc", q: "Si no entiendes 1 palabra en un sermón de 20 min, ¿qué debes hacer?", opts: ["Seguir escuchando y deducir por contexto", "Traducir todo al español", "Dejar de escuchar"], ans: 0, tip: "El cerebro B1 entiende la idea global sin atascarse en 1 palabra." },
        { type: "order", es: "Ordena: 'Su presencia es nuestro ancla firme.'", words: ["His", "presence", "is", "our", "steady", "anchor."], answer: "His presence is our steady anchor.", tip: "Frase hermosa para recordar." }
      ],
      native: [
        { expr: "Whatever happens", sounds: "uat-e-ver ja-pens", es: "Pase lo que pase", ex: "Whatever happens, stay calm and pray." },
        { expr: "from context", sounds: "from con-tekst", es: "por contexto", ex: "I guessed the meaning from context." }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Escribe un resumen limpio (6–8 líneas en inglés) del pasaje de Marcos 4 ('Peace in the Middle of the Storm') con los 2 puntos principales y 1 aplicación personal.",
      starters: ["In Mark chapter four…", "While the disciples panicked, meanwhile…", "The two main lessons are…", "My personal application is…"],
      checklist: [
        { label: "Al menos 60 palabras", minWords: 60 },
        { label: "Usa 'meanwhile' y 'whatever'" },
        { label: "Léelo en voz alta sin traducir" }
      ],
      example: "In Mark chapter four, the disciples are crossing the Sea of Galilee when a sudden storm hits their boat. The fishermen panic, while meanwhile Jesus is sleeping peacefully in the back. When they wake Him, He calms the waves with three simple words: 'Peace, be still.' The two main lessons are that following Jesus doesn't remove every storm, and His presence is our steady anchor. Whatever challenges come during my move to Israel, I'll remember He is in the boat with me."
    }
  },

  42: {
    p1: {
      partner: "Hannah · Check-in Fase 3 (Plática profunda)",
      voice: "f",
      intro: "¡Fin de Fase 3 (6 semanas completas)! Solo falta la Semana 7 de inmersión total. Plática profunda mezclando testimonio, clases y amistad.",
      aiPrompt: "Act as Hannah doing a 6-turn Phase 3 graduation chat with me in English (B1) blending Bible study insights, my testimony, cultural exchange, and readiness for Week 7 total immersion.",
      turns: [
        { q: "Six full weeks, Eli! Only twelve days left until Jerusalem! How has your English changed since Week 1?", hint: "Usa Present Perfect + contraste real.", model: "Honestly, it feels like night and day! I've gone from translating every sentence to actually holding real conversations." },
        { q: "What was your favorite practice during Phase 3?", hint: "Testimonio, clases bíblicas, oración o pláticas de café.", model: "My favorite was putting my testimony into English and practicing how to ask questions in Bible class." },
        { q: "Could you share one Bible verse that you're carrying in your heart for this trip?", hint: "Cita el versículo en inglés y di por qué.", model: "Joshua chapter one, verse nine—it reminds me to be strong and courageous because God goes with me to Israel." },
        { q: "What's one thing you still want to sharpen during Week 7's total immersion?", hint: "Velocidad, fluidez sin pausar, migración…", model: "I want to sharpen my thinking directly in English all day and polish my Ben Gurion immigration answers one more time." },
        { q: "Are you ready for twelve days of total immersion before takeoff?", hint: "Responde con toda la actitud.", model: "I'm more than ready! Let's finish these last twelve days strong!" },
        { q: "I'm cheering you on—see you in Week 7!", hint: "Despídete sonriendo.", model: "Thank you, Hannah! Let's do this!" }
      ]
    },
    p2: {
      title: "Entering the Final Stretch",
      voice: "f",
      intro: "Escucha este mensaje de cierre de Fase 3 rumbo a la recta final de inmersión.",
      passage: "You've reached Day forty-two—six whole weeks of consistent effort! By now you've built your grammar foundation, rehearsed every step of traveling to Israel, learned essential Bible class vocabulary, and practiced sharing your own testimony in English. Only Phase Four remains: twelve days of total immersion. Think of this final stretch as warming up your English brain so that when you step off the plane in Tel Aviv, English already feels natural.",
      questions: [
        { q: "How many days remain in Phase Four?", opts: ["Five days", "Twelve days", "Thirty days"], ans: 1, why: "Dice: 'twelve days of total immersion'." },
        { q: "How should you think of this final stretch?", opts: ["As warming up your English brain", "As starting from zero", "As memorizing a dictionary"], ans: 0, why: "Dice: 'warming up your English brain'." },
        { q: "What is the goal when you step off the plane in Tel Aviv?", opts: ["That English already feels natural", "To never speak", "To read a textbook"], ans: 0, why: "Dice: 'English already feels natural'." }
      ],
      shadowing: [
        { en: "It feels like night and day!", es: "¡La diferencia es del cielo a la tierra!" },
        { en: "Let's finish these last twelve days strong!", es: "¡Terminemos fuertes estos últimos doce días!" },
        { en: "I'm warming up my English brain.", es: "Estoy calentando mi cerebro en inglés." },
        { en: "When I land in Tel Aviv, English will feel natural.", es: "Cuando aterrice en Tel Aviv, el inglés se sentirá natural." }
      ]
    },
    p3: {
      topic: "Repaso general Fase 3",
      intro: "Último chequeo antes de los 12 días finales de inmersión total.",
      appLink: { label: "Abrir Quiz de Como nativo", href: "./#expresiones" },
      drills: [
        { type: "mc", q: "'I ___ with you—that verse is so encouraging!'", opts: ["am agree", "agree", "agreed am"], ans: 1, tip: "Nunca pongas 'am' antes de 'agree'." },
        { type: "mc", q: "'Since then, my faith ___ so much.'", opts: ["has grown", "grew have", "is grow"], ans: 0, tip: "'Since then' → Present Perfect (has grown)." },
        { type: "fill", before: "Let's ", after: " up over coffee after class! (ponernos al día)", answers: ["catch"], tip: "'Catch up' = ponerse al día." },
        { type: "order", es: "Ordena: 'La maestra nos dijo que no tengamos miedo.'", words: ["The", "teacher", "told", "us", "not", "to", "be", "afraid."], answer: "The teacher told us not to be afraid.", tip: "Indirect speech negativo: told us NOT to…" }
      ],
      native: [
        { expr: "night and day", sounds: "nait and dei", es: "como el día y la noche (gran cambio)", ex: "My listening is night and day compared to December!" },
        { expr: "final stretch", sounds: "fai-nal strech", es: "la recta final", ex: "We're in the final stretch before Israel!" }
      ]
    },
    p4: {
      mode: "write",
      prompt: "Carta corta de celebración (6–8 líneas en inglés): celebra tus 6 semanas cumplidas, nombra 3 cosas que ya haces en inglés sin miedo y tu compromiso para los últimos 12 días.",
      starters: ["I can't believe I just finished six weeks…", "Three things I can do now without fear are…", "During the final stretch, I'm going to…"],
      checklist: [
        { label: "Al menos 60 palabras", minWords: 60 },
        { label: "Usa 'night and day' o 'final stretch'" },
        { label: "Léela en voz alta con una sonrisa" }
      ],
      example: "I can't believe I just finished six full weeks of my Israel English plan! The difference in my confidence feels like night and day. Three things I can do now without fear are: answering immigration questions clearly, sharing my testimony from the heart, and asking questions in Bible class. During the final stretch of twelve days, I'm going to switch my mind into English all day and finish strong!"
    }
  }
});
