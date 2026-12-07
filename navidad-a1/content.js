// Deberes de Navidad · A1 — content for the self-check mini-deck (format: ../SPEC.md)
window.HW = {
  level: "A1",
  title: "Deberes de Navidad",
  subtitle: "Nivel A1",
  intro: "¡Felices fiestas! Aquí tienes tus deberes de Navidad: lectura, audio, gramática y un correo. Haz las tareas, pulsa «Comprobar» y mira tus resultados.",
  intro_ru: "Выполняйте задания, нажимайте «Comprobar» и проверяйте себя.",
  slides: [
    // ---------- 1. DELE A1 · Comprensión de lectura · Tarea 3 ----------
    {
      title: "Comprensión de lectura · Tarea 3",
      kind: "reading",
      instructions: "Lee los anuncios de casas de vacaciones (A–J) y los textos (12–17). ¿Qué casa es buena para cada persona? Hay diez anuncios, incluido el ejemplo. Elige seis.",
      instructions_ru: "Прочитайте объявления и подберите к каждому тексту подходящий дом.",
      blocks: [
        { type: "text", html:
          "<p><b>A · Casa El Rincón (Asturias)</b><br>Es una casa nueva que está al lado del río Sella. Tiene 3.000 m² de jardín, 4 habitaciones, 4 baños, salón y una gran cocina.</p>" +
          "<p><b>B · Casa Montañesa (Aguilar de Campó, Palencia)</b><br>Está en la montaña. Es una casa grande. Tiene siete habitaciones con baño, 2 cocinas y dos salones. Se alquila por días y por meses.</p>" +
          "<p><b>C · Casa Soler (Llacuna, Barcelona)</b><br>Es una casa nueva con cinco habitaciones, tres baños, dos terrazas y un jardín muy bonito con árboles frutales. Especial para grupos pequeños.</p>" +
          "<p><b>D · Casa Mirador (Carboneras, Cuenca)</b><br>Esta casa está en una de las calles más tranquilas del pueblo y a diez minutos del centro. Tiene tres dormitorios, un salón grande con sofá cama, cocina, dos baños, jardín y dos piscinas, una de ellas pequeña para niños.</p>" +
          "<p><b>E · Casa La Muralla (Sepúlveda, Segovia)</b><br>La casa está en el centro del pueblo, al lado del castillo y de la iglesia Románica. Tiene tres habitaciones, dos baños y un jardín interior. Un lugar perfecto para una familia pequeña.</p>" +
          "<p><b>F · Casa Marcos (Albarracín, Teruel)</b><br>Está a tres kilómetros del pueblo. Tiene dos plantas, cuatro dormitorios, dos baños, una cocina, un salón con terraza y una piscina. Calefacción de gas.</p>" +
          "<p><b>G · Casa El Castañar (Aracena, Huelva)</b><br>Al lado de un parque natural. Es una casa grande: cinco habitaciones con baño, dos cocinas, un salón, jardín de 1.000 m². Tiene un garaje para varios coches. Wifi.</p>" +
          "<p><b>H · Casa La Pastora (Uncastillo, Zaragoza)</b><br>Información: Casa de dos plantas. Especial para grupos hasta 25 personas. Diez dormitorios con dos y tres camas. Baños en las habitaciones. Cocina y salón grandes. Wifi, calefacción. Jardín grande. Alquiler mínimo: 2 noches.</p>" +
          "<p><b>I · Casa Marcela (Brovales, Badajoz)</b><br>A dos kilómetros de un parque natural. Tiene cuatro habitaciones con baño, televisión y wifi, salón comedor y una cocina grande. Aparcamiento para un coche.</p>" +
          "<p><b>J · Casa Olazábal (Oiartzun, Guipúzcoa)</b><br>Está en la parte alta de la montaña. A pocos minutos de la playa. Tiene tres habitaciones dobles, una biblioteca, dos baños, cocina y salón con una gran terraza.</p>" },
        { type: "match", id: "a1-cl3",
          prompts: [
            { n: "12", text: "Quiero hacer una fiesta de antiguos compañeros de clase. Somos un grupo grande; por eso busco una casa para unas 20 personas." },
            { n: "13", text: "Buscamos una casa en un pueblo con monumentos porque nos gusta mucho la historia. Necesitamos una casa con tres dormitorios." },
            { n: "14", text: "Queremos ir de vacaciones a un lugar bonito con mucha naturaleza. Buscamos una casa con aparcamiento grande para nuestro coche y el de nuestros hijos." },
            { n: "15", text: "Busco una casa grande para ir un fin de semana. Quiero hacer una fiesta para toda la familia. Necesito seis habitaciones o más." },
            { n: "16", text: "Vivimos en el centro de la ciudad. Buscamos una casa en un pueblo tranquilo con jardín y piscina para nuestros dos hijos pequeños." },
            { n: "17", text: "Busco una casa grande en la montaña y cerca de la costa para los meses de julio y agosto. Quiero una casa con varias habitaciones y baños." }
          ],
          options: [
            { key: "A", text: "Casa El Rincón" },
            { key: "B", text: "Casa Montañesa" },
            { key: "C", text: "Casa Soler" },
            { key: "D", text: "Casa Mirador" },
            { key: "E", text: "Casa La Muralla" },
            { key: "F", text: "Casa Marcos" },
            { key: "G", text: "Casa El Castañar" },
            { key: "H", text: "Casa La Pastora" },
            { key: "I", text: "Casa Marcela" },
            { key: "J", text: "Casa Olazábal" }
          ],
          answers: { "12": "H", "13": "E", "14": "G", "15": "B", "16": "D", "17": "J" },
          example: { n: "0", key: "A", text: "Queremos alquilar una casa de campo grande al lado de un río porque nos gusta mucho ir a pescar." }
        }
      ]
    },

    // ---------- 2. DELE A1 · Comprensión auditiva · Tarea 2 ----------
    {
      title: "Comprensión auditiva · Tarea 2",
      kind: "listening",
      instructions: "Vas a escuchar cinco mensajes. Cada mensaje se repite dos veces. Relaciona los mensajes (6–10) con las imágenes (A–I). Hay nueve imágenes, incluido el ejemplo. Elige cinco.",
      instructions_ru: "Послушайте пять сообщений и подберите к каждому картинку.",
      blocks: [
        { type: "audio", src: "media/escucha-t2.m4a", note: "Cada mensaje se repite dos veces." },
        { type: "image", src: "media/escucha-t2-imagenes.jpg", alt: "Nueve imágenes: A un taxi, B un supermercado, C una persona en un coche con un mapa, D un museo, E una tienda de coches, F una clase, G una familia en un coche, H una oficina de turismo, I una panadería", caption: "Imágenes A–I" },
        { type: "text", html: "<p><b>Ejemplo · Mensaje 0:</b> «Silencio, por favor. El examen tiene 10 preguntas.» → <b>F</b></p>" },
        { type: "match", id: "a1-ca2",
          prompts: [
            { n: "6", text: "Mensaje 1" },
            { n: "7", text: "Mensaje 2" },
            { n: "8", text: "Mensaje 3" },
            { n: "9", text: "Mensaje 4" },
            { n: "10", text: "Mensaje 5" }
          ],
          options: [
            { key: "A" }, { key: "B" }, { key: "C" }, { key: "D" }, { key: "E" },
            { key: "F" }, { key: "G" }, { key: "H" }, { key: "I" }
          ],
          answers: { "6": "D", "7": "I", "8": "H", "9": "E", "10": "A" },
          example: { n: "0", key: "F", text: "Mensaje 0" }
        }
      ]
    },

    // ---------- 3. Ser y estar (hoja 1, frases 1–10) ----------
    {
      title: "Ser y estar · 1",
      kind: "grammar",
      instructions: "Completa las frases con el verbo ser o estar en presente.",
      instructions_ru: "Вставьте ser или estar в настоящем времени.",
      blocks: [
        { type: "gaps", id: "a1-se1",
          html:
            "<p>1. Yo {{0}} francés.</p>" +
            "<p>2. Ellos {{1}} en clase.</p>" +
            "<p>3. Ustedes no {{2}} italianos.</p>" +
            "<p>4. Juan {{3}} en casa.</p>" +
            "<p>5. Tú {{4}} profesor.</p>" +
            "<p>6. Hoy {{5}} martes.</p>" +
            "<p>7. {{6}} en invierno.</p>" +
            "<p>8. El perro {{7}} el mejor amigo del hombre.</p>" +
            "<p>9. Yo {{8}} de Inglaterra y {{9}} médico.</p>" +
            "<p>10. Este perro {{10}} negro y {{11}} delante de la casa.</p>",
          gaps: [
            { answers: ["soy"] },
            { answers: ["están"] },
            { answers: ["son"] },
            { answers: ["está"] },
            { answers: ["eres"] },
            { answers: ["es"] },
            { hint: "nosotros", answers: ["Estamos"] },
            { answers: ["es"] },
            { answers: ["soy"] },
            { answers: ["soy"] },
            { answers: ["es"] },
            { answers: ["está"] }
          ]
        }
      ]
    },

    // ---------- 4. Ser y estar (hoja 1, frases 11–20) ----------
    {
      title: "Ser y estar · 2",
      kind: "grammar",
      instructions: "Completa las frases con el verbo ser o estar en presente.",
      instructions_ru: "Вставьте ser или estar в настоящем времени.",
      blocks: [
        { type: "gaps", id: "a1-se2",
          html:
            "<p>11. La silla {{0}} de madera.</p>" +
            "<p>12. ¿Qué hora {{1}}?</p>" +
            "<p>13. Este hotel {{2}} muy antiguo y {{3}} muy caro. Ahora no {{4}} abierto.</p>" +
            "<p>14. ¿Dónde {{5}} el restaurante de Pedro?</p>" +
            "<p>15. La mesa {{6}} en el comedor y {{7}} muy limpia.</p>" +
            "<p>16. El gato {{8}} debajo de la cama.</p>" +
            "<p>17. Lupe vive en Australia, pero no {{9}} australiana.</p>" +
            "<p>18. {{10}} primavera y hay muchas flores.</p>" +
            "<p>19. Ese bar {{11}} muy barato y ahora {{12}} abierto.</p>" +
            "<p>20. Madrid {{13}} en España y {{14}} la capital.</p>",
          gaps: [
            { answers: ["es"] },
            { answers: ["es"] },
            { answers: ["es"] },
            { answers: ["es"] },
            { answers: ["está"] },
            { answers: ["está"] },
            { answers: ["está"] },
            { answers: ["está"] },
            { answers: ["está"] },
            { answers: ["es"] },
            { answers: ["Es"] },
            { answers: ["es"] },
            { answers: ["está"] },
            { answers: ["está"] },
            { answers: ["es"] }
          ]
        }
      ]
    },

    // ---------- 5. Ser, estar, haber (hoja 2) ----------
    {
      title: "Ser, estar, haber",
      kind: "grammar",
      instructions: "Completa las frases con la forma correcta de los verbos ser, estar y haber (hay).",
      instructions_ru: "Вставьте ser, estar или hay.",
      blocks: [
        { type: "gaps", id: "a1-seh",
          html:
            "<p>1. No te preocupes, {{0}} en familia.</p>" +
            "<p>2. En este pueblo {{1}} dos escuelas.</p>" +
            "<p>3. Daniela {{2}} muy simpática, {{3}} siempre alegre.</p>" +
            "<p>4. {{4}} en casa, no me siento bien.</p>" +
            "<p>5. En el hotel {{5}} una piscina muy grande.</p>" +
            "<p>6. Madrid {{6}} en el centro de España.</p>" +
            "<p>7. Buenos Aires {{7}} la capital de Argentina.</p>" +
            "<p>8. En Costa Rica {{8}} varios parques naturales, {{9}} un país muy bonito.</p>" +
            "<p>9. Mi casa {{10}} a cinco kilómetros de la tuya.</p>" +
            "<p>10. Laura y Mario {{11}} periodistas.</p>" +
            "<p>11. Tu habitación {{12}} muy sucia, {{13}} llena de polvo.</p>" +
            "<p>12. ¿{{14}} un supermercado por aquí?</p>" +
            "<p>13. Los platos {{15}} en la mesa.</p>" +
            "<p>14. {{16}} muy guapas con esos vestidos.</p>" +
            "<p>15. En la ciudad {{17}} dos cines, {{18}} en el centro.</p>",
          gaps: [
            { hint: "nosotros", answers: ["estamos"] },
            { answers: ["hay"] },
            { answers: ["es"] },
            { answers: ["está", "es"] },
            { hint: "yo", answers: ["Estoy"] },
            { answers: ["hay"] },
            { answers: ["está"] },
            { answers: ["es"] },
            { answers: ["hay"] },
            { answers: ["es"] },
            { answers: ["está"] },
            { answers: ["son"] },
            { answers: ["está"] },
            { answers: ["está"] },
            { answers: ["Hay"] },
            { answers: ["están"] },
            { hint: "vosotras", answers: ["Estáis"] },
            { answers: ["hay"] },
            { answers: ["están"] }
          ]
        }
      ]
    },

    // ---------- 6. DELE A1 · Expresión e interacción escritas · Tarea 2 ----------
    {
      title: "Expresión escrita · Tarea 2",
      kind: "writing",
      instructions: "Escribe un correo electrónico. Este texto no se corrige aquí: envíalo a tu profesor/a.",
      instructions_ru: "Этот текст проверяет преподаватель.",
      blocks: [
        { type: "send", mode: "write", min_words: 30, max_words: 40,
          task_html:
            "<p>Usted quiere aprender una lengua en su universidad. Escriba un correo electrónico al centro de lenguas. En el correo usted tiene que:</p>" +
            "<ul>" +
              "<li>saludar y presentarse;</li>" +
              "<li>decir qué lengua quiere estudiar y por qué;</li>" +
              "<li>decir cuándo puede hacer el curso (días, horario…);</li>" +
              "<li>preguntar: precio del curso y número de estudiantes en clase;</li>" +
              "<li>despedirse.</li>" +
            "</ul>" +
            "<p><b>Número de palabras: entre 30 y 40.</b></p>",
          note: "Escribe tu texto y envíalo a tu profesor/a por WhatsApp (mensaje privado).",
          note_ru: "Напишите текст и отправьте преподавателю в личные сообщения WhatsApp."
        }
      ]
    }
  ]
};
