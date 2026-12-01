/* =========================================================================
   ASIGNATURA: CONEIXEMENT DEL MEDI (asignaturas/cmedi.js) - 3r PRIMÀRIA
   ========================================================================= */
window.ASIGNATURAS_MODULOS.cmedi = {
  id: 'cmedi',
  name: 'C. Medi',
  icon: '🌿',
  desc: 'Vertebrats, invertebrats, vivípars, ovípars, cos i Terra',
  bg: 'bg-cmedi',

  topics: [
    'Vertebrats',
    'Invertebrats',
    'Vivípars i ovípars',
    'Cos i sentits',
    'Plantes i natura',
    'Aigua, paisatges i Terra'
  ],

  studyTitle: '🌿 Repàs complet de Coneixement del Medi (3r Primària)',
  studyBlocks: {
    vertebrats: {
      label: '🦴 Vertebrats',
      title: '🦴 Animals vertebrats: columna vertebral i 5 grups',
      items: [
        { es: '🦴 Tret comú dels vertebrats', va: 'Tenen ossos interns i columna vertebral (🐶 gos, 🐟 peix, 🐦 pardal, 🐢 tortuga, 🦁 lleó)' },
        { es: '🐶 Mamífers: coberta, cries i respiració', va: 'Terrestres o aquàtics (🐋 dofí, 🦇 ratpenat, 🐰 conill, 🐄 vaca); pèl; majoria vivípars (mamen llet); pulmons; carnívors, herbívors o omnívors' },
        { es: '🐦 Aus: coberta, reproducció i respiració', va: 'Terrestres; majoria volen (🐔 gallina, 🦉 mussol, 🐧 pingüí); plomes, ales i bec; ovípares; pulmons' },
        { es: '🐢 Rèptils: coberta, desplaçament i respiració', va: 'Terrestres o aquàtics (🐍 serp, 🐊 cocodril, 🦎 camaleó, 🐢 tortuga); repten o caminen; escates (a vegades closca); majoria ovípars; pulmons' },
        { es: '🐟 Peixos: hàbitat, coberta i respiració', va: 'Aquàtics (🦈 tauró, 🐠 peix); naden amb aletes; escates; majoria ovípars; respiren per brànquies' },
        { es: '🐸 Amfibis: pell, metamorfosi i respiració', va: 'Aigua i terra (🐸 granota, salamandra); pell nua i humida; ovípars amb metamorfosi; brànquies en nàixer i pulmons/pell d’adults' }
      ]
    },
    invertebrats: {
      label: '🐚 Invertebrats',
      title: '🐚 Animals invertebrats: sense columna vertebral (la majoria del planeta!)',
      items: [
        { es: '🚫🦴 Tret principal dels invertebrats', va: 'NO tenen columna vertebral ni ossos dins del cos (són la majoria dels animals del planeta!)' },
        { es: '🦋 Insectes (artròpodes)', va: '6 potes, 2 antenes i molts poden volar (🦋 papallona, 🐜 formiga, 🐝 abella)' },
        { es: '🕷️ Aràcnids i 🦀 crustacis (artròpodes)', va: 'Potes articulades: aràcnids 8 potes sense antenes (🕷️ aranya); crustacis closca dura i 10+ potes (🦀 cranc)' },
        { es: '🐌 Mol·luscos', va: 'Cos bla; alguns tenen closca (🐌 caragol, 🦪 clòtxina) i altres no (🐙 pop, llimac)' },
        { es: '🪱 Cucs / Anèl·lids', va: 'Cos allargat i bla, sense potes (🪱 cuc / llombriu)' },
        { es: '⭐ Equinoderms i 🪼 cnidaris', va: 'Viuen al mar: estrella de mar ⭐ i eriçó de mar (equinoderms); medusa 🪼 (cnidari)' }
      ]
    },
    reproduccio: {
      label: '🥚 Vivípars i Ovípars',
      title: '🥚🐭 Forma de nàixer: animals vivípars i ovípars',
      items: [
        { es: '🤰🐶 Animals vivípars', va: 'Naixen del ventre de la mare; ella els alimenta i cuida dins del cos fins que naixen (🐶 gos, 🐱 gat, 🐄 vaca, 🐰 conill, 🐬 dofí, 🦁 lleó)' },
        { es: '🥚🐔 Animals ovípars', va: 'Naixen d’ous que pon la femella; les cries es desenvolupen dins de l’ou (🐔 gallina, 🐦 pardal, 🐢 tortuga, 🐸 granota, 🐟 peix, 🦋 papallona)' },
        { es: '🐬🐢 Atenció als casos trampa!', va: 'El dofí 🐬 viu al mar però és mamífer VIVÍPAR; la tortuga 🐢 i la granota 🐸 ponen ous (són OVÍPARS)' }
      ]
    },
    cos: {
      label: '🫀 Cos i Sentits',
      title: '🫀 Òrgans, aparells i sentits',
      items: [
        { es: '❤️ Bombeja la sang per tot el cos', va: 'El cor' },
        { es: '🫁 Prenen oxigen de l’aire en respirar', va: 'Els pulmons' },
        { es: '💀 Ossos que protegeixen el cervell', va: 'El crani' },
        { es: '👅 Òrgan del sentit del gust', va: 'La llengua' },
        { es: '🖐️ Òrgan del sentit del tacte', va: 'La pell' },
        { es: '🥗 Hàbits saludables diaris', va: 'Fruites, verdures, aigua, higiene i descans' }
      ]
    },
    natura: {
      label: '🌱 Plantes, Aigua i Terra',
      title: '🌱 Plantes, cicle de l’aigua, paisatges i Terra',
      items: [
        { es: '☀️ Fabriquen aliment amb llum del sol', va: 'Fotosíntesi' },
        { es: '🌸 Part de la flor que dóna lloc al fruit', va: 'La flor (després de la pol·linització)' },
        { es: '💧 Estats de l’aigua a la natura', va: 'Sòlid, líquid i gasós' },
        { es: '☁️ Vapor d’aigua que es refreda i forma núvols', va: 'Condensació' },
        { es: '🌍 Rotació de la Terra (dia i nit)', va: '24 hores (1 dia)' },
        { es: '🌞 Translació al voltant del Sol (estacions)', va: '365 dies (1 any)' },
        { es: '⛰️ Conjunt de muntanyes / 🏝️ illes pròximes', va: 'Serralada o serra / Arxipèlag' }
      ]
    }
  },

  questions: [
    // --- VERTEBRATS ---
    { t: 'Vertebrats', q: '🦴 Què tenen tots els animals vertebrats dins del seu cos?', o: ['🦴 Ossos i columna vertebral', '🐚 Una closca per fora', '🦋 Sis potes i antenes', '🪼 Cos gelatinós sense ossos'], a: 0, e: 'Els animals vertebrats tenen ossos interns i columna vertebral.' },
    { t: 'Vertebrats', q: '🔍 Observa aquests animals: 🐶 gos, 🐟 peix, 🐦 pardal i 🐢 tortuga. A quin grup pertanyen tots?', o: ['🦴 Vertebrats', '🚫🦴 Invertebrats', '🦋 Insectes', '🐌 Mol·luscos'], a: 0, e: 'Gos, peix, pardal i tortuga tenen columna vertebral: són tots vertebrats.' },
    { t: 'Vertebrats', q: '🦁 Un lleó té columna vertebral i 🪱 un cuc no té ossos. Quin dels dos és vertebrat?', o: ['🦁 El lleó (té columna vertebral)', '🪱 El cuc (és vertebrat)', '🦴 Tots dos tenen columna vertebral', '🚫 Cap no té columna vertebral'], a: 0, e: 'El lleó és un mamífer vertebrat amb columna vertebral; el cuc és invertebrat.' },
    { t: 'Vertebrats', q: '🫁 Què tenen en comú els rèptils 🐢, els mamífers 🐶 i les aus 🐦 pel que fa a la respiració?', o: ['🫁 Tots respiren per pulmons', '🐟 Tots respiren per brànquies', '💧 Respiren només davall l’aigua', '🚫 Cap no necessita respirar'], a: 0, e: 'Rèptils, mamífers i aus respiren per pulmons.' },
    { t: 'Vertebrats', q: '🐶 Com és l’hàbitat i la coberta dels mamífers?', o: ['🌍 Terrestres o aquàtics, la majoria caminen i tenen pèl', '🐟 Tots aquàtics amb escates i aletes', '🪶 Tots terrestres amb plomes i bec', '🐸 Amb pell nua i humida'], a: 0, e: 'Els mamífers poden ser terrestres o aquàtics, la majoria caminen i tenen pèl.' },
    { t: 'Vertebrats', q: '🐦 Quines característiques defineixen les aus?', o: ['🪶 Terrestres, la majoria volen, tenen plomes, ales i bec, són ovípares i respiren per pulmons', '🐟 Escates, aletes i brànquies', '🐸 Pell humida i metamorfosi', '🕷️ Huit potes i sense antenes'], a: 0, e: 'Les aus tenen plomes, ales i bec, són ovípares, respiren per pulmons i la majoria volen.' },
    { t: 'Vertebrats', q: '🍽️ Com pot ser l’alimentació dels mamífers 🐰🦁 i de les aus 🦉🐦?', o: ['🥗🥩 Poden ser herbívors, carnívors o omnívors', '🥩 Tots són únicament carnívors', '🌿 Tots són únicament herbívors', '🥛 Només prenen llet tota la vida'], a: 0, e: 'Tant els mamífers com les aus poden ser carnívors, herbívors o omnívors.' },
    { t: 'Vertebrats', q: '🐢🦎 Quines són les característiques principals dels rèptils?', o: ['🐊 Terrestres o aquàtics, repten o caminen, escates (a vegades closca), majoria ovípars i respiren per pulmons', '🐶 Tenen pèl, mamen llet i volen', '🐟 Viuen sempre a l’aigua i respiren per brànquies', '🐸 Tenen pell nua i humida'], a: 0, e: 'Els rèptils tenen escates (i a vegades closca com la tortuga), repten o caminen i respiren per pulmons.' },
    { t: 'Vertebrats', q: '🐟 Quin grup de vertebrats viu a l’aigua, nada amb aletes, té escates i respira per brànquies?', o: ['🐟 Els peixos', '🐸 Els amfibis', '🦎 Els rèptils', '🐋 Els mamífers'], a: 0, e: 'Els peixos són aquàtics, tenen escates i aletes i respiren per brànquies.' },
    { t: 'Vertebrats', q: '🐸 Quina frase descriu millor els amfibis?', o: ['🐸 Tenen pell nua i humida, són ovípars i passen per metamorfosi', '🪶 Tenen plomes i bec', '🐜 Tenen sis potes i antenes', '🐢 Tenen escates dures i closca'], a: 0, e: 'Granotes i salamandres són amfibis: tenen pell nua i humida i passen per metamorfosi.' },
    { t: 'Vertebrats', q: '🔄 Què passa en la metamorfosi d’una granota 🐸?', o: ['🐟 De capgròs viu a l’aigua amb brànquies; d’adulta té potes i respira per pulmons i pell', '🪶 Naix amb plomes i les perd en créixer', '🐚 Naix amb closca de caragol', '🚫 No canvia res en créixer'], a: 0, e: 'En la metamorfosi passen de respirar per brànquies a l’aigua a tindre potes i pulmons en terra.' },
    { t: 'Vertebrats', q: '🐬 Per què un dofí o una balena 🐋 NO són peixos encara que visquen al mar?', o: ['🐋 Perquè són mamífers vertebrats, respiren per pulmons i mamen llet', '🐟 Perquè tenen escates i brànquies', '🚫🦴 Perquè són invertebrats', '🥚 Perquè ponen ous en nius'], a: 0, e: 'Dofins i balenes són mamífers aquàtics vertebrats.' },
    { t: 'Vertebrats', q: '🦇 Per què un ratpenat és un mamífer i no una au?', o: ['🦇 Perquè té pèl, no té plomes ni bec i les cries mamen llet', '🪶 Perquè té plomes', '🐜 Perquè és un insecte amb sis potes', '🚫🦴 Perquè no té ossos'], a: 0, e: 'El ratpenat és un mamífer vertebrat amb pèl.' },
    { t: 'Vertebrats', q: '🐧 Per què el pingüí i l’estruç són aus encara que no puguen volar?', o: ['🪶 Perquè tenen cos amb plomes, bec, ales, són ovípars i respiren per pulmons', '🐶 Perquè són mamífers amb pèl', '🐟 Perquè són peixos', '🐢 Perquè són rèptils'], a: 0, e: 'La majoria de les aus volen, però algunes com el pingüí o l’estruç no volen i continuen sent aus.' },
    { t: 'Vertebrats', q: '🐍 Quin d’aquests animals SÍ que és un vertebrat encara que no tinga potes?', o: ['🐍 La serp', '🪱 La llombriu de terra', '🐌 El llimac', '🪼 La medusa'], a: 0, e: 'La serp és un rèptil vertebrat i té columna vertebral.' },

    // --- INVERTEBRATS ---
    { t: 'Invertebrats', q: '🚫🦴 Què vol dir que un animal siga INVERTEBRAT?', o: ['🚫🦴 Que NO té columna vertebral ni ossos dins del seu cos', '🦴 Que té molts ossos', '🐶 Que naix del ventre de la mare', '🪶 Que té ales i plomes'], a: 0, e: 'Els animals invertebrats no tenen columna vertebral ni esquelet intern.' },
    { t: 'Invertebrats', q: '🌍 Quin grup d’animals és més nombrós al nostre planeta?', o: ['🦋🐌 Els invertebrats (la majoria dels animals del planeta són invertebrats!)', '🐶🦁 Els mamífers', '🐦🦅 Les aus', '🐢🐍 Els rèptils'], a: 0, e: 'La majoria dels animals del planeta són invertebrats!' },
    { t: 'Invertebrats', q: '🔍 Observa aquests animals: 🐌 caragol, 🦋 papallona, 🪱 cuc i 🐜 formiga. Què tenen en comú?', o: ['🚫🦴 Tots són animals invertebrats (no tenen columna vertebral)', '🦴 Tots tenen ossos interns', '🐟 Tots respiren per brànquies', '🐶 Tots són mamífers'], a: 0, e: 'Caragol, papallona, cuc i formiga són animals invertebrats.' },
    { t: 'Invertebrats', q: '🦋🐝 Com són els INSECTES?', o: ['🐜 Tenen 6 potes, antenes i molts poden volar (papallona, abella, formiga)', '🕷️ Tenen 8 potes i no tenen antenes', '🐌 Tenen el cos bla i closca', '⭐ Viuen sempre al fons del mar'], a: 0, e: 'Els insectes tenen sis potes i molts poden volar.' },
    { t: 'Invertebrats', q: '🕷️ En què es diferencia una aranya d’un insecte com la formiga 🐜?', o: ['🕷️ L’aranya té 8 potes i sense antenes; l’insecte té 6 potes i antenes', '🪶 L’aranya té plomes', '🦴 L’aranya té columna vertebral', '🐟 L’aranya és un peix'], a: 0, e: 'Les aranyes són aràcnids (8 potes, sense antenes) i els insectes tenen 6 potes.' },
    { t: 'Invertebrats', q: '🦀 Quina característica destaca en artròpodes com el cranc?', o: ['🦀 Tenen potes articulades (i closca dura)', '🪱 Tenen cos bla sense potes', '🪶 Tenen plomes i bec', '🦴 Tenen columna vertebral'], a: 0, e: 'Els artròpodes (insectes, aràcnids, crustacis com el cranc) tenen potes articulades.' },
    { t: 'Invertebrats', q: '🐌🐙 Com són els MOL·LUSCOS?', o: ['🐌 Tenen cos bla i alguns tenen closca (caragol, clòtxina) i altres no (pop)', '🦀 Tenen potes articulades i closca amb pinces', '⭐ Tenen forma d’estrella i viuen al mar', '🦴 Tenen esquelet intern'], a: 0, e: 'Els mol·luscos tenen el cos bla i alguns tenen closca, com el caragol.' },
    { t: 'Invertebrats', q: '⭐ A quin grup pertany l’estrella de mar, que viu al mar i no té columna vertebral?', o: ['⭐ Equinoderms', '🐟 Peixos', '🐶 Mamífers', '🐦 Aus'], a: 0, e: 'L’estrella de mar i l’eriçó de mar són equinoderms (invertebrats marins).' },
    { t: 'Invertebrats', q: '🪱 Com és el cos dels CUCS (anèl·lids)?', o: ['🪱 Tenen cos allargat i bla, sense potes', '🐚 Tenen una closca dura en espiral', '🦋 Tenen sis potes i ales', '🦴 Tenen columna vertebral'], a: 0, e: 'Els cucs tenen el cos allargat i bla i no tenen potes.' },
    { t: 'Invertebrats', q: '🎯 Troba l’INTRÚS: quin d’aquests animals NO és invertebrat?', o: ['🐟 El peix (és vertebrat)', '🐌 El caragol', '🦋 La papallona', '🪱 El cuc'], a: 0, e: 'El peix té columna vertebral (és vertebrat); caragol, papallona i cuc són invertebrats.' },
    { t: 'Invertebrats', q: '🎯 Troba l’INTRÚS: quin d’aquests animals SÍ que és invertebrat?', o: ['🐜 La formiga', '🐶 El gos', '🐱 El gat', '🐦 El pardal'], a: 0, e: 'La formiga és un insecte invertebrat; gos, gat i pardal són vertebrats.' },

    // --- VIVÍPARS I OVÍPARS ---
    { t: 'Vivípars i ovípars', q: '🤰🐶 Com naixen els animals VIVÍPARS?', o: ['🤰 Naixen del ventre de la mare, que els alimenta i cuida dins fins que naixen', '🥚 Naixen d’ous que pon la femella', '🌱 Naixen de llavors a la terra', '☁️ Naixen dels núvols'], a: 0, e: 'Els animals vivípars naixen del ventre de la mare.' },
    { t: 'Vivípars i ovípars', q: '🥚🐔 Com naixen els animals OVÍPARS?', o: ['🥚 Naixen d’ous que pon la femella i es desenvolupen dins de l’ou', '🤰 Naixen del ventre de la mare', '🌿 Naixen de les fulles', '🐟 Només naixen a l’aigua'], a: 0, e: 'Els animals ovípars naixen d’ous que pon la femella.' },
    { t: 'Vivípars i ovípars', q: '👩‍🍼 Qui cuida i alimenta les cries dins del seu cos abans de nàixer en els vivípars?', o: ['👩‍🍼 La mare', '👨 El pare', '🐦 Un altre pardal', '🚫 Ningú'], a: 0, e: 'En els vivípars, la mare alimenta i cuida les cries dins del seu ventre fins que naixen.' },
    { t: 'Vivípars i ovípars', q: '🔍 Classifica aquests animals: 🐶 gos, 🐄 vaca, 🐰 conill i 🐬 dofí. Com naixen?', o: ['🤰 Són VIVÍPARS (naixen del ventre de la mare)', '🥚 Són OVÍPARS (naixen d’ous)', '🦋 Passen per capoll', '🌱 Naixen de flors'], a: 0, e: 'Gos, vaca, conill i dofí són mamífers vivípars.' },
    { t: 'Vivípars i ovípars', q: '🔍 Classifica aquests animals: 🐔 gallina, 🐢 tortuga, 🐦 pardal i 🐸 granota. Com naixen?', o: ['🥚 Són OVÍPARS (naixen d’ous)', '🤰 Són VIVÍPARS (naixen del ventre)', '🐶 Mamen llet', '🚫 No ponen ous'], a: 0, e: 'Gallina, tortuga, pardal i granota ponen ous: són ovípars.' },
    { t: 'Vivípars i ovípars', q: '🐬 Cas trampa! El dofí viu al mar. És vivípar o ovípar?', o: ['🤰 Vivípar (naix del ventre de la mare perquè és mamífer)', '🥚 Ovípar (pon ous com els peixos)', '🦀 Crustaci', '🪼 Invertebrat'], a: 0, e: 'Encara que visca al mar, el dofí és un mamífer vivípar.' },
    { t: 'Vivípars i ovípars', q: '🐢 Cas trampa! La tortuga té closca. És ovípara o vivípara?', o: ['🥚 Ovípara (naix d’ous)', '🤰 Vivípara (naix del ventre)', '🐟 És un peix', '🚫🦴 És invertebrada'], a: 0, e: 'La tortuga és un rèptil ovípar: pon ous.' },
    { t: 'Vivípars i ovípars', q: '🐱🥚 Observa: un niu amb ous i una gata amb el seu gatet. Quin és vivípar?', o: ['🐱 El gat (naix del ventre de la mare)', '🥚 L’animal del niu amb ous', '🐢 La tortuga', '🐔 La gallina'], a: 0, e: 'El gat és vivípar (naix del ventre de la mare) i el del niu amb ous és ovípar.' },

    // --- COS I SENTITS ---
    { t: 'Cos i sentits', q: '❤️ Quin òrgan bombeja la sang per tot el nostre cos?', o: ['❤️ El cor', '🫁 Els pulmons', '🍽️ L’estómac', '💀 El crani'], a: 0, e: 'El cor impulsa la sang per tot el cos.' },
    { t: 'Cos i sentits', q: '🫁 Quins òrgans usem per a respirar i prendre oxigen de l’aire?', o: ['🫁 Els pulmons', '❤️ El cor', '👅 La llengua', '🦴 Les costelles'], a: 0, e: 'Els pulmons prenen oxigen de l’aire en inspirar.' },
    { t: 'Cos i sentits', q: '💀 Quina part de l’esquelet protegeix el cervell?', o: ['💀 El crani', '🦴 Les costelles', '🦵 El fèmur', '💪 L’húmer'], a: 0, e: 'El crani protegeix el cervell.' },
    { t: 'Cos i sentits', q: '👅🖐️ Quin és l’òrgan del sentit del gust i quin el del tacte?', o: ['👅 Gust: llengua; 🖐️ tacte: pell', '👃 Gust: nas; 👂 tacte: oïda', '👁️ Gust: ull; 👃 tacte: nas', '🖐️ Gust: pell; 👅 tacte: llengua'], a: 0, e: 'La llengua percep els sabors i la pell percep el tacte i la temperatura.' },
    { t: 'Cos i sentits', q: '👂 Quin és l’òrgan del sentit de l’oïda?', o: ['👂 L’oïda', '👃 El nas', '👅 La llengua', '👁️ L’ull'], a: 0, e: 'L’oïda ens permet escoltar els sons.' },

    // --- PLANTES I NATURA ---
    { t: 'Plantes i natura', q: '☀️🌱 Com s’anomena el procés pel qual les plantes fabriquen el seu propi aliment amb llum solar?', o: ['☀️ Fotosíntesi', '🫁 Respiració', '💧 Evaporació', '☁️ Condensació'], a: 0, e: 'En la fotosíntesi la planta fabrica el seu aliment amb llum solar, aigua, aire i sals minerals.' },
    { t: 'Plantes i natura', q: '🌱 Quina part de la planta subjecta la planta a terra i absorbeix aigua i sals minerals?', o: ['🌱 L’arrel', '🌸 La flor', '🍎 El fruit', '🍃 La fulla'], a: 0, e: 'L’arrel subjecta la planta a terra i absorbeix aigua i sals minerals.' },
    { t: 'Plantes i natura', q: '🍃 En quina part de la planta es fa principalment la fotosíntesi?', o: ['🍃 En les fulles', '🌱 En les arrels', '🌰 En les llavors', '🪵 En l’escorça'], a: 0, e: 'Les fulles capten la llum del sol i fan la fotosíntesi.' },

    // --- AIGUA, PAISATGES I TERRA ---
    { t: 'Aigua, paisatges i Terra', q: '💧☁️ En quins tres estats trobem l’aigua i com s’anomena quan el vapor forma núvols?', o: ['🧊💧☁️ Sòlid, líquid i gasós; condensació', '🔥 Fred, tebi i calent; fusió', '🌊 Riu, mar i llac; marea', '🌍 Gel i neu; rotació'], a: 0, e: 'L’aigua està en estat sòlid, líquid o gasós, i en refredar-se el vapor forma núvols (condensació).' },
    { t: 'Aigua, paisatges i Terra', q: '🌍🌞 Quant dura la rotació de la Terra i quant dura la translació?', o: ['🌍 Rotació: 24 h (dia i nit); 🌞 translació: 365 dies (estacions)', '🌞 Rotació: 365 dies; 🌍 translació: 24 h', '📅 Rotació: 7 dies; translació: 30 dies', '⏰ Rotació: 12 hores; translació: 100 dies'], a: 0, e: 'La rotació dura 24 hores (dia i nit) i la translació 365 dies (estacions).' },
    { t: 'Aigua, paisatges i Terra', q: '⛰️🏝️ Com s’anomena un conjunt de muntanyes alineades i com s’anomena un conjunt d’illes pròximes?', o: ['⛰️ Serralada o serra; 🏝️ arxipèlag', '🏜️ Plana; península', '🌊 Badia; altiplà', '🏞️ Golf; vall'], a: 0, e: 'Diverses muntanyes unides formen una serralada o serra, i diverses illes pròximes formen un arxipèlag.' }
  ]
};
