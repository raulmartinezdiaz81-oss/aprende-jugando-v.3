/* =========================================================================
   ASIGNATURA: CONEIXEMENT DEL MEDI (asignaturas/cmedi.js) - 3r PRIMÀRIA
   ========================================================================= */
window.ASIGNATURAS_MODULOS.cmedi = {
  id: 'cmedi',
  name: 'C. Medi',
  icon: '🌿',
  desc: 'Vertebrats, invertebrats, cos humà, plantes i Terra',
  bg: 'bg-cmedi',

  topics: [
    'Vertebrats',
    'Invertebrats',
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
        { es: 'Característica comuna de tots els vertebrats', va: 'Columna vertebral i esquelet intern' },
        { es: 'Mamífers: coberta, cries i respiració', va: 'Pèl/pell, vivípars (mamen llet), pulmons' },
        { es: 'Aus: coberta, reproducció i extremitats', va: 'Plomes, bec, dues ales, ovípars (ous)' },
        { es: 'Peixos: hàbitat, coberta i respiració', va: 'Aquàtics, escates i aletes, brànquies' },
        { es: 'Amfibis: pell, hàbitat i canvi de vida', va: 'Pell nua i humida, aigua/terra, metamorfosi' },
        { es: 'Rèptils: coberta i desplaçament', va: 'Escates dures, repten o caminen amb potes curtes' },
        { es: 'Falsos amics en vertebrats', va: 'Ratpenat i dofí/balena (mamífers); serp (rèptil)' }
      ]
    },
    invertebrats: {
      label: '🐚 Invertebrats',
      title: '🐚 Animals invertebrats: sense columna vertebral',
      items: [
        { es: 'Tret principal dels invertebrats', va: 'Sense columna vertebral ni esquelet intern' },
        { es: 'Insectes (artròpodes): potes i cos', va: '6 potes, antenes; cap, tòrax i abdomen' },
        { es: 'Aràcnids (artròpodes): potes i sense antenes', va: '8 potes i sense antenes (aranyes, escorpins)' },
        { es: 'Mol·luscos: cos i protecció', va: 'Cos bla; molts amb closca (caragol, clòtxina, pop)' },
        { es: 'Cucs / anèl·lids: forma i desplaçament', va: 'Cos allargat i bla, sense potes (llombriu)' },
        { es: 'Altres invertebrats habituals', va: 'Estrella de mar, medusa, eriçó de mar' }
      ]
    },
    cos: {
      label: '🫀 Cos i Sentits',
      title: '🫀 Òrgans, aparells i sentits',
      items: [
        { es: 'Bombeja la sang per tot el cos', va: 'El cor' },
        { es: 'Prenen oxigen de l’aire en respirar', va: 'Els pulmons' },
        { es: 'Ossos que protegeixen el cervell', va: 'El crani' },
        { es: 'Òrgan del sentit del gust', va: 'La llengua' },
        { es: 'Òrgan del sentit del tacte', va: 'La pell' },
        { es: 'Hàbits saludables diaris', va: 'Fruites, verdures, aigua, higiene i descans' }
      ]
    },
    natura: {
      label: '🌱 Plantes, Aigua i Terra',
      title: '🌱 Plantes, cicle de l’aigua, paisatges i Terra',
      items: [
        { es: 'Fabriquen aliment amb llum del sol', va: 'Fotosíntesi' },
        { es: 'Part de la flor que dóna lloc al fruit', va: 'La flor (després de la pol·linització)' },
        { es: 'Estats de l’aigua a la natura', va: 'Sòlid, líquid i gasós' },
        { es: 'Vapor d’aigua que es refreda i forma núvols', va: 'Condensació' },
        { es: 'Rotació de la Terra (dia i nit)', va: '24 hores (1 dia)' },
        { es: 'Translació al voltant del Sol (estacions)', va: '365 dies (1 any)' },
        { es: 'Conjunt de muntanyes alineades / illes pròximes', va: 'Serralada o serra / Arxipèlag' }
      ]
    }
  },

  questions: [
    // --- VERTEBRATS ---
    { t: 'Vertebrats', q: 'Què tenen en comú tots els animals vertebrats?', o: ['Tots saben volar', 'Tenen esquelet intern amb columna vertebral', 'Tots naixen del ventre de la mare', 'Tots tenen brànquies'], a: 1, e: 'Tots els vertebrats tenen esquelet intern i columna vertebral.' },
    { t: 'Vertebrats', q: 'Quina és la diferència principal entre un animal vertebrat i un invertebrat?', o: ['Els vertebrats tenen columna vertebral i esquelet intern; els invertebrats no', 'Els vertebrats viuen a l’aigua i els invertebrats a la terra', 'Els invertebrats sempre tenen ales', 'No hi ha cap diferència en l’esquelet'], a: 0, e: 'La columna vertebral i l’esquelet intern defineixen els vertebrats.' },
    { t: 'Vertebrats', q: 'Quin grup de vertebrats té el cos cobert de pèl, sol ser vivípar i alimenta les cries amb llet?', o: ['Els mamífers', 'Les aus', 'Els rèptils', 'Els amfibis'], a: 0, e: 'Els mamífers tenen pèl o pell, solen ser vivípars i mamen llet.' },
    { t: 'Vertebrats', q: 'Quines característiques defineixen les aus?', o: ['Escates, aletes i brànquies', 'Plomes, bec, dues ales i naixen d’ous', 'Pell humida i metamorfosi', 'Huit potes i closca'], a: 1, e: 'Les aus són vertebrats ovípars amb plomes, bec i dues ales.' },
    { t: 'Vertebrats', q: 'Quin grup de vertebrats viu a l’aigua, té escates i aletes i respira per brànquies?', o: ['Els amfibis', 'Els rèptils', 'Els peixos', 'Els mamífers'], a: 2, e: 'Els peixos són aquàtics, tenen escates i aletes i respiren per brànquies.' },
    { t: 'Vertebrats', q: 'Quina frase descriu millor els amfibis?', o: ['Tenen plomes i volen alt', 'Tenen pell nua i humida i passen per metamorfosi', 'Tenen sis potes i antenes', 'Tenen closca i viuen al desert'], a: 1, e: 'Les granotes i salamandres són amfibis: tenen pell nua i humida i passen per metamorfosi.' },
    { t: 'Vertebrats', q: 'En què es diferencien normalment els amfibis dels rèptils?', o: ['Els amfibis tenen pell nua i humida; els rèptils tenen pell coberta d’escates', 'Els amfibis tenen plomes i els rèptils pèl', 'Els rèptils respiren per brànquies tota la vida', 'Els amfibis són sempre vivípars'], a: 0, e: 'Els amfibis tenen pell nua i humida i metamorfosi; els rèptils tenen escates.' },
    { t: 'Vertebrats', q: 'Què tenen en comú fardatxos, tortugues i serps?', o: ['Són rèptils vertebrats i tenen escates', 'Són insectes amb sis potes', 'Són invertebrats amb closca', 'Són aus sense ales'], a: 0, e: 'Fardatxos, tortugues i serps són rèptils vertebrats amb escates.' },
    { t: 'Vertebrats', q: 'Per què un dofí o una balena NO són peixos encara que visquen al mar?', o: ['Perquè són invertebrats', 'Perquè són mamífers vertebrats, respiren aire i donen llet a les cries', 'Perquè tenen sis potes', 'Perquè ponen ous amb plomes'], a: 1, e: 'Dofins i balenes són mamífers marins vertebrats, no peixos.' },
    { t: 'Vertebrats', q: 'Per què un ratpenat és un mamífer i no una au?', o: ['Perquè té escates', 'Perquè no té ossos', 'Perquè té pèl, no té plomes ni bec i les cries mamen llet', 'Perquè és un insecte'], a: 2, e: 'Encara que vole, el ratpenat és un mamífer vertebrat.' },
    { t: 'Vertebrats', q: 'Quin d’aquests animals SÍ que és un vertebrat encara que no tinga potes?', o: ['La llombriu de terra', 'La serp', 'La medusa', 'El llimac'], a: 1, e: 'La serp és un rèptil i té columna vertebral.' },
    { t: 'Vertebrats', q: 'Quin animal d’aquest grup SÍ és vertebrat? (L’intrús en invertebrats)', o: ['El cavallet de mar', 'L’estrella de mar', 'L’abella', 'La llombriu'], a: 0, e: 'El cavallet de mar és un peix vertebrat; els altres són invertebrats.' },

    // --- INVERTEBRATS ---
    { t: 'Invertebrats', q: 'Quina és la característica principal dels animals invertebrats?', o: ['Tenen closca de pedra', 'Viuen sempre sota terra', 'No tenen columna vertebral ni esquelet intern', 'No tenen boca ni ulls'], a: 2, e: 'Els invertebrats no tenen columna vertebral ni esquelet intern.' },
    { t: 'Invertebrats', q: 'Quin d’aquests animals és un INVERTEBRAT?', o: ['El gos', 'L’àguila', 'El caragol', 'La truita'], a: 2, e: 'El caragol és un mol·lusc invertebrat: no té columna vertebral.' },
    { t: 'Invertebrats', q: 'Quantes potes tenen els insectes com la formiga, la papallona o l’abella?', o: ['4 potes', '6 potes', '8 potes', '10 potes'], a: 1, e: 'Els insectes són artròpodes amb 6 potes i solen tindre antenes.' },
    { t: 'Invertebrats', q: 'En què es diferencia una aranya d’un insecte?', o: ['L’aranya té 8 potes i no té antenes; l’insecte té 6 potes', 'L’aranya té plomes i l’insecte pèl', 'L’aranya és un peix i l’insecte un mamífer', 'L’aranya té columna vertebral'], a: 0, e: 'Les aranyes són aràcnids (8 potes, sense antenes) i els insectes tenen 6 potes.' },
    { t: 'Invertebrats', q: 'A quin grup d’invertebrats pertanyen el caragol, la clòtxina i el pop?', o: ['Als amfibis', 'Als rèptils', 'Als mol·luscos', 'Als mamífers'], a: 2, e: 'Els mol·luscos tenen el cos bla; molts tenen closca (caragol, clòtxina) i altres no (pop).' },
    { t: 'Invertebrats', q: 'Quin animal és l’INTRÚS en aquest grup d’invertebrats?', o: ['L’estrella de mar', 'L’abella', 'El cocodril', 'La medusa'], a: 2, e: 'El cocodril és un rèptil vertebrat; l’estrella de mar, l’abella i la medusa són invertebrats.' },
    { t: 'Invertebrats', q: 'Quin animal és l’INTRÚS en aquest grup de vertebrats?', o: ['La granota', 'El colom', 'El pop', 'El gat'], a: 2, e: 'El pop és un mol·lusc invertebrat; granota, colom i gat són vertebrats.' },
    { t: 'Invertebrats', q: 'Com és el cos d’una llombriu de terra?', o: ['Bla, allargat i sense potes, i és un invertebrat', 'Dur, amb plomes i amb bec', 'Cobert d’escates i amb aletes', 'Amb sis potes i ales'], a: 0, e: 'La llombriu és un invertebrat de cos bla i allargat sense potes.' },
    { t: 'Invertebrats', q: 'Si un animal té closca per a protegir el seu cos bla i no té columna vertebral, és...', o: ['Un mamífer', 'Una au', 'Un invertebrat', 'Un peix'], a: 2, e: 'Tindre closca no implica tindre columna vertebral: molts invertebrats es protegeixen així.' },
    { t: 'Invertebrats', q: 'Quin d’aquests animals marins és un INVERTEBRAT?', o: ['El tauró', 'La medusa', 'La sardina', 'La rajada'], a: 1, e: 'La medusa és un invertebrat de cos gelatinós; tauró, sardina i rajada són peixos vertebrats.' },

    // --- COS I SENTITS ---
    { t: 'Cos i sentits', q: 'Quin òrgan bombeja la sang per tot el nostre cos?', o: ['Els pulmons', 'El cor', 'L’estómac', 'Els renyons'], a: 1, e: 'El cor impulsa la sang per tot el cos.' },
    { t: 'Cos i sentits', q: 'Quins òrgans usem per a respirar i prendre oxigen de l’aire?', o: ['Els pulmons', 'Els intestins', 'Els ossos', 'La llengua'], a: 0, e: 'Els pulmons prenen oxigen de l’aire en inspirar.' },
    { t: 'Cos i sentits', q: 'Quina part de l’esquelet protegeix el cervell?', o: ['Les costelles', 'El fèmur', 'El crani', 'El genoll'], a: 2, e: 'El crani protegeix el cervell.' },
    { t: 'Cos i sentits', q: 'Quin és l’òrgan del sentit del gust i quin el del tacte?', o: ['Gust: llengua; tacte: pell', 'Gust: nas; tacte: oïda', 'Gust: pell; tacte: llengua', 'Gust: ull; tacte: nas'], a: 0, e: 'La llengua percep els sabors i la pell percep el tacte i la temperatura.' },
    { t: 'Cos i sentits', q: 'Quin és l’òrgan del sentit de l’oïda?', o: ['L’oïda', 'El nas', 'La llengua', 'La pell'], a: 0, e: 'L’oïda ens permet escoltar els sons.' },

    // --- PLANTES I NATURA ---
    { t: 'Plantes i natura', q: 'Com s’anomena el procés pel qual les plantes fabriquen el seu propi aliment amb llum solar?', o: ['Respiració', 'Fotosíntesi', 'Evaporació', 'Desembocadura'], a: 1, e: 'En la fotosíntesi la planta fabrica el seu aliment amb llum solar, aigua, aire i sals minerals.' },
    { t: 'Plantes i natura', q: 'Quina part de la planta subjecta la planta a terra i absorbeix aigua i sals minerals?', o: ['L’arrel', 'La flor', 'El fruit', 'La fulla'], a: 0, e: 'L’arrel subjecta la planta a terra i absorbeix aigua i sals minerals.' },
    { t: 'Plantes i natura', q: 'En quina part de la planta es fa principalment la fotosíntesi?', o: ['En les fulles', 'En les arrels', 'En les llavors', 'En l’escorça'], a: 0, e: 'Les fulles capten la llum del sol i fan la fotosíntesi.' },

    // --- AIGUA, PAISATGES I TERRA ---
    { t: 'Aigua, paisatges i Terra', q: 'En quins tres estats trobem l’aigua a la natura i com s’anomena quan el vapor forma núvols?', o: ['Sòlid, líquid i gasós; condensació', 'Fred, tebi i calent; fusió', 'Riu, mar i llac; marea', 'Gel, neu i pedra; rotació'], a: 0, e: 'L’aigua està en estat sòlid, líquid o gasós, i en refredar-se el vapor i formar núvols es produeix la condensació.' },
    { t: 'Aigua, paisatges i Terra', q: 'Quant dura la rotació de la Terra i què origina, i quant dura la translació?', o: ['Rotació: 24 h (dia/nit); translació: 365 dies (estacions)', 'Rotació: 365 dies (dia/nit); translació: 24 h (estacions)', 'Rotació: 7 dies; translació: 30 dies', 'Rotació: 12 hores; translació: 100 dies'], a: 0, e: 'La rotació dura 24 hores i produeix el dia i la nit; la translació dura 365 dies i origina les estacions.' },
    { t: 'Aigua, paisatges i Terra', q: 'Com s’anomena un conjunt de muntanyes alineades i com s’anomena un conjunt d’illes pròximes?', o: ['Serralada o serra; arxipèlag', 'Plana; península', 'Badia; altiplà', 'Golf; vall'], a: 0, e: 'Diverses muntanyes unides formen una serralada o serra, i diverses illes pròximes formen un arxipèlag.' }
  ]
};
