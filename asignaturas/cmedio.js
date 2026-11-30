/* =========================================================================
   ASIGNATURA: CONOCIMIENTO DEL MEDIO (asignaturas/cmedio.js) - 3.º PRIMARIA
   ========================================================================= */
window.ASIGNATURAS_MODULOS.cmedio = {
  id: 'cmedio',
  name: 'C. Medio',
  icon: '🌍',
  desc: 'Vertebrados e invertebrados, cuerpo, plantas y Tierra',
  bg: 'bg-cmedio',

  topics: [
    'Vertebrados',
    'Invertebrados',
    'Cuerpo y sentidos',
    'Plantas y naturaleza',
    'Agua, paisajes y Tierra'
  ],

  studyTitle: '🌍 Repaso completo de Conocimiento del Medio (3.º Primaria)',
  studyBlocks: {
    vertebrados: {
      label: '🦴 Vertebrados',
      title: '🦴 Animales vertebrados: columna vertebral y 5 grupos',
      items: [
        { es: 'Característica común de todos los vertebrados', va: 'Columna vertebral y esqueleto interno' },
        { es: 'Mamíferos: cubierta, crías y respiración', va: 'Pelo/piel, vivíparos (maman leche), pulmones' },
        { es: 'Aves: cubierta, reproducción y extremidades', va: 'Plumas, pico, dos alas, ovíparos (huevos)' },
        { es: 'Peces: hábitat, cubierta y respiración', va: 'Acuáticos, escamas y aletas, branquias' },
        { es: 'Anfibios: piel, hábitat y cambio de vida', va: 'Piel desnuda y húmeda, agua/tierra, metamorfosis' },
        { es: 'Reptiles: cubierta y desplazamiento', va: 'Escamas duras, reptan o caminan con patas cortas' },
        { es: 'Falsos amigos en vertebrados', va: 'Murciélago y delfín/ballena (mamíferos); serpiente (reptil)' }
      ]
    },
    invertebrados: {
      label: '🐚 Invertebrados',
      title: '🐚 Animales invertebrados: sin columna vertebral',
      items: [
        { es: 'Rasgo principal de los invertebrados', va: 'Sin columna vertebral ni esqueleto interno' },
        { es: 'Insectos (artrópodos): patas y cuerpo', va: '6 patas, antenas; cabeza, tórax y abdomen' },
        { es: 'Arácnidos (artrópodos): patas y sin antenas', va: '8 patas y sin antenas (arañas, escorpiones)' },
        { es: 'Moluscos: cuerpo y protección', va: 'Cuerpo blando; muchos con concha (caracol, almeja, pulpo)' },
        { es: 'Gusanos / anélidos: forma y desplazamiento', va: 'Cuerpo alargado y blando, sin patas (lombriz)' },
        { es: 'Otros invertebrados habituales en primaria', va: 'Estrella de mar, medusa, erizo de mar' }
      ]
    },
    cuerpo: {
      label: '🫀 Cuerpo y Sentidos',
      title: '🫀 Órganos, aparatos y sentidos',
      items: [
        { es: 'Bombea la sangre por todo el cuerpo', va: 'El corazón' },
        { es: 'Toman oxígeno del aire al respirar', va: 'Los pulmones' },
        { es: 'Huesos que protegen el cerebro', va: 'El cráneo' },
        { es: 'Órgano del sentido del gusto', va: 'La lengua' },
        { es: 'Órgano del sentido del tacto', va: 'La piel' },
        { es: 'Hábitos saludables diarios', va: 'Frutas, verduras, agua, higiene y descanso' }
      ]
    },
    naturaleza: {
      label: '🌱 Plantas, Agua y Tierra',
      title: '🌱 Plantas, ciclo del agua, paisajes y Tierra',
      items: [
        { es: 'Fabrican alimento con luz del sol', va: 'Fotosíntesis' },
        { es: 'Parte de la flor que da lugar al fruto', va: 'La flor (tras la polinización)' },
        { es: 'Estados del agua en la naturaleza', va: 'Sólido, líquido y gaseoso' },
        { es: 'Vapor de agua que se enfría y forma nubes', va: 'Condensación' },
        { es: 'Rotación de la Tierra (día y noche)', va: '24 horas (1 día)' },
        { es: 'Traslación alrededor del Sol (estaciones)', va: '365 días (1 año)' },
        { es: 'Conjunto de montañas alineadas / islas cercanas', va: 'Cordillera o sierra / Archipiélago' }
      ]
    }
  },

  questions: [
    // --- VERTEBRADOS ---
    { t: 'Vertebrados', q: '¿Qué tienen en común todos los animales vertebrados?', o: ['Todos saben volar', 'Tienen esqueleto interno con columna vertebral', 'Todos nacen del vientre de su madre', 'Todos tienen branquias'], a: 1, e: 'Todos los vertebrados tienen esqueleto interno y columna vertebral.' },
    { t: 'Vertebrados', q: '¿Cuál es la principal diferencia entre un animal vertebrado y uno invertebrado?', o: ['Los vertebrados tienen columna vertebral y esqueleto interno; los invertebrados no', 'Los vertebrados viven en el agua y los invertebrados en la tierra', 'Los invertebrados siempre tienen alas', 'No hay diferencia en su esqueleto'], a: 0, e: 'La columna vertebral y el esqueleto interno definen a los vertebrados.' },
    { t: 'Vertebrados', q: '¿Qué grupo de vertebrados tiene el cuerpo cubierto de pelo, suele ser vivíparo y alimenta a sus crías con leche?', o: ['Los mamíferos', 'Las aves', 'Los reptiles', 'Los anfibios'], a: 0, e: 'Los mamíferos tienen pelo o piel, suelen nacer del vientre de su madre y maman leche.' },
    { t: 'Vertebrados', q: '¿Qué características definen a las aves?', o: ['Escamas, aletas y branquias', 'Plumas, pico, dos alas y nacen de huevos', 'Piel húmeda y metamorfosis', 'Ocho patas y caparazón'], a: 1, e: 'Las aves son vertebrados ovíparos con plumas, pico y dos alas.' },
    { t: 'Vertebrados', q: '¿Qué grupo de vertebrados vive en el agua, tiene escamas y aletas y respira por branquias?', o: ['Los anfibios', 'Los reptiles', 'Los peces', 'Los mamíferos'], a: 2, e: 'Los peces son acuáticos, tienen escamas y aletas y respiran por branquias.' },
    { t: 'Vertebrados', q: '¿Cuál de estas frases describe mejor a los anfibios?', o: ['Tienen plumas y vuelan alto', 'Tienen piel desnuda y húmeda y pasan por metamorfosis', 'Tienen seis patas y antenas', 'Tienen caparazón y viven en el desierto'], a: 1, e: 'Las ranas y salamandras son anfibios: tienen piel desnuda y húmeda y pasan por metamorfosis.' },
    { t: 'Vertebrados', q: '¿En qué se diferencian normalmente los anfibios de los reptiles?', o: ['Los anfibios tienen piel desnuda y húmeda; los reptiles tienen piel cubierta de escamas', 'Los anfibios tienen plumas y los reptiles pelo', 'Los reptiles respiran por branquias toda su vida', 'Los anfibios son siempre vivíparos'], a: 0, e: 'Los anfibios tienen piel desnuda y húmeda y metamorfosis; los reptiles tienen escamas.' },
    { t: 'Vertebrados', q: '¿Qué tienen en común lagartos, tortugas y serpientes?', o: ['Son reptiles vertebrados y tienen escamas', 'Son insectos con seis patas', 'Son invertebrados con concha', 'Son aves sin alas'], a: 0, e: 'Lagartos, tortugas y serpientes son reptiles vertebrados con escamas.' },
    { t: 'Vertebrados', q: '¿Por qué un delfín o una ballena NO son peces aunque vivan en el mar?', o: ['Porque son invertebrados', 'Porque son mamíferos vertebrados, respiran aire y dan leche a sus crías', 'Porque tienen seis patas', 'Porque ponen huevos con plumas'], a: 1, e: 'Delfines y ballenas son mamíferos marinos vertebrados, no peces.' },
    { t: 'Vertebrados', q: '¿Por qué un murciélago es un mamífero y no un ave?', o: ['Porque tiene escamas', 'Porque no tiene huesos', 'Porque tiene pelo, no tiene plumas ni pico y sus crías maman leche', 'Porque es un insecto'], a: 2, e: 'Aunque vuele, el murciélago es un mamífero vertebrado.' },
    { t: 'Vertebrados', q: '¿Cuál de estos animales SÍ es un vertebrado aunque no tenga patas?', o: ['La lombriz de tierra', 'La serpiente', 'La medusa', 'La babosa'], a: 1, e: 'La serpiente es un reptil y tiene columna vertebral.' },
    { t: 'Vertebrados', q: '¿Qué animal de este grupo SÍ es vertebrado? (El intruso en invertebrados)', o: ['El caballito de mar', 'La estrella de mar', 'La abeja', 'La lombriz'], a: 0, e: 'El caballito de mar es un pez vertebrado; los demás son invertebrados.' },

    // --- INVERTEBRADOS ---
    { t: 'Invertebrados', q: '¿Cuál es la característica principal de los animales invertebrados?', o: ['Tienen caparazón de piedra', 'Viven siempre bajo tierra', 'No tienen columna vertebral ni esqueleto interno', 'No tienen boca ni ojos'], a: 2, e: 'Los invertebrados carecen de columna vertebral y de esqueleto interno.' },
    { t: 'Invertebrados', q: '¿Cuál de estos animales es un INVERTEBRADO?', o: ['El perro', 'El águila', 'El caracol', 'La trucha'], a: 2, e: 'El caracol es un molusco invertebrado: no tiene columna vertebral.' },
    { t: 'Invertebrados', q: '¿Cuántas patas tienen los insectos como la hormiga, la mariposa o la abeja?', o: ['4 patas', '6 patas', '8 patas', '10 patas'], a: 1, e: 'Los insectos son artrópodos con 6 patas y suelen tener antenas.' },
    { t: 'Invertebrados', q: '¿En qué se diferencia una araña de un insecto?', o: ['La araña tiene 8 patas y no tiene antenas; el insecto tiene 6 patas', 'La araña tiene plumas y el insecto pelo', 'La araña es un pez y el insecto un mamífero', 'La araña tiene columna vertebral'], a: 0, e: 'Las arañas son arácnidos (8 patas, sin antenas) y los insectos tienen 6 patas.' },
    { t: 'Invertebrados', q: '¿A qué grupo de invertebrados pertenecen el caracol, el mejillón y el pulpo?', o: ['A los anfibios', 'A los reptiles', 'A los moluscos', 'A los mamíferos'], a: 2, e: 'Los moluscos tienen el cuerpo blando; muchos tienen concha (caracol, mejillón) y otros no (pulpo).' },
    { t: 'Invertebrados', q: '¿Qué animal es el INTRUSO en este grupo de invertebrados?', o: ['La estrella de mar', 'La abeja', 'El cocodrilo', 'La medusa'], a: 2, e: 'El cocodrilo es un reptil vertebrado; la estrella de mar, la abeja y la medusa son invertebrados.' },
    { t: 'Invertebrados', q: '¿Qué animal es el INTRUSO en este grupo de vertebrados?', o: ['La rana', 'La paloma', 'El pulpo', 'El gato'], a: 2, e: 'El pulpo es un molusco invertebrado; rana, paloma y gato son vertebrados.' },
    { t: 'Invertebrados', q: '¿Cómo es el cuerpo de una lombriz de tierra?', o: ['Blando, alargado y sin patas, y es un invertebrado', 'Duro, con plumas y con pico', 'Cubierto de escamas y con aletas', 'Con seis patas y alas'], a: 0, e: 'La lombriz es un invertebrado de cuerpo blando y alargado sin patas.' },
    { t: 'Invertebrados', q: 'Si un animal tiene caparazón o concha para proteger su cuerpo blando y no tiene columna vertebral, es...', o: ['Un mamífero', 'Un ave', 'Un invertebrado', 'Un pez'], a: 2, e: 'Tener concha o caparazón no implica tener columna vertebral: muchos invertebrados se protegen así.' },
    { t: 'Invertebrados', q: '¿Cuál de estos animales marinos es un INVERTEBRADO?', o: ['El tiburón', 'La medusa', 'La sardina', 'La raya'], a: 1, e: 'La medusa es un invertebrado de cuerpo gelatinoso; tiburón, sardina y raya son peces vertebrados.' },

    // --- CUERPO Y SENTIDOS ---
    { t: 'Cuerpo y sentidos', q: '¿Qué órgano bombea la sangre por todo nuestro cuerpo?', o: ['Los pulmones', 'El corazón', 'El estómago', 'Los riñones'], a: 1, e: 'El corazón impulsa la sangre por todo el cuerpo.' },
    { t: 'Cuerpo y sentidos', q: '¿Qué órganos usamos para respirar y tomar oxígeno del aire?', o: ['Los pulmones', 'Los intestinos', 'Los huesos', 'La lengua'], a: 0, e: 'Los pulmones toman oxígeno del aire al inspirar.' },
    { t: 'Cuerpo y sentidos', q: '¿Qué parte del esqueleto protege el cerebro?', o: ['Las costillas', 'El fémur', 'El cráneo', 'La rodilla'], a: 2, e: 'El cráneo protege el cerebro.' },
    { t: 'Cuerpo y sentidos', q: '¿Cuál es el órgano del sentido del gusto y cuál el del tacto?', o: ['Gusto: lengua; tacto: piel', 'Gusto: nariz; tacto: oído', 'Gusto: piel; tacte: lengua', 'Gusto: ojo; tacto: nariz'], a: 0, e: 'La lengua percibe los sabores y la piel percibe el tacto y la temperatura.' },
    { t: 'Cuerpo y sentidos', q: '¿Cuál es el órgano del sentido del oído?', o: ['El oído', 'La nariz', 'La lengua', 'La piel'], a: 0, e: 'El oído nos permite escuchar los sonidos.' },

    // --- PLANTAS Y NATURALEZA ---
    { t: 'Plantas y naturaleza', q: '¿Cómo se llama el proceso por el que las plantas fabrican su propio alimento usando luz solar?', o: ['Respiración', 'Fotosíntesis', 'Evaporación', 'Desembocadura'], a: 1, e: 'En la fotosíntesis, la planta fabrica su alimento con luz solar, agua, aire y sales minerales.' },
    { t: 'Plantas y naturaleza', q: '¿Qué parte de la planta sujeta la planta al suelo y absorbe agua y sales minerales?', o: ['La raíz', 'La flor', 'El fruto', 'La hoja'], a: 0, e: 'La raíz fija la planta al suelo y absorbe agua y sales minerales.' },
    { t: 'Plantas y naturaleza', q: '¿En qué parte de la planta se realiza principalmente la fotosíntesis?', o: ['En las hojas', 'En las raíces', 'En las semillas', 'En la corteza'], a: 0, e: 'Las hojas captan la luz del sol y realizan la fotosíntesis.' },

    // --- AGUA, PAISAJES Y TIERRA ---
    { t: 'Agua, paisajes y Tierra', q: '¿En qué tres estados podemos encontrar el agua en la naturaleza y cómo se llama cuando el vapor forma nubes?', o: ['Sólido, líquido y gaseoso; condensación', 'Frío, templado y caliente; fusión', 'Río, mar y lago; marea', 'Hielo, nieve y granizo; rotación'], a: 0, e: 'El agua está en estado sólido, líquido o gaseoso, y al enfriarse el vapor y formar nubes se produce la condensación.' },
    { t: 'Agua, paisajes y Tierra', q: '¿Cuánto dura la rotación de la Tierra y qué origina, y cuánto dura la traslación?', o: ['Rotación: 24 h (día/noche); traslación: 365 días (estaciones)', 'Rotación: 365 días (día/noche); traslación: 24 h (estaciones)', 'Rotación: 7 días; traslación: 30 días', 'Rotación: 12 horas; traslación: 100 días'], a: 0, e: 'La rotación dura 24 horas y produce el día y la noche; la traslación dura 365 días y origina las estaciones.' },
    { t: 'Agua, paisajes y Tierra', q: '¿Cómo se llama un conjunto de montañas alineadas y cómo se llama un conjunto de islas cercanas?', o: ['Cordillera o sierra; archipiélago', 'Llanura; península', 'Bahía; meseta', 'Golfo; valle'], a: 0, e: 'Varias montañas unidas forman una cordillera o sierra, y varias islas próximas forman un archipiélago.' }
  ]
};
