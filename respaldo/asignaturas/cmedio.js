/* =========================================================================
   ASIGNATURA: CONOCIMIENTO DEL MEDIO (asignaturas/cmedio.js) - 3.º PRIMARIA
   ========================================================================= */
window.ASIGNATURAS_MODULOS.cmedio = {
  id: 'cmedio',
  name: 'C. Medio',
  icon: '🌍',
  desc: 'Vertebrados, invertebrados, vivíparos, ovíparos, cuerpo y Tierra',
  bg: 'bg-cmedio',

  topics: [
    'Vertebrados',
    'Invertebrados',
    'Vivíparos y ovíparos',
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
        { es: '🦴 Rasgo común de los vertebrados', va: 'Tienen huesos internos y columna vertebral (🐶 perro, 🐟 pez, 🐦 pájaro, 🐢 tortuga, 🦁 león)' },
        { es: '🐶 Mamíferos: cubierta, crías y respiración', va: 'Terrestres o acuáticos (🐋 delfín, 🦇 murciélago, 🐰 conejo, 🐄 vaca); pelo; mayoría vivíparos (maman leche); pulmones; carnívoros, herbívoros u omnívoros' },
        { es: '🐦 Aves: cubierta, reproducción y respiración', va: 'Terrestres; mayoría vuelan (🐔 gallina, 🦉 búho, 🐧 pingüino); plumas, alas y pico; ovíparas; pulmones' },
        { es: '🐢 Reptiles: cubierta, desplazamiento y respiración', va: 'Terrestres o acuáticos (🐍 serpiente, 🐊 cocodrilo, 🦎 camaleón, 🐢 tortuga); reptan o caminan; escamas (a veces caparazón); mayoría ovíparos; pulmones' },
        { es: '🐟 Peces: hábitat, cubierta y respiración', va: 'Acuáticos (🦈 tiburón, 🐠 pez); nadan con aletas; escamas; mayoría ovíparos; respiran por branquias' },
        { es: '🐸 Anfibios: piel, metamorfosis y respiración', va: 'Agua y tierra (🐸 rana, salamandra); piel desnuda y húmeda; ovíparos con metamorfosis; branquias al nacer y pulmones/piel de adultos' }
      ]
    },
    invertebrados: {
      label: '🐚 Invertebrados',
      title: '🐚 Animales invertebrados: sin columna vertebral (¡la mayoría del planeta!)',
      items: [
        { es: '🚫🦴 Rasgo principal de los invertebrados', va: 'NO tienen columna vertebral ni huesos dentro de su cuerpo (¡son la mayoría de los animales del planeta!)' },
        { es: '🦋 Insectos (artrópodos)', va: '6 patas, 2 antenas y muchos pueden volar (🦋 mariposa, 🐜 hormiga, 🐝 abeja)' },
        { es: '🕷️ Arácnidos y 🦀 crustáceos (artrópodos)', va: 'Patas articuladas: arácnidos 8 patas sin antenas (🕷️ araña); crustáceos caparazón duro y 10+ patas (🦀 cangrejo)' },
        { es: '🐌 Moluscos', va: 'Cuerpo blando; algunos tienen concha (🐌 caracol, 🦪 almeja) y otros no (🐙 pulpo, babosa)' },
        { es: '🪱 Gusanos / Anélidos', va: 'Cuerpo alargado y blando, sin patas (🪱 gusano / lombriz)' },
        { es: '⭐ Equinodermos y 🪼 cnidarios', va: 'Viven en el mar: estrella de mar ⭐ y erizo de mar (equinodermos); medusa 🪼 (cnidario)' }
      ]
    },
    reproduccion: {
      label: '🥚 Vivíparos y Ovíparos',
      title: '🥚🐭 Forma de nacer: animales vivíparos y ovíparos',
      items: [
        { es: '🤰🐶 Animales vivíparos', va: 'Nacen del vientre de su mamá; ella los alimenta y cuida dentro de su cuerpo hasta que nacen (🐶 perro, 🐱 gato, 🐄 vaca, 🐰 conejo, 🐬 delfín, 🦁 león)' },
        { es: '🥚🐔 Animales ovíparos', va: 'Nacen de huevos que pone la hembra; las crías se desarrollan dentro del huevo (🐔 gallina, 🐦 pájaro, 🐢 tortuga, 🐸 rana, 🐟 pez, 🦋 mariposa)' },
        { es: '🐬🐢 ¡Ojo con los casos trampa!', va: 'El delfín 🐬 vive en el mar pero es mamífero VIVÍPARO; la tortuga 🐢 y la rana 🐸 ponen huevos (son OVÍPAROS)' }
      ]
    },
    cuerpo: {
      label: '🫀 Cuerpo y Sentidos',
      title: '🫀 Órganos, aparatos y sentidos',
      items: [
        { es: '❤️ Bombea la sangre por todo el cuerpo', va: 'El corazón' },
        { es: '🫁 Toman oxígeno del aire al respirar', va: 'Los pulmones' },
        { es: '💀 Huesos que protegen el cerebro', va: 'El cráneo' },
        { es: '👅 Órgano del sentido del gusto', va: 'La lengua' },
        { es: '🖐️ Órgano del sentido del tacto', va: 'La piel' },
        { es: '🥗 Hábitos saludables diarios', va: 'Frutas, verduras, agua, higiene y descanso' }
      ]
    },
    naturaleza: {
      label: '🌱 Plantas, Agua y Tierra',
      title: '🌱 Plantas, ciclo del agua, paisajes y Tierra',
      items: [
        { es: '☀️ Fabrican alimento con luz del sol', va: 'Fotosíntesis' },
        { es: '🌸 Parte de la flor que da lugar al fruto', va: 'La flor (tras la polinización)' },
        { es: '💧 Estados del agua en la naturaleza', va: 'Sólido, líquido y gaseoso' },
        { es: '☁️ Vapor de agua que se enfría y forma nubes', va: 'Condensación' },
        { es: '🌍 Rotación de la Tierra (día y noche)', va: '24 horas (1 día)' },
        { es: '🌞 Traslación alrededor del Sol (estaciones)', va: '365 días (1 año)' },
        { es: '⛰️ Conjunto de montañas / 🏝️ islas cercanas', va: 'Cordillera o sierra / Archipiélago' }
      ]
    }
  },

  questions: [
    // --- VERTEBRADOS ---
    { t: 'Vertebrados', q: '🦴 ¿Qué tienen todos los animales vertebrados dentro de su cuerpo?', o: ['🦴 Huesos y columna vertebral', '🐚 Una concha por fuera', '🦋 Seis patas y antenas', '🪼 Cuerpo gelatinoso sin huesos'], a: 0, e: 'Los animales vertebrados tienen huesos internos y columna vertebral.' },
    { t: 'Vertebrados', q: '🔍 Observa estos animales: 🐶 perro, 🐟 pez, 🐦 pájaro y 🐢 tortuga. ¿A qué grupo pertenecen todos?', o: ['🦴 Vertebrados', '🚫🦴 Invertebrados', '🦋 Insectos', '🐌 Moluscos'], a: 0, e: 'Perro, pez, pájaro y tortuga tienen columna vertebral: son todos vertebrados.' },
    { t: 'Vertebrados', q: '🦁 Un león tiene columna vertebral y 🪱 un gusano no tiene huesos. ¿Cuál de los dos es vertebrado?', o: ['🦁 El león (tiene columna vertebral)', '🪱 El gusano (es vertebrado)', '🦴 Los dos tienen columna vertebral', '🚫 Ninguno tiene columna vertebral'], a: 0, e: 'El león es un mamífero vertebrado con columna vertebral; el gusano es invertebrado.' },
    { t: 'Vertebrados', q: '🫁 ¿Qué tienen en común los reptiles 🐢, los mamíferos 🐶 y las aves 🐦 en su respiración?', o: ['🫁 Todos respiran por pulmones', '🐟 Todos respiran por branquias', '💧 Respiran solo bajo el agua', '🚫 Ninguno necesita respirar'], a: 0, e: 'Reptiles, mamíferos y aves respiran por pulmones.' },
    { t: 'Vertebrados', q: '🐶 ¿Cómo es el hábitat y la cubierta de los mamíferos?', o: ['🌍 Terrestres o acuáticos, la mayoría caminan y tienen pelo', '🐟 Todos acuáticos con escamas y aletas', '🪶 Todos terrestres con plumas y pico', '🐸 Con piel desnuda y húmeda'], a: 0, e: 'Los mamíferos pueden ser terrestres o acuáticos, la mayoría caminan y tienen pelo.' },
    { t: 'Vertebrados', q: '🐦 ¿Qué características definen a las aves?', o: ['🪶 Terrestres, la mayoría vuelan, tienen plumas, alas y pico, son ovíparas y respiran por pulmones', '🐟 Escamas, aletas y branquias', '🐸 Piel húmeda y metamorfosis', '🕷️ Ocho patas y sin antenas'], a: 0, e: 'Las aves tienen plumas, alas y pico, son ovíparas, respiran por pulmones y la mayoría vuelan.' },
    { t: 'Vertebrados', q: '🍽️ ¿Cómo puede ser la alimentación de los mamíferos 🐰🦁 y las aves 🦉🐦?', o: ['🥗🥩 Pueden ser herbívoros, carnívoros u omnívoros', '🥩 Todos son únicamente carnívoros', '🌿 Todos son únicamente herbívoros', '🥛 Solo toman leche toda su vida'], a: 0, e: 'Tanto mamíferos como aves pueden ser carnívoros, herbívoros u omnívoros.' },
    { t: 'Vertebrados', q: '🐢🦎 ¿Cuáles son las características principales de los reptiles?', o: ['🐊 Terrestres o acuáticos, reptan o caminan, escamas (a veces caparazón), mayoría ovíparos y respiran por pulmones', '🐶 Tienen pelo, maman leche y vuelan', '🐟 Viven siempre en el agua y respiran por branquias', '🐸 Tienen piel desnuda y húmeda'], a: 0, e: 'Los reptiles tienen escamas (y a veces caparazón como la tortuga), reptan o caminan y respiran por pulmones.' },
    { t: 'Vertebrados', q: '🐟 ¿Qué grupo de vertebrados vive en el agua, nada con aletas, tiene escamas y respira por branquias?', o: ['🐟 Los peces', '🐸 Los anfibios', '🦎 Los reptiles', '🐋 Los mamíferos'], a: 0, e: 'Los peces son acuáticos, tienen escamas y aletas y respiran por branquias.' },
    { t: 'Vertebrados', q: '🐸 ¿Cuál de estas frases describe mejor a los anfibios?', o: ['🐸 Tienen piel desnuda y húmeda, son ovíparos y pasan por metamorfosis', '🪶 Tienen plumas y pico', '🐜 Tienen seis patas y antenas', '🐢 Tienen escamas duras y caparazón'], a: 0, e: 'Ranas y salamandras son anfibios: tienen piel desnuda y húmeda y sufren metamorfosis.' },
    { t: 'Vertebrados', q: '🔄 ¿Qué ocurre en la metamorfosis de una rana 🐸?', o: ['🐟 De renacuajo vive en el agua con branquias; de adulta tiene patas y respira por pulmones y piel', '🪶 Nace con plumas y las pierde al crecer', '🐚 Nace con concha de caracol', '🚫 No cambia nada al crecer'], a: 0, e: 'En la metamorfosis pasan de respirar por branquias en el agua a tener patas y pulmones en tierra.' },
    { t: 'Vertebrados', q: '🐬 ¿Por qué un delfín o una ballena 🐋 NO son peces aunque vivan en el mar?', o: ['🐋 Porque son mamíferos vertebrados, respiran por pulmones y maman leche', '🐟 Porque tienen escamas y branquias', '🚫🦴 Porque son invertebrados', '🥚 Porque ponen huevos en nidos'], a: 0, e: 'Delfines y ballenas son mamíferos acuáticos vertebrados.' },
    { t: 'Vertebrados', q: '🦇 ¿Por qué un murciélago es un mamífero y no un ave?', o: ['🦇 Porque tiene pelo, no tiene plumas ni pico y sus crías maman leche', '🪶 Porque tiene plumas', '🐜 Porque es un insecto con seis patas', '🚫🦴 Porque no tiene huesos'], a: 0, e: 'El murciélago es un mamífero vertebrado con pelo.' },
    { t: 'Vertebrados', q: '🐧 ¿Por qué el pingüino y el avestruz son aves aunque no puedan volar?', o: ['🪶 Porque tienen cuerpo con plumas, pico, alas, son ovíparos y respiran por pulmones', '🐶 Porque son mamíferos con pelo', '🐟 Porque son peces', '🐢 Porque son reptiles'], a: 0, e: 'La mayoría de las aves vuelan, pero algunas como el pingüino o el avestruz no vuelan y siguen siendo aves.' },
    { t: 'Vertebrados', q: '🐍 ¿Cuál de estos animales SÍ es un vertebrado aunque no tenga patas?', o: ['🐍 La serpiente', '🪱 La lombriz de tierra', '🐌 La babosa', '🪼 La medusa'], a: 0, e: 'La serpiente es un reptil vertebrado y tiene columna vertebral.' },

    // --- INVERTEBRADOS ---
    { t: 'Invertebrados', q: '🚫🦴 ¿Qué significa que un animal sea INVERTEBRADO?', o: ['🚫🦴 Que NO tiene columna vertebral ni huesos dentro de su cuerpo', '🦴 Que tiene muchos huesos', '🐶 Que nace del vientre de su madre', '🪶 Que tiene alas y plumas'], a: 0, e: 'Los animales invertebrados no tienen columna vertebral ni esqueleto interno.' },
    { t: 'Invertebrados', q: '🌍 ¿Qué grupo de animales es más numeroso en nuestro planeta?', o: ['🦋🐌 Los invertebrados (¡la mayoría de los animales del planeta son invertebrados!)', '🐶🦁 Los mamíferos', '🐦🦅 Las aves', '🐢🐍 Los reptiles'], a: 0, e: '¡La mayoría de los animales del planeta son invertebrados!' },
    { t: 'Invertebrados', q: '🔍 Observa estos animales: 🐌 caracol, 🦋 mariposa, 🪱 gusano y 🐜 hormiga. ¿Qué tienen en común?', o: ['🚫🦴 Todos son animales invertebrados (no tienen columna vertebral)', '🦴 Todos tienen huesos internos', '🐟 Todos respiran por branquias', '🐶 Todos son mamíferos'], a: 0, e: 'Caracol, mariposa, gusano y hormiga son animales invertebrados.' },
    { t: 'Invertebrados', q: '🦋🐝 ¿Cómo son los INSECTOS?', o: ['🐜 Tienen 6 patas, antenas y muchos pueden volar (mariposa, abeja, hormiga)', '🕷️ Tienen 8 patas y no tienen antenas', '🐌 Tienen el cuerpo blando y concha', '⭐ Viven siempre en el fondo del mar'], a: 0, e: 'Los insectos tienen seis patas y muchos pueden volar.' },
    { t: 'Invertebrados', q: '🕷️ ¿En qué se diferencia una araña de un insecto como la hormiga 🐜?', o: ['🕷️ La araña tiene 8 patas y sin antenas; el insecto tiene 6 patas y antenas', '🪶 La araña tiene plumas', '🦴 La araña tiene columna vertebral', '🐟 La araña es un pez'], a: 0, e: 'Las arañas son arácnidos (8 patas, sin antenas) y los insectos tienen 6 patas.' },
    { t: 'Invertebrados', q: '🦀 ¿Qué característica destaca en artrópodos como el cangrejo?', o: ['🦀 Tienen patas articuladas (y caparazón duro)', '🪱 Tienen cuerpo blando sin patas', '🪶 Tienen plumas y pico', '🦴 Tienen columna vertebral'], a: 0, e: 'Los artrópodos (insectos, arácnidos, crustáceos como el cangrejo) tienen patas articuladas.' },
    { t: 'Invertebrados', q: '🐌🐙 ¿Cómo son los MOLUSCOS?', o: ['🐌 Tienen cuerpo blando y algunos tienen concha (caracol, almeja) y otros no (pulpo)', '🦀 Tienen patas articuladas y caparazón con pinzas', '⭐ Tienen forma de estrella y viven en el mar', '🦴 Tienen esqueleto interno'], a: 0, e: 'Los moluscos tienen el cuerpo blando y algunos tienen concha, como el caracol.' },
    { t: 'Invertebrados', q: '⭐ ¿A qué grupo pertenece la estrella de mar, que vive en el mar y no tiene columna vertebral?', o: ['⭐ Equinodermos', '🐟 Peces', '🐶 Mamíferos', '🐦 Aves'], a: 0, e: 'La estrella de mar y el erizo de mar son equinodermos (invertebrados marinos).' },
    { t: 'Invertebrados', q: '🪱 ¿Cómo es el cuerpo de los GUSANOS (anélidos)?', o: ['🪱 Tienen cuerpo alargado y blando, sin patas', '🐚 Tienen una concha dura en espiral', '🦋 Tienen seis patas y alas', '🦴 Tienen columna vertebral'], a: 0, e: 'Los gusanos tienen el cuerpo alargado y blando y no tienen patas.' },
    { t: 'Invertebrados', q: '🎯 Encuentra al INTRUSO: ¿cuál de estos animales NO es invertebrado?', o: ['🐟 El pez (es vertebrado)', '🐌 El caracol', '🦋 La mariposa', '🪱 El gusano'], a: 0, e: 'El pez tiene columna vertebral (es vertebrado); caracol, mariposa y gusano son invertebrados.' },
    { t: 'Invertebrados', q: '🎯 Encuentra al INTRUSO: ¿cuál de estos animales SÍ es invertebrado?', o: ['🐜 La hormiga', '🐶 El perro', '🐱 El gato', '🐦 El pájaro'], a: 0, e: 'La hormiga es un insecto invertebrado; perro, gato y pájaro son vertebrados.' },

    // --- VIVÍPAROS Y OVÍPAROS ---
    { t: 'Vivíparos y ovíparos', q: '🤰🐶 ¿Cómo nacen los animales VIVÍPAROS?', o: ['🤰 Nacen del vientre de su mamá, que los alimenta y cuida dentro hasta nacer', '🥚 Nacen de huevos que pone la hembra', '🌱 Nacen de semillas en la tierra', '☁️ Nacen de las nubes'], a: 0, e: 'Los animales vivíparos nacen del vientre de su mamá.' },
    { t: 'Vivíparos y ovíparos', q: '🥚🐔 ¿Cómo nacen los animales OVÍPAROS?', o: ['🥚 Nacen de huevos que pone la hembra y se desarrollan dentro del huevo', '🤰 Nacen del vientre de su mamá', '🌿 Nacen de las hojas', '🐟 Solo nacen en el agua'], a: 0, e: 'Los animales ovíparos nacen de huevos que pone la hembra.' },
    { t: 'Vivíparos y ovíparos', q: '👩‍🍼 ¿Quién cuida y alimenta a las crías dentro de su cuerpo antes de nacer en los vivíparos?', o: ['👩‍🍼 La mamá', '👨 El papá', '🐦 Otro pájaro', '🚫 Nadie'], a: 0, e: 'En los vivíparos, la mamá alimenta y cuida a las crías dentro de su vientre hasta que nacen.' },
    { t: 'Vivíparos y ovíparos', q: '🔍 Clasifica estos animales: 🐶 perro, 🐄 vaca, 🐰 conejo y 🐬 delfín. ¿Cómo nacen?', o: ['🤰 Son VIVÍPAROS (nacen del vientre de su mamá)', '🥚 Son OVÍPAROS (nacen de huevos)', '🦋 Pasan por capullo', '🌱 Nacen de flores'], a: 0, e: 'Perro, vaca, conejo y delfín son mamíferos vivíparos.' },
    { t: 'Vivíparos y ovíparos', q: '🔍 Clasifica estos animales: 🐔 gallina, 🐢 tortuga, 🐦 pájaro y 🐸 rana. ¿Cómo nacen?', o: ['🥚 Son OVÍPAROS (nacen de huevos)', '🤰 Son VIVÍPAROS (nacen del vientre)', '🐶 Maman leche', '🚫 No ponen huevos'], a: 0, e: 'Gallina, tortuga, pájaro y rana ponen huevos: son ovíparos.' },
    { t: 'Vivíparos y ovíparos', q: '🐬 ¡Caso trampa! El delfín vive en el mar. ¿Es vivíparo u ovíparo?', o: ['🤰 Vivíparo (nace del vientre de su mamá porque es mamífero)', '🥚 Ovíparo (pone huevos como los peces)', '🦀 Crustáceo', '🪼 Invertebrado'], a: 0, e: 'Aunque viva en el mar, el delfín es un mamífero vivíparo.' },
    { t: 'Vivíparos y ovíparos', q: '🐢 ¡Caso trampa! La tortuga tiene caparazón. ¿Es ovípara o vivípara?', o: ['🥚 Ovípara (nace de huevos)', '🤰 Vivípara (nace del vientre)', '🐟 Es un pez', '🚫🦴 Es invertebrada'], a: 0, e: 'La tortuga es un reptil ovíparo: pone huevos.' },
    { t: 'Vivíparos y ovíparos', q: '🐱🥚 Observa: un nido con huevos y una gata con su gatito. ¿Cuál es vivíparo?', o: ['🐱 El gato (nace del vientre de su mamá)', '🥚 El animal del nido con huevos', '🐢 La tortuga', '🐔 La gallina'], a: 0, e: 'El gato es vivíparo (nace del vientre de su mamá) y el del nido con huevos es ovíparo.' },

    // --- CUERPO Y SENTIDOS ---
    { t: 'Cuerpo y sentidos', q: '❤️ ¿Qué órgano bombea la sangre por todo nuestro cuerpo?', o: ['❤️ El corazón', '🫁 Los pulmones', '🍽️ El estómago', '💀 El cráneo'], a: 0, e: 'El corazón impulsa la sangre por todo el cuerpo.' },
    { t: 'Cuerpo y sentidos', q: '🫁 ¿Qué órganos usamos para respirar y tomar oxígeno del aire?', o: ['🫁 Los pulmones', '❤️ El corazón', '👅 La lengua', '🦴 Las costillas'], a: 0, e: 'Los pulmones toman oxígeno del aire al inspirar.' },
    { t: 'Cuerpo y sentidos', q: '💀 ¿Qué parte del esqueleto protege el cerebro?', o: ['💀 El cráneo', '🦴 Las costillas', '🦵 El fémur', '💪 El húmero'], a: 0, e: 'El cráneo protege el cerebro.' },
    { t: 'Cuerpo y sentidos', q: '👅🖐️ ¿Cuál es el órgano del sentido del gusto y cuál el del tacto?', o: ['👅 Gusto: lengua; 🖐️ tacto: piel', '👃 Gusto: nariz; 👂 tacto: oído', '👁️ Gusto: ojo; 👃 tacto: nariz', '🖐️ Gusto: piel; 👅 tacto: lengua'], a: 0, e: 'La lengua percibe los sabores y la piel percibe el tacto y la temperatura.' },
    { t: 'Cuerpo y sentidos', q: '👂 ¿Cuál es el órgano del sentido del oído?', o: ['👂 El oído', '👃 La nariz', '👅 La lengua', '👁️ El ojo'], a: 0, e: 'El oído nos permite escuchar los sonidos.' },

    // --- PLANTAS Y NATURALEZA ---
    { t: 'Plantas y naturaleza', q: '☀️🌱 ¿Cómo se llama el proceso por el que las plantas fabrican su propio alimento usando luz solar?', o: ['☀️ Fotosíntesis', '🫁 Respiración', '💧 Evaporación', '☁️ Condensación'], a: 0, e: 'En la fotosíntesis la planta fabrica su alimento con luz solar, agua, aire y sales minerales.' },
    { t: 'Plantas y naturaleza', q: '🌱 ¿Qué parte de la planta la sujeta al suelo y absorbe agua y sales minerales?', o: ['🌱 La raíz', '🌸 La flor', '🍎 El fruto', '🍃 La hoja'], a: 0, e: 'La raíz fija la planta al suelo y absorbe agua y sales minerales.' },
    { t: 'Plantas y naturaleza', q: '🍃 ¿En qué parte de la planta se realiza principalmente la fotosíntesis?', o: ['🍃 En las hojas', '🌱 En las raíces', '🌰 En las semillas', '🪵 En la corteza'], a: 0, e: 'Las hojas captan la luz del sol y realizan la fotosíntesis.' },

    // --- AGUA, PAISAJES Y TIERRA ---
    { t: 'Agua, paisajes y Tierra', q: '💧☁️ ¿En qué tres estados encontramos el agua y cómo se llama cuando el vapor forma nubes?', o: ['🧊💧☁️ Sólido, líquido y gaseoso; condensación', '🔥 Frío, templado y caliente; fusión', '🌊 Río, mar y lago; marea', '🌍 Hielo y nieve; rotación'], a: 0, e: 'El agua está en estado sólido, líquido o gaseoso, y al enfriarse el vapor forma nubes (condensación).' },
    { t: 'Agua, paisajes y Tierra', q: '🌍🌞 ¿Cuánto dura la rotación de la Tierra y cuánto dura la traslación?', o: ['🌍 Rotación: 24 h (día y noche); 🌞 traslación: 365 días (estaciones)', '🌞 Rotación: 365 días; 🌍 traslación: 24 h', '📅 Rotación: 7 días; traslación: 30 días', '⏰ Rotación: 12 horas; traslación: 100 días'], a: 0, e: 'La rotación dura 24 horas (día y noche) y la traslación 365 días (estaciones).' },
    { t: 'Agua, paisajes y Tierra', q: '⛰️🏝️ ¿Cómo se llama un conjunto de montañas alineadas y cómo se llama un conjunto de islas cercanas?', o: ['⛰️ Cordillera o sierra; 🏝️ archipiélago', '🏜️ Llanura; península', '🌊 Bahía; meseta', '🏞️ Golfo; valle'], a: 0, e: 'Varias montañas unidas forman una cordillera o sierra, y varias islas próximas forman un archipiélago.' }
  ]
};
