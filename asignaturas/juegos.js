/* =========================================================================
   MÓDULO COMPLETO DE JUEGOS EDUCATIVOS (asignaturas/juegos.js)
   - Registra los 10 minijuegos interactivos en window.JUEGOS_EDUCATIVOS.
   - Incluye bancos amplios de vocabulario, ortografía, cálculo y retos,
     memoria anti-repetición en localStorage y limpieza mediante unmount().
   ========================================================================= */
(function () {
  const PROFILE_KEY = 'aprende_jugando_3primaria_modular_v1';
  const ANTI_REPEAT_KEY = 'aprende_jugando_3primaria_juegos_vistos_v1';

  const FALLBACK_UTILS = {
    randInt: function (min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    pick: function (arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    },
    shuffle: function (arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = a[i];
        a[i] = a[j];
        a[j] = t;
      }
      return a;
    }
  };

  function getUtils() {
    return window.APP_UTILS || FALLBACK_UTILS;
  }

  /* =======================================================================
     MEMORIA ANTI-REPETICIÓN EN LOCALSTORAGE
     ======================================================================= */
  function loadSeenMap() {
    try {
      const raw = localStorage.getItem(ANTI_REPEAT_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveSeenMap(map) {
    try {
      localStorage.setItem(ANTI_REPEAT_KEY, JSON.stringify(map));
    } catch (e) {
      // Ignorar si el almacenamiento está restringido
    }
  }

  function clearSeenHistory(bucketKey) {
    const map = loadSeenMap();
    if (bucketKey) {
      delete map[bucketKey];
      saveSeenMap(map);
    } else {
      saveSeenMap({});
    }
  }

  function pickNonRepeating(bucketKey, items, count) {
    const utils = getUtils();
    const list = Array.isArray(items) ? items.slice() : [];
    const targetCount = Math.min(count || 1, list.length);
    if (!targetCount) return [];

    const map = loadSeenMap();
    const seen = Array.isArray(map[bucketKey]) ? map[bucketKey].slice() : [];

    let unseen = list.filter(function (item) {
      const key = typeof item === 'string'
        ? item
        : (item.id || item.key || item.q || item.es || item.va || item.en || JSON.stringify(item));
      return seen.indexOf(key) === -1;
    });

    if (unseen.length < targetCount) {
      seen.length = 0;
      unseen = list.slice();
    }

    const chosen = utils.shuffle(unseen).slice(0, targetCount);
    chosen.forEach(function (item) {
      const key = typeof item === 'string'
        ? item
        : (item.id || item.key || item.q || item.es || item.va || item.en || JSON.stringify(item));
      if (seen.indexOf(key) === -1) {
        seen.push(key);
      }
    });

    map[bucketKey] = seen.slice(-150);
    saveSeenMap(map);
    return chosen;
  }

  /* =======================================================================
     BANCOS DE VOCABULARIO, GRAMÁTICA, ORTOGRAFÍA Y REGLAS (3.º PRIMARIA)
     ======================================================================= */
  const VOCAB_VALENCIA = [
    { es: 'Lunes', va: 'Dilluns', cat: 'dias' },
    { es: 'Martes', va: 'Dimarts', cat: 'dias' },
    { es: 'Miércoles', va: 'Dimecres', cat: 'dias' },
    { es: 'Jueves', va: 'Dijous', cat: 'dias' },
    { es: 'Viernes', va: 'Divendres', cat: 'dias' },
    { es: 'Sábado', va: 'Dissabte', cat: 'dias' },
    { es: 'Domingo', va: 'Diumenge', cat: 'dias' },
    { es: 'Enero', va: 'Gener', cat: 'meses' },
    { es: 'Febrero', va: 'Febrer', cat: 'meses' },
    { es: 'Marzo', va: 'Març', cat: 'meses' },
    { es: 'Abril', va: 'Abril', cat: 'meses' },
    { es: 'Mayo', va: 'Maig', cat: 'meses' },
    { es: 'Junio', va: 'Juny', cat: 'meses' },
    { es: 'Julio', va: 'Juliol', cat: 'meses' },
    { es: 'Agosto', va: 'Agost', cat: 'meses' },
    { es: 'Septiembre', va: 'Setembre', cat: 'meses' },
    { es: 'Octubre', va: 'Octubre', cat: 'meses' },
    { es: 'Noviembre', va: 'Novembre', cat: 'meses' },
    { es: 'Diciembre', va: 'Desembre', cat: 'meses' },
    { es: 'Primavera', va: 'Primavera', cat: 'estaciones' },
    { es: 'Verano', va: 'Estiu', cat: 'estaciones' },
    { es: 'Otoño', va: 'Tardor', cat: 'estaciones' },
    { es: 'Invierno', va: 'Hivern', cat: 'estaciones' },
    { es: 'Agua', va: 'Aigua', cat: 'natura' },
    { es: 'Árbol', va: 'Arbre', cat: 'natura' },
    { es: 'Bosque', va: 'Bosc', cat: 'natura' },
    { es: 'Montaña', va: 'Muntanya', cat: 'natura' },
    { es: 'Playa', va: 'Platja', cat: 'natura' },
    { es: 'Sol', va: 'Sol', cat: 'natura' },
    { es: 'Luna', va: 'Lluna', cat: 'natura' },
    { es: 'Estrella', va: 'Estrela', cat: 'natura' },
    { es: 'Flor', va: 'Flor', cat: 'natura' },
    { es: 'Río', va: 'Riu', cat: 'natura' },
    { es: 'Mar', va: 'Mar', cat: 'natura' },
    { es: 'Nube', va: 'Núvol', cat: 'natura' },
    { es: 'Perro', va: 'Gos', cat: 'animals' },
    { es: 'Gato', va: 'Gat', cat: 'animals' },
    { es: 'Pájaro', va: 'Ocell', cat: 'animals' },
    { es: 'Pez', va: 'Peix', cat: 'animals' },
    { es: 'Caballo', va: 'Cavall', cat: 'animals' },
    { es: 'Vaca', va: 'Vaca', cat: 'animals' },
    { es: 'Conejo', va: 'Conill', cat: 'animals' },
    { es: 'Tortuga', va: 'Tortuga', cat: 'animals' },
    { es: 'Escuela', va: 'Escola', cat: 'cole' },
    { es: 'Libro', va: 'Llibre', cat: 'cole' },
    { es: 'Lápiz', va: 'Llapis', cat: 'cole' },
    { es: 'Goma', va: 'Goma', cat: 'cole' },
    { es: 'Mochila', va: 'Motxilla', cat: 'cole' },
    { es: 'Mesa', va: 'Taula', cat: 'cole' },
    { es: 'Silla', va: 'Cadira', cat: 'cole' },
    { es: 'Pizarra', va: 'Pissarra', cat: 'cole' },
    { es: 'Casa', va: 'Casa', cat: 'casa' },
    { es: 'Puerta', va: 'Porta', cat: 'casa' },
    { es: 'Ventana', va: 'Finestra', cat: 'casa' },
    { es: 'Cama', va: 'Llit', cat: 'casa' },
    { es: 'Cocina', va: 'Cuina', cat: 'casa' },
    { es: 'Pan', va: 'Pa', cat: 'menjar' },
    { es: 'Leche', va: 'Llet', cat: 'menjar' },
    { es: 'Manzana', va: 'Poma', cat: 'menjar' },
    { es: 'Naranja', va: 'Taronja', cat: 'menjar' },
    { es: 'Agua fresca', va: 'Aigua fresca', cat: 'menjar' },
    { es: 'Hoy', va: 'Hui', cat: 'temps' },
    { es: 'Mañana', va: 'Demà', cat: 'temps' },
    { es: 'Ayer', va: 'Ahir', cat: 'temps' },
    { es: 'Amigo', va: 'Amic', cat: 'persones' },
    { es: 'Niño', va: 'Xiquet', cat: 'persones' },
    { es: 'Niña', va: 'Xiqueta', cat: 'persones' },
    { es: 'Maestro', va: 'Mestre', cat: 'persones' },
    { es: 'Maestra', va: 'Mestra', cat: 'persones' },
    { es: 'Rojo', va: 'Roig', cat: 'colors' },
    { es: 'Azul', va: 'Blau', cat: 'colors' },
    { es: 'Verde', va: 'Verd', cat: 'colors' },
    { es: 'Amarillo', va: 'Groc', cat: 'colors' },
    { es: 'Blanco', va: 'Blanc', cat: 'colors' },
    { es: 'Negro', va: 'Negre', cat: 'colors' }
  ];

  const VOCAB_INGLES = [
    { es: 'Perro', en: 'Dog', cat: 'animals' },
    { es: 'Gato', en: 'Cat', cat: 'animals' },
    { es: 'Pájaro', en: 'Bird', cat: 'animals' },
    { es: 'Pez', en: 'Fish', cat: 'animals' },
    { es: 'Caballo', en: 'Horse', cat: 'animals' },
    { es: 'Vaca', en: 'Cow', cat: 'animals' },
    { es: 'León', en: 'Lion', cat: 'animals' },
    { es: 'Elefante', en: 'Elephant', cat: 'animals' },
    { es: 'Rojo', en: 'Red', cat: 'colors' },
    { es: 'Azul', en: 'Blue', cat: 'colors' },
    { es: 'Verde', en: 'Green', cat: 'colors' },
    { es: 'Amarillo', en: 'Yellow', cat: 'colors' },
    { es: 'Naranja', en: 'Orange', cat: 'colors' },
    { es: 'Morado', en: 'Purple', cat: 'colors' },
    { es: 'Rosa', en: 'Pink', cat: 'colors' },
    { es: 'Negro', en: 'Black', cat: 'colors' },
    { es: 'Blanco', en: 'White', cat: 'colors' },
    { es: 'Libro', en: 'Book', cat: 'cole' },
    { es: 'Lápiz', en: 'Pencil', cat: 'cole' },
    { es: 'Mochila', en: 'Schoolbag', cat: 'cole' },
    { es: 'Mesa', en: 'Desk', cat: 'cole' },
    { es: 'Silla', en: 'Chair', cat: 'cole' },
    { es: 'Profesor', en: 'Teacher', cat: 'cole' },
    { es: 'Manzana', en: 'Apple', cat: 'menjar' },
    { es: 'Plátano', en: 'Banana', cat: 'menjar' },
    { es: 'Agua', en: 'Water', cat: 'menjar' },
    { es: 'Pan', en: 'Bread', cat: 'menjar' },
    { es: 'Leche', en: 'Milk', cat: 'menjar' },
    { es: 'Sol', en: 'Sun', cat: 'natura' },
    { es: 'Luna', en: 'Moon', cat: 'natura' },
    { es: 'Árbol', en: 'Tree', cat: 'natura' },
    { es: 'Flor', en: 'Flower', cat: 'natura' },
    { es: 'Casa', en: 'House', cat: 'casa' },
    { es: 'Puerta', en: 'Door', cat: 'casa' },
    { es: 'Ventana', en: 'Window', cat: 'casa' },
    { es: 'Cama', en: 'Bed', cat: 'casa' },
    { es: 'Lunes', en: 'Monday', cat: 'dias' },
    { es: 'Martes', en: 'Tuesday', cat: 'dias' },
    { es: 'Miércoles', en: 'Wednesday', cat: 'dias' },
    { es: 'Jueves', en: 'Thursday', cat: 'dias' },
    { es: 'Viernes', en: 'Friday', cat: 'dias' },
    { es: 'Sábado', en: 'Saturday', cat: 'dias' },
    { es: 'Domingo', en: 'Sunday', cat: 'dias' }
  ];

  const SOPA_BOARDS = [
    {
      subj: 'cmedio',
      words: [
        { word: 'SOL',  cells: [0, 1, 2] },
        { word: 'MAR',  cells: [14, 15, 16] },
        { word: 'LUNA', cells: [25, 26, 27, 28] },
        { word: 'RIO',  cells: [12, 18, 24] }
      ],
      grid: [
        'S','O','L','P','A','N',
        'T','E','R','R','A','V',
        'R','O','M','A','R','A',
        'I','C','I','E','L','O',
        'O','L','U','N','A','S',
        'F','L','O','R','E','S'
      ]
    },
    {
      subj: 'lengua',
      words: [
        { word: 'LIBRO', cells: [0, 1, 2, 3, 4] },
        { word: 'LAPIZ', cells: [13, 14, 15, 16, 17] },
        { word: 'MESA',  cells: [24, 25, 26, 27] },
        { word: 'HOJA',  cells: [30, 31, 32, 33] }
      ],
      grid: [
        'L','I','B','R','O','H',
        'C','U','E','N','T','O',
        'A','L','A','P','I','Z',
        'Z','P','A','P','E','J',
        'M','E','S','A','L','A',
        'H','O','J','A','E','S'
      ]
    },
    {
      subj: 'valencia',
      words: [
        { word: 'GOS',    cells: [0, 1, 2] },
        { word: 'AIGUA',  cells: [12, 13, 14, 15, 16] },
        { word: 'LLIBRE', cells: [24, 25, 26, 27, 28, 29] },
        { word: 'SOL',    cells: [21, 22, 23] }
      ],
      grid: [
        'G','O','S','S','A','R',
        'T','A','U','O','L','A',
        'A','I','G','U','A','U',
        'A','C','A','S','O','L',
        'L','L','I','B','R','E',
        'D','I','A','M','A','R'
      ]
    },
    {
      subj: 'mates',
      words: [
        { word: 'SUMA',  cells: [0, 1, 2, 3] },
        { word: 'RESTA', cells: [13, 14, 15, 16, 17] },
        { word: 'DOBLE', cells: [24, 25, 26, 27, 28] },
        { word: 'MITAD', cells: [30, 31, 32, 33, 34] }
      ],
      grid: [
        'S','U','M','A','N','M',
        'C','A','L','C','U','I',
        'L','R','E','S','T','A',
        'A','N','U','M','E','A',
        'D','O','B','L','E','D',
        'M','I','T','A','D','S'
      ]
    }
  ];

  const INTRUSO_GROUPS = [
    { q: '¿Cuál es el intruso entre estos animales?', opts: ['Perro', 'Gato', 'Martillo', 'Conejo'], ans: 2, exp: 'El martillo es una herramienta, no un animal.', subj: 'cmedio' },
    { q: '¿Cuál NO es un día de la semana?', opts: ['Lunes', 'Enero', 'Viernes', 'Domingo'], ans: 1, exp: 'Enero es un mes del año.', subj: 'lengua' },
    { q: '¿Cuál es el intruso entre estos colores?', opts: ['Rojo', 'Azul', 'Silla', 'Verde'], ans: 2, exp: 'Silla es un mueble, no un color.', subj: 'ingles' },
    { q: '¿Cuál NO es una estación del año?', opts: ['Primavera', 'Verano', 'Jueves', 'Invierno'], ans: 2, exp: 'Jueves es un día de la semana.', subj: 'cmedio' },
    { q: '¿Cuál es el intruso en la clase?', opts: ['Lápiz', 'Goma', 'Zapatilla', 'Mochila'], ans: 2, exp: 'Zapatilla es calzado, no material escolar.', subj: 'lengua' },
    { q: '¿Cuál NO es una figura geométrica?', opts: ['Triángulo', 'Cuadrado', 'Círculo', 'Cuchara'], ans: 3, exp: 'Cuchara es un cubierto, no una figura geométrica.', subj: 'mates' },
    { q: '¿Cuál es el intruso entre estas frutas?', opts: ['Manzana', 'Plátano', 'Tomate', 'Naranja'], ans: 2, exp: 'En los grupos básicos de 3.º se agrupa junto a las verduras/hortalizas.', subj: 'cmedio' },
    { q: '¿Cuál es el intruso en valencià?', opts: ['Gos', 'Gat', 'Taula', 'Ocell'], ans: '2' in ['0','1','2','3'] ? 2 : 0, exp: 'Taula significa mesa; gos, gat y ocell son animales.', subj: 'valencia' }
  ];

  const ORDENA_FRASES = [
    { words: ['El', 'sol', 'sale', 'por', 'la', 'mañana.'], subj: 'lengua' },
    { words: ['Nosaltres', 'anem', 'a', "l'escola."], subj: 'valencia' },
    { words: ['La', 'Tierra', 'gira', 'alrededor', 'del', 'Sol.'], subj: 'cmedio' },
    { words: ['I', 'like', 'playing', 'football', 'at', 'school.'], subj: 'ingles' },
    { words: ['Los', 'alumnos', 'leen', 'un', 'libro', 'divertido.'], subj: 'lectura' },
    { words: ['El', 'doble', 'de', 'seis', 'es', 'doce.'], subj: 'mates' },
    { words: ['Avui', 'fa', 'molt', 'bon', 'dia.'], subj: 'valencia' },
    { words: ['Las', 'plantas', 'necesitan', 'agua', 'y', 'luz.'], subj: 'cmedio' }
  ];

  const VF_BANK = [
    { q: 'El agua en estado sólido se llama hielo.', ans: true, exp: '¡Sí! Al enfriarse por debajo de 0 °C se vuelve hielo.', subj: 'cmedio' },
    { q: '7 × 8 es igual a 54.', ans: false, exp: '7 × 8 = 56.', subj: 'mates' },
    { q: '"Perro" en inglés se dice "Dog".', ans: true, exp: '¡Correcto! Perro = Dog.', subj: 'ingles' },
    { q: 'Un año bisiesto tiene 366 días.', ans: true, exp: '¡Así es! Febrero tiene 29 días en los años bisiestos.', subj: 'cmedio' },
    { q: 'La mitad de 50 es 20.', ans: false, exp: 'La mitad de 50 es 25.', subj: 'mates' },
    { q: '"Dilluns" en castellano es Lunes.', ans: true, exp: '¡Correcto! Dilluns = Lunes.', subj: 'valencia' },
    { q: 'Las palabras agudas siempre llevan tilde.', ans: false, exp: 'Solo llevan tilde cuando acaban en vocal, -n o -s.', subj: 'lengua' },
    { q: 'Un triángulo tiene tres lados.', ans: true, exp: '¡Correcto! Tri- significa tres.', subj: 'mates' }
  ];

  const HUECO_BANK = [
    { q: 'Completa: "I have a red _____" (manzana)', opts: ['apple', 'dog', 'chair', 'sun'], ans: 0, exp: 'Apple significa manzana.', subj: 'ingles' },
    { q: 'Completa: "Avui és _____" (martes)', opts: ['dilluns', 'dimarts', 'divendres', 'diumenge'], ans: 1, exp: 'Martes en valencià es dimarts.', subj: 'valencia' },
    { q: 'Completa la serie: 10, 20, 30, _____, 50', opts: ['35', '40', '45', '60'], ans: 1, exp: 'Va sumando de 10 en 10.', subj: 'mates' },
    { q: 'Completa: "She _____ a blue schoolbag."', opts: ['has', 'have', 'are', 'is'], ans: 0, exp: 'Con "she" usamos "has".', subj: 'ingles' },
    { q: 'Completa la serie: 5, 10, 15, _____, 25', opts: ['18', '20', '22', '30'], ans: 1, exp: 'Va sumando de 5 en 5.', subj: 'mates' },
    { q: 'Completa en valencià: "El _____ brilla al cel." (sol)', opts: ['sol', 'lluna', 'mar', 'riu'], ans: 0, exp: 'Sol en valencià también se escribe sol.', subj: 'valencia' }
  ];

  const RAPIDO_BANK = [
    { q: '¿Cuántos lados tiene un hexágono?', opts: ['5', '6', '7', '8'], ans: 1, exp: 'Un hexágono tiene 6 lados.', subj: 'mates' },
    { q: '¿Cuál es el plural de "luz"?', opts: ['luzes', 'luces', 'luses', 'luzs'], ans: 1, exp: 'El plural de luz es luces.', subj: 'lengua' },
    { q: '¿Qué planeta está más cerca del Sol?', opts: ['Marte', 'Mercurio', 'Saturno', 'Urano'], ans: 1, exp: 'Mercurio es el planeta más cercano al Sol.', subj: 'cmedio' },
    { q: '¿Cuánto es 9 × 6?', opts: ['48', '54', '56', '63'], ans: 1, exp: '9 × 6 = 54.', subj: 'mates' },
    { q: '¿Cómo se dice "Gracias" en valencià?', opts: ['Gràcies', 'Bon dia', 'Adéu', 'Per favor'], ans: 0, exp: 'Gracias en valencià es "Gràcies".', subj: 'valencia' },
    { q: '¿Cómo se dice "Azul" en inglés?', opts: ['Red', 'Green', 'Blue', 'Yellow'], ans: 2, exp: 'Azul en inglés es "Blue".', subj: 'ingles' }
  ];

  /* =======================================================================
     MOTOR DE EJECUCIÓN DE LOS 10 JUEGOS EDUCATIVOS
     ======================================================================= */
  const ENGINE = {
    activeGameId: null,
    activeCleanup: null,
    timerId: null,
    timeLeft: 55,
    score: 0,
    round: 1,
    maxRounds: 6,
    selectedCards: [],
    matchedIds: new Set(),
    wordTokens: [],
    ladderStep: 0
  };

  function clearTimer() {
    if (ENGINE.timerId) {
      clearInterval(ENGINE.timerId);
      ENGINE.timerId = null;
    }
  }

  function cleanupGame() {
    clearTimer();
    if (typeof ENGINE.activeCleanup === 'function') {
      try {
        ENGINE.activeCleanup();
      } catch (e) {
        // Ignorar errores al desmontar
      }
      ENGINE.activeCleanup = null;
    }
  }

  function addPoints(pts, subjId) {
    ENGINE.score += pts;
    const scoreBadge = document.getElementById('g-live-score');
    if (scoreBadge) scoreBadge.textContent = '⭐ +' + ENGINE.score + ' pts';

    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        p.points = (p.points || 0) + pts;
        if (subjId && p.subjectPoints && typeof p.subjectPoints[subjId] === 'number') {
          p.subjectPoints[subjId] += pts;
        }
        localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
        const hdrPts = document.getElementById('header-points');
        if (hdrPts) hdrPts.textContent = p.points;
      }
    } catch (e) {
      // Ignorar si está restringido
    }
  }

  function setMsg(text, ok) {
    const el = document.getElementById('g-msg');
    if (!el) return;
    el.style.display = 'block';
    el.className = 'feedback-box visible ' + (ok ? 'is-correct' : 'is-wrong');
    el.innerHTML = '<div class="feedback-header">' + (ok ? '🎉 ¡Muy bien!' : '💡 ¡Casi!') + '</div><div>' + text + '</div>';
    const nextBtn = document.getElementById('g-next-btn');
    if (nextBtn) nextBtn.style.display = 'inline-flex';
  }

  function hideMsg() {
    const el = document.getElementById('g-msg');
    const nextBtn = document.getElementById('g-next-btn');
    if (el) el.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'none';
  }

  function renderGameEnd(title, gameDef) {
    clearTimer();
    hideMsg();
    const canvas = document.getElementById('g-canvas');
    if (!canvas) return;
    canvas.innerHTML = [
      '<div style="text-align:center;padding:20px 10px;">',
        '<div style="font-size:3.2rem;">🏆</div>',
        '<h3 style="margin:8px 0 6px;font-size:1.35rem;font-weight:900;">' + title + '</h3>',
        '<p style="margin:0 0 16px;color:var(--muted);font-weight:700;">Has ganado <strong>+' + ENGINE.score + ' puntos</strong>.</p>',
        '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">',
          '<button type="button" class="btn-primary" id="g-retry-btn" style="max-width:200px;">🔁 Jugar otra vez</button>',
          '<button type="button" class="btn-secondary" id="g-all-btn" style="max-width:200px;">🎮 Ver los 10 juegos</button>',
        '</div>',
      '</div>'
    ].join('');

    document.getElementById('g-retry-btn').addEventListener('click', function () {
      mountGame(gameDef, document.getElementById('custom-game-host'));
    });
    document.getElementById('g-all-btn').addEventListener('click', function () {
      if (window.GAMES_ENGINE && typeof window.GAMES_ENGINE.showMenu === 'function') {
        window.GAMES_ENGINE.showMenu();
      }
    });
  }

  function renderChoiceQuestion(promptText, options, correctIdx, explanation, pts, subj) {
    const canvas = document.getElementById('g-canvas');
    const letters = ['A', 'B', 'C', 'D'];
    canvas.innerHTML = [
      '<div style="text-align:center;">',
        '<p style="font-size:1.22rem;font-weight:900;margin:8px 0 18px;color:#0f172a;">' + promptText + '</p>',
        '<div class="options-grid" style="max-width:540px;margin:0 auto;">',
          options.map(function (opt, i) {
            return '<button type="button" class="option-btn" data-opt="' + i + '"><span class="option-letter">' + letters[i] + '</span><span>' + opt + '</span></button>';
          }).join(''),
        '</div>',
      '</div>'
    ].join('');

    canvas.querySelectorAll('[data-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        canvas.querySelectorAll('[data-opt]').forEach(function (b) { b.disabled = true; });
        const picked = parseInt(btn.getAttribute('data-opt'), 10);
        if (picked === correctIdx) {
          btn.classList.add('correct');
          addPoints(pts, subj);
          setMsg(explanation + ' (+' + pts + ' pts)', true);
        } else {
          btn.classList.add('wrong');
          const right = canvas.querySelector('[data-opt="' + correctIdx + '"]');
          if (right) right.classList.add('correct');
          setMsg(explanation, false);
        }
      });
    });
  }

  function renderRound(gameDef) {
    const utils = getUtils();
    hideMsg();
    const rLbl = document.getElementById('g-round-lbl');
    if (rLbl) rLbl.textContent = 'Ronda ' + ENGINE.round + '/' + ENGINE.maxRounds;

    const id = gameDef.id;

    if (id === 'tablas_reto') {
      const a = utils.randInt(2, 10);
      const b = utils.randInt(1, 10);
      const ans = a * b;
      const set = new Set([ans]);
      while (set.size < 4) {
        const c = ans + utils.randInt(-10, 10);
        if (c >= 0 && c !== ans) set.add(c);
      }
      const opts = utils.shuffle(Array.from(set));
      renderChoiceQuestion('¿Cuánto es ' + a + ' × ' + b + '?', opts, opts.indexOf(ans), a + ' × ' + b + ' = ' + ans + '.', 15, 'mates');
      return;
    }

    if (id === 'escalera_calculo') {
      ENGINE.ladderStep = Math.min(ENGINE.maxRounds, ENGINE.round);
      const isAdd = ENGINE.round % 2 === 1;
      const a = utils.randInt(20, 140);
      const b = utils.randInt(5, 65);
      const ans = isAdd ? a + b : a - b;
      const set = new Set([ans]);
      while (set.size < 4) {
        const c = ans + utils.randInt(-9, 9);
        if (c >= 0 && c !== ans) set.add(c);
      }
      const opts = utils.shuffle(Array.from(set));
      renderChoiceQuestion(
        'Peldaño ' + ENGINE.ladderStep + '/' + ENGINE.maxRounds + ' · Resuelve: ' + a + (isAdd ? ' + ' : ' - ') + b,
        opts,
        opts.indexOf(ans),
        'Resultado correcto: ' + ans + '.',
        15,
        'mates'
      );
      return;
    }

    if (id === 'mayor_menor') {
      const n1 = utils.randInt(10, 99);
      const n2 = ENGINE.round % 3 === 0 ? n1 : utils.randInt(10, 99);
      const rightSym = n1 > n2 ? '>' : (n1 < n2 ? '<' : '=');
      const opts = ['>', '<', '='];
      renderChoiceQuestion(
        'Compara los números: ' + n1 + '  [ ? ]  ' + n2,
        opts,
        opts.indexOf(rightSym),
        n1 + ' ' + rightSym + ' ' + n2 + '.',
        15,
        'mates'
      );
      return;
    }

    if (id === 'memory_vocab') {
      const valSample = pickNonRepeating('memory_val', VOCAB_VALENCIA, 2);
      const enSample = pickNonRepeating('memory_en', VOCAB_INGLES, 2);
      const pairs = utils.shuffle([
        { id: 'v1', a: valSample[0].es, b: valSample[0].va + ' (Val)', subj: 'valencia' },
        { id: 'v2', a: valSample[1].es, b: valSample[1].va + ' (Val)', subj: 'valencia' },
        { id: 'e1', a: enSample[0].es, b: enSample[0].en + ' (En)', subj: 'ingles' },
        { id: 'e2', a: enSample[1].es, b: enSample[1].en + ' (En)', subj: 'ingles' }
      ]);
      const cards = utils.shuffle(
        pairs.map(function (p) { return { pid: p.id, txt: p.a, subj: p.subj }; })
          .concat(pairs.map(function (p) { return { pid: p.id, txt: p.b, subj: p.subj }; }))
      );
      ENGINE.selectedCards = [];
      ENGINE.matchedIds = new Set();

      const canvas = document.getElementById('g-canvas');
      canvas.innerHTML = [
        '<p style="text-align:center;font-weight:800;color:var(--muted);margin:0 0 12px;">Toca dos tarjetas que signifiquen lo mismo:</p>',
        '<div class="options-grid" style="max-width:560px;margin:0 auto;">',
          cards.map(function (c, i) {
            return '<button type="button" class="option-btn" data-mcard="' + i + '" data-pid="' + c.pid + '" data-subj="' + c.subj + '">' + c.txt + '</button>';
          }).join(''),
        '</div>'
      ].join('');

      canvas.querySelectorAll('[data-mcard]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const pid = btn.getAttribute('data-pid');
          if (ENGINE.matchedIds.has(pid) || ENGINE.selectedCards.indexOf(btn) !== -1) return;
          btn.style.borderColor = '#2563eb';
          ENGINE.selectedCards.push(btn);

          if (ENGINE.selectedCards.length === 2) {
            const [b1, b2] = ENGINE.selectedCards;
            ENGINE.selectedCards = [];
            if (b1.getAttribute('data-pid') === b2.getAttribute('data-pid')) {
              ENGINE.matchedIds.add(pid);
              b1.classList.add('correct');
              b2.classList.add('correct');
              b1.disabled = true;
              b2.disabled = true;
              if (ENGINE.matchedIds.size === pairs.length) {
                addPoints(25, b1.getAttribute('data-subj'));
                setMsg('¡Has emparejado todas las palabras! (+25 pts)', true);
              }
            } else {
              setTimeout(function () {
                b1.style.borderColor = '';
                b2.style.borderColor = '';
              }, 400);
            }
          }
        });
      });
      return;
    }

    if (id === 'sopa_letras') {
      const bData = SOPA_BOARDS[(ENGINE.round - 1) % SOPA_BOARDS.length];
      let foundWords = new Set();
      let foundCells = new Set();
      let pickedCells = [];

      const canvas = document.getElementById('g-canvas');
      canvas.innerHTML = [
        '<div style="text-align:center;">',
          '<p style="font-weight:900;margin:0 0 8px;">Toca las letras en orden para ir marcándolas; al completar la palabra se guarda sola:</p>',
          '<div id="sopa-targets" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:10px;">',
            bData.words.map(function (wObj) {
              return '<span class="pill-btn" data-tword="' + wObj.word + '" style="cursor:default;font-weight:900;">' + wObj.word + '</span>';
            }).join(''),
          '</div>',
          '<div id="sopa-status" style="min-height:30px;font-size:1.05rem;font-weight:900;margin-bottom:10px;color:#0f172a;">Marcando: <span id="sopa-live-word" style="color:#1d4ed8;">—</span></div>',
          '<div style="display:grid;grid-template-columns:repeat(6,44px);gap:6px;justify-content:center;margin-bottom:12px;">',
            bData.grid.map(function (ch, idx) {
              return (
                '<button type="button" class="mode-btn" data-scell="' + idx + '" ' +
                  'style="width:44px;height:44px;padding:0;justify-content:center;align-items:center;font-size:1.05rem;font-weight:900;">' +
                  ch +
                '</button>'
              );
            }).join(''),
          '</div>',
          '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">',
            '<button type="button" class="pill-btn" id="sopa-clear-sel">Borrar selección actual</button>',
            '<button type="button" class="pill-btn" id="sopa-reset-all">Reiniciar tablero</button>',
          '</div>',
        '</div>'
      ].join('');

      const statusEl = document.getElementById('sopa-status');
      const cellBtns = Array.from(canvas.querySelectorAll('[data-scell]'));

      function updateStatusText(customText) {
        const currentWord = pickedCells.map(function (i) { return bData.grid[i]; }).join('');
        if (customText) {
          statusEl.innerHTML = customText;
        } else {
          statusEl.innerHTML = 'Marcando: <span id="sopa-live-word" style="color:#1d4ed8;">' + (currentWord || '—') + '</span>';
        }
      }

      function paintGrid() {
        cellBtns.forEach(function (btn, idx) {
          btn.classList.remove('active-green');
          btn.style.background = '';
          btn.style.color = '';
          btn.style.borderColor = '';

          if (foundCells.has(idx)) {
            btn.classList.add('active-green');
          } else if (pickedCells.indexOf(idx) !== -1) {
            btn.style.background = '#dbeafe';
            btn.style.color = '#1d4ed8';
            btn.style.borderColor = '#2563eb';
          }
        });

        bData.words.forEach(function (wObj) {
          const pill = canvas.querySelector('[data-tword="' + wObj.word + '"]');
          if (pill && foundWords.has(wObj.word)) {
            pill.classList.add('active-green');
            pill.textContent = '✔ ' + wObj.word;
          }
        });
      }

      cellBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const idx = parseInt(btn.getAttribute('data-scell'), 10);

          const existingPos = pickedCells.indexOf(idx);
          if (existingPos !== -1) {
            if (existingPos === pickedCells.length - 1) {
              pickedCells.pop();
              paintGrid();
              updateStatusText();
            }
            return;
          }

          pickedCells.push(idx);
          paintGrid();

          const formed = pickedCells.map(function (i) { return bData.grid[i]; }).join('');
          const matchedObj = bData.words.find(function (wObj) {
            return !foundWords.has(wObj.word) && wObj.word === formed;
          });

          if (matchedObj) {
            foundWords.add(matchedObj.word);
            pickedCells.forEach(function (i) { foundCells.add(i); });
            pickedCells = [];
            addPoints(10, bData.subj);
            paintGrid();

            if (foundWords.size === bData.words.length) {
              updateStatusText('<span style="color:#15803d;">¡Todas guardadas (' + foundWords.size + '/' + bData.words.length + ')!</span>');
              setMsg('¡Has encontrado y guardado todas las palabras! (+' + (foundWords.size * 10) + ' pts)', true);
            } else {
              updateStatusText('<span style="color:#15803d;">✔ Guardada "' + matchedObj.word + '" (' + foundWords.size + '/' + bData.words.length + ')</span>');
            }
            return;
          }

          const maxPendingLen = bData.words
            .filter(function (wObj) { return !foundWords.has(wObj.word); })
            .reduce(function (m, wObj) { return Math.max(m, wObj.word.length); }, 0);

          if (maxPendingLen > 0 && pickedCells.length >= maxPendingLen) {
            updateStatusText('<span style="color:#dc2626;">"' + formed + '" no coincide · Reiniciando selección...</span>');
            setTimeout(function () {
              pickedCells = [];
              paintGrid();
              updateStatusText();
            }, 450);
          } else {
            updateStatusText();
          }
        });
      });

      document.getElementById('sopa-clear-sel').addEventListener('click', function () {
        pickedCells = [];
        paintGrid();
        updateStatusText();
      });

      document.getElementById('sopa-reset-all').addEventListener('click', function () {
        pickedCells = [];
        foundWords = new Set();
        foundCells = new Set();
        hideMsg();
        canvas.querySelectorAll('[data-tword]').forEach(function (pill) {
          pill.classList.remove('active-green');
          pill.textContent = pill.getAttribute('data-tword');
        });
        paintGrid();
        updateStatusText();
      });
      return;
    }

    if (id === 'el_intruso') {
      const item = pickNonRepeating('intruso_q', INTRUSO_GROUPS, 1)[0];
      renderChoiceQuestion(item.q, item.opts, item.ans, item.exp, 15, item.subj);
      return;
    }

    if (id === 'ordena_frase') {
      const s = pickNonRepeating('ordena_q', ORDENA_FRASES, 1)[0];
      const target = s.words.join(' ');
      const scr = utils.shuffle(s.words);
      ENGINE.wordTokens = [];

      const canvas = document.getElementById('g-canvas');
      canvas.innerHTML = [
        '<div style="text-align:center;">',
          '<p style="font-weight:800;color:var(--muted);margin:0 0 10px;">Toca las palabras en el orden correcto:</p>',
          '<div id="ord-box" style="min-height:46px;padding:10px;border-radius:12px;border:2px dashed #cbd5e1;background:#f8fafc;font-weight:900;margin-bottom:12px;"></div>',
          '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:12px;">',
            scr.map(function (w, i) {
              return '<button type="button" class="mode-btn" data-w="' + i + '" data-val="' + w + '">' + w + '</button>';
            }).join(''),
          '</div>',
          '<div style="display:flex;gap:8px;justify-content:center;">',
            '<button type="button" class="pill-btn" id="ord-clear">Borrar</button>',
            '<button type="button" class="mode-btn active-green" id="ord-check">Comprobar</button>',
          '</div>',
        '</div>'
      ].join('');

      const box = document.getElementById('ord-box');
      const wBtns = Array.from(canvas.querySelectorAll('[data-w]'));
      wBtns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          b.disabled = true;
          b.style.opacity = '0.45';
          ENGINE.wordTokens.push(b.getAttribute('data-val'));
          box.textContent = ENGINE.wordTokens.join(' ');
        });
      });

      document.getElementById('ord-clear').addEventListener('click', function () {
        ENGINE.wordTokens = [];
        box.textContent = '';
        hideMsg();
        wBtns.forEach(function (b) {
          b.disabled = false;
          b.style.opacity = '1';
        });
      });

      document.getElementById('ord-check').addEventListener('click', function () {
        const attempt = ENGINE.wordTokens.join(' ');
        if (attempt === target) {
          addPoints(15, s.subj);
          setMsg('Frase correcta: "' + target + '" (+15 pts)', true);
        } else {
          setMsg('La frase correcta es: "' + target + '"', false);
        }
      });
      return;
    }

    if (id === 'verdadero_falso') {
      const item = pickNonRepeating('vf_q', VF_BANK, 1)[0];
      renderChoiceQuestion(item.q, ['Verdadero', 'Falso'], item.ans ? 0 : 1, item.exp, 15, item.subj);
      return;
    }

    if (id === 'completa_hueco') {
      const item = pickNonRepeating('hueco_q', HUECO_BANK, 1)[0];
      renderChoiceQuestion(item.q, item.opts, item.ans, item.exp, 15, item.subj);
      return;
    }

    const rItem = pickNonRepeating('rapido_q', RAPIDO_BANK, 1)[0];
    renderChoiceQuestion(rItem.q, rItem.opts, rItem.ans, rItem.exp, 20, rItem.subj);
  }

  function mountGame(gameDef, hostEl) {
    cleanupGame();
    ENGINE.activeGameId = gameDef.id;
    ENGINE.score = 0;
    ENGINE.round = 1;
    ENGINE.maxRounds = 6;
    ENGINE.timeLeft = 55;
    ENGINE.ladderStep = 0;

    hostEl.innerHTML = [
      '<div class="card" style="gap:14px;">',
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding-bottom:10px;border-bottom:1px solid var(--border);">',
          '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">',
            '<span class="round-badge">' + (gameDef.icon || '🎮') + ' ' + gameDef.name + '</span>',
            '<span id="g-round-lbl" style="font-weight:800;color:var(--muted);font-size:0.86rem;">Ronda 1/' + ENGINE.maxRounds + '</span>',
          '</div>',
          '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">',
            '<span id="g-live-timer" style="font-weight:900;color:#ea580c;">⏱ ' + ENGINE.timeLeft + 's</span>',
            '<span id="g-live-score" style="font-weight:900;color:#15803d;">⭐ +0 pts</span>',
          '</div>',
        '</div>',
        '<div id="g-canvas" style="min-height:220px;"></div>',
        '<div id="g-msg" class="feedback-box" style="display:none;"></div>',
        '<div style="display:flex;justify-content:flex-end;gap:10px;">',
          '<button type="button" class="btn-primary" id="g-next-btn" style="display:none;max-width:220px;">Siguiente ➔</button>',
        '</div>',
      '</div>'
    ].join('');

    const nextBtn = document.getElementById('g-next-btn');
    const onNext = function () {
      if (ENGINE.timeLeft <= 0 || ENGINE.round >= ENGINE.maxRounds) {
        renderGameEnd(ENGINE.timeLeft <= 0 ? '¡Tiempo agotado!' : '¡Partida completada!', gameDef);
      } else {
        ENGINE.round++;
        renderRound(gameDef);
      }
    };
    nextBtn.addEventListener('click', onNext);

    ENGINE.timerId = setInterval(function () {
      ENGINE.timeLeft--;
      const tEl = document.getElementById('g-live-timer');
      if (tEl) {
        tEl.textContent = '⏱ ' + Math.max(0, ENGINE.timeLeft) + 's';
        tEl.style.color = ENGINE.timeLeft <= 10 ? '#dc2626' : '#ea580c';
      }
      if (ENGINE.timeLeft <= 0) {
        clearTimer();
        renderGameEnd('¡Se acabó el tiempo!', gameDef);
      }
    }, 1000);

    ENGINE.activeCleanup = function () {
      clearTimer();
      nextBtn.removeEventListener('click', onNext);
    };

    renderRound(gameDef);
    return ENGINE.activeCleanup;
  }

  // 11. CIUDAD DEL EURO (ADAPTADA A 3.º PRIMARIA)
  function mountCiudadEuro3Primaria(container, api) {
    name: 'Ciudad del Euro (3.º Primaria)',
    desc: 'Construye Ciudad del Euro en 2.5D, gestiona billetes y monedas, sube edificios, mejora la ciudad, haz prestigio y personaliza tu avatar Roblox.',
    badge: '€ · 3.º Primaria',
    subj: 'mates',
    bg: 'bg-mates',
    mount: function (container, api) {
      const STORAGE_KEY = 'ciudad_euro_3primaria_4p_v1';

      /* ===================================================================
         1. UTILIDADES DE FORMATEO EN EUROS (CÉNTIMOS ENTEROS PARA EXACTITUD)
         =================================================================== */
      function formatEuros(cents) {
        const val = Math.round(cents);
        const sign = val < 0 ? '-' : '';
        const abs = Math.abs(val);
        const euros = Math.floor(abs / 100);
        const rem = String(abs % 100).padStart(2, '0');
        return sign + euros.toLocaleString('es-ES') + ',' + rem + ' €';
      }

      function randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }

      function pick(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
      }

      function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const t = a[i];
          a[i] = a[j];
          a[j] = t;
        }
        return a;
      }

      /* ===================================================================
         2. LAS 10 PARCELAS DE CONSTRUCCIÓN DE 3.º DE PRIMARIA (CON COORDENADAS EN EL MAPA)
         =================================================================== */
      const BUILDINGS = [
        { id: 'mates', name: 'Banco de Mates', subject: 'Mates', icon: '🧮', color: '#f97316', roof: '#c2410c', baseCostCents: 2000, bonusCents: 250, mapX: 115, mapY: 118 },
        { id: 'compras', name: 'Supermercado Euro', subject: 'Compras y Euros', icon: '🛒', color: '#10b981', roof: '#047857', baseCostCents: 3500, bonusCents: 400, mapX: 255, mapY: 108 },
        { id: 'lengua', name: 'Editorial Lengua', subject: 'Lengua', icon: '📖', color: '#f43f5e', roof: '#be123c', baseCostCents: 5500, bonusCents: 600, mapX: 405, mapY: 108 },
        { id: 'valencia', name: 'Palau Valencià', subject: 'Valencià', icon: '🍊', color: '#84cc16', roof: '#4d7c0f', baseCostCents: 8000, bonusCents: 850, mapX: 540, mapY: 122 },
        { id: 'ingles', name: 'Airport Inglés', subject: 'Inglés', icon: '🇬🇧', color: '#0ea5e9', roof: '#0369a1', baseCostCents: 11500, bonusCents: 1150, mapX: 105, mapY: 245 },
        { id: 'cmedio', name: 'Bio-Domo C. Medio', subject: 'C. Medio', icon: '🌍', color: '#14b8a6', roof: '#0f766e', baseCostCents: 16000, bonusCents: 1550, mapX: 535, mapY: 245 },
        { id: 'lectura', name: 'Biblioteca Central', subject: 'Lectura', icon: '📚', color: '#6366f1', roof: '#4338ca', baseCostCents: 22000, bonusCents: 2100, mapX: 115, mapY: 365 },
        { id: 'musica', name: 'Auditorio Música', subject: 'Música', icon: '🎵', color: '#a855f7', roof: '#7e22ce', baseCostCents: 30000, bonusCents: 2800, mapX: 255, mapY: 372 },
        { id: 'plastica', name: 'Museo Plástica', subject: 'Plástica', icon: '🎨', color: '#ec4899', roof: '#be185d', baseCostCents: 41000, bonusCents: 3700, mapX: 405, mapY: 372 },
        { id: 'efisica', name: 'Estadio & Valores', subject: 'E. Física y Valores', icon: '⚽', color: '#eab308', roof: '#a16207', baseCostCents: 55000, bonusCents: 4900, mapX: 540, mapY: 365 }
      ];

      const SHOP_UPGRADES = [
        { id: 'caja_rapida', name: 'Caja Registradora Turbo', icon: '💶', desc: 'Aumenta +30% el premio base en euros de cada prueba acertada.', baseCostCents: 4500, scale: 1.75, maxLevel: 12 },
        { id: 'red_metro', name: 'Red de Transporte Urbano', icon: '🚌', desc: 'Aumenta +35% los ingresos que aportan tus edificios construidos.', baseCostCents: 7500, scale: 1.8, maxLevel: 12 },
        { id: 'bonus_racha', name: 'Tarjeta Cliente VIP (Racha)', icon: '🔥', desc: 'Multiplica más rápido tus euros por cada acierto consecutivo.', baseCostCents: 11000, scale: 1.85, maxLevel: 8 },
        { id: 'parque_solar', name: 'Central Solar Ecológica', icon: '☀️', desc: 'Añade paneles solares y +5,00 € extra fijos a cada acierto.', baseCostCents: 16000, scale: 1.9, maxLevel: 8 },
        { id: 'robot_alcalde', name: 'Asistente Robótico (×2 €)', icon: '🤖', desc: 'Duplica (×2) TODOS los euros que ganas en cualquier prueba.', baseCostCents: 45000, scale: 2, maxLevel: 1 }
      ];

      /* ===================================================================
         3. ESTADO PERSISTENTE DEL JUGADOR
         =================================================================== */
      const defaultState = {
        playerName: 'Alcalde_3.º',
        eurosCents: 1500, // Empieza con 15,00 €
        totalEarnedCents: 1500,
        totalSpentCents: 0,
        prestige: 1,
        streak: 0,
        bestStreak: 0,
        uniqueSolved: 0,
        soundOn: true,
        selectedPlotId: 'mates',
        cityFilter: 'both',
        transactions: [
          { type: 'in', label: 'Subvención inicial de Alcalde', amountCents: 1500, time: 'Inicio' }
        ],
        levels: {},
        upgrades: {
          caja_rapida: 0,
          red_metro: 0,
          bonus_racha: 0,
          parque_solar: 0,
          robot_alcalde: 0
        },
        avatar: {
          skin: '#fde047',
          hat: 'cap_blue',
          face: 'smile',
          shirt: '#2563eb'
        }
      };

      let state = loadState();
      const seenSignatures = new Set();
      let activeQuizSubj = 'mixto';
      let currentQuestion = null;
      let questionLocked = false;
      let keypadBuffer = '';
      let cashBuilderCents = 0;

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const p = JSON.parse(raw);
            return Object.assign({}, defaultState, p, {
              levels: Object.assign({}, p.levels || {}),
              upgrades: Object.assign({}, defaultState.upgrades, p.upgrades || {}),
              avatar: Object.assign({}, defaultState.avatar, p.avatar || {}),
              transactions: Array.isArray(p.transactions) ? p.transactions : defaultState.transactions
            });
          }
        } catch (e) {}
        return JSON.parse(JSON.stringify(defaultState));
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {}
      }

      function recordTransaction(type, label, amountCents) {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        state.transactions.unshift({
          type: type,
          label: label,
          amountCents: amountCents,
          time: hh + ':' + mm
        });
        if (state.transactions.length > 15) {
          state.transactions.length = 15;
        }
      }

      /* ===================================================================
         4. SONIDOS SINTETIZADOS WEB AUDIO API (SIN ARCHIVOS EXTERNOS)
         =================================================================== */
      let audioCtx = null;
      function playTone(freq, type, dur, delay) {
        if (!state.soundOn) return;
        try {
          if (!audioCtx) {
            const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            audioCtx = new AudioContextClass();
          }
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = type || 'sine';
          const t = audioCtx.currentTime + (delay || 0);
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.08, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(t);
          osc.stop(t + dur);
        } catch (e) {}
      }

      function sfxCash() {
        playTone(660, 'triangle', 0.1, 0);
        playTone(990, 'triangle', 0.18, 0.08);
      }

      function sfxBuild() {
        playTone(330, 'square', 0.08, 0);
        playTone(440, 'square', 0.08, 0.07);
        playTone(660, 'square', 0.16, 0.14);
      }

      function sfxWrong() {
        playTone(210, 'sawtooth', 0.18, 0);
        playTone(170, 'sawtooth', 0.22, 0.12);
      }

      /* ===================================================================
         5. CÁLCULOS ECONÓMICOS (100% EN CÉNTIMOS DE EURO)
         =================================================================== */
      function getUpgradeCostCents(b) {
        const lvl = state.levels[b.id] || 0;
        return Math.round((b.baseCostCents * Math.pow(1.48, lvl)) / 25) * 25;
      }

      function getBuildingHitBonusCents(b) {
        const lvl = state.levels[b.id] || 0;
        if (lvl === 0) return 0;
        const metroMult = 1 + (state.upgrades.red_metro * 0.35);
        return Math.round(b.bonusCents * lvl * metroMult * state.prestige);
      }

      function getTotalBuildingsBonusCents() {
        return BUILDINGS.reduce(function (acc, b) { return acc + getBuildingHitBonusCents(b); }, 0);
      }

      function getCityTotalLevel() {
        return BUILDINGS.reduce(function (acc, b) { return acc + (state.levels[b.id] || 0); }, 0);
      }

      function getBuiltCount() {
        return BUILDINGS.filter(function (b) { return (state.levels[b.id] || 0) > 0; }).length;
      }

      function getRewardPerHitCents() {
        const baseCents = 450 + (state.upgrades.parque_solar * 500) + getTotalBuildingsBonusCents();
        const cajaMult = 1 + (state.upgrades.caja_rapida * 0.30);
        const robotMult = state.upgrades.robot_alcalde > 0 ? 2 : 1;
        const streakStep = 0.15 + (state.upgrades.bonus_racha * 0.08);
        const streakMult = 1 + Math.min(2.5, state.streak * streakStep);
        const raw = baseCents * cajaMult * robotMult * streakMult * state.prestige;
        return Math.round(raw / 5) * 5;
      }

      /* ===================================================================
         6. GENERADOR INFINITO SIN REPETICIONES (10 ASIGNATURAS + CAJA EUROS)
         =================================================================== */
      function buildUniqueQuestion(requestedSubj) {
        for (let attempt = 0; attempt < 35; attempt++) {
          const subj = requestedSubj === 'mixto' ? pick(BUILDINGS).id : requestedSubj;
          const qObj = generateForSubject(subj);
          const sig = subj + '::' + qObj.q + '::' + String(qObj.answer);
          if (!seenSignatures.has(sig) || attempt === 34) {
            seenSignatures.add(sig);
            if (seenSignatures.size > 400) {
              const first = seenSignatures.values().next().value;
              seenSignatures.delete(first);
            }
            return qObj;
          }
        }
      }

      function renderEuroTokensHTML(tokens) {
        return tokens.map(function (t) {
          if (t >= 500) {
            const bg = t === 5000 ? 'bg-amber-200 border-amber-500 text-amber-950'
              : t === 2000 ? 'bg-sky-200 border-sky-500 text-sky-950'
              : t === 1000 ? 'bg-rose-200 border-rose-500 text-rose-950'
              : 'bg-slate-200 border-slate-500 text-slate-900';
            return '<span class="euro-bill ' + bg + ' px-2.5 py-1 text-xs">💵 ' + (t / 100) + ' €</span>';
          } else {
            const lbl = t >= 100 ? ((t / 100) + ' €') : (t + ' cent.');
            return '<span class="euro-coin bg-amber-300 border-amber-600 text-amber-950 px-2.5 py-1 text-xs">🪙 ' + lbl + '</span>';
          }
        }).join('');
      }

      function generateForSubject(subj) {
        if (subj === 'compras') {
          const mode = randInt(1, 3);
          const itemsCatalog = [
            { name: 'lápiz de colores', price: 120 },
            { name: 'goma de borrar', price: 85 },
            { name: 'cuaderno', price: 250 },
            { name: 'peonza', price: 340 },
            { name: 'manzana', price: 90 },
            { name: 'zumo', price: 150 },
            { name: 'bocadillo', price: 320 },
            { name: 'pegamento', price: 180 }
          ];

          if (mode === 1) {
            const pool = [500, 200, 100, 100, 50, 50, 20, 10, 5];
            const count = randInt(3, 5);
            const chosen = [];
            let sum = 0;
            for (let i = 0; i < count; i++) {
              const v = pick(pool);
              chosen.push(v);
              sum += v;
            }
            const ok = formatEuros(sum);
            const opts = shuffle([
              ok,
              formatEuros(sum + 100),
              formatEuros(Math.max(50, sum - 50)),
              formatEuros(sum + 200)
            ]);
            return {
              subj: 'compras',
              inputMode: 'choice',
              topic: 'Contar monedas y billetes (€)',
              q: '¿Cuánto dinero hay en total en la caja?',
              euroVisualTitle: 'Cuenta las monedas y billetes:',
              euroTokens: chosen,
              options: opts,
              answer: ok,
              expl: 'Sumando las monedas y billetes obtenemos ' + ok + '.'
            };
          } else if (mode === 2) {
            const it1 = pick(itemsCatalog);
            const total = it1.price;
            const bill = total <= 500 ? 500 : 1000;
            const change = bill - total;
            const ok = formatEuros(change);
            const opts = shuffle([
              ok,
              formatEuros(change + 100),
              formatEuros(Math.max(10, change - 50)),
              formatEuros(total)
            ]);
            return {
              subj: 'compras',
              inputMode: 'choice',
              topic: 'La vuelta o cambio (€)',
              story: 'Compras un/a ' + it1.name + ' por ' + formatEuros(it1.price) + ' y pagas con ' + (bill / 100) + ' €.',
              q: '¿Cuánto dinero te devuelven?',
              euroVisualTitle: 'Dinero con el que pagas:',
              euroTokens: [bill],
              options: opts,
              answer: ok,
              expl: formatEuros(bill) + ' − ' + formatEuros(it1.price) + ' = ' + ok + '.'
            };
          } else {
            const eurosPart = randInt(2, 9);
            const centsPart = pick([0, 20, 50]);
            const targetCents = eurosPart * 100 + centsPart;
            return {
              subj: 'compras',
              inputMode: 'cash_builder',
              topic: 'Pagar importe exacto',
              q: 'Pulsa las monedas y billetes para pagar exactamente ' + formatEuros(targetCents) + ':',
              answer: targetCents,
              expl: 'El importe exacto era ' + formatEuros(targetCents) + '.'
            };
          }
        }

        if (subj === 'mates') {
          const m = randInt(1, 4);
          if (m === 1) {
            const a = randInt(2, 9);
            const b = randInt(2, 9);
            return {
              subj: 'mates',
              inputMode: 'keypad_int',
              topic: 'Tablas de multiplicar',
              q: '¿Cuánto es ' + a + ' × ' + b + '?',
              answer: a * b,
              expl: a + ' × ' + b + ' = ' + (a * b) + '.'
            };
          } else if (m === 2) {
            const a = randInt(120, 550);
            const b = randInt(25, 290);
            return {
              subj: 'mates',
              inputMode: 'keypad_int',
              topic: 'Suma de 3 cifras',
              q: 'Calcula: ' + a + ' + ' + b,
              answer: a + b,
              expl: a + ' + ' + b + ' = ' + (a + b) + '.'
            };
          } else if (m === 3) {
            const a = randInt(250, 750);
            const b = randInt(20, 180);
            return {
              subj: 'mates',
              inputMode: 'keypad_int',
              topic: 'Resta de 3 cifras',
              q: 'Calcula: ' + a + ' − ' + b,
              answer: a - b,
              expl: a + ' − ' + b + ' = ' + (a - b) + '.'
            };
          } else {
            const n = randInt(12, 50);
            const isDouble = randInt(0, 1) === 0;
            const evenN = n % 2 === 0 ? n : n + 1;
            const ans = isDouble ? evenN * 2 : evenN / 2;
            return {
              subj: 'mates',
              inputMode: 'keypad_int',
              topic: isDouble ? 'El doble' : 'La mitad',
              q: isDouble ? ('¿Cuál es el doble de ' + evenN + '?') : ('¿Cuál es la mitad de ' + evenN + '?'),
              answer: ans,
              expl: isDouble ? ('El doble de ' + evenN + ' es ' + ans + ' (' + evenN + ' × 2).') : ('La mitad de ' + evenN + ' es ' + ans + ' (' + evenN + ' ÷ 2).')
            };
          }
        }

        if (subj === 'lengua') {
          const bank = [
            { t: 'Sílabas', q: '¿Cuántas sílabas tiene la palabra "MA-RI-PO-SA"?', ok: '4 sílabas', bad: ['2 sílabas', '3 sílabas', '5 sílabas'], e: 'Ma-ri-po-sa se separa en 4 sílabas.' },
            { t: 'Abecedario', q: '¿Qué letra va después de la "G" en el abecedario?', ok: 'H', bad: ['F', 'I', 'J'], e: 'El orden es ... F, G, H, I ...' },
            { t: 'Singular y plural', q: '¿Cuál es el plural de "lápiz"?', ok: 'lápices', bad: ['lápizs', 'lápizes', 'lápiceses'], e: 'El plural de lápiz es lápices.' },
            { t: 'Sinónimos', q: '¿Qué palabra significa lo mismo que "contento"?', ok: 'alegre', bad: ['triste', 'cansado', 'enfadado'], e: 'Contento y alegre son sinónimos.' },
            { t: 'Antónimos', q: '¿Cuál es el contrario de "subir"?', ok: 'bajar', bad: ['correr', 'saltar', 'entrar'], e: 'Subir y bajar tienen significados opuestos.' },
            { t: 'Mayúsculas', q: '¿Cuándo escribimos siempre con mayúscula inicial?', ok: 'Al empezar una oración y en nombres propios', bad: ['En todos los verbos', 'En todos los números', 'Solo en las preguntas'], e: 'Empezamos con mayúscula tras punto y en nombres propios.' }
          ];
          const item = pick(bank);
          return { subj: 'lengua', inputMode: 'choice', topic: item.t, q: item.q, options: shuffle([item.ok].concat(item.bad)), answer: item.ok, expl: item.e };
        }

        if (subj === 'valencia') {
          const bank = [
            { t: 'Vocabulari bàsic', q: 'Com es diu "perro" en valencià?', ok: 'gos', bad: ['gat', 'ocell', 'cavall'], e: 'Perro en valencià és gos.' },
            { t: 'Dies de la setmana', q: 'Quin dia és "dimecres" en castellà?', ok: 'miércoles', bad: ['martes', 'jueves', 'viernes'], e: 'Dilluns, dimarts, dimecres (miércoles)...' },
            { t: 'Colors', q: 'Com es diu "amarillo" en valencià?', ok: 'groc', bad: ['roig', 'blau', 'verd'], e: 'Amarillo en valencià és groc.' },
            { t: 'Salutacions', q: 'Com es diu "Buenos días" en valencià?', ok: 'Bon dia', bad: ['Bona nit', 'Adéu', 'Gràcies'], e: 'Buenos días en valencià és Bon dia.' },
            { t: 'A l’escola', q: 'Com es diu "libro" en valencià?', ok: 'llibre', bad: ['taula', 'cadira', 'goma'], e: 'Libro en valencià és llibre.' },
            { t: 'Natura', q: 'Com es diu "agua" en valencià?', ok: 'aigua', bad: ['foc', 'terra', 'aire'], e: 'Agua en valencià és aigua.' }
          ];
          const item = pick(bank);
          return { subj: 'valencia', inputMode: 'choice', topic: item.t, q: item.q, options: shuffle([item.ok].concat(item.bad)), answer: item.ok, expl: item.e };
        }

        if (subj === 'ingles') {
          const bank = [
            { t: 'Animals', q: 'How do you say "perro" in English?', ok: 'dog', bad: ['cat', 'bird', 'fish'], e: 'Perro en inglés es dog.' },
            { t: 'Colors', q: 'What color is "blue"?', ok: 'azul', bad: ['rojo', 'verde', 'negro'], e: 'Blue significa azul.' },
            { t: 'School', q: 'What is a "book"?', ok: 'un libro', bad: ['una silla', 'una puerta', 'un perro'], e: 'Book significa libro.' },
            { t: 'Numbers', q: 'What number is "twelve"?', ok: '12', bad: ['2', '20', '10'], e: 'Twelve es el número 12.' },
            { t: 'Family', q: 'Who is "mother"?', ok: 'madre', bad: ['hermano', 'abuelo', 'amigo'], e: 'Mother significa madre.' },
            { t: 'Greetings', q: 'What does "Good morning" mean?', ok: 'Buenos días', bad: ['Buenas noches', 'Adiós', 'Por favor'], e: 'Good morning significa buenos días.' }
          ];
          const item = pick(bank);
          return { subj: 'ingles', inputMode: 'choice', topic: item.t, q: item.q, options: shuffle([item.ok].concat(item.bad)), answer: item.ok, expl: item.e };
        }

        if (subj === 'cmedio') {
          const bank = [
            { t: 'Estaciones', q: '¿Cuántas estaciones tiene el año?', ok: '4 estaciones', bad: ['2 estaciones', '3 estaciones', '6 estaciones'], e: 'Primavera, verano, otoño e invierno.' },
            { t: 'Animales', q: '¿Cómo se llaman los animales que nacen de huevos?', ok: 'Ovíparos', bad: ['Vivíparos', 'Herbívoros', 'Carnívoros'], e: 'Los ovíparos nacen de huevos (como aves o tortugas).' },
            { t: 'Alimentación', q: '¿Qué comen los animales herbívoros?', ok: 'Plantas', bad: ['Solo carne', 'Piedras', 'Plástico'], e: 'Los herbívoros se alimentan de plantas.' },
            { t: 'El cielo', q: '¿Qué astro nos da luz y calor durante el día?', ok: 'El Sol', bad: ['La Luna', 'Una nube', 'Un árbol'], e: 'El Sol es la estrella que ilumina y calienta la Tierra de día.' },
            { t: 'Sentidos', q: '¿Con qué sentido percibimos los sonidos?', ok: 'El oído', bad: ['El gusto', 'El olfato', 'El tacto'], e: 'Con el oído escuchamos los sonidos.' },
            { t: 'Paisajes', q: '¿Dónde suele haber mucha agua salada y arena?', ok: 'En la playa', bad: ['En una cueva', 'En un desierto sin mar', 'En una azotea'], e: 'En la playa encontramos arena y el mar.' }
          ];
          const item = pick(bank);
          return { subj: 'cmedio', inputMode: 'choice', topic: item.t, q: item.q, options: shuffle([item.ok].concat(item.bad)), answer: item.ok, expl: item.e };
        }

        if (subj === 'lectura') {
          const names = ['Lucas', 'Sofía', 'Leo', 'Marta', 'Hugo', 'Sara'];
          const places = ['el parque', 'la biblioteca', 'el jardín', 'la granja'];
          const objects = ['un balón rojo', 'un cuento nuevo', 'una cometa', 'una linterna'];
          const n = pick(names);
          const p = pick(places);
          const o = pick(objects);
          const story = n + ' fue por la tarde a ' + p + '. Allí encontró ' + o + ' en el suelo y lo recogió con cuidado.';
          const qType = randInt(1, 2);
          if (qType === 1) {
            const opts = shuffle([o, 'una bicicleta', 'un helado', 'un sombrero']);
            return { subj: 'lectura', inputMode: 'choice', topic: 'Comprensión Lectora', story: story, q: '¿Qué encontró ' + n + ' en el suelo?', options: opts, answer: o, expl: 'En el texto dice que encontró ' + o + '.' };
          } else {
            const opts = shuffle([p, 'el colegio', 'el cine', 'la piscina']);
            return { subj: 'lectura', inputMode: 'choice', topic: 'Comprensión Lectora', story: story, q: '¿A dónde fue ' + n + ' por la tarde?', options: opts, answer: p, expl: 'La historia cuenta que fue a ' + p + '.' };
          }
        }

        if (subj === 'musica') {
          const bank = [
            { t: 'Sonidos', q: '¿Qué diferencia hay entre un sonido fuerte y uno suave?', ok: 'El volumen o intensidad', bad: ['El color', 'El peso', 'La temperatura'], e: 'El volumen nos dice si un sonido es fuerte o suave.' },
            { t: 'Instrumentos', q: '¿Cuál de estos instrumentos se toca soplando?', ok: 'La flauta', bad: ['El tambor', 'El triángulo', 'Las maracas'], e: 'La flauta es un instrumento de viento y se toca soplando.' },
            { t: 'Ritmo', q: '¿Qué hacemos cuando seguimos el ritmo de una canción?', ok: 'Llevar el compás con palmas o pasos', bad: ['Taparnos los oídos', 'Apagar la luz', 'Cerrar los ojos'], e: 'Seguir el ritmo es acompañar la música al compás.' }
          ];
          const item = pick(bank);
          return { subj: 'musica', inputMode: 'choice', topic: item.t, q: item.q, options: shuffle([item.ok].concat(item.bad)), answer: item.ok, expl: item.e };
        }

        if (subj === 'plastica') {
          const bank = [
            { t: 'Colores', q: '¿Cuáles son los tres colores primarios?', ok: 'Rojo, amarillo y azul', bad: ['Verde, naranja y morado', 'Blanco, negro y gris', 'Rosa, marrón y verde'], e: 'Rojo, amarillo y azul son los colores primarios.' },
            { t: 'Formas', q: '¿Cuántos lados tiene un cuadrado?', ok: '4 lados iguales', bad: ['3 lados', '5 lados', '6 lados'], e: 'Un cuadrado tiene 4 lados iguales.' },
            { t: 'Materiales', q: '¿Qué usamos para pintar en papel con pincel?', ok: 'Témperas o acuarelas', bad: ['Un martillo', 'Un destornillador', 'Una regla de madera'], e: 'Las témperas y acuarelas sirven para pintar.' }
          ];
          const item = pick(bank);
          return { subj: 'plastica', inputMode: 'choice', topic: item.t, q: item.q, options: shuffle([item.ok].concat(item.bad)), answer: item.ok, expl: item.e };
        }

        const bankEF = [
          { t: 'Deporte', q: '¿Qué debemos hacer antes de empezar a jugar o hacer ejercicio?', ok: 'Calentar un poco el cuerpo', bad: ['Comer mucho', 'Dormir', 'Quedarnos quietos'], e: 'Calentar prepara el cuerpo para moverse mejor.' },
          { t: 'Hábitos', q: '¿Qué es bueno beber cuando tenemos sed jugando?', ok: 'Agua', bad: ['Refrescos con mucho azúcar', 'Café', 'Zumo en exceso'], e: 'El agua es lo mejor para hidratarse.' },
          { t: 'Convivencia', q: 'Si alguien se cae jugando en el patio, ¿qué es lo mejor?', ok: 'Ayudarle a levantarse y ver si está bien', bad: ['Reírse', 'Irse sin mirar', 'Quitarle el balón'], e: 'Ayudar a los compañeros es muy importante.' }
        ];
        const item = pick(bankEF);
        return { subj: 'efisica', inputMode: 'choice', topic: item.t, q: item.q, options: shuffle([item.ok].concat(item.bad)), answer: item.ok, expl: item.e };
      }

      /* ===================================================================
         7. RENDERIZADO DEL MAPA VISUAL 2.5D DE LA CIUDAD (EVOLUCIONA EN VIVO)
         =================================================================== */
      function getCityRankName(totalLvl) {
        if (totalLvl === 0) return 'Solar Inicial';
        if (totalLvl < 5) return 'Barrio en Obras';
        if (totalLvl < 12) return 'Pueblo Próspero';
        if (totalLvl < 22) return 'Ciudad Moderna';
        if (totalLvl < 35) return 'Metrópoli del Euro';
        return 'Mega-Capital Voxel';
      }

      function renderBuildingOnMapSVG(b, lvl, isSelected) {
        const x = b.mapX;
        const y = b.mapY;
        const ring = isSelected
          ? '<ellipse cx="' + x + '" cy="' + (y + 12) + '" rx="42" ry="18" fill="none" stroke="#facc15" stroke-width="3.5" stroke-dasharray="6 3"/>'
          : '';

        if (lvl === 0) {
          return [
            '<g class="map-plot-node cursor-pointer" data-map-plot="' + b.id + '">',
              ring,
              '<ellipse cx="' + x + '" cy="' + (y + 10) + '" rx="34" ry="14" fill="#d97706" stroke="#92400e" stroke-width="2"/>',
              '<rect x="' + (x - 24) + '" y="' + (y - 4) + '" width="48" height="10" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/>',
              '<path d="M' + (x - 16) + ' ' + (y - 4) + ' l6 10 M' + (x - 4) + ' ' + (y - 4) + ' l6 10 M' + (x + 8) + ' ' + (y - 4) + ' l6 10" stroke="#0f172a" stroke-width="2.5"/>',
              '<rect x="' + (x - 26) + '" y="' + (y + 15) + '" width="52" height="15" rx="5" fill="#0f172a" opacity="0.88"/>',
              '<text x="' + x + '" y="' + (y + 25) + '" text-anchor="middle" fill="#fde047" font-size="8.5" font-weight="900">' + b.icon + ' ' + formatEuros(getUpgradeCostCents(b)) + '</text>',
            '</g>'
          ].join('');
        }

        const h = Math.min(82, 24 + lvl * 13);
        const w = lvl >= 3 ? 46 : 40;
        const topY = y + 8 - h;
        const goldTrim = lvl >= 4 ? '<rect x="' + (x - w / 2 - 2) + '" y="' + (topY - 4) + '" width="' + (w + 4) + '" height="5" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="1.2"/>' : '';
        const antenna = lvl >= 3 ? '<line x1="' + x + '" y1="' + (topY - 6) + '" x2="' + x + '" y2="' + (topY - 20) + '" stroke="#0f172a" stroke-width="2.5"/><circle cx="' + x + '" cy="' + (topY - 21) + '" r="3.5" fill="#ef4444"/>' : '';

        let windows = '';
        const rows = Math.min(4, lvl);
        for (let r = 0; r < rows; r++) {
          const wy = topY + 12 + r * 14;
          windows += [
            '<rect x="' + (x - w / 2 + 6) + '" y="' + wy + '" width="9" height="8" rx="1.5" fill="#fef08a" stroke="#0f172a" stroke-width="1"/>',
            '<rect x="' + (x + w / 2 - 15) + '" y="' + wy + '" width="9" height="8" rx="1.5" fill="#fef08a" stroke="#0f172a" stroke-width="1"/>'
          ].join('');
        }

        return [
          '<g class="map-plot-node cursor-pointer" data-map-plot="' + b.id + '">',
            ring,
            '<ellipse cx="' + x + '" cy="' + (y + 12) + '" rx="36" ry="14" fill="rgba(15,23,42,0.28)"/>',
            antenna,
            '<rect x="' + (x - w / 2) + '" y="' + topY + '" width="' + w + '" height="' + h + '" rx="4" fill="' + b.color + '" stroke="#0f172a" stroke-width="2"/>',
            '<polygon points="' + (x + w / 2) + ',' + topY + ' ' + (x + w / 2 + 10) + ',' + (topY - 6) + ' ' + (x + w / 2 + 10) + ',' + (y + 2) + ' ' + (x + w / 2) + ',' + (y + 8) + '" fill="' + b.roof + '" stroke="#0f172a" stroke-width="1.8"/>',
            '<polygon points="' + (x - w / 2) + ',' + topY + ' ' + (x - w / 2 + 10) + ',' + (topY - 6) + ' ' + (x + w / 2 + 10) + ',' + (topY - 6) + ' ' + (x + w / 2) + ',' + topY + '" fill="#ffffff" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.8"/>',
            goldTrim,
            windows,
            '<rect x="' + (x - 6) + '" y="' + (y - 4) + '" width="12" height="12" rx="2" fill="#1e293b"/>',
            '<rect x="' + (x - 24) + '" y="' + (y + 14) + '" width="48" height="15" rx="5" fill="#0f172a"/>',
            '<text x="' + x + '" y="' + (y + 24.5) + '" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="900">' + b.icon + ' Nv.' + lvl + '</text>',
          '</g>'
        ].join('');
      }

      /* ===================================================================
         8. RENDERIZADO DE AVATAR ROBLOX Y TARJETAS DE PARCELAS
         =================================================================== */
      function renderRobloxAvatarSVG(svgEl, fullBody) {
        if (!svgEl) return;
        const skin = state.avatar.skin;
        const hat = state.avatar.hat;
        const face = state.avatar.face;
        const shirt = state.avatar.shirt;

        let hatSvg = '';
        if (hat === 'cap_blue') {
          hatSvg = '<rect x="20" y="4" width="40" height="12" rx="4" fill="#2563eb" stroke="#0f172a" stroke-width="2.5"/><rect x="20" y="12" width="50" height="5" rx="2" fill="#1d4ed8" stroke="#0f172a" stroke-width="2"/>';
        } else if (hat === 'crown') {
          hatSvg = '<polygon points="22,15 22,4 31,10 40,2 49,10 58,4 58,15" fill="#facc15" stroke="#0f172a" stroke-width="2.2"/>';
        } else if (hat === 'headphones') {
          hatSvg = '<path d="M18 28 V16 A22 22 0 0 1 62 16 V28" fill="none" stroke="#ef4444" stroke-width="5"/><rect x="13" y="20" width="7" height="14" rx="3" fill="#0f172a"/><rect x="60" y="20" width="7" height="14" rx="3" fill="#0f172a"/>';
        } else if (hat === 'viking') {
          hatSvg = '<path d="M20 16 A20 14 0 0 1 60 16 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5"/><polygon points="20,14 10,6 16,18" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/><polygon points="60,14 70,6 64,18" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>';
        }

        let faceSvg = '';
        if (face === 'cool') {
          faceSvg = '<rect x="24" y="22" width="13" height="7" rx="1.5" fill="#0f172a"/><rect x="43" y="22" width="13" height="7" rx="1.5" fill="#0f172a"/><line x1="37" y1="24" x2="43" y2="24" stroke="#0f172a" stroke-width="2.5"/><path d="M31 36 Q40 41 49 36" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>';
        } else if (face === 'hero') {
          faceSvg = '<circle cx="31" cy="25" r="3" fill="#0f172a"/><circle cx="49" cy="25" r="3" fill="#0f172a"/><path d="M29 34 Q40 44 51 34 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>';
        } else if (face === 'wink') {
          faceSvg = '<circle cx="31" cy="25" r="3" fill="#0f172a"/><path d="M45 25 L53 25" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/><path d="M31 35 Q40 41 49 35" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>';
        } else {
          faceSvg = '<circle cx="31" cy="25" r="3" fill="#0f172a"/><circle cx="49" cy="25" r="3" fill="#0f172a"/><path d="M31 35 Q40 41 49 35" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>';
        }

        const bodySvg = fullBody ? [
          '<rect x="22" y="48" width="36" height="22" rx="4" fill="' + shirt + '" stroke="#0f172a" stroke-width="2.5"/>',
          '<rect x="11" y="49" width="9" height="19" rx="3" fill="' + skin + '" stroke="#0f172a" stroke-width="2.2"/>',
          '<rect x="60" y="49" width="9" height="19" rx="3" fill="' + skin + '" stroke="#0f172a" stroke-width="2.2"/>',
          '<rect x="24" y="70" width="14" height="14" rx="2" fill="#1e293b" stroke="#0f172a" stroke-width="2.2"/>',
          '<rect x="42" y="70" width="14" height="14" rx="2" fill="#1e293b" stroke="#0f172a" stroke-width="2.2"/>'
        ].join('') : '';

        svgEl.innerHTML = [
          bodySvg,
          '<rect x="20" y="14" width="40" height="32" rx="7" fill="' + skin + '" stroke="#0f172a" stroke-width="2.8"/>',
          faceSvg,
          hatSvg
        ].join('');
      }

      function decomposeCentsIntoEuroTokens(cents) {
        let rem = Math.max(0, Math.round(cents));
        const denoms = [5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5];
        const tokens = [];
        for (let i = 0; i < denoms.length; i++) {
          const d = denoms[i];
          while (rem >= d && tokens.length < 18) {
            tokens.push(d);
            rem -= d;
          }
        }
        return tokens;
      }

      container.innerHTML = [
        '<style>',
          '.tycoon-root,.tycoon-root *{box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none;touch-action:manipulation;}',
          '.tycoon-root{font-family:"Fredoka","Inter",system-ui,sans-serif;background:linear-gradient(180deg,#0ea5e9 0%,#38bdf8 35%,#e0f2fe 100%);color:#0f172a;border-radius:24px;border:3px solid #0f172a;padding:8px 10px 14px;position:relative;overflow-x:hidden;}',
          '.tycoon-root .roblox-studs{background-image:radial-gradient(rgba(255,255,255,0.24) 22%,transparent 24%),radial-gradient(rgba(0,0,0,0.14) 22%,transparent 24%);background-size:20px 20px;background-position:0 0,2px 2px;}',
          '.tycoon-root .roblox-btn{transition:transform 0.08s ease,box-shadow 0.08s ease,filter 0.12s ease;cursor:pointer;}',
          '.tycoon-root .roblox-btn:active:not(:disabled){transform:translateY(3px);box-shadow:0 1px 0 rgba(15,23,42,0.5) !important;}',
          '.tycoon-root .roblox-btn:disabled{opacity:0.52;cursor:not-allowed;}',
          '.tycoon-root .tab-view{display:none;}',
          '.tycoon-root .tab-view.active{display:flex;flex-direction:column;gap:12px;}',
          '@keyframes tycoonDriveHorizontal{0%{transform:translateX(-60px);}100%{transform:translateX(680px);}}',
          '@keyframes tycoonFloatBalloon{0%,100%{transform:translateY(0px);}50%{transform:translateY(-8px);}}',
          '@keyframes tycoonAvatarHop{0%,100%{transform:translateY(0px);}50%{transform:translateY(-5px);}}',
          '@keyframes tycoonBuildPop{0%{transform:scale(0.92);}60%{transform:scale(1.04);}100%{transform:scale(1);}}',
          '.tycoon-root .anim-car{animation:tycoonDriveHorizontal 14s linear infinite;}',
          '.tycoon-root .anim-balloon{animation:tycoonFloatBalloon 3.4s ease-in-out infinite;}',
          '.tycoon-root .anim-avatar{animation:tycoonAvatarHop 1.4s ease-in-out infinite;}',
          '.tycoon-root .build-pop{animation:tycoonBuildPop 0.28s ease;}',
          '.tycoon-root .euro-bill{border-radius:10px;border-width:2px;border-bottom-width:4px;font-weight:900;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 3px 0 rgba(15,23,42,0.25);}',
          '.tycoon-root .euro-coin{border-radius:9999px;border-width:2px;border-bottom-width:4px;font-weight:900;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 3px 0 rgba(15,23,42,0.25);}',
          '.tycoon-root .hud-stat-val{font-size:clamp(0.86rem,3.6vw,1.12rem);white-space:nowrap;line-height:1.1;}',
          '.tycoon-root .hud-stat-lbl{font-size:clamp(0.56rem,2.2vw,0.68rem);white-space:nowrap;line-height:1.1;}',
        '</style>',

        '<div class="tycoon-root">',
          '<header style="position:sticky;top:0;z-index:30;padding:4px 0 6px;">',
            '<div style="max-width:56rem;margin:0 auto;background:rgba(15,23,42,0.95);backdrop-filter:blur(12px);color:#fff;border-radius:16px;border:2px solid #334155;box-shadow:0 20px 25px -5px rgba(0,0,0,0.25);padding:8px;display:flex;flex-direction:column;gap:8px;">',
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">',
                '<button type="button" data-nav="avatar" style="display:flex;align-items:center;gap:8px;background:#1e293b;border:1px solid #475569;padding:6px 10px;border-radius:12px;text-align:left;min-width:0;cursor:pointer;color:#fff;">',
                  '<div id="hud-avatar-box" style="width:36px;height:36px;border-radius:12px;display:flex;align-items:center;justify-content:center;border:2px solid #fcd34d;flex-shrink:0;background:#fde047;">',
                    '<svg id="hud-avatar-svg" viewBox="14 2 52 48" style="width:32px;height:32px;"></svg>',
                  '</div>',
                  '<div style="min-width:0;">',
                    '<div style="display:flex;align-items:center;gap:6px;">',
                      '<span id="hud-player-name" style="font-weight:700;font-size:0.875rem;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Alcalde_3.º</span>',
                      '<span style="font-size:10px;background:#38bdf8;color:#020617;font-weight:900;padding:2px 6px;border-radius:4px;text-transform:uppercase;flex-shrink:0;">Avatar</span>',
                    '</div>',
                    '<div style="font-size:11px;font-weight:700;display:flex;align-items:center;gap:6px;color:#fcd34d;">',
                      '<span>🌟 Prestigio ×<span id="hud-prestige-mult">1</span></span>',
                      '<span style="color:#64748b;">•</span>',
                      '<span style="color:#6ee7b7;">🏙️ Ciudad Nv.<span id="hud-city-level">0</span></span>',
                    '</div>',
                  '</div>',
                '</button>',
                '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">',
                  '<button type="button" id="btn-toggle-sound" aria-label="Sonido" style="background:#1e293b;border:1px solid #475569;border-radius:12px;width:40px;height:40px;display:flex;align-items:center;justify-content:center;font-size:1.125rem;cursor:pointer;color:#fff;">🔊</button>',
                '</div>',
              '</div>',
              '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">',
                '<button type="button" id="btn-hud-wallet" class="roblox-btn" style="background:#1e293b;border:2px solid rgba(52,211,153,0.85);border-radius:12px;padding:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">',
                  '<div style="display:flex;align-items:center;justify-content:center;gap:4px;width:100%;"><span style="font-size:0.875rem;flex-shrink:0;">💶</span><span id="hud-euros" class="hud-stat-val" style="font-weight:900;color:#6ee7b7;">15,00 €</span></div>',
                  '<div class="hud-stat-lbl" style="text-transform:uppercase;letter-spacing:-0.025em;color:rgba(209,250,229,0.9);font-weight:800;margin-top:2px;">Cartera <span style="color:#6ee7b7;">▸</span></div>',
                '</button>',
                '<button type="button" id="btn-hud-streak" class="roblox-btn" style="background:#1e293b;border:2px solid rgba(251,191,36,0.85);border-radius:12px;padding:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">',
                  '<div style="display:flex;align-items:center;justify-content:center;gap:4px;width:100%;"><span style="font-size:0.875rem;flex-shrink:0;">⚡</span><span id="hud-reward-hit" class="hud-stat-val" style="font-weight:900;color:#fcd34d;">+4,50 €</span></div>',
                  '<div class="hud-stat-lbl" style="text-transform:uppercase;letter-spacing:-0.025em;color:rgba(254,243,199,0.9);font-weight:800;margin-top:2px;">Racha <span id="hud-streak-mini" style="color:#fcd34d;">0🔥</span> ▸</div>',
                '</button>',
                '<button type="button" id="btn-hud-buildings" class="roblox-btn" style="background:#1e293b;border:2px solid rgba(56,189,248,0.85);border-radius:12px;padding:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">',
                  '<div style="display:flex;align-items:center;justify-content:center;gap:4px;width:100%;"><span style="font-size:0.875rem;flex-shrink:0;">🏗️</span><span id="hud-buildings-count" class="hud-stat-val" style="font-weight:900;color:#7dd3fc;">0/10</span></div>',
                  '<div class="hud-stat-lbl" style="text-transform:uppercase;letter-spacing:-0.025em;color:rgba(224,242,254,0.9);font-weight:800;margin-top:2px;">Construir <span style="color:#7dd3fc;">▸</span></div>',
                '</button>',
              '</div>',
            '</div>',
          '</header>',

          '<main style="max-width:56rem;margin:0 auto;padding:8px 2px 0;">',
            '<section id="view-city" class="tab-view active">',
              '<div style="background:rgba(255,255,255,0.95);border-radius:16px;border:2px solid rgba(15,23,42,0.15);box-shadow:0 4px 6px -1px rgba(0,0,0,0.1);padding:12px;display:flex;flex-direction:column;gap:10px;">',
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:0.75rem;font-weight:800;flex-wrap:wrap;">',
                  '<span style="color:#334155;">🧠 Pruebas únicas superadas: <strong id="unique-solved-count" style="color:#4338ca;font-size:0.875rem;">0</strong></span>',
                  '<span style="background:#fef3c7;color:#451a03;padding:2px 10px;border-radius:9999px;">🔥 Racha: <span id="hud-streak">0</span></span>',
                '</div>',
                '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;">',
                  '<button type="button" id="btn-work-mixto" class="roblox-btn" style="background:#fbbf24;color:#020617;font-weight:900;padding:10px 14px;border-radius:16px;border:2px solid #d97706;box-shadow:0 4px 0 #b45309;display:flex;align-items:center;justify-content:space-between;gap:8px;">',
                    '<div style="display:flex;align-items:center;gap:8px;text-align:left;"><span style="font-size:1.5rem;">⛏️</span><div><div style="font-size:0.85rem;line-height:1.15;">Trabajo Mixto 3.º Primaria</div><div style="font-size:11px;font-weight:700;color:#451a03;">Gana <span class="preview-reward-txt">+4,50 €</span> por acierto</div></div></div>',
                    '<span style="background:#0f172a;color:#fcd34d;font-size:11px;font-weight:900;padding:4px 8px;border-radius:12px;flex-shrink:0;">JUGAR ▶</span>',
                  '</button>',
                  '<button type="button" id="btn-work-caja" class="roblox-btn" style="background:#10b981;color:#020617;font-weight:900;padding:10px 14px;border-radius:16px;border:2px solid #047857;box-shadow:0 4px 0 #15803d;display:flex;align-items:center;justify-content:space-between;gap:8px;">',
                    '<div style="display:flex;align-items:center;gap:8px;text-align:left;"><span style="font-size:1.5rem;">🛒</span><div><div style="font-size:0.85rem;line-height:1.15;">Caja y Compras (€)</div><div style="font-size:11px;font-weight:700;color:#022c22;">Billetes, vueltas y cambio</div></div></div>',
                    '<span style="background:#0f172a;color:#6ee7b7;font-size:11px;font-weight:900;padding:4px 8px;border-radius:12px;flex-shrink:0;">CAJA ▶</span>',
                  '</button>',
                '</div>',
                '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding-top:4px;border-top:1px solid #e2e8f0;">',
                  '<button type="button" data-city-filter="both" class="city-filter-btn" style="background:#0f172a;color:#fff;font-weight:800;font-size:11px;padding:6px;border-radius:12px;border:none;cursor:pointer;">🗺️ Mapa + Parcelas</button>',
                  '<button type="button" data-city-filter="map" class="city-filter-btn" style="background:#f1f5f9;color:#334155;font-weight:800;font-size:11px;padding:6px;border-radius:12px;border:none;cursor:pointer;">🏙️ Solo Mapa 2.5D</button>',
                  '<button type="button" data-city-filter="plots" class="city-filter-btn" style="background:#f1f5f9;color:#334155;font-weight:800;font-size:11px;padding:6px;border-radius:12px;border:none;cursor:pointer;">🏗️ Solo Parcelas</button>',
                '</div>',
              '</div>',

              '<div id="city-map-wrapper" style="background:#bae6fd;border-radius:24px;border:4px solid #0f172a;box-shadow:0 7px 0 #0f172a;overflow:hidden;">',
                '<div style="background:#0f172a;color:#fff;padding:8px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;">',
                  '<span style="font-size:0.75rem;font-weight:900;letter-spacing:0.025em;">🗺️ MAPA DE CIUDAD DEL EURO · <span id="map-rank-title" style="color:#fcd34d;">Aldea Inicial</span></span>',
                  '<span style="font-size:10px;font-weight:700;color:#7dd3fc;">Toca cualquier edificio del mapa</span>',
                '</div>',
                '<div style="position:relative;width:100%;background:linear-gradient(180deg,#7dd3fc 0%,#bae6fd 50%,#6ee7b7 100%);">',
                  '<svg id="city-world-svg" viewBox="0 0 640 430" style="width:100%;height:auto;display:block;"></svg>',
                '</div>',
              '</div>',

              '<div id="city-plots-wrapper" class="roblox-studs" style="background-color:rgba(34,197,94,0.95);border-radius:24px;border:4px solid #166534;box-shadow:0 7px 0 #14532d;padding:12px;">',
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap;">',
                  '<span style="background:#0f172a;color:#fff;font-size:0.75rem;font-weight:800;padding:4px 12px;border-radius:9999px;">🏗️ Parcelas de Construcción (3.º Primaria)</span>',
                  '<span style="background:#fff;color:#0f172a;font-size:11px;font-weight:800;padding:4px 10px;border-radius:9999px;">Compra para ganar más €</span>',
                '</div>',
                '<div id="plots-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px;"></div>',
              '</div>',
            '</section>',

            '<section id="view-shop" class="tab-view">',
              '<div style="background:#fff;border-radius:24px;border:4px solid #0f172a;box-shadow:0 6px 0 #0f172a;overflow:hidden;">',
                '<div style="background:#4f46e5;color:#fff;padding:14px 16px;border-bottom:4px solid #0f172a;display:flex;align-items:center;justify-content:space-between;">',
                  '<div style="display:flex;align-items:center;gap:10px;"><span style="font-size:1.5rem;">🏦</span><div><div style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#c7d2fe;">Inversión Urbana</div><h2 style="font-weight:900;font-size:1.125rem;line-height:1.25;margin:0;">Tienda de Mejoras de la Ciudad</h2></div></div>',
                  '<span style="background:#3730a3;font-size:0.75rem;font-weight:800;padding:4px 10px;border-radius:12px;border:1px solid #818cf8;">Paga con €</span>',
                '</div>',
                '<div id="shop-list" style="padding:14px;display:flex;flex-direction:column;gap:12px;"></div>',
              '</div>',
            '</section>',

            '<section id="view-rebirth" class="tab-view">',
              '<div style="background:#fff;border-radius:24px;border:4px solid #0f172a;box-shadow:0 6px 0 #0f172a;overflow:hidden;">',
                '<div style="background:#c026d3;color:#fff;padding:14px 16px;border-bottom:4px solid #0f172a;display:flex;align-items:center;gap:10px;"><span style="font-size:1.5rem;">👑</span><div><div style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#f5d0fe;">Progresión Infinita</div><h2 style="font-weight:900;font-size:1.125rem;line-height:1.25;margin:0;">Prestigio de Alcalde (Rebirth)</h2></div></div>',
                '<div style="padding:16px;display:flex;flex-direction:column;gap:16px;text-align:center;">',
                  '<div style="font-size:2.25rem;">🏙️🌟👑</div>',
                  '<p style="font-size:0.875rem;font-weight:700;color:#334155;line-height:1.6;margin:0;">Cuando la suma de niveles de tus edificios llegue a <strong style="color:#a21caf;">Ciudad Nivel <span id="rebirth-req-lvl">12</span></strong>, puedes ascender de rango: reinicias tus parcelas con <strong style="color:#059669;">20,00 €</strong> iniciales y ganas un <strong style="color:#d97706;">Multiplicador Permanente ×<span id="rebirth-next-mult">2</span></strong> en todos tus premios en euros.</p>',
                  '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;background:#f1f5f9;border-radius:16px;padding:12px;border:2px solid #e2e8f0;">',
                    '<div><div style="font-size:11px;font-weight:700;color:#64748b;">Nivel Ciudad</div><div id="rebirth-cur-lvl" style="font-size:1.25rem;font-weight:900;color:#0f172a;">0</div></div>',
                    '<div><div style="font-size:11px;font-weight:700;color:#64748b;">Necesario</div><div id="rebirth-target-lvl" style="font-size:1.25rem;font-weight:900;color:#c026d3;">12</div></div>',
                    '<div><div style="font-size:11px;font-weight:700;color:#64748b;">Nuevo Multi</div><div style="font-size:1.25rem;font-weight:900;color:#d97706;">×<span id="rebirth-preview-mult">2</span></div></div>',
                  '</div>',
                  '<button type="button" id="btn-do-rebirth" class="roblox-btn" style="width:100%;background:#d946ef;color:#fff;font-weight:900;padding:14px;border-radius:16px;border:2px solid #86198f;box-shadow:0 5px 0 #701a75;font-size:1rem;">🌟 ¡Ascender y Activar Prestigio!</button>',
                '</div>',
              '</div>',
            '</section>',

            '<section id="view-avatar" class="tab-view">',
              '<div style="background:#fff;border-radius:24px;border:4px solid #0f172a;box-shadow:0 6px 0 #0f172a;overflow:hidden;">',
                '<div style="background:#1e293b;color:#fff;padding:14px 16px;border-bottom:4px solid #0f172a;display:flex;align-items:center;gap:10px;"><span style="font-size:1.5rem;">🧱</span><div><div style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#cbd5e1;">Personalización</div><h2 style="font-weight:900;font-size:1.125rem;line-height:1.25;margin:0;">Mi Avatar Roblox & Estadísticas</h2></div></div>',
                '<div style="padding:16px;display:flex;flex-direction:column;gap:14px;">',
                  '<div style="display:flex;flex-direction:column;align-items:center;gap:8px;background:#e0f2fe;border-radius:16px;padding:14px;border:2px solid #7dd3fc;"><svg id="editor-avatar-svg" viewBox="0 0 80 88" style="width:96px;height:96px;"></svg><input type="text" id="input-player-name" maxlength="16" placeholder="Tu nombre de Alcalde..." style="text-align:center;font-weight:900;font-size:1rem;padding:6px 12px;border-radius:12px;border:2px solid #94a3b8;background:#fff;width:224px;" /></div>',
                  '<div><div style="font-size:0.75rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:4px;">Color de Piel</div><div id="picker-skin" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;"></div></div>',
                  '<div><div style="font-size:0.75rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:4px;">Accesorio / Gorra</div><div id="picker-hat" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;"></div></div>',
                  '<div><div style="font-size:0.75rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:4px;">Expresión</div><div id="picker-face" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;"></div></div>',
                  '<div><div style="font-size:0.75rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:4px;">Camiseta</div><div id="picker-shirt" style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;"></div></div>',
                  '<button type="button" id="btn-save-avatar" class="roblox-btn" style="width:100%;background:#10b981;color:#020617;font-weight:900;padding:12px;border-radius:16px;border:2px solid #047857;box-shadow:0 4px 0 #15803d;">✅ Guardar Avatar</button>',
                  '<div style="background:#f1f5f9;border-radius:16px;padding:12px;border:2px solid #e2e8f0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;"><div><div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;">Pruebas Únicas</div><div id="stat-solved" style="font-size:1.125rem;font-weight:900;color:#4338ca;">0</div></div><div><div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;">Mejor Racha</div><div id="stat-best-streak" style="font-size:1.125rem;font-weight:900;color:#d97706;">0</div></div><div><div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;">Total Ganado</div><div id="stat-total-earned" style="font-size:1rem;font-weight:900;color:#059669;">0,00 €</div></div></div>',
                  '<div style="padding-top:8px;border-top:1px solid #e2e8f0;"><button type="button" id="btn-reset-game" style="width:100%;padding:10px;border-radius:12px;border:2px solid #fda4af;background:#fff1f2;color:#be123c;font-weight:800;font-size:0.75rem;cursor:pointer;">🗑️ Reiniciar ciudad desde cero</button><div id="reset-confirm-panel" style="display:none;margin-top:8px;padding:10px;border-radius:12px;background:#ffe4e6;border:1px solid #fda4af;text-align:center;"><div style="font-size:0.75rem;font-weight:900;color:#881337;margin-bottom:8px;">¿Seguro que quieres borrar la ciudad y empezar de nuevo?</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button type="button" id="btn-cancel-reset" style="padding:6px;border-radius:8px;background:#fff;font-weight:700;font-size:0.75rem;border:1px solid #cbd5e1;cursor:pointer;">Cancelar</button><button type="button" id="btn-confirm-reset" style="padding:6px;border-radius:8px;background:#e11d48;color:#fff;font-weight:900;font-size:0.75rem;border:none;cursor:pointer;">Sí, reiniciar</button></div></div></div>',
                '</div>',
              '</div>',
            '</section>',
          '</main>',

          '<nav id="bottom-nav" style="margin-top:14px;padding:8px;background:rgba(15,23,42,0.95);border-radius:16px;border:2px solid #334155;">',
            '<div style="max-width:56rem;margin:0 auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;">',
              '<button type="button" data-nav="city" class="nav-tab-btn roblox-btn" style="background:#10b981;color:#020617;font-weight:900;padding:8px 4px;border-radius:12px;border:2px solid #047857;box-shadow:0 3px 0 #15803d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;"><span style="font-size:1rem;">🏙️</span><span>Ciudad</span></button>',
              '<button type="button" data-nav="shop" class="nav-tab-btn roblox-btn" style="background:#1e293b;color:#e2e8f0;font-weight:900;padding:8px 4px;border-radius:12px;border:2px solid #475569;box-shadow:0 3px 0 #334155;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;"><span style="font-size:1rem;">🏦</span><span>Mejoras</span></button>',
              '<button type="button" data-nav="rebirth" class="nav-tab-btn roblox-btn" style="background:#1e293b;color:#e2e8f0;font-weight:900;padding:8px 4px;border-radius:12px;border:2px solid #475569;box-shadow:0 3px 0 #334155;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;"><span style="font-size:1rem;">👑</span><span>Prestigio</span></button>',
              '<button type="button" data-nav="avatar" class="nav-tab-btn roblox-btn" style="background:#1e293b;color:#e2e8f0;font-weight:900;padding:8px 4px;border-radius:12px;border:2px solid #475569;box-shadow:0 3px 0 #334155;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;"><span style="font-size:1rem;">🧱</span><span>Avatar</span></button>',
            '</div>',
          '</nav>',

          '<div id="modal-quiz" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.8);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:10px;overflow-y:auto;">',
            '<div style="background:#fff;width:100%;max-width:32rem;border-radius:24px;border:4px solid #0f172a;box-shadow:0 8px 0 #0f172a;overflow:hidden;margin:auto;">',
              '<div style="background:#0284c7;color:#fff;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:4px solid #0f172a;">',
                '<div style="display:flex;align-items:center;gap:8px;min-width:0;"><span id="quiz-subj-icon" style="font-size:1.25rem;background:rgba(255,255,255,0.2);padding:6px;border-radius:12px;flex-shrink:0;">🧮</span><div style="min-width:0;"><div id="quiz-mode-label" style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#e0f2fe;">Contrato Ciudad del Euro · 3.º</div><div id="quiz-subj-title" style="font-weight:900;font-size:0.95rem;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Mates</div></div></div>',
                '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;"><span id="quiz-streak-pill" style="background:#fbbf24;color:#020617;font-weight:900;font-size:11px;padding:4px 8px;border-radius:9999px;border:2px solid #0f172a;">🔥 ×1</span><button type="button" id="btn-close-quiz" style="background:rgba(15,23,42,0.55);color:#fff;width:32px;height:32px;border-radius:12px;font-weight:900;border:none;cursor:pointer;">✕</button></div>',
              '</div>',
              '<div style="padding:14px;display:flex;flex-direction:column;gap:12px;">',
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;font-weight:700;color:#475569;"><span id="quiz-topic-badge" style="background:#e0e7ff;color:#3730a3;padding:2px 8px;border-radius:8px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Tema 3.º</span><span style="flex-shrink:0;">Recompensa: <strong style="color:#047857;" id="quiz-reward-preview">+4,50 €</strong></span></div>',
                '<div id="quiz-story-box" style="display:none;background:#eef2ff;border-left:4px solid #4f46e5;border-radius:12px;padding:10px;font-size:0.8rem;font-weight:600;color:#1e1b4b;line-height:1.4;"></div>',
                '<div style="background:#f1f5f9;border:2px solid #cbd5e1;border-radius:16px;padding:12px;text-align:center;"><p id="quiz-question-text" style="font-size:0.95rem;font-weight:900;color:#0f172a;line-height:1.35;margin:0;">Cargando reto...</p></div>',
                '<div id="quiz-euro-visual" style="display:none;background:#ecfdf5;border:2px solid #6ee7b7;border-radius:16px;padding:10px;flex-direction:column;gap:8px;"><div style="font-size:11px;font-weight:900;color:#064e3b;text-transform:uppercase;text-align:center;" id="quiz-euro-visual-title">Dinero en la caja</div><div id="quiz-euro-items" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;"></div></div>',
                '<div id="quiz-options-grid" style="display:grid;grid-template-columns:1fr;gap:8px;"></div>',
                '<div id="quiz-keypad-area" style="display:none;flex-direction:column;align-items:center;gap:8px;">',
                  '<div style="display:flex;align-items:center;justify-content:center;gap:8px;background:#0f172a;color:#6ee7b7;padding:8px 16px;border-radius:16px;border:2px solid #334155;width:100%;max-width:20rem;"><span id="quiz-keypad-display" style="font-size:1.5rem;font-weight:900;letter-spacing:0.04em;">0</span><span id="quiz-keypad-unit" style="font-size:1.125rem;font-weight:900;color:#fcd34d;">€</span></div>',
                  '<div id="quiz-keypad-buttons" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;max-width:20rem;">',
                    '<button type="button" data-k="1" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">1</button>',
                    '<button type="button" data-k="2" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">2</button>',
                    '<button type="button" data-k="3" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">3</button>',
                    '<button type="button" data-k="4" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">4</button>',
                    '<button type="button" data-k="5" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">5</button>',
                    '<button type="button" data-k="6" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">6</button>',
                    '<button type="button" data-k="7" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">7</button>',
                    '<button type="button" data-k="8" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">8</button>',
                    '<button type="button" data-k="9" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">9</button>',
                    '<button type="button" data-k="," class="roblox-btn" style="height:44px;border-radius:12px;background:#fef3c7;border:2px solid #fbbf24;font-weight:900;font-size:1.25rem;">,</button>',
                    '<button type="button" data-k="0" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">0</button>',
                    '<button type="button" data-k="DEL" class="roblox-btn" style="height:44px;border-radius:12px;background:#ffe4e6;border:2px solid #fda4af;color:#9f1239;font-weight:900;font-size:0.75rem;">⌫ BORRAR</button>',
                  '</div>',
                  '<button type="button" id="btn-keypad-submit" class="roblox-btn" style="width:100%;max-width:20rem;background:#0ea5e9;color:#fff;font-weight:900;padding:10px;border-radius:12px;border:2px solid #0369a1;box-shadow:0 3px 0 #0369a1;font-size:0.875rem;">✔ Comprobar Resultado</button>',
                '</div>',
                '<div id="quiz-cash-builder" style="display:none;flex-direction:column;gap:8px;">',
                  '<div style="background:#0f172a;color:#fff;border-radius:16px;padding:10px;display:flex;align-items:center;justify-content:space-between;"><span style="font-size:0.75rem;font-weight:700;color:#cbd5e1;">Has puesto en el mostrador:</span><span id="cash-builder-total" style="font-size:1.125rem;font-weight:900;color:#6ee7b7;">0,00 €</span></div>',
                  '<div id="cash-denoms-grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">',
                    '<button type="button" data-cents="2000" class="roblox-btn euro-bill" style="background:#bae6fd;border-color:#0ea5e9;color:#082f49;padding:8px;font-size:0.75rem;">20 €</button>',
                    '<button type="button" data-cents="1000" class="roblox-btn euro-bill" style="background:#fecdd3;border-color:#f43f5e;color:#4c0519;padding:8px;font-size:0.75rem;">10 €</button>',
                    '<button type="button" data-cents="500" class="roblox-btn euro-bill" style="background:#e2e8f0;border-color:#64748b;color:#0f172a;padding:8px;font-size:0.75rem;">5 €</button>',
                    '<button type="button" data-cents="200" class="roblox-btn euro-coin" style="background:#fde68a;border-color:#f59e0b;color:#451a03;padding:8px;font-size:0.75rem;">2 €</button>',
                    '<button type="button" data-cents="100" class="roblox-btn euro-coin" style="background:#fef08a;border-color:#eab308;color:#422006;padding:8px;font-size:0.75rem;">1 €</button>',
                    '<button type="button" data-cents="50" class="roblox-btn euro-coin" style="background:#fcd34d;border-color:#d97706;color:#451a03;padding:8px;font-size:0.75rem;">50 c.</button>',
                    '<button type="button" data-cents="20" class="roblox-btn euro-coin" style="background:#fcd34d;border-color:#d97706;color:#451a03;padding:8px;font-size:0.75rem;">20 c.</button>',
                    '<button type="button" data-cents="10" class="roblox-btn euro-coin" style="background:#fcd34d;border-color:#d97706;color:#451a03;padding:8px;font-size:0.75rem;">10 c.</button>',
                  '</div>',
                  '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">',
                    '<button type="button" id="btn-cash-clear" class="roblox-btn" style="background:#ffe4e6;border:2px solid #fda4af;color:#9f1239;font-weight:900;padding:8px;border-radius:12px;font-size:0.75rem;">🗑️ Vaciar</button>',
                    '<button type="button" id="btn-cash-submit" class="roblox-btn" style="background:#10b981;border:2px solid #047857;color:#020617;font-weight:900;padding:8px;border-radius:12px;font-size:0.75rem;">💶 Entregar Dinero</button>',
                  '</div>',
                '</div>',
                '<div id="quiz-feedback" style="display:none;border-radius:16px;padding:12px;border:2px solid transparent;font-size:0.8rem;font-weight:700;"><div id="quiz-fb-title" style="font-weight:900;font-size:0.875rem;margin-bottom:2px;"></div><div id="quiz-fb-expl" style="line-height:1.35;"></div></div>',
                '<button type="button" id="btn-quiz-next" class="roblox-btn" style="width:100%;background:#10b981;color:#020617;font-weight:900;font-size:0.875rem;padding:12px 16px;border-radius:12px;border:2px solid #047857;box-shadow:0 4px 0 #15803d;">⚡ Siguiente Prueba (Nuevo Reto)</button>',
              '</div>',
            '</div>',
          '</div>',

          '<div id="modal-wallet" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.8);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:10px;overflow-y:auto;">',
            '<div style="background:#fff;width:100%;max-width:28rem;border-radius:24px;border:4px solid #0f172a;box-shadow:0 8px 0 #0f172a;overflow:hidden;margin:auto;">',
              '<div style="background:#059669;color:#fff;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;border-bottom:4px solid #0f172a;"><div style="display:flex;align-items:center;gap:8px;"><span style="font-size:1.5rem;">💶</span><div><div style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#d1fae5;">Contabilidad Municipal</div><h3 style="font-weight:900;font-size:1rem;line-height:1.25;margin:0;">Tu Cartera en Euros (€)</h3></div></div><button type="button" data-close-hud-modal="modal-wallet" style="background:rgba(15,23,42,0.5);color:#fff;width:32px;height:32px;border-radius:12px;font-weight:900;border:none;cursor:pointer;">✕</button></div>',
              '<div style="padding:16px;display:flex;flex-direction:column;gap:12px;">',
                '<div style="background:#ecfdf5;border:2px solid #34d399;border-radius:16px;padding:12px;text-align:center;"><div style="font-size:11px;font-weight:800;text-transform:uppercase;color:#065f46;">Saldo Disponible en Caja</div><div id="wallet-modal-balance" style="font-size:1.875rem;font-weight:900;color:#047857;margin-top:2px;">15,00 €</div></div>',
                '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:10px;"><div style="font-size:11px;font-weight:900;color:#475569;text-transform:uppercase;margin-bottom:6px;text-align:center;">Así se forma tu dinero en billetes y monedas:</div><div id="wallet-modal-breakdown" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;"></div></div>',
                '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;"><div style="background:#f1f5f9;border-radius:12px;padding:8px;border:1px solid #e2e8f0;"><div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;">Ganado</div><div id="wallet-stat-earned" style="font-size:0.875rem;font-weight:900;color:#047857;margin-top:2px;">15,00 €</div></div><div style="background:#f1f5f9;border-radius:12px;padding:8px;border:1px solid #e2e8f0;"><div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;">Invertido</div><div id="wallet-stat-spent" style="font-size:0.875rem;font-weight:900;color:#be123c;margin-top:2px;">0,00 €</div></div><div style="background:#f1f5f9;border-radius:12px;padding:8px;border:1px solid #e2e8f0;"><div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;">Aciertos</div><div id="wallet-stat-solved" style="font-size:0.875rem;font-weight:900;color:#4338ca;margin-top:2px;">0</div></div></div>',
                '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:10px;"><div style="font-size:11px;font-weight:900;color:#334155;text-transform:uppercase;margin-bottom:6px;">📋 Últimos movimientos de caja</div><div id="wallet-history-list" style="display:flex;flex-direction:column;gap:4px;max-height:144px;overflow-y:auto;font-size:0.75rem;"></div></div>',
                '<button type="button" id="btn-wallet-go-shop" class="roblox-btn" style="width:100%;background:#10b981;color:#020617;font-weight:900;padding:12px;border-radius:16px;border:2px solid #047857;box-shadow:0 4px 0 #15803d;font-size:0.875rem;">🛒 Practicar Compras y Cambio (€)</button>',
              '</div>',
            '</div>',
          '</div>',

          '<div id="modal-streak" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.8);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:10px;overflow-y:auto;">',
            '<div style="background:#fff;width:100%;max-width:28rem;border-radius:24px;border:4px solid #0f172a;box-shadow:0 8px 0 #0f172a;overflow:hidden;margin:auto;">',
              '<div style="background:#f59e0b;color:#020617;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;border-bottom:4px solid #0f172a;"><div style="display:flex;align-items:center;gap:8px;"><span style="font-size:1.5rem;">⚡</span><div><div style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#451a03;">Fórmula de Ingresos</div><h3 style="font-weight:900;font-size:1rem;line-height:1.25;margin:0;">Ganancia por Acierto & Racha</h3></div></div><button type="button" data-close-hud-modal="modal-streak" style="background:rgba(15,23,42,0.2);color:#020617;width:32px;height:32px;border-radius:12px;font-weight:900;border:none;cursor:pointer;">✕</button></div>',
              '<div style="padding:16px;display:flex;flex-direction:column;gap:12px;">',
                '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:center;"><div style="background:#fffbeb;border:2px solid #fbbf24;border-radius:16px;padding:10px;"><div style="font-size:10px;font-weight:900;text-transform:uppercase;color:#92400e;">Racha Actual</div><div id="streak-modal-current" style="font-size:1.5rem;font-weight:900;color:#d97706;margin-top:2px;">0 🔥</div></div><div style="background:#eef2ff;border:2px solid #a5b4fc;border-radius:16px;padding:10px;"><div style="font-size:10px;font-weight:900;text-transform:uppercase;color:#3730a3;">Mejor Racha</div><div id="streak-modal-best" style="font-size:1.5rem;font-weight:900;color:#4338ca;margin-top:2px;">0 🏆</div></div></div>',
                '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:6px;font-size:0.75rem;font-weight:700;">',
                  '<div style="font-size:11px;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:2px;">Cálculo exacto de tu premio actual:</div>',
                  '<div style="display:flex;justify-content:space-between;"><span style="color:#475569;">• Sueldo base inicial + Central Solar:</span><span id="calc-base-val" style="font-weight:900;color:#0f172a;">4,50 €</span></div>',
                  '<div style="display:flex;justify-content:space-between;"><span style="color:#475569;">• Bonus por tus edificios construidos:</span><span id="calc-buildings-val" style="font-weight:900;color:#047857;">+0,00 €</span></div>',
                  '<div style="display:flex;justify-content:space-between;"><span style="color:#475569;">• Multiplicador Caja Turbo + Robot:</span><span id="calc-upgrades-mult" style="font-weight:900;color:#4338ca;">×1,00</span></div>',
                  '<div style="display:flex;justify-content:space-between;"><span style="color:#475569;">• Bonus por Racha actual (<span id="calc-streak-n">0</span> seguidos):</span><span id="calc-streak-mult" style="font-weight:900;color:#d97706;">×1,00</span></div>',
                  '<div style="display:flex;justify-content:space-between;"><span style="color:#475569;">• Multiplicador de Prestigio:</span><span id="calc-prestige-mult" style="font-weight:900;color:#a21caf;">×1</span></div>',
                  '<div style="border-top:2px dashed #cbd5e1;padding-top:6px;margin-top:4px;display:flex;justify-content:space-between;align-items:center;font-size:0.875rem;"><span style="font-weight:900;color:#0f172a;">TOTAL POR CADA ACIERTO:</span><span id="calc-total-val" style="font-weight:900;color:#047857;font-size:1rem;">+4,50 €</span></div>',
                '</div>',
                '<div style="background:#f0f9ff;border:2px solid #7dd3fc;border-radius:16px;padding:10px;font-size:0.75rem;font-weight:700;color:#082f49;line-height:1.35;">🎁 <strong>Premios Extra de Racha:</strong> Cada <strong>3 aciertos seguidos</strong> recibes un extra automático en euros, y cada <strong>5 aciertos seguidos</strong> abres un <strong>Cofre Bonus Municipal</strong> con premio doble.</div>',
                '<button type="button" id="btn-streak-go-play" class="roblox-btn" style="width:100%;background:#fbbf24;color:#020617;font-weight:900;padding:12px;border-radius:16px;border:2px solid #d97706;box-shadow:0 4px 0 #b45309;font-size:0.875rem;">⚡ Hacer Reto Mixto y Subir Racha</button>',
              '</div>',
            '</div>',
          '</div>',

          '<div id="modal-buildings" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.8);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:10px;overflow-y:auto;">',
            '<div style="background:#fff;width:100%;max-width:28rem;border-radius:24px;border:4px solid #0f172a;box-shadow:0 8px 0 #0f172a;overflow:hidden;margin:auto;">',
              '<div style="background:#0284c7;color:#fff;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;border-bottom:4px solid #0f172a;"><div style="display:flex;align-items:center;gap:8px;"><span style="font-size:1.5rem;">🏗️</span><div><div style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#e0f2fe;">Plan Urbanístico 3.º Primaria</div><h3 style="font-weight:900;font-size:1rem;line-height:1.25;margin:0;">Edificios & Próxima Obra</h3></div></div><button type="button" data-close-hud-modal="modal-buildings" style="background:rgba(15,23,42,0.5);color:#fff;width:32px;height:32px;border-radius:12px;font-weight:900;border:none;cursor:pointer;">✕</button></div>',
              '<div style="padding:16px;display:flex;flex-direction:column;gap:12px;">',
                '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:center;"><div style="background:#f0f9ff;border:2px solid #7dd3fc;border-radius:16px;padding:8px;"><div style="font-size:10px;font-weight:900;text-transform:uppercase;color:#075985;">Solares Construidos</div><div id="bldg-modal-built" style="font-size:1.25rem;font-weight:900;color:#082f49;">0 / 10</div></div><div style="background:#ecfdf5;border:2px solid #6ee7b7;border-radius:16px;padding:8px;"><div style="font-size:10px;font-weight:900;text-transform:uppercase;color:#047857;">Nivel Total Ciudad</div><div id="bldg-modal-level" style="font-size:1.25rem;font-weight:900;color:#064e3b;">0</div></div></div>',
                '<div id="next-build-card" style="background:#fffbeb;border:2px solid #fbbf24;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px;"><div style="display:flex;align-items:center;justify-content:space-between;"><span style="font-size:10px;font-weight:900;text-transform:uppercase;background:#fcd34d;color:#451a03;padding:2px 8px;border-radius:9999px;">🎯 ¿Qué toca construir ahora?</span><span id="next-build-icon" style="font-size:1.25rem;">🧮</span></div><div><div id="next-build-title" style="font-weight:900;color:#0f172a;font-size:0.9rem;">Banco de Mates (Mates)</div><div id="next-build-status" style="font-size:0.75rem;font-weight:700;color:#334155;margin-top:2px;">Coste: 20,00 € · Tienes: 15,00 €</div></div><button type="button" id="btn-next-build-action" class="roblox-btn" style="width:100%;background:#10b981;color:#020617;font-weight:900;padding:10px;border-radius:12px;border:2px solid #047857;box-shadow:0 3px 0 #15803d;font-size:0.8rem;">🏗️ Construir ahora</button></div>',
                '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:10px;"><div style="font-size:11px;font-weight:900;text-transform:uppercase;color:#475569;margin-bottom:6px;">Estado de los 10 edificios de la ciudad:</div><div id="bldg-modal-list" style="display:flex;flex-direction:column;gap:6px;max-height:176px;overflow-y:auto;"></div></div>',
              '</div>',
            '</div>',
          '</div>',

          '<div id="toast-banner" style="position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:10000;background:rgba(15,23,42,0.95);color:#fff;font-weight:800;font-size:0.75rem;padding:8px 16px;border-radius:9999px;border:2px solid #34d399;box-shadow:0 10px 15px -3px rgba(0,0,0,0.2);opacity:0;pointer-events:none;transition:opacity 0.2s ease;max-width:92vw;text-align:center;">Mensaje</div>',
        '</div>'
      ].join('');

      function $(id) {
        return container.querySelector('#' + id);
      }
      function $all(sel) {
        return Array.from(container.querySelectorAll(sel));
      }

      function renderCityMapSVG() {
        const svg = $('city-world-svg');
        const totalLvl = getCityTotalLevel();
        const builtCount = getBuiltCount();
        $('map-rank-title').textContent = getCityRankName(totalLvl);

        const sel = BUILDINGS.find(function (b) { return b.id === state.selectedPlotId; }) || BUILDINGS[0];

        const trees = builtCount >= 1 ? [
          '<g>',
            '<rect x="44" y="168" width="6" height="12" fill="#78350f"/>',
            '<rect x="35" y="150" width="24" height="20" rx="5" fill="#15803d" stroke="#0f172a" stroke-width="1.5"/>',
            '<rect x="588" y="172" width="6" height="12" fill="#78350f"/>',
            '<rect x="579" y="154" width="24" height="20" rx="5" fill="#16a34a" stroke="#0f172a" stroke-width="1.5"/>',
          '</g>'
        ].join('') : '';

        const fountain = totalLvl >= 4 ? [
          '<g>',
            '<ellipse cx="320" cy="242" rx="34" ry="18" fill="#38bdf8" stroke="#0f172a" stroke-width="2.5"/>',
            '<ellipse cx="320" cy="240" rx="22" ry="11" fill="#bae6fd"/>',
            '<path d="M320 240 Q312 222 306 232 M320 240 Q328 222 334 232" stroke="#ffffff" stroke-width="2.5" fill="none"/>',
          '</g>'
        ].join('') : [
          '<circle cx="320" cy="242" r="24" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5"/>',
          '<circle cx="320" cy="242" r="10" fill="#facc15"/>'
        ].join('');

        const car = builtCount >= 2 ? [
          '<g class="anim-car">',
            '<rect x="0" y="173" width="34" height="12" rx="3" fill="#ef4444" stroke="#0f172a" stroke-width="1.8"/>',
            '<rect x="6" y="166" width="20" height="8" rx="2" fill="#fecaca" stroke="#0f172a" stroke-width="1.5"/>',
            '<circle cx="8" cy="186" r="4" fill="#0f172a"/>',
            '<circle cx="26" cy="186" r="4" fill="#0f172a"/>',
          '</g>'
        ].join('') : '';

        const balloon = totalLvl >= 8 ? [
          '<g class="anim-balloon">',
            '<ellipse cx="485" cy="48" rx="18" ry="22" fill="#f43f5e" stroke="#0f172a" stroke-width="2"/>',
            '<path d="M477 68 L480 78 L490 78 L493 68" stroke="#0f172a" stroke-width="1.5" fill="#d97706"/>',
            '<text x="485" y="52" text-anchor="middle" fill="#fff" font-size="11" font-weight="900">€</text>',
          '</g>'
        ].join('') : '';

        const buildingsMarkup = BUILDINGS.map(function (b) {
          return renderBuildingOnMapSVG(b, state.levels[b.id] || 0, b.id === state.selectedPlotId);
        }).join('');

        const avX = Math.min(595, Math.max(45, sel.mapX + 34));
        const avY = sel.mapY + 4;
        const avatarOnMap = [
          '<g class="anim-avatar" transform="translate(' + (avX - 14) + ', ' + (avY - 26) + ')">',
            '<rect x="7" y="16" width="14" height="12" rx="2" fill="' + state.avatar.shirt + '" stroke="#0f172a" stroke-width="1.6"/>',
            '<rect x="6" y="2" width="16" height="14" rx="3" fill="' + state.avatar.skin + '" stroke="#0f172a" stroke-width="1.6"/>',
            '<circle cx="11" cy="8" r="1.4" fill="#0f172a"/><circle cx="17" cy="8" r="1.4" fill="#0f172a"/>',
            '<path d="M11 12 Q14 14.5 17 12" stroke="#0f172a" stroke-width="1.4" fill="none"/>',
            '<rect x="8" y="28" width="5" height="7" fill="#1e293b"/><rect x="15" y="28" width="5" height="7" fill="#1e293b"/>',
          '</g>'
        ].join('');

        svg.innerHTML = [
          '<rect x="0" y="0" width="640" height="62" fill="#7dd3fc"/>',
          '<g fill="#ffffff" opacity="0.9"><rect x="55" y="16" width="54" height="14" rx="5"/><rect x="68" y="10" width="28" height="10" rx="4"/><rect x="290" y="14" width="64" height="15" rx="5"/><rect x="306" y="8" width="32" height="10" rx="4"/></g>',
          balloon,
          '<rect x="14" y="54" width="612" height="362" rx="22" fill="#4ade80" stroke="#15803d" stroke-width="4"/>',
          '<rect x="24" y="166" width="592" height="26" rx="6" fill="#334155"/>',
          '<rect x="24" y="294" width="592" height="26" rx="6" fill="#334155"/>',
          '<rect x="307" y="64" width="26" height="342" rx="6" fill="#334155"/>',
          '<line x1="36" y1="179" x2="604" y2="179" stroke="#f8fafc" stroke-width="2" stroke-dasharray="10 10"/>',
          '<line x1="36" y1="307" x2="604" y2="307" stroke="#f8fafc" stroke-width="2" stroke-dasharray="10 10"/>',
          '<line x1="320" y1="74" x2="320" y2="396" stroke="#f8fafc" stroke-width="2" stroke-dasharray="10 10"/>',
          fountain,
          trees,
          car,
          buildingsMarkup,
          avatarOnMap
        ].join('');
      }

      function renderHUD() {
        $('hud-player-name').textContent = state.playerName;
        $('hud-prestige-mult').textContent = state.prestige;
        $('hud-city-level').textContent = getCityTotalLevel();
        $('hud-euros').textContent = formatEuros(state.eurosCents);
        const rewardFormatted = '+' + formatEuros(getRewardPerHitCents());
        $('hud-reward-hit').textContent = rewardFormatted;
        $('hud-streak-mini').textContent = state.streak + '🔥';
        $all('.preview-reward-txt').forEach(function (el) { el.textContent = rewardFormatted; });
        $('hud-buildings-count').textContent = getBuiltCount() + '/10';
        $('unique-solved-count').textContent = state.uniqueSolved;
        $('hud-streak').textContent = state.streak;
        $('btn-toggle-sound').textContent = state.soundOn ? '🔊' : '🔇';
        renderRobloxAvatarSVG($('hud-avatar-svg'), false);
      }

      function openWalletModal() {
        $('wallet-modal-balance').textContent = formatEuros(state.eurosCents);
        $('wallet-stat-earned').textContent = formatEuros(state.totalEarnedCents);
        $('wallet-stat-spent').textContent = formatEuros(state.totalSpentCents || 0);
        $('wallet-stat-solved').textContent = state.uniqueSolved;

        const tokens = decomposeCentsIntoEuroTokens(state.eurosCents);
        const box = $('wallet-modal-breakdown');
        if (tokens.length === 0) {
          box.innerHTML = '<span style="font-size:0.75rem;font-weight:700;color:#64748b;">Cartera vacía (0,00 €). ¡Haz una prueba para cobrar!</span>';
        } else {
          box.innerHTML = renderEuroTokensHTML(tokens);
        }

        const histList = $('wallet-history-list');
        if (!state.transactions || state.transactions.length === 0) {
          histList.innerHTML = '<div style="color:#64748b;font-weight:700;text-align:center;padding:8px;">Aún no hay movimientos registrados.</div>';
        } else {
          histList.innerHTML = state.transactions.map(function (tx) {
            const isIn = tx.type === 'in';
            return [
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;padding:6px 10px;border-radius:12px;border:1px solid #e2e8f0;">',
                '<div style="min-width:0;"><div style="font-weight:800;color:#1e293b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + (isIn ? '➕' : '🏗️') + ' ' + tx.label + '</div><div style="font-size:10px;font-weight:700;color:#94a3b8;">' + tx.time + '</div></div>',
                '<span style="font-weight:900;flex-shrink:0;color:' + (isIn ? '#059669' : '#e11d48') + ';">' + (isIn ? '+' : '-') + formatEuros(tx.amountCents) + '</span>',
              '</div>'
            ].join('');
          }).join('');
        }

        const m = $('modal-wallet');
        m.style.display = 'flex';
      }

      function openStreakModal() {
        const baseCents = 450 + (state.upgrades.parque_solar * 500);
        const bldgBonus = getTotalBuildingsBonusCents();
        const cajaMult = 1 + (state.upgrades.caja_rapida * 0.30);
        const robotMult = state.upgrades.robot_alcalde > 0 ? 2 : 1;
        const upgradesCombinedMult = cajaMult * robotMult;
        const streakStep = 0.15 + (state.upgrades.bonus_racha * 0.08);
        const streakMult = 1 + Math.min(2.5, state.streak * streakStep);

        $('streak-modal-current').textContent = state.streak + ' 🔥';
        $('streak-modal-best').textContent = state.bestStreak + ' 🏆';
        $('calc-base-val').textContent = formatEuros(baseCents);
        $('calc-buildings-val').textContent = '+' + formatEuros(bldgBonus);
        $('calc-upgrades-mult').textContent = '×' + upgradesCombinedMult.toFixed(2).replace('.', ',');
        $('calc-streak-n').textContent = state.streak;
        $('calc-streak-mult').textContent = '×' + streakMult.toFixed(2).replace('.', ',');
        $('calc-prestige-mult').textContent = '×' + state.prestige;
        $('calc-total-val').textContent = '+' + formatEuros(getRewardPerHitCents());

        const m = $('modal-streak');
        m.style.display = 'flex';
      }

      function openBuildingsModal() {
        const builtCount = getBuiltCount();
        const totalLvl = getCityTotalLevel();
        $('bldg-modal-built').textContent = builtCount + ' / 10';
        $('bldg-modal-level').textContent = totalLvl;

        const unbuilt = BUILDINGS.find(function (b) { return (state.levels[b.id] || 0) === 0; });
        let targetB = unbuilt;
        if (!targetB) {
          targetB = BUILDINGS.slice().sort(function (a, b) { return getUpgradeCostCents(a) - getUpgradeCostCents(b); })[0];
        }

        const targetLvl = state.levels[targetB.id] || 0;
        const targetCost = getUpgradeCostCents(targetB);
        const canAfford = state.eurosCents >= targetCost;
        const missing = Math.max(0, targetCost - state.eurosCents);

        $('next-build-icon').textContent = targetB.icon;
        $('next-build-title').textContent = targetLvl === 0
          ? ('Construir ' + targetB.name + ' (' + targetB.subject + ')')
          : ('Subir ' + targetB.name + ' a Nivel ' + (targetLvl + 1));
        $('next-build-status').textContent = canAfford
          ? ('Coste: ' + formatEuros(targetCost) + ' · Tienes: ' + formatEuros(state.eurosCents) + ' (¡Ya puedes construirlo!)')
          : ('Coste: ' + formatEuros(targetCost) + ' · Tienes: ' + formatEuros(state.eurosCents) + ' (Te faltan ' + formatEuros(missing) + ')');

        const actionBtn = $('btn-next-build-action');
        if (canAfford) {
          actionBtn.style.background = '#10b981';
          actionBtn.style.borderColor = '#047857';
          actionBtn.style.boxShadow = '0 3px 0 #15803d';
          actionBtn.style.color = '#020617';
          actionBtn.textContent = targetLvl === 0
            ? ('🏗️ Construir ' + targetB.name + ' por ' + formatEuros(targetCost))
            : ('⬆️ Mejorar a Nv.' + (targetLvl + 1) + ' por ' + formatEuros(targetCost));
          actionBtn.onclick = function () {
            $('modal-buildings').style.display = 'none';
            purchaseBuilding(targetB.id);
          };
        } else {
          actionBtn.style.background = '#fbbf24';
          actionBtn.style.borderColor = '#d97706';
          actionBtn.style.boxShadow = '0 3px 0 #b45309';
          actionBtn.style.color = '#020617';
          actionBtn.textContent = '🎯 Jugar reto de ' + targetB.subject + ' para ganar ' + formatEuros(missing);
          actionBtn.onclick = function () {
            $('modal-buildings').style.display = 'none';
            state.selectedPlotId = targetB.id;
            openQuizModal(targetB.id);
          };
        }

        const listEl = $('bldg-modal-list');
        listEl.innerHTML = BUILDINGS.map(function (b) {
          const lvl = state.levels[b.id] || 0;
          const cost = getUpgradeCostCents(b);
          const bonus = lvl === 0 ? b.bonusCents * state.prestige : getBuildingHitBonusCents(b);
          return [
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;padding:6px 10px;border-radius:12px;border:1px solid #e2e8f0;font-size:0.75rem;">',
              '<div style="display:flex;align-items:center;gap:8px;min-width:0;"><span style="font-size:1rem;flex-shrink:0;">' + b.icon + '</span><div style="min-width:0;"><div style="font-weight:900;color:#0f172a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + b.name + '</div><div style="font-size:10px;font-weight:700;color:' + (lvl === 0 ? '#b45309' : '#047857') + ';">' + (lvl === 0 ? ('Solar · Daría +' + formatEuros(bonus) + '/acierto') : ('Nivel ' + lvl + ' · Aporta +' + formatEuros(bonus) + '/acierto')) + '</div></div></div>',
              '<span style="font-weight:900;font-size:11px;padding:4px 8px;border-radius:8px;flex-shrink:0;background:' + (state.eurosCents >= cost ? '#dcfce7' : '#f1f5f9') + ';color:' + (state.eurosCents >= cost ? '#14532d' : '#475569') + ';">' + formatEuros(cost) + '</span>',
            '</div>'
          ].join('');
        }).join('');

        const m = $('modal-buildings');
        m.style.display = 'flex';
      }

      function purchaseBuilding(buildingId) {
        const b = BUILDINGS.find(function (x) { return x.id === buildingId; });
        if (!b) return;
        const cost = getUpgradeCostCents(b);
        if (state.eurosCents < cost) return;
        state.eurosCents -= cost;
        state.totalSpentCents = (state.totalSpentCents || 0) + cost;
        state.levels[b.id] = (state.levels[b.id] || 0) + 1;
        state.selectedPlotId = b.id;
        recordTransaction('out', b.name + ' (Nv.' + state.levels[b.id] + ')', cost);
        sfxBuild();
        saveState();
        renderHUD();
        renderCityMapSVG();
        renderPlotsGrid(b.id);
        showToast('🏗️ ¡' + b.name + ' Nv.' + state.levels[b.id] + '! Ahora ganas ' + formatEuros(getRewardPerHitCents()) + ' por acierto');
      }

      function renderPlotsGrid(animatedId) {
        const grid = $('plots-grid');
        grid.innerHTML = BUILDINGS.map(function (b) {
          const lvl = state.levels[b.id] || 0;
          const costCents = getUpgradeCostCents(b);
          const canAfford = state.eurosCents >= costCents;
          const isSelected = state.selectedPlotId === b.id;
          const bonusCents = getBuildingHitBonusCents(b);

          return [
            '<div class="' + (animatedId === b.id ? 'build-pop ' : '') + '" style="border-radius:16px;padding:10px;border:2px solid ' + (lvl === 0 ? '#d97706' : '#0f172a') + ';border-bottom-width:4px;background:' + (lvl === 0 ? '#fffbeb' : '#ffffff') + ';display:flex;flex-direction:column;justify-content:space-between;gap:6px;box-shadow:0 4px 6px -1px rgba(0,0,0,0.1);' + (isSelected ? 'outline:2px solid #fcd34d;' : '') + '">',
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;"><span style="font-size:9px;font-weight:900;padding:2px 6px;border-radius:4px;background:' + (lvl === 0 ? '#fcd34d' : '#0f172a') + ';color:' + (lvl === 0 ? '#451a03' : '#ffffff') + ';">' + (lvl === 0 ? 'SOLAR' : ('NV. ' + lvl)) + '</span><span style="font-size:1rem;">' + b.icon + '</span></div>',
              '<div><div style="font-size:0.75rem;font-weight:900;color:#0f172a;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + b.name + '</div><div style="font-size:10px;font-weight:700;color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + b.subject + '</div><div style="font-size:11px;font-weight:800;margin-top:2px;color:' + (lvl === 0 ? '#92400e' : '#047857') + ';">' + (lvl === 0 ? ('+' + formatEuros(b.bonusCents * state.prestige) + ' / acierto') : ('⚡ +' + formatEuros(bonusCents) + ' / acierto')) + '</div></div>',
              '<div style="display:flex;flex-direction:column;gap:4px;padding-top:2px;">',
                '<button type="button" data-action="buy-plot" data-building-id="' + b.id + '" ' + (!canAfford ? 'disabled' : '') + ' class="roblox-btn" style="width:100%;padding:6px;border-radius:12px;border:2px solid ' + (canAfford ? '#047857' : '#94a3b8') + ';background:' + (canAfford ? '#10b981' : '#e2e8f0') + ';color:' + (canAfford ? '#020617' : '#64748b') + ';font-weight:900;font-size:11px;box-shadow:0 2px 0 rgba(15,23,42,0.35);">' + (lvl === 0 ? ('Comprar ' + formatEuros(costCents)) : ('Mejorar ' + formatEuros(costCents))) + '</button>',
                '<button type="button" data-action="practice-plot" data-building-id="' + b.id + '" class="roblox-btn" style="width:100%;padding:4px 6px;border-radius:8px;border:1px solid #38bdf8;background:#e0f2fe;color:#082f49;font-weight:800;font-size:10px;">🎯 Ganar € aquí</button>',
              '</div>',
            '</div>'
          ].join('');
        }).join('');
      }

      function renderShopList() {
        const list = $('shop-list');
        list.innerHTML = SHOP_UPGRADES.map(function (u) {
          const curLvl = state.upgrades[u.id] || 0;
          const isMax = curLvl >= u.maxLevel;
          const costCents = Math.round((u.baseCostCents * Math.pow(u.scale, curLvl)) / 25) * 25;
          const canBuy = !isMax && state.eurosCents >= costCents;

          return [
            '<div style="background:#f8fafc;border-radius:16px;padding:12px;border:2px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:10px;">',
              '<div style="display:flex;align-items:center;gap:10px;min-width:0;"><div style="width:44px;height:44px;border-radius:12px;background:#e0e7ff;border:2px solid #a5b4fc;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0;">' + u.icon + '</div><div style="min-width:0;"><div style="font-weight:900;color:#0f172a;font-size:0.875rem;line-height:1.2;">' + u.name + ' <span style="display:inline-block;font-size:10px;background:#4f46e5;color:#fff;padding:2px 6px;border-radius:9999px;">Nv.' + curLvl + '/' + u.maxLevel + '</span></div><p style="font-size:11px;font-weight:600;color:#475569;margin:2px 0 0;line-height:1.35;">' + u.desc + '</p></div></div>',
              '<button type="button" data-action="buy-shop" data-upgrade-id="' + u.id + '" ' + (!canBuy ? 'disabled' : '') + ' class="roblox-btn" style="flex-shrink:0;padding:10px 12px;border-radius:12px;font-weight:900;font-size:0.75rem;border:2px solid ' + (isMax ? '#cbd5e1' : '#047857') + ';background:' + (isMax ? '#e2e8f0' : '#10b981') + ';color:' + (isMax ? '#64748b' : '#020617') + ';' + (!isMax ? 'box-shadow:0 3px 0 #15803d;' : '') + '">' + (isMax ? 'MÁX' : formatEuros(costCents)) + '</button>',
            '</div>'
          ].join('');
        }).join('');
      }

      function renderRebirthView() {
        const cityLvl = getCityTotalLevel();
        const req = 12 + (state.prestige - 1) * 10;
        const nextMult = state.prestige + 1;
        $('rebirth-req-lvl').textContent = req;
        $('rebirth-target-lvl').textContent = req;
        $('rebirth-cur-lvl').textContent = cityLvl;
        $('rebirth-next-mult').textContent = nextMult;
        $('rebirth-preview-mult').textContent = nextMult;
        $('btn-do-rebirth').disabled = cityLvl < req;
      }

      function renderAvatarView() {
        renderRobloxAvatarSVG($('editor-avatar-svg'), true);
        $('input-player-name').value = state.playerName;
        $('stat-solved').textContent = state.uniqueSolved;
        $('stat-best-streak').textContent = state.bestStreak;
        $('stat-total-earned').textContent = formatEuros(state.totalEarnedCents);

        const skins = ['#fde047', '#fed7aa', '#d97706', '#93c5fd', '#86efac'];
        $('picker-skin').innerHTML = skins.map(function (c) {
          return '<button type="button" data-skin="' + c + '" style="height:36px;border-radius:12px;border:2px solid ' + (state.avatar.skin === c ? '#0f172a' : '#cbd5e1') + ';background:' + c + ';cursor:pointer;' + (state.avatar.skin === c ? 'transform:scale(1.05);' : '') + '"></button>';
        }).join('');
        $all('[data-skin]').forEach(function (b) {
          b.addEventListener('click', function () {
            state.avatar.skin = b.getAttribute('data-skin');
            renderAvatarView();
          });
        });

        const hats = [
          { id: 'cap_blue', label: '🧢 Gorra' },
          { id: 'crown', label: '👑 Rey' },
          { id: 'headphones', label: '🎧 DJ' },
          { id: 'viking', label: '🛡️ Casco' },
          { id: 'none', label: '🟨 Libre' }
        ];
        $('picker-hat').innerHTML = hats.map(function (h) {
          return '<button type="button" data-hat="' + h.id + '" style="padding:8px 4px;border-radius:12px;border:2px solid ' + (state.avatar.hat === h.id ? '#0284c7' : '#e2e8f0') + ';background:' + (state.avatar.hat === h.id ? '#e0f2fe' : '#f8fafc') + ';font-size:11px;font-weight:800;cursor:pointer;">' + h.label + '</button>';
        }).join('');
        $all('[data-hat]').forEach(function (b) {
          b.addEventListener('click', function () {
            state.avatar.hat = b.getAttribute('data-hat');
            renderAvatarView();
          });
        });

        const faces = [
          { id: 'smile', label: '😊 Feliz' },
          { id: 'cool', label: '😎 Pro' },
          { id: 'hero', label: '😁 Épico' },
          { id: 'wink', label: '😉 Guiño' }
        ];
        $('picker-face').innerHTML = faces.map(function (f) {
          return '<button type="button" data-face="' + f.id + '" style="padding:8px 4px;border-radius:12px;border:2px solid ' + (state.avatar.face === f.id ? '#0284c7' : '#e2e8f0') + ';background:' + (state.avatar.face === f.id ? '#e0f2fe' : '#f8fafc') + ';font-size:11px;font-weight:800;cursor:pointer;">' + f.label + '</button>';
        }).join('');
        $all('[data-face]').forEach(function (b) {
          b.addEventListener('click', function () {
            state.avatar.face = b.getAttribute('data-face');
            renderAvatarView();
          });
        });

        const shirts = ['#2563eb', '#dc2626', '#16a34a', '#9333ea', '#f59e0b', '#0f172a'];
        $('picker-shirt').innerHTML = shirts.map(function (c) {
          return '<button type="button" data-shirt="' + c + '" style="height:36px;border-radius:12px;border:2px solid ' + (state.avatar.shirt === c ? '#0f172a' : '#fff') + ';background:' + c + ';cursor:pointer;' + (state.avatar.shirt === c ? 'transform:scale(1.05);' : '') + '"></button>';
        }).join('');
        $all('[data-shirt]').forEach(function (b) {
          b.addEventListener('click', function () {
            state.avatar.shirt = b.getAttribute('data-shirt');
            renderAvatarView();
          });
        });
      }

      let toastTimer = null;
      function showToast(msg) {
        const el = $('toast-banner');
        el.textContent = msg;
        el.style.opacity = '1';
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { el.style.opacity = '0'; }, 2400);
      }

      function applyCityFilterUI() {
        const mapW = $('city-map-wrapper');
        const plotsW = $('city-plots-wrapper');
        mapW.style.display = (state.cityFilter === 'both' || state.cityFilter === 'map') ? 'block' : 'none';
        plotsW.style.display = (state.cityFilter === 'both' || state.cityFilter === 'plots') ? 'block' : 'none';

        $all('.city-filter-btn').forEach(function (btn) {
          const isAct = btn.getAttribute('data-city-filter') === state.cityFilter;
          btn.style.background = isAct ? '#0f172a' : '#f1f5f9';
          btn.style.color = isAct ? '#ffffff' : '#334155';
        });
      }

      /* ===================================================================
         9. DELEGACIÓN DE EVENTOS TÁCTILES INFALIBLE (COMPRAS, MAPA, TIENDA)
         =================================================================== */
      $('plots-grid').addEventListener('click', function (e) {
        const buyBtn = e.target.closest('[data-action="buy-plot"]');
        if (buyBtn && !buyBtn.disabled) {
          const id = buyBtn.getAttribute('data-building-id');
          purchaseBuilding(id);
          return;
        }

        const pracBtn = e.target.closest('[data-action="practice-plot"]');
        if (pracBtn) {
          const id = pracBtn.getAttribute('data-building-id');
          state.selectedPlotId = id;
          renderCityMapSVG();
          renderPlotsGrid();
          openQuizModal(id);
        }
      });

      $('city-world-svg').addEventListener('click', function (e) {
        const node = e.target.closest('[data-map-plot]');
        if (!node) return;
        const id = node.getAttribute('data-map-plot');
        const b = BUILDINGS.find(function (x) { return x.id === id; });
        if (!b) return;
        state.selectedPlotId = id;
        const cost = getUpgradeCostCents(b);
        if (state.eurosCents >= cost) {
          purchaseBuilding(id);
        } else {
          renderCityMapSVG();
          renderPlotsGrid();
          openQuizModal(b.id);
        }
      });

      $('shop-list').addEventListener('click', function (e) {
        const btn = e.target.closest('[data-action="buy-shop"]');
        if (!btn || btn.disabled) return;
        const id = btn.getAttribute('data-upgrade-id');
        const u = SHOP_UPGRADES.find(function (x) { return x.id === id; });
        if (!u) return;
        const curLvl = state.upgrades[id] || 0;
        if (curLvl >= u.maxLevel) return;
        const cost = Math.round((u.baseCostCents * Math.pow(u.scale, curLvl)) / 25) * 25;
        if (state.eurosCents >= cost) {
          state.eurosCents -= cost;
          state.totalSpentCents = (state.totalSpentCents || 0) + cost;
          state.upgrades[id] = curLvl + 1;
          recordTransaction('out', 'Mejora: ' + u.name + ' (Nv.' + state.upgrades[id] + ')', cost);
          sfxBuild();
          saveState();
          renderHUD();
          renderShopList();
          renderPlotsGrid();
          showToast('🏦 ¡' + u.name + ' mejorado a Nv.' + state.upgrades[id] + '!');
        }
      });

      /* ===================================================================
         10. MODAL DE RETOS, TECLADO DE EUROS Y CAJA REGISTRADORA
         =================================================================== */
      function openQuizModal(subjId) {
        activeQuizSubj = subjId || 'mixto';
        const modal = $('modal-quiz');
        modal.style.display = 'flex';
        loadNextQuestion();
      }

      function closeQuizModal() {
        const modal = $('modal-quiz');
        modal.style.display = 'none';
      }

      function completeStep(isCorrect, correctLabel) {
        questionLocked = true;
        const fb = $('quiz-feedback');
        fb.style.display = 'block';
        if (isCorrect) {
          const reward = getRewardPerHitCents();
          state.streak += 1;
          if (state.streak > state.bestStreak) state.bestStreak = state.streak;
          state.uniqueSolved += 1;

          let streakBonusCents = 0;
          let bonusTag = '';
          if (state.streak % 5 === 0) {
            streakBonusCents = reward;
            bonusTag = ' + Cofre Racha ×5 (' + formatEuros(streakBonusCents) + ')';
          } else if (state.streak % 3 === 0) {
            streakBonusCents = Math.round((reward * 0.5) / 5) * 5;
            bonusTag = ' + Extra Racha ×3 (' + formatEuros(streakBonusCents) + ')';
          }

          const totalEarnedNow = reward + streakBonusCents;
          state.eurosCents += totalEarnedNow;
          state.totalEarnedCents += totalEarnedNow;
          const bMeta = BUILDINGS.find(function (b) { return b.id === currentQuestion.subj; });
          recordTransaction('in', 'Reto ' + (bMeta ? bMeta.subject : '3.º') + (bonusTag ? ' (Racha)' : ''), totalEarnedNow);
          sfxCash();
          addPoints(15, currentQuestion.subj || 'mates');

          fb.style.background = '#ecfdf5';
          fb.style.borderColor = '#34d399';
          fb.style.color = '#064e3b';
          $('quiz-fb-title').textContent = '💶 ¡Correcto! +' + formatEuros(reward) + bonusTag;
          $('quiz-fb-expl').textContent = currentQuestion.expl;
        } else {
          state.streak = 0;
          sfxWrong();
          fb.style.background = '#fff1f2';
          fb.style.borderColor = '#fb7185';
          fb.style.color = '#881337';
          $('quiz-fb-title').textContent = '💡 Respuesta correcta: ' + correctLabel;
          $('quiz-fb-expl').textContent = currentQuestion.expl;
        }

        saveState();
        renderHUD();
        renderPlotsGrid();
      }

      function loadNextQuestion() {
        questionLocked = false;
        keypadBuffer = '';
        cashBuilderCents = 0;
        currentQuestion = buildUniqueQuestion(activeQuizSubj);

        const bMeta = BUILDINGS.find(function (b) { return b.id === currentQuestion.subj; }) || BUILDINGS[0];
        $('quiz-subj-icon').textContent = bMeta.icon;
        $('quiz-subj-title').textContent = bMeta.subject;
        $('quiz-topic-badge').textContent = currentQuestion.topic;
        $('quiz-reward-preview').textContent = '+' + formatEuros(getRewardPerHitCents());
        $('quiz-streak-pill').textContent = '🔥 Racha ' + state.streak;
        $('quiz-question-text').textContent = currentQuestion.q;

        const storyBox = $('quiz-story-box');
        if (currentQuestion.story) {
          storyBox.textContent = currentQuestion.story;
          storyBox.style.display = 'block';
        } else {
          storyBox.style.display = 'none';
        }

        const euroVis = $('quiz-euro-visual');
        if (currentQuestion.euroTokens && currentQuestion.euroTokens.length) {
          $('quiz-euro-visual-title').textContent = currentQuestion.euroVisualTitle || 'Dinero:';
          $('quiz-euro-items').innerHTML = renderEuroTokensHTML(currentQuestion.euroTokens);
          euroVis.style.display = 'flex';
        } else {
          euroVis.style.display = 'none';
        }

        $('quiz-feedback').style.display = 'none';

        const optsGrid = $('quiz-options-grid');
        const keypadArea = $('quiz-keypad-area');
        const cashArea = $('quiz-cash-builder');

        optsGrid.style.display = 'none';
        keypadArea.style.display = 'none';
        cashArea.style.display = 'none';

        if (currentQuestion.inputMode === 'choice') {
          optsGrid.style.display = 'grid';
          const letters = ['A', 'B', 'C', 'D'];
          optsGrid.innerHTML = currentQuestion.options.map(function (opt, idx) {
            return [
              '<button type="button" data-opt-idx="' + idx + '" class="roblox-btn" style="background:#fff;color:#0f172a;font-weight:800;font-size:0.85rem;padding:12px;border-radius:16px;border:2px solid #cbd5e1;box-shadow:0 3px 0 #cbd5e1;display:flex;align-items:center;gap:10px;text-align:left;">',
                '<span style="width:28px;height:28px;border-radius:8px;background:#1e293b;color:#fff;font-size:0.75rem;font-weight:900;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + letters[idx] + '</span>',
                '<span style="line-height:1.3;">' + opt + '</span>',
              '</button>'
            ].join('');
          }).join('');
        } else if (currentQuestion.inputMode === 'keypad_int' || currentQuestion.inputMode === 'keypad_euros') {
          keypadArea.style.display = 'flex';
          $('quiz-keypad-display').textContent = '0';
          $('quiz-keypad-unit').textContent = currentQuestion.inputMode === 'keypad_euros' ? '€' : '';
        } else if (currentQuestion.inputMode === 'cash_builder') {
          cashArea.style.display = 'flex';
          $('cash-builder-total').textContent = '0,00 €';
        }
      }

      $('quiz-options-grid').addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-opt-idx]');
        if (!btn || questionLocked) return;
        const chosenIdx = Number(btn.getAttribute('data-opt-idx'));
        const chosen = currentQuestion.options[chosenIdx];
        const ok = chosen === currentQuestion.answer;

        $all('#quiz-options-grid button').forEach(function (b, i) {
          b.disabled = true;
          const val = currentQuestion.options[i];
          if (val === currentQuestion.answer) {
            b.style.background = '#dcfce7';
            b.style.borderColor = '#16a34a';
            b.style.color = '#052e16';
          } else if (i === chosenIdx && !ok) {
            b.style.background = '#ffe4e6';
            b.style.borderColor = '#f43f5e';
            b.style.color = '#4c0519';
          }
        });

        completeStep(ok, currentQuestion.answer);
      });

      $('quiz-keypad-buttons').addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-k]');
        if (!btn || questionLocked) return;
        const k = btn.getAttribute('data-k');
        if (k === 'DEL') {
          keypadBuffer = keypadBuffer.slice(0, -1);
        } else if (k === ',') {
          if (currentQuestion.inputMode === 'keypad_euros' && keypadBuffer.indexOf(',') === -1) {
            keypadBuffer = (keypadBuffer || '0') + ',';
          }
        } else if (keypadBuffer.length < 7) {
          keypadBuffer = keypadBuffer === '0' ? k : (keypadBuffer + k);
        }
        $('quiz-keypad-display').textContent = keypadBuffer || '0';
      });

      $('btn-keypad-submit').addEventListener('click', function () {
        if (questionLocked) return;
        if (!keypadBuffer) {
          showToast('✍️ Escribe tu respuesta antes de comprobar');
          return;
        }
        if (currentQuestion.inputMode === 'keypad_int') {
          const val = parseInt(keypadBuffer.replace(',', ''), 10);
          completeStep(val === currentQuestion.answer, String(currentQuestion.answer));
        } else {
          const normalized = parseFloat(keypadBuffer.replace(',', '.'));
          const enteredCents = Math.round(normalized * 100);
          completeStep(enteredCents === currentQuestion.answer, formatEuros(currentQuestion.answer));
        }
      });

      $('cash-denoms-grid').addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-cents]');
        if (!btn || questionLocked) return;
        cashBuilderCents += Number(btn.getAttribute('data-cents'));
        $('cash-builder-total').textContent = formatEuros(cashBuilderCents);
        playTone(740, 'sine', 0.06, 0);
      });

      $('btn-cash-clear').addEventListener('click', function () {
        if (questionLocked) return;
        cashBuilderCents = 0;
        $('cash-builder-total').textContent = '0,00 €';
      });

      $('btn-cash-submit').addEventListener('click', function () {
        if (questionLocked) return;
        completeStep(cashBuilderCents === currentQuestion.answer, formatEuros(currentQuestion.answer));
      });

      /* ===================================================================
         11. NAVEGACIÓN, PRESTIGIO, AVATAR Y REINICIO
         =================================================================== */
      function switchTab(tabId) {
        $all('.tab-view').forEach(function (v) { v.classList.remove('active'); });
        const target = $('view-' + tabId);
        if (target) target.classList.add('active');

        $all('.nav-tab-btn').forEach(function (btn) {
          const active = btn.getAttribute('data-nav') === tabId;
          btn.style.background = active ? '#10b981' : '#1e293b';
          btn.style.color = active ? '#020617' : '#e2e8f0';
          btn.style.borderColor = active ? '#047857' : '#475569';
          btn.style.boxShadow = active ? '0 3px 0 #15803d' : '0 3px 0 #334155';
        });

        if (tabId === 'city') { renderCityMapSVG(); renderPlotsGrid(); }
        if (tabId === 'shop') renderShopList();
        if (tabId === 'rebirth') renderRebirthView();
        if (tabId === 'avatar') renderAvatarView();
      }

      $all('[data-nav]').forEach(function (el) {
        el.addEventListener('click', function () { switchTab(el.getAttribute('data-nav')); });
      });

      $all('.city-filter-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.cityFilter = btn.getAttribute('data-city-filter');
          saveState();
          applyCityFilterUI();
        });
      });

      $('btn-work-mixto').addEventListener('click', function () { openQuizModal('mixto'); });
      $('btn-work-caja').addEventListener('click', function () { openQuizModal('compras'); });
      $('btn-quiz-next').addEventListener('click', loadNextQuestion);
      $('btn-close-quiz').addEventListener('click', closeQuizModal);

      $('btn-hud-wallet').addEventListener('click', openWalletModal);
      $('btn-hud-streak').addEventListener('click', openStreakModal);
      $('btn-hud-buildings').addEventListener('click', openBuildingsModal);

      $all('[data-close-hud-modal]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-close-hud-modal');
          const el = $(id);
          if (el) el.style.display = 'none';
        });
      });

      $('btn-wallet-go-shop').addEventListener('click', function () {
        $('modal-wallet').style.display = 'none';
        openQuizModal('compras');
      });

      $('btn-streak-go-play').addEventListener('click', function () {
        $('modal-streak').style.display = 'none';
        openQuizModal('mixto');
      });

      $('btn-toggle-sound').addEventListener('click', function () {
        state.soundOn = !state.soundOn;
        saveState();
        renderHUD();
      });

      $('btn-do-rebirth').addEventListener('click', function () {
        const req = 12 + (state.prestige - 1) * 10;
        if (getCityTotalLevel() < req) return;
        state.prestige += 1;
        state.levels = {};
        state.eurosCents = 2000;
        sfxBuild();
        saveState();
        renderHUD();
        renderRebirthView();
        showToast('👑 ¡Prestigio ×' + state.prestige + ' activado! +20,00 € iniciales');
      });

      $('btn-save-avatar').addEventListener('click', function () {
        const val = $('input-player-name').value.trim();
        if (val) state.playerName = val;
        saveState();
        renderHUD();
        renderCityMapSVG();
        showToast('✅ Avatar de Alcalde guardado');
      });

      $('btn-reset-game').addEventListener('click', function () {
        $('reset-confirm-panel').style.display = 'block';
      });
      $('btn-cancel-reset').addEventListener('click', function () {
        $('reset-confirm-panel').style.display = 'none';
      });
      $('btn-confirm-reset').addEventListener('click', function () {
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        state = JSON.parse(JSON.stringify(defaultState));
        seenSignatures.clear();
        $('reset-confirm-panel').style.display = 'none';
        saveState();
        renderHUD();
        switchTab('city');
        showToast('🔄 Ciudad reiniciada a 15,00 €');
      });

      renderHUD();
      applyCityFilterUI();
      renderCityMapSVG();
      renderPlotsGrid();

      return function cleanup() {
        clearTimeout(toastTimer);
        saveState();
  }

  const GAMES_LIST = [
    { id: 'tablas_reto',     icon: '✖️', name: 'Tablas Exprés',        desc: 'Acierta multiplicaciones del 1 al 10 contrarreloj.', badge: '+15 pts', subj: 'mates',    bg: 'bg-mates',    mount: function (h) { return mountGame(this, h); } },
    { id: 'memory_vocab',     icon: '🃏', name: 'Memory Idiomas',       desc: 'Empareja palabras en castellano, valencià e inglés sin repetir.', badge: '+25 pts', subj: 'valencia', bg: 'bg-valencia', mount: function (h) { return mountGame(this, h); } },
    { id: 'sopa_letras',      icon: '🔤', name: 'Sopa de Letras',       desc: 'Cuadrícula 6×6 con varias palabras ocultas en cada ronda.', badge: '+40 pts', subj: 'lengua',   bg: 'bg-lengua',   mount: function (h) { return mountGame(this, h); } },
    { id: 'el_intruso',       icon: '🕵️', name: 'El Intruso',           desc: 'Detecta el elemento que no pertenece al grupo.', badge: '+15 pts', subj: 'cmedio',   bg: 'bg-cmedio',   mount: function (h) { return mountGame(this, h); } },
    { id: 'escalera_calculo', icon: '🪜', name: 'Escalera de Cálculo',  desc: 'Sube peldaños resolviendo sumas y restas.', badge: '+15 pts', subj: 'mates',    bg: 'bg-mates',    mount: function (h) { return mountGame(this, h); } },
    { id: 'ordena_frase',     icon: '🧩', name: 'Ordena la Frase',      desc: 'Forma oraciones correctas en castellano, valencià e inglés.', badge: '+15 pts', subj: 'lengua',   bg: 'bg-lectura',  mount: function (h) { return mountGame(this, h); } },
    { id: 'verdadero_falso',  icon: '✅', name: 'Verdadero o Falso',   desc: 'Responde a retos de ciencias, matemáticas, lengua e inglés.', badge: '+15 pts', subj: 'cmedio',   bg: 'bg-musica',   mount: function (h) { return mountGame(this, h); } },
    { id: 'completa_hueco',   icon: '✍️', name: 'Completa el Hueco',    desc: 'Elige la palabra o número exacto que completa cada reto.', badge: '+15 pts', subj: 'ingles',   bg: 'bg-ingles',   mount: function (h) { return mountGame(this, h); } },
    { id: 'mayor_menor',      icon: '⚖️', name: 'Mayor, Menor o Igual', desc: 'Compara números antes de que termine el tiempo.', badge: '+15 pts', subj: 'mates',    bg: 'bg-plastica', mount: function (h) { return mountGame(this, h); } },
    { id: 'reto_relampago',   icon: '⚡', name: 'Reto Relámpago',       desc: 'Preguntas rápidas variadas de distintas asignaturas.', badge: '+20 pts', subj: 'lectura',  bg: 'bg-efisica',  mount: function (h) { return mountGame(this, h); } },
    {
      id: 'ciudad_euro_3primaria',
      icon: '🏙️',
      name: 'Ciudad del Euro (3.º)',
      desc: 'Construye tu ciudad en 2.5D, cuenta monedas y billetes y resuelve retos de 3.º.',
      badge: '€ · 3.º',
      subj: 'mates',
      bg: 'bg-mates',
      mount: function (h, api) {
        return mountCiudadEuro3Primaria(h, api || {
          addPoints: addPoints,
          randInt: getUtils().randInt,
          pick: getUtils().pick,
          shuffle: getUtils().shuffle
        });
      }
    }
  ];

  window.JUEGOS_EDUCATIVOS = GAMES_LIST;
  window.JUEGOS_UTILS = {
    clearSeenHistory: clearSeenHistory,
    pickNonRepeating: pickNonRepeating
  };
})();
