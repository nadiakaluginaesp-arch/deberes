window.HW = {
  level: "A2",
  title: "Deberes de vacaciones",
  subtitle: "Nivel A2",
  intro: "¡Felices vacaciones! Aquí tienes tus deberes de vacaciones: lectura, audio, gramática y un texto para escribir. Haz las tareas, pulsa «Comprobar» y mira tus resultados.",
  intro_ru: "Хороших каникул! Выполняйте задания и проверяйте себя кнопкой «Comprobar».",
  slides: [
    /* ---------- 1. DELE A2 · Comprensión de lectura · Tarea 1 ---------- */
    {
      title: "Comprensión de lectura · Tarea 1",
      kind: "reading",
      instructions: "Lee el correo electrónico de Eva a su amiga Clara. Después contesta a las preguntas (de la 1 a la 5). Elige la opción correcta (a, b o c).",
      instructions_ru: "Прочитайте письмо и выберите правильный ответ.",
      blocks: [
        { type: "text", html:
          "<p>Hola, Clara:</p>" +
          "<p>¿Qué tal? Te escribo para darte las gracias por la cena del jueves en tu casa, estuvo muy bien. Estoy pensando en hacer yo otra y quiero invitarte. Ya sé que el viernes no puedes porque es la fiesta de fin de curso de tu hijo. ¿El sábado te parece buen día?</p>" +
          "<p>Cuando salí de tu casa, ya no llovía y, por eso, no cogí mi paraguas. ¿Puedes llevarlo a la oficina y dejarlo encima de mi mesa? Es negro y azul. ¿Lo has visto? Recuerdo que lo puse en la terraza porque estaba muy húmedo, y luego lo metí en el armario de la entrada.</p>" +
          "<p>Pero no te escribo solo por eso. La próxima semana es el cumpleaños de Gustavo y quiero hacerle un regalo. ¿Te gustaría venir conmigo a comprarlo? Mañana puedo ir al centro comercial después del trabajo. Además, si tengo tiempo, quiero devolver una camisa que me compré allí el otro día.</p>" +
          "<p>¿Qué crees que podía regalarle? Como le gusta montar en bici, correr y nadar, le podemos comprar algo de ropa para hacer deporte. O unas gafas de sol como las mías, que a él le encantan y siempre me pregunta si puedo dejárselas.</p>" +
          "<p>Ah, tenemos que quedar para tomar algo y así hablamos de tus vacaciones en Galicia. Me apetece mucho ir a esa región de España y quiero saberlo todo: lugares para visitar, restaurantes para comer… Bueno, a ver si tienes tiempo algún día de esta semana por la tarde.</p>" +
          "<p>Espero tu respuesta.</p>" +
          "<p>Muchos besos,<br>Eva</p>"
        },
        { type: "choice", id: "cl1", items: [
          { q: "1. A Eva le gustaría cenar con Clara…",
            options: ["el jueves.", "el viernes.", "el sábado."], answer: 2 },
          { q: "2. Eva le dice a Clara que su paraguas está…",
            options: ["en la terraza.", "dentro de un armario.", "encima de la mesa."], answer: 1 },
          { q: "3. Eva dice que Gustavo va a…",
            options: ["ir de compras con ella.", "cumplir años pronto.", "cambiar un regalo."], answer: 1 },
          { q: "4. Eva le dice a Clara que Gustavo…",
            options: ["practica varios deportes.", "lleva siempre ropa deportiva.", "quiere comprarse unas gafas."], answer: 0 },
          { q: "5. El texto dice que Eva quiere…",
            options: ["hablar de lo que hizo en Galicia.", "pasar las vacaciones con Clara.", "salir con su amiga esta semana."], answer: 2 }
        ] }
      ]
    },

    /* ---------- 2. DELE A2 · Comprensión auditiva · Tarea 1 ---------- */
    {
      title: "Comprensión auditiva · Tarea 1",
      kind: "listening",
      instructions: "Vas a escuchar seis conversaciones. Escucharás cada conversación dos veces. Después contesta a las preguntas (de la 1 a la 6). Elige la imagen correcta (A, B o C).",
      instructions_ru: "Слушайте диалоги и выбирайте правильную картинку.",
      blocks: [
        { type: "audio", src: "media/escucha-t1.m4a", note: "Escucha el audio completo: primero el ejemplo y después las seis conversaciones (cada una dos veces)." },
        { type: "text", html: "<p><b>Ejemplo · 0.</b> ¿Qué hay en las habitaciones del hotel?</p>" },
        { type: "image", src: "media/escucha-t1-0.jpg", alt: "Ejemplo: A cepillo de dientes, B pasta de dientes, C champú", caption: "La opción correcta es la letra C. En las habitaciones del hotel hay champú." },

        { type: "text", html: "<p><b>Conversación uno</b></p>" },
        { type: "choice", id: "ca1", items: [
          { q: "1. ¿Cuándo es el próximo curso de cocina?", options: ["A) <img src=\"media/escucha-t1-1a.jpg\" alt=\"calendario de marzo\">", "B) <img src=\"media/escucha-t1-1b.jpg\" alt=\"calendario de mayo\">", "C) <img src=\"media/escucha-t1-1c.jpg\" alt=\"calendario de junio\">"], answer: 2 }
        ] },

        { type: "text", html: "<p><b>Conversación dos</b></p>" },
        { type: "choice", id: "ca2", items: [
          { q: "2. ¿Qué va a tomar la mujer?", options: ["A) <img src=\"media/escucha-t1-2a.jpg\" alt=\"sopa\">", "B) <img src=\"media/escucha-t1-2b.jpg\" alt=\"pescado\">", "C) <img src=\"media/escucha-t1-2c.jpg\" alt=\"pasta\">"], answer: 1 }
        ] },

        { type: "text", html: "<p><b>Conversación tres</b></p>" },
        { type: "choice", id: "ca3", items: [
          { q: "3. ¿Dónde ha ido hoy el hombre?", options: ["A) <img src=\"media/escucha-t1-3a.jpg\" alt=\"banco\">", "B) <img src=\"media/escucha-t1-3b.jpg\" alt=\"Correos\">", "C) <img src=\"media/escucha-t1-3c.jpg\" alt=\"supermercado\">"], answer: 0 }
        ] },

        { type: "text", html: "<p><b>Conversación cuatro</b></p>" },
        { type: "choice", id: "ca4", items: [
          { q: "4. ¿Cómo era antes Susana?", options: ["A) <img src=\"media/escucha-t1-4a.jpg\" alt=\"mujer rubia con el pelo largo\">", "B) <img src=\"media/escucha-t1-4b.jpg\" alt=\"mujer con gafas\">", "C) <img src=\"media/escucha-t1-4c.jpg\" alt=\"mujer con el pelo rizado\">"], answer: 2 }
        ] },

        { type: "text", html: "<p><b>Conversación cinco</b></p>" },
        { type: "choice", id: "ca5", items: [
          { q: "5. ¿Qué va a hacer la mujer este fin de semana?", options: ["A) <img src=\"media/escucha-t1-5a.jpg\" alt=\"comida con amigos\">", "B) <img src=\"media/escucha-t1-5b.jpg\" alt=\"camarera en un restaurante\">", "C) <img src=\"media/escucha-t1-5c.jpg\" alt=\"viaje en coche\">"], answer: 1 }
        ] },

        { type: "text", html: "<p><b>Conversación seis</b></p>" },
        { type: "choice", id: "ca6", items: [
          { q: "6. ¿Qué lugar quería visitar el hombre?", options: ["A) <img src=\"media/escucha-t1-6a.jpg\" alt=\"castillo\">", "B) <img src=\"media/escucha-t1-6b.jpg\" alt=\"montañas\">", "C) <img src=\"media/escucha-t1-6c.jpg\" alt=\"museo\">"], answer: 2 }
        ] }
      ]
    },

    /* ---------- 3. Gramática · Pretérito indefinido · texto ---------- */
    {
      title: "Pretérito indefinido · Un día cualquiera",
      kind: "grammar",
      instructions: "Escribe los verbos en pretérito indefinido.",
      instructions_ru: "Поставьте глаголы в pretérito indefinido.",
      blocks: [
        { type: "gaps", id: "g1",
          html:
            "<p><b>Un día cualquiera</b></p>" +
            "<p>Ayer, {{0}} muy temprano, entre las 6 y 6:30. {{1}} un café con una tostada con mantequilla y confitura. " +
            "Después {{2}} y {{3}} rápidamente. Después {{4}} de casa y {{5}} un taxi porque no quería llegar tarde al trabajo. " +
            "{{6}} al trabajo a las 9 h y {{7}} a leer el correo. A continuación {{8}} unos correos y un informe importante. " +
            "Un poco más tarde, mis compañeros y yo {{9}} un poco y después {{10}} todos juntos a una reunión de trabajo. " +
            "Entonces, a las 11, {{11}} a la cafetería y allí {{12}} otro café con leche con una magdalena. " +
            "Rosa, mi colega de trabajo, {{13}} también conmigo en la cafetería, pero ella solo {{14}} un té y me {{15}} algunos asuntos importantes del trabajo. " +
            "A la una y media, mis colegas y yo {{16}} a comer a un restaurante cerca de la oficina. " +
            "Todos {{17}} ensalada y carne, pero yo {{18}} sopa y pescado. " +
            "A las dos de la tarde, algunos {{19}} al trabajo, otros {{20}} a otra reunión y, en mi caso, {{21}} con un cliente en su despacho. " +
            "Por la tarde, después de salir del trabajo, mi novia y yo {{22}} al cine y {{23}} una película. " +
            "Por la noche, finalmente, {{24}} a casa a las 23:00 y {{25}} sin cenar porque estaba muy cansado.</p>",
          gaps: [
            { hint: "yo, levantarse", answers: ["me levanté"] },
            { hint: "desayunar", answers: ["desayuné"] },
            { hint: "ducharse", answers: ["me duché"] },
            { hint: "vestirse", answers: ["me vestí"] },
            { hint: "salir", answers: ["salí"] },
            { hint: "tomar", answers: ["tomé"] },
            { hint: "llegar, yo", answers: ["llegué"] },
            { hint: "sentarse", answers: ["me senté"] },
            { hint: "escribir", answers: ["escribí"] },
            { hint: "charlar", answers: ["charlamos"] },
            { hint: "ir", answers: ["fuimos"] },
            { hint: "ir, yo", answers: ["fui"] },
            { hint: "tomar, yo", answers: ["tomé"] },
            { hint: "estar", answers: ["estuvo"] },
            { hint: "tomar", answers: ["tomó"] },
            { hint: "contar", answers: ["contó"] },
            { hint: "ir", answers: ["fuimos"] },
            { hint: "comer, ellos", answers: ["comieron"] },
            { hint: "tomar", answers: ["tomé"] },
            { hint: "volver", answers: ["volvieron"] },
            { hint: "ir", answers: ["fueron"] },
            { hint: "estar", answers: ["estuve"] },
            { hint: "ir", answers: ["fuimos"] },
            { hint: "ver", answers: ["vimos"] },
            { hint: "llegar", answers: ["llegué", "llegamos"] },
            { hint: "acostarse", answers: ["me acosté"] }
          ] }
      ]
    },

    /* ---------- 4. Gramática · Contesta estas preguntas ---------- */
    {
      title: "Contesta estas preguntas",
      kind: "grammar",
      instructions: "1) Escribe los verbos de las preguntas en pretérito indefinido. 2) Después contesta las preguntas sobre el texto «Un día cualquiera» y compara con las respuestas modelo.",
      instructions_ru: "Сначала поставьте глаголы в вопросах в нужную форму, потом ответьте на вопросы.",
      blocks: [
        { type: "gaps", id: "g2",
          html:
            "<p>1. ¿A qué hora {{0}}?</p>" +
            "<p>2. ¿Qué {{1}}?</p>" +
            "<p>3. ¿Qué {{2}} él después?</p>" +
            "<p>4. ¿Cómo {{3}} al trabajo?</p>" +
            "<p>5. ¿A qué hora {{4}} al trabajo?</p>" +
            "<p>6. ¿Qué {{5}} en el trabajo por la mañana?</p>" +
            "<p>7. ¿Adónde {{6}} a las 11? ¿Con quién? ¿Qué {{7}} allí?</p>" +
            "<p>8. ¿Dónde {{8}}?</p>" +
            "<p>9. ¿Qué {{9}} a las dos de la tarde?</p>" +
            "<p>10. ¿Con quién {{10}} por la tarde? ¿Adónde {{11}}?</p>" +
            "<p>11. ¿A qué hora {{12}}?</p>",
          gaps: [
            { hint: "despertarse, él", answers: ["se despertó"] },
            { hint: "desayunar", answers: ["desayunó"] },
            { hint: "hacer", answers: ["hizo"] },
            { hint: "llegar, él", answers: ["llegó"] },
            { hint: "llegar", answers: ["llegó"] },
            { hint: "hacer, él", answers: ["hizo"] },
            { hint: "ir, él", answers: ["fue"] },
            { hint: "hacer, ellos", answers: ["hicieron"] },
            { hint: "comer, él y sus compañeros", answers: ["comieron"] },
            { hint: "pasar", answers: ["pasó"] },
            { hint: "encontrarse", answers: ["se encontró"] },
            { hint: "ir, ellos", answers: ["fueron"] },
            { hint: "acostarse, él", answers: ["se acostó"] }
          ] },
        { type: "text", html: "<p>Ahora contesta las preguntas (por escrito o en voz alta). Después mira las respuestas modelo.</p>" },
        { type: "reveal", label: "Ver respuestas modelo", html:
          "<p>1. Se levantó muy temprano, entre las 6 y las 6:30.</p>" +
          "<p>2. Desayunó un café con una tostada con mantequilla y confitura.</p>" +
          "<p>3. Se duchó y se vistió rápidamente. Después salió de casa.</p>" +
          "<p>4. Llegó en taxi: tomó un taxi porque no quería llegar tarde.</p>" +
          "<p>5. Llegó al trabajo a las 9.</p>" +
          "<p>6. Leyó el correo, escribió unos correos y un informe importante, charló un poco con sus compañeros y después fue con ellos a una reunión.</p>" +
          "<p>7. Fue a la cafetería con Rosa, su colega de trabajo. Él tomó un café con leche con una magdalena; Rosa solo tomó un té y le contó algunos asuntos importantes del trabajo.</p>" +
          "<p>8. Comieron en un restaurante cerca de la oficina.</p>" +
          "<p>9. Algunos volvieron al trabajo, otros fueron a otra reunión y él estuvo con un cliente en su despacho.</p>" +
          "<p>10. Se encontró con su novia. Fueron al cine y vieron una película.</p>" +
          "<p>11. Llegó a casa a las 23:00 y se acostó sin cenar porque estaba muy cansado.</p>"
        }
      ]
    },

    /* ---------- 5. DELE A2 · Expresión e interacción escritas · Tarea 1 ---------- */
    {
      title: "Expresión escrita · Tarea 1",
      kind: "writing",
      instructions: "Lee la tarea y escribe un correo a tu amigo/a (entre 60 y 70 palabras).",
      instructions_ru: "Прочитайте задание и напишите письмо (60–70 слов).",
      blocks: [
        { type: "send", mode: "write", min_words: 60, max_words: 70, task_html:
          "<p>Usted está trabajando durante un tiempo en una ciudad española. Un/a amigo/a español de su familia le escribe para preguntarle cómo es su vida allí.</p>" +
          "<blockquote><p><i>¡Hola! ¿Qué tal?</i></p>" +
          "<p><i>Hace ya un mes que te fuiste y no sé nada de ti. ¿Qué tal tu trabajo? ¿Te gusta? ¿Y la ciudad, está bien? Tu hermano me ha dicho que estás compartiendo la casa, ¿con quién?</i></p>" +
          "<p><i>Cuéntame. Un abrazo.</i></p></blockquote>" +
          "<p>Conteste a su amigo/a. En el correo tiene que:</p>" +
          "<ul>" +
          "<li>saludar;</li>" +
          "<li>decir cómo es su trabajo (lugar, horario, etc.);</li>" +
          "<li>decir cómo es la ciudad donde trabaja y su vida allí;</li>" +
          "<li>decir cómo son sus compañeros de piso;</li>" +
          "<li>invitar a su amigo/a a visitarle y despedirse.</li>" +
          "</ul>" +
          "<p>Número de palabras: <b>entre 60 y 70</b>.</p>"
        }
      ]
    }
  ]
};
