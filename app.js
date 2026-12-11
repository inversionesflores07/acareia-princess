const dresses = [
  {
    id: 'vestido-daylin', category: 'mujer', number: '01', name: 'Vestido DAYLIN', colorId: 'rojo', color: 'Rojo carmesí',
    tagline: 'Para la noche en que todo comienza',
    story: 'DAYLIN nació de un atardecer: el instante en que el cielo se enciende antes de rendirse a la noche. Su falda de tul en capas se mueve como un suspiro y su corsé bordado a mano abraza la silueta con la seguridad de quien sabe que ese día será inolvidable.',
    photos: [
      { label: 'Frente', src: 'assets/daylin-front-Dj1vuPzg.jpg', alt: 'Vestido DAYLIN, vista frontal', note: 'El corsé de escote corazón estiliza la cintura y da paso a una falda de tul con gran volumen.' },
      { label: 'Espalda', src: 'assets/daylin-back-Bi75vbd8.jpg', alt: 'Vestido DAYLIN, vista de espalda', note: 'Las cintas cruzadas ajustan el corsé a tu medida y la cola catedral se extiende con suavidad.' },
      { label: 'Detalle', src: 'assets/daylin-detail-DpcB-2Qk.jpg', alt: 'Vestido DAYLIN, detalle del bordado', note: 'Bordado a mano con pedrería dorada y cristales que capturan la luz en cada movimiento.' }
    ],
    specs: [['Color', 'Rojo carmesí con bordado dorado'], ['Falda', 'Princesa, tul en capas con volumen'], ['Escote', 'Corazón'], ['Espalda', 'Corsé con cintas cruzadas'], ['Cola', 'Larga, estilo catedral'], ['Estilo', 'Princesa clásico']]
  },
  {
    id: 'vestido-aurora', category: 'mujer', number: '02', name: 'Vestido AURORA', colorId: 'marfil', color: 'Marfil',
    tagline: 'La calma de un primer amanecer',
    story: 'AURORA es luz suave sobre la piel. Pensado para quien sueña con una entrada serena y luminosa, combina organza de seda con encaje francés aplicado pieza por pieza, como pétalos que se posan sin prisa.',
    photos: [
      { label: 'Frente', src: 'assets/aurora-front-DSIyHZ60.jpg', alt: 'Vestido AURORA, vista frontal', note: 'Silueta en línea A de organza de seda, ligera y fluida al caminar.' },
      { label: 'Espalda', src: 'assets/aurora-back-ZNndCPPd.jpg', alt: 'Vestido AURORA, vista de espalda', note: 'Espalda en transparencia con una hilera de botones forrados y cola capilla.' },
      { label: 'Detalle', src: 'assets/aurora-detail-o2xE7yGu.jpg', alt: 'Vestido AURORA, detalle del bordado', note: 'Mangas largas de encaje francés aplicado pieza por pieza sobre tul ilusión.' }
    ],
    specs: [['Color', 'Marfil'], ['Falda', 'Línea A, organza de seda'], ['Escote', 'En V con mangas largas de encaje'], ['Espalda', 'Transparencia con botones forrados'], ['Cola', 'Media, estilo capilla'], ['Estilo', 'Romántico atemporal']]
  },
  {
    id: 'vestido-selene', category: 'mujer', number: '03', name: 'Vestido SELENE', colorId: 'champan', color: 'Champán dorado',
    tagline: 'Brillar sin pedir permiso',
    story: 'SELENE lleva el nombre de la luna porque fue creado para reflejar cada luz de la sala. Su silueta sirena, bordada por completo en lentejuela fina y cristal, acompaña cada paso con un destello discreto y seguro.',
    photos: [
      { label: 'Frente', src: 'assets/selene-front-BYLwgM-u.jpg', alt: 'Vestido SELENE, vista frontal', note: 'Corte sirena que sigue la figura y se abre a la altura de la rodilla.' },
      { label: 'Espalda', src: 'assets/selene-back-BWzu_ic0.jpg', alt: 'Vestido SELENE, vista de espalda', note: 'Escote profundo en la espalda con cierre invisible y cola corta de barrido.' },
      { label: 'Detalle', src: 'assets/selene-detail-BdTzGjhl.jpg', alt: 'Vestido SELENE, detalle del bordado', note: 'Tejido bordado por completo con lentejuela fina y cristal de brillo sutil.' }
    ],
    specs: [['Color', 'Champán dorado'], ['Falda', 'Corte sirena'], ['Escote', 'Hombros caídos'], ['Espalda', 'Escote profundo con cierre invisible'], ['Cola', 'Corta, de barrido'], ['Estilo', 'Gala contemporáneo']]
  },
  {
    id: 'vestido-princesa-malva', category: 'ninas', number: '01', name: 'Vestido PRINCESA MALVA', colorId: 'malva', color: 'Malva',
    tagline: 'Un diseño que enamora a primera vista',
    story: 'Pensado para que tu pequeña princesa luzca radiante y elegante en cada ocasión especial.\n\nConfeccionado en tela posesiva, tul español y mesh, con finas aplicaciones de encaje y pedrería en el talle, delicados detalles de encaje recortado en el cuello y aplicaciones en el centro de la espalda.\n\nSu diseño permite lucirlo en versión corta o larga. La versión corta presenta una falda de doble vuelo, mientras que la versión larga destaca por su gran volumen, delicadas flores elaboradas en tela y una hermosa cola.\n\nSe completa con un elegante moño en la espalda, que aporta un toque de distinción y delicadeza a este exclusivo diseño.',
    photos: [
      { label: 'Frente', src: 'assets/dresses/vestido-malva-frente.jpg', alt: 'Vestido de princesa malva para niña, vista frontal' },
      { label: 'Pose', src: 'assets/dresses/vestido-malva-pose.jpg', alt: 'Niña con vestido de princesa malva, pose sonriente' },
      { label: 'Completo', src: 'assets/dresses/vestido-malva-completo.jpg', alt: 'Vestido malva de princesa de cuerpo completo con falda amplia y cola' }
    ],
    specs: [['Color', 'Malva'], ['Tela', 'Tela posesiva, tul español y mesh'], ['Talle', 'Encaje fino y pedrería'], ['Cuello', 'Encaje recortado'], ['Falda', 'Versión corta de doble vuelo o larga con volumen'], ['Espalda', 'Aplicaciones de encaje y moño'], ['Versión larga', 'Flores de tela y hermosa cola']]
  },
  {
    id: 'vestido-princesa-malva-corto', category: 'ninas', number: '02', name: 'Vestido PRINCESA MALVA CORTO', colorId: 'malva', color: 'Malva',
    tagline: 'Ligero, coqueto y listo para brillar',
    story: 'Una silueta princesa para moverse con libertad y disfrutar cada celebración. El talle de encaje bordado se combina con una falda corta de doble vuelo que acompaña cada giro.\n\nEn la espalda, las aplicaciones delicadas y el moño protagonista completan un diseño encantador desde todos los ángulos.',
    photos: [
      { label: 'Frente', src: 'assets/dresses/vestido-malva-corto-frente.jpg', alt: 'Vestido corto de princesa malva para niña, vista frontal' },
      { label: 'Espalda', src: 'assets/dresses/vestido-malva-corto-espalda.jpg', alt: 'Vestido corto de princesa malva, espalda con aplicaciones de encaje y moño' },
      { label: 'Pose', src: 'assets/dresses/vestido-malva-corto-pose.jpg', alt: 'Vestido corto de princesa malva visto de lado' }
    ],
    specs: [['Color', 'Malva'], ['Talle', 'Encaje bordado y pedrería'], ['Falda', 'Corta, con doble vuelo'], ['Espalda', 'Encaje delicado y moño protagonista'], ['Estilo', 'Princesa juvenil']]
  },
  {
    id: 'vestido-cataleya', category: 'ninas', number: '03', name: 'Vestido CATALEYA', colorId: 'rosa-gold', color: 'Rosa Gold',
    tagline: 'Romántico y delicado en cada detalle',
    story: 'Un vestido pensado para que tu pequeña princesa luzca radiante y encantadora en cada ocasión especial.\n\nEl diseño Cataleya destaca por su sofisticado tono rosa Gold, sus delicadas rosas elaboradas a mano sobre los hombros y su talle adornado con aplicaciones de encaje floral.\n\nPuede lucirse en versión corta, con una falda de tul de dos niveles, o en versión larga, con una elegante cola de gran volumen. Las caídas de tul decoradas con mariposas y el hermoso moño en la espalda realzan su estilo romántico.',
    photos: [
      { label: 'Frente', src: 'assets/dresses/vestido-cataleya-frente.jpg', alt: 'Vestido Cataleya rosa Gold para niña, vista frontal' },
      { label: 'Pose', src: 'assets/dresses/vestido-cataleya-pose.jpg', alt: 'Vestido Cataleya rosa Gold con caídas de tul y mariposas' },
      { label: 'Espalda', src: 'assets/dresses/vestido-cataleya-espalda.jpg', alt: 'Vestido Cataleya rosa Gold, espalda en V con rosas y moño' }
    ],
    specs: [['Modelo', 'Cataleya'], ['Color', 'Rosa Gold'], ['Estilo', 'Princesa romántica'], ['Talle', 'Encaje floral'], ['Hombros', 'Rosas elaboradas artesanalmente'], ['Falda', 'Corta de tul en dos niveles o larga con cola'], ['Espalda', 'Escote en V con rosas decorativas'], ['Complementos', 'Moño y caídas de tul con mariposas']]
  },
  {
    id: 'vestido-cataleya-corto', category: 'ninas', number: '04', name: 'Vestido CATALEYA CORTO', colorId: 'rosa-gold', color: 'Rosa Gold',
    tagline: 'La magia de Cataleya en versión corta',
    story: 'Un diseño pensado para que tu pequeña princesa luzca radiante y encantadora en su ocasión especial.\n\nLa versión corta de Cataleya conserva el talle de encaje floral y las rosas artesanales en los hombros. Su falda de tul de dos niveles ofrece un movimiento ligero para bailar y disfrutar con comodidad.\n\nEl escote en V con rosas decorativas, el moño posterior y las caídas de tul con mariposas completan este vestido rosa Gold, delicado desde cada ángulo.',
    photos: [
      { label: 'Frente', src: 'assets/dresses/vestido-cataleya-corto-frente.jpg', alt: 'Vestido Cataleya corto rosa Gold para niña, falda de tul en dos niveles' },
      { label: 'Detalle', src: 'assets/dresses/vestido-cataleya-corto-detalle.jpg', alt: 'Detalle del talle floral y rosas artesanales del vestido Cataleya corto' }
    ],
    specs: [['Modelo', 'Cataleya'], ['Color', 'Rosa Gold'], ['Estilo', 'Princesa romántica'], ['Talle', 'Aplicaciones de encaje floral'], ['Hombros', 'Rosas artesanales'], ['Falda', 'Corta, de tul en dos niveles'], ['Espalda', 'Escote en V con rosas decorativas'], ['Complementos', 'Moño posterior y caídas de tul con mariposas']]
  },
  {
    id: 'vestido-daylin-ninas', category: 'ninas', number: '05', name: 'Vestido DAYLIN', colorId: 'rojo', color: 'Rojo',
    tagline: 'Rojo intenso con una espalda inolvidable',
    story: 'Un vestido pensado para que tu pequeña princesa brille con luz propia y luzca maravillosa en cada ocasión especial.\n\nLos delicados tableros de la falda, tanto en la parte delantera como posterior, se prolongan en una elegante cola que aporta distinción y sofisticación.\n\nLas finas aplicaciones de pedrería en el escote y el hermoso diseño en forma de corazón en la espalda completan su estilo de princesa.',
    photos: [
      { label: 'Frente', src: 'assets/dresses/vestido-daylin-ninas-frente.jpg', alt: 'Vestido DAYLIN rojo de princesa, vista frontal con cola larga' },
      { label: 'Espalda', src: 'assets/dresses/vestido-daylin-ninas-espalda.jpg', alt: 'Vestido DAYLIN rojo para niña, espalda en forma de corazón con pedrería y cola' }
    ],
    specs: [['Color', 'Rojo'], ['Falda', 'Tableros delanteros y posteriores'], ['Escote', 'Finas aplicaciones de pedrería'], ['Espalda', 'Diseño en forma de corazón'], ['Cola', 'Integrada al diseño de la falda'], ['Estilo', 'Princesa elegante y sofisticado']]
  },
  {
    id: 'vestido-sofia', category: 'ninas', number: '06', name: 'Vestido SOFÍA', colorId: 'verde-oliva', color: 'Verde oliva',
    tagline: 'Dos piezas, mil formas de brillar',
    story: 'Este exclusivo modelo de dos piezas destaca por su sofisticado corte asimétrico, delicadamente decorado con aplicaciones de encaje y finas perlas.\n\nSu diseño puede lucirse en versión corta o larga, acompañado de una elegante cola desmontable y un hermoso moño posterior. La falda con volumen y los detalles florales crean un estilo de princesa único.',
    photos: [
      { label: 'Frente', src: 'assets/dresses/vestido-sofia-frente.jpg', alt: 'Vestido SOFÍA verde oliva de dos piezas, vista frontal' },
      { label: 'Espalda', src: 'assets/dresses/vestido-sofia-espalda.jpg', alt: 'Vestido SOFÍA verde oliva, espalda con moño y encaje floral' },
      { label: 'Pose', src: 'assets/dresses/vestido-sofia-pose.jpg', alt: 'Vestido SOFÍA verde oliva con falda de tul voluminosa' }
    ],
    specs: [['Modelo', 'Sofía'], ['Color', 'Verde oliva'], ['Tela', 'Tul'], ['Encaje', 'Aplicaciones florales'], ['Diseño', 'Dos piezas con corte asimétrico'], ['Detalles', 'Finas perlas y falda con volumen'], ['Complementos', 'Cola desmontable y moño posterior'], ['Estilo', 'Princesa']]
  },
  {
    id: 'vestido-silviana', category: 'ninas', number: '07', name: 'Vestido SILVIANA', colorId: 'champan', color: 'Champán',
    tagline: 'Champán, tul y detalles que enamoran',
    story: 'Un modelo exclusivo de dos piezas con sofisticado corte asimétrico, aplicaciones de encaje floral, pedrería delicada y volantes.\n\nPuede lucirse en versión corta o larga, con falda de gran volumen, cola desmontable y un hermoso moño posterior. Se confecciona bajo pedido y puedes personalizar el color y los acabados.',
    photos: [
      { label: 'Frente', src: 'assets/dresses/vestido-silviana-frente.jpg', alt: 'Vestido SILVIANA champán de dos piezas, vista frontal' },
      { label: 'Espalda', src: 'assets/dresses/vestido-silviana-espalda.jpg', alt: 'Vestido SILVIANA champán, espalda con moño y encaje floral' }
    ],
    specs: [['Modelo', 'Silviana'], ['Colección', 'Amará 2026'], ['Color', 'Champán'], ['Tela', 'Organza y tul'], ['Encaje', 'Aplicaciones florales'], ['Detalles', 'Pedrería y volantes'], ['Diseño', 'Dos piezas, versión corta o larga'], ['Complementos', 'Cola desmontable y moño posterior'], ['Estilo', 'Princesa'], ['Personalización', 'Color y acabados a elección']]
  }
];

const fabrics = [
  { id: 'tul', name: 'Tul', description: 'Tela ligera y vaporosa', photo: 'assets/mat-tul-BJ2iEtfG.jpg' },
  { id: 'organza', name: 'Organza', description: 'Tela transparente y con cuerpo', photo: 'assets/materials/fabric-organza.jpg' },
  { id: 'saten', name: 'Satén', description: 'Tela lisa de brillo suave', photo: 'assets/materials/fabric-satin.jpg' },
  { id: 'tafetan', name: 'Tafetán', description: 'Tela firme para dar volumen', photo: 'assets/materials/fabric-taffeta.jpg' },
  { id: 'gasa', name: 'Gasa', description: 'Tela suave y fluida', photo: 'assets/materials/fabric-gasa.jpg' },
  { id: 'raso', name: 'Raso', description: 'Tela lisa de caída elegante', photo: 'assets/mat-telas-CZWwB9b0.jpg' },
  { id: 'mikado', name: 'Mikado', description: 'Tela estructurada', photo: 'assets/materials/fabric-mikado.jpg' },
  { id: 'forro', name: 'Forro', description: 'Acabado interior del vestido', photo: 'assets/materials/fabric-forro.jpg' }
];

const fabricColors = [
  { id: 'verde-oliva', name: 'Verde oliva', hex: '#a5ae81' },
  { id: 'malva', name: 'Malva', hex: '#b784a7' },
  { id: 'rosa-nude', name: 'Rosa nude', hex: '#d9a0a4' },
  { id: 'nude', name: 'Nude', hex: '#e8c8b7' },
  { id: 'palo-rosa', name: 'Palo rosa', hex: '#c7838f' },
  { id: 'celeste', name: 'Celeste', hex: '#a7cce8' },
  { id: 'lavanda', name: 'Lavanda', hex: '#b9a5d5' },
  { id: 'rosa-bebe', name: 'Rosa bebé', hex: '#e9b5c4' },
  { id: 'champan', name: 'Champán', hex: '#e4cfb1' }
];

const seedBeadColors = fabricColors;

const canutilloColors = fabricColors;

const sequinColors = [
  { id: 'verde-oliva', name: 'Verde oliva', hex: '#a5ae81' },
  { id: 'malva', name: 'Malva', hex: '#b784a7' },
  { id: 'rosa-nude', name: 'Rosa nude', hex: '#d9a0a4' },
  { id: 'nude', name: 'Nude', hex: '#e8c8b7' },
  { id: 'palo-rosa-claro', name: 'Palo rosa claro', hex: '#d78391' },
  { id: 'celeste', name: 'Celeste', hex: '#a7cce8' },
  { id: 'lavanda', name: 'Lavanda', hex: '#b9a5d5' },
  { id: 'rosa-bebe', name: 'Rosa bebé', hex: '#e9b5c4' },
  { id: 'champan', name: 'Champán', hex: '#e4cfb1' },
  { id: 'blanco', name: 'Blanco', hex: '#fafafa' },
  { id: 'plateado', name: 'Plateado', hex: '#c3c7cb' },
  { id: 'dorado', name: 'Dorado', hex: '#c9a33b' }
];

const laceTypes = [
  { id: 'floral', name: 'Encaje floral', description: 'Flores delicadas', photo: 'assets/materials/lace-floral-custom.jpg' },
  { id: 'rinon', name: 'Encaje riñón', description: 'Motivos florales bordados en relieve', photo: 'assets/materials/lace-rinon-cover.jpg' },
  { id: 'guipure', name: 'Encaje guipur', description: 'Diseño con relieve', photo: 'assets/materials/lace-guipure-custom.jpg' },
  { id: 'chantilly', name: 'Encaje chantilly', description: 'Encaje fino y ligero', photo: 'assets/materials/lace-chantilly-custom.jpg' },
  { id: 'bordado', name: 'Encaje bordado', description: 'Bordado sobre tul', photo: 'assets/materials/lace-embroidery-custom.jpg' },
  { id: 'lentejuelas', name: 'Encaje con lentejuelas', description: 'Encaje con brillo', photo: 'assets/materials/lace-sequins.jpg' },
  { id: 'sin-encaje', name: 'Sin encaje', description: 'Sin aplicaciones de encaje', photo: null }
];

const laceZones = [
  { id: 'corpino', name: 'Corpiño' },
  { id: 'escote', name: 'Escote' },
  { id: 'mangas', name: 'Mangas' },
  { id: 'cintura', name: 'Cintura' },
  { id: 'falda', name: 'Falda' },
  { id: 'espalda', name: 'Espalda' }
];

const laceColorPalettes = {
  floral: fabricColors,
  rinon: [
    { id: 'malva', name: 'Malva', hex: '#b784a7' },
    { id: 'rosa-nube', name: 'Rosa nube', hex: '#e9c5cc' },
    { id: 'rosa-nude', name: 'Rosa nude', hex: '#e8c8b7' },
    { id: 'palo-rosa', name: 'Palo rosa', hex: '#c7838f' },
    { id: 'celeste', name: 'Celeste', hex: '#a7cce8' },
    { id: 'lavanda', name: 'Lavanda', hex: '#b9a5d5' },
    { id: 'rosa-bebe', name: 'Rosa bebé', hex: '#e9b5c4' },
    { id: 'dorado', name: 'Dorado', hex: '#c9a33b' },
    { id: 'rosado', name: 'Rosado', hex: '#d98b9b' }
  ]
};

const laceColorSprites = {
  floral: { photo: 'assets/materials/lace-floral-color-sheet.jpg', columns: 3, rows: 3 },
  rinon: { photo: 'assets/materials/lace-rinon-color-sheet.jpg', columns: 3, rows: 3 }
};

const pedreriaTypes = [
  { id: 'perlas-maquina', name: 'Perlas para máquina aplicadora', description: 'Perlas con remache para aplicación a máquina', photo: 'assets/materials/pedreria-reference-sheet.jpg', spriteX: '-16.667%', spriteY: '-25%', category: 'Perlas blancas' },
  { id: 'perlas-tamanos', name: 'Perlas blancas de diferentes tamaños', description: 'Tamaños variados para cada detalle', photo: 'assets/materials/pedreria-reference-sheet.jpg', spriteX: '-50%', spriteY: '-25%', category: 'Perlas blancas' },
  { id: 'cristales-base-dorada', name: 'Cristales con base dorada', description: 'Facetas brillantes con engaste dorado', photo: 'assets/materials/pedreria-reference-sheet.jpg', spriteX: '-83.333%', spriteY: '-25%', category: 'Cristales decorativos' },
  { id: 'cristales-base-plateada', name: 'Cristales con base plateada', description: 'Facetas brillantes con engaste plateado', photo: 'assets/materials/pedreria-reference-sheet.jpg', spriteX: '-16.667%', spriteY: '-75%', category: 'Cristales decorativos' },
  { id: 'cristales-rectangulares', name: 'Cristales rectangulares', description: 'Piedras facetadas de corte rectangular', photo: 'assets/materials/pedreria-reference-sheet.jpg', spriteX: '-50%', spriteY: '-75%', category: 'Cristales decorativos' },
  { id: 'cristales-ovalados', name: 'Cristales ovalados', description: 'Piedras facetadas de corte ovalado', photo: 'assets/materials/pedreria-reference-sheet.jpg', spriteX: '-83.333%', spriteY: '-75%', category: 'Cristales decorativos' },
  { id: 'mostacillas', name: 'Mostacillas', description: 'Elige el color de las cuentas pequeñas', photo: 'assets/materials/seed-bead-color-sheet.jpg' },
  { id: 'lentejuelas', name: 'Lentejuelas', description: 'Elige el color de las lentejuelas', photo: 'assets/materials/sequin-color-sheet.jpg' },
  { id: 'canutillos', name: 'Canutillos', description: 'Elige el color de los canutillos', photo: 'assets/materials/bugle-bead-color-sheet.jpg' },
  { id: 'fantasia', name: 'Pedrería de fantasía', description: 'Piedras decorativas', photo: 'assets/materials/gem-fantasy.jpg' },
  { id: 'sin-pedreria', name: 'Sin pedrería', description: 'Sin adornos brillantes', photo: null }
];

const pedreriaZones = [
  { id: 'torso', name: 'Torso' },
  { id: 'cintura', name: 'Cintura' },
  { id: 'falda', name: 'Falda' },
  { id: 'mangas', name: 'Mangas' },
  { id: 'espalda', name: 'Espalda' }
];

const pedreriaColorPalettes = {
  mostacillas: seedBeadColors,
  canutillos: canutilloColors,
  lentejuelas: sequinColors
};

const pedreriaColorLayouts = {
  mostacillas: { columns: 3, rows: 3, sprite: true },
  canutillos: { columns: 3, rows: 3, sprite: true },
  lentejuelas: { columns: 4, rows: 3, sprite: true }
};

const bowTypes = [
  { id: 'alaia', name: 'Moño Alaia', description: 'Lazo rosa con aplicaciones de encaje floral', photo: 'assets/materials/bow-alaia.jpg' },
  { id: 'daylin', name: 'Moño Daylin', description: 'Lazo rosa de satén con caída larga', photo: 'assets/materials/bow-daylin.jpg' },
  { id: 'corbata', name: 'Moño Corbata', description: 'Moño rosa de satén con forma de corbata', photo: 'assets/materials/bow-corbata.jpg' },
  { id: 'saten', name: 'Moño de satén', description: 'Acabado liso', photo: 'assets/materials/bow-satin.jpg' },
  { id: 'organza', name: 'Moño de organza', description: 'Acabado vaporoso', photo: 'assets/materials/bow-organza.jpg' },
  { id: 'encaje', name: 'Moño con encaje', description: 'Decoración delicada', photo: 'assets/materials/bow-lace.jpg' },
  { id: 'grande', name: 'Moño grande', description: 'Detalle protagonista', photo: 'assets/materials/bow-large.png' },
  { id: 'pequeno', name: 'Moño pequeño', description: 'Detalle discreto', photo: 'assets/materials/bow-small-detail.png' },
  { id: 'sin-mono', name: 'Sin moño', description: 'Sin moño', photo: null }
];

const bowZones = [
  { id: 'espalda', name: 'Espalda' },
  { id: 'cintura', name: 'Cintura' },
  { id: 'hombros', name: 'Hombros' },
  { id: 'falda', name: 'Falda' }
];

const complementTypes = [
  { id: 'flores', name: 'Flores aplicadas', description: 'Rosas de tela en distintos colores', photo: 'assets/materials/flower-color-sheet.jpg' },
  { id: 'mariposas', name: 'Mariposas', description: 'Aplicaciones delicadas', photo: 'assets/materials/detail-butterfly.jpg' },
  { id: 'botones-decorativos', name: 'Botones decorativos', description: 'Botones de fantasía', photo: 'assets/materials/detail-buttons.jpg' },
  { id: 'bordados', name: 'Bordados', description: 'Detalles bordados', photo: 'assets/materials/detail-embroidery.jpg' },
  { id: 'cintas', name: 'Cintas', description: 'Cintas decorativas', photo: 'assets/materials/detail-ribbon.jpg' },
  { id: 'sin-aplicaciones', name: 'Sin aplicaciones', description: 'Sin extras', photo: null }
];

const complementZones = [
  { id: 'corpino', name: 'Corpiño' },
  { id: 'falda', name: 'Falda' },
  { id: 'espalda', name: 'Espalda' },
  { id: 'borde', name: 'Borde del vestido' }
];

const productSkuBases = {
  fabric: { tul: 'AP-T01', organza: 'AP-T02', saten: 'AP-T03', tafetan: 'AP-T04', gasa: 'AP-T05', raso: 'AP-T06', mikado: 'AP-T07', forro: 'AP-T08' },
  pedreria: { 'perlas-maquina': 'AP-P01', 'perlas-tamanos': 'AP-P02', 'cristales-base-dorada': 'AP-P03', 'cristales-base-plateada': 'AP-P04', 'cristales-rectangulares': 'AP-P05', 'cristales-ovalados': 'AP-P06', mostacillas: 'AP-P07', lentejuelas: 'AP-P08', canutillos: 'AP-P09', fantasia: 'AP-P10' },
  bow: { saten: 'AP-A01', organza: 'AP-A02', encaje: 'AP-A03', grande: 'AP-A04', pequeno: 'AP-A05' },
  complement: { flores: 'AP-A06', mariposas: 'AP-A07', 'botones-decorativos': 'AP-A08', bordados: 'AP-A09', cintas: 'AP-A10' },
  lace: { floral: 'AP-E01', guipure: 'AP-E02', chantilly: 'AP-E03', bordado: 'AP-E04', lentejuelas: 'AP-E05', rinon: 'AP-E06' }
};

const skuColorCodes = {
  'verde-oliva': 'VO', malva: 'MA', 'rosa-nube': 'RNU', 'rosa-nude': 'RN', nude: 'NU', 'palo-rosa': 'PR',
  celeste: 'CE', lavanda: 'LA', 'rosa-bebe': 'RB', champan: 'CH',
  'palo-rosa-claro': 'PC', blanco: 'BL', plateado: 'PL', dorado: 'DO', rosado: 'RO'
};

const skuDefaultColors = {
  pedreria: {
    'perlas-maquina': 'blanco', 'perlas-tamanos': 'blanco',
    'cristales-base-dorada': 'dorado', 'cristales-base-plateada': 'plateado',
    'cristales-rectangulares': 'transparente', 'cristales-ovalados': 'transparente'
  }
};

function getProductBaseCode(group, id) {
  return productSkuBases[group]?.[id] || '';
}

function getProductSku(group, id, colorId = null) {
  const baseCode = getProductBaseCode(group, id);
  if (!baseCode) return '';
  const variantId = colorId || skuDefaultColors[group]?.[id] || 'nd';
  const colorCode = skuColorCodes[variantId] || (variantId === 'transparente' ? 'TR' : 'ND');
  return `${baseCode}-${colorCode}`;
}

const selection = new Set();
const fabricSelections = new Map();
const laceAssignments = new Map();
const selectedLaceIds = new Set();
const laceColorSelections = new Map();
const pedreriaAssignments = new Map();
const selectedPedreriaIds = new Set();
const bowAssignments = new Map();
const selectedBowIds = new Set();
const complementAssignments = new Map();
const selectedComplementIds = new Set();
let activeLaceId = null;
let noLaceSelected = false;
let laceStatusText = '';
let activePedreriaId = null;
let noPedreriaSelected = false;
let pedreriaStatusText = '';
const pedreriaColorSelections = new Map();
let activeBowId = null;
let noBowSelected = false;
let bowStatusText = '';
let activeComplementId = null;
let noComplementsSelected = false;
let complementsStatusText = '';
const complementColorSelections = new Map();
const allItems = dresses.map(item => ({ ...item, kind: 'Vestido', photo: item.photos[0].src }));
let activeDressCategory = 'mujer';
const dressGrid = document.querySelector('#dress-grid');
const fabricGrid = document.querySelector('#fabric-grid');
const fabricColorPanels = document.querySelector('#fabric-color-panels');
const laceGrid = document.querySelector('#lace-grid');
const laceAssignment = document.querySelector('#lace-assignment');
const laceZoneGrid = document.querySelector('#lace-zone-grid');
const laceColorPanels = document.querySelector('#lace-color-panels');
const pedreriaGrid = document.querySelector('#pedreria-grid');
const pedreriaColorPanels = document.querySelector('#pedreria-color-panels');
const pedreriaAssignment = document.querySelector('#pedreria-assignment');
const pedreriaZoneGrid = document.querySelector('#pedreria-zone-grid');
const bowsGrid = document.querySelector('#bows-grid');
const bowsAssignment = document.querySelector('#bows-assignment');
const bowsZoneGrid = document.querySelector('#bows-zone-grid');
const complementsGrid = document.querySelector('#complements-grid');
const complementColorPanels = document.querySelector('#complement-color-panels');
const complementsAssignment = document.querySelector('#complements-assignment');
const complementsZoneGrid = document.querySelector('#complements-zone-grid');
const selectionDialog = document.querySelector('#selection-dialog');
const fillQuoteButton = document.querySelector('#fill-quote');

function renderDresses(category = activeDressCategory) {
  activeDressCategory = category;
  dressGrid.classList.toggle('dress-grid--girls', category === 'ninas');
  dressGrid.innerHTML = dresses.filter((dress) => dress.category === category).map((dress) => `
    <article class="dress-card${dress.category === 'ninas' ? ' dress-card--girls' : ''}" data-color="${dress.colorId}">
      <div class="dress-card__visual">
        <span class="dress-card__index">${dress.number}</span>
        <span class="dress-card__color">${dress.color}</span>
        <img class="dress-card__main-image" src="${dress.photos[0].src}" alt="${dress.photos[0].alt}" loading="lazy" />
        <div class="dress-card__thumbs" role="group" aria-label="Vistas de ${dress.name}">
          ${dress.photos.map((photo, index) => `<button class="dress-thumb${index === 0 ? ' is-active' : ''}" type="button" data-photo="${index}" aria-pressed="${index === 0}" aria-label="Ver ${photo.label.toLowerCase()} de ${dress.name}"><img src="${photo.src}" alt="" loading="lazy" /><span>${photo.label}</span></button>`).join('')}
        </div>
      </div>
      <div class="dress-card__content">
        <div class="dress-card__meta"><span>Look N.º ${dress.number}</span><span>${dress.category === 'ninas' ? 'Princesa a medida' : 'Hecho para soñar'}</span></div>
        <h3>${dress.name}</h3>
        <p class="dress-card__tagline">${dress.tagline}</p>
        <p class="dress-card__description">${dress.story}</p>
        <dl class="dress-card__details">${dress.specs.map(([label, value]) => `<div class="dress-card__detail"><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
        <button class="add-button" type="button" data-select="${dress.id}" aria-pressed="false"><span class="add-button__symbol" aria-hidden="true">＋</span><span>Añadir a mi selección</span></button>
      </div>
    </article>`).join('');
}

function renderFabrics() {
  fabricGrid.innerHTML = fabrics.map((fabric) => `
    <article class="fabric-card">
      <div class="fabric-card__image-wrap"><img class="fabric-card__image" src="${fabric.photo}" alt="Textura de tela ${fabric.name}" loading="lazy" /></div>
      <div class="fabric-card__body">
        <span class="fabric-card__category">Telas</span>
        <span class="product-sku">Código base ${getProductBaseCode('fabric', fabric.id)}</span>
        <h3>${fabric.name}</h3>
        <p class="fabric-card__description">${fabric.description}</p>
        <button class="add-button fabric-card__toggle" type="button" data-fabric-select="${fabric.id}" aria-pressed="false"><span class="add-button__symbol" aria-hidden="true">＋</span><span class="fabric-card__choice">Elegir tela</span></button>
      </div>
    </article>`).join('');
}

function renderLaces() {
  laceGrid.innerHTML = laceTypes.map((lace) => `
    <article class="lace-card">
      <div class="lace-card__image-wrap">${lace.photo ? `<img class="lace-card__image" src="${lace.photo}" alt="Textura de ${lace.name}" loading="lazy" />` : '<span class="option-empty-photo" aria-hidden="true">—</span>'}</div>
      <div class="lace-card__body">
        <span class="lace-card__category">Encajes</span>
        ${getProductBaseCode('lace', lace.id) ? `<span class="product-sku">SKU ${getProductSku('lace', lace.id)}</span>` : ''}
        <h3>${lace.name}</h3>
        <p class="lace-card__description">${lace.description}</p>
        <button class="add-button lace-card__toggle" type="button" data-lace-type="${lace.id}" aria-pressed="false"><span class="add-button__symbol" aria-hidden="true">＋</span><span class="lace-card__choice">Elegir encaje</span></button>
      </div>
    </article>`).join('');
}

function getLaceColors(laceId) {
  return laceColorPalettes[laceId] || null;
}

function getLaceColor(laceId) {
  const colors = getLaceColors(laceId);
  return colors?.find((color) => color.id === laceColorSelections.get(laceId)) || null;
}

function getLaceColorSpriteStyle(laceId, colorId) {
  const colors = getLaceColors(laceId);
  const sprite = laceColorSprites[laceId];
  return getColorSpriteStyle(colors, sprite.columns, sprite.rows, colorId);
}

function updateLaceInterface() {
  document.querySelectorAll('[data-lace-type]').forEach((button) => {
    const laceId = button.dataset.laceType;
    const isActive = laceId === activeLaceId;
    const isAssigned = [...laceAssignments.values()].includes(laceId);
    const selected = isActive || selectedLaceIds.has(laceId) || isAssigned;
    button.classList.toggle('is-added', selected);
    button.closest('.lace-card').classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.querySelector('.add-button__symbol').textContent = selected ? '✓' : '＋';
    button.querySelector('.lace-card__choice').textContent = selected ? 'Encaje elegido' : 'Elegir encaje';
  });

  const activeLace = laceTypes.find((lace) => lace.id === activeLaceId);
  const activePalette = getLaceColors(activeLaceId);
  const activeColor = getLaceColor(activeLaceId);
  const showColorPicker = Boolean(activePalette) && !noLaceSelected;
  laceColorPanels.hidden = !showColorPicker;
  laceColorPanels.innerHTML = showColorPicker ? `
    <section class="fabric-color-panel detail-color-panel" aria-labelledby="lace-color-title">
      <h3 id="lace-color-title">Color para ${activeLace.name.toLowerCase()}</h3>
      <div class="fabric-color-grid">
        ${activePalette.map((color) => {
          const values = getColorValues(color.hex);
          const selected = laceColorSelections.get(activeLaceId) === color.id;
          return `
            <button class="fabric-color detail-color-button${selected ? ' is-active' : ''}" type="button" data-lace-color="${activeLaceId}" data-color-id="${color.id}" aria-pressed="${selected}" aria-label="${activeLace.name} en ${color.name}, ${color.hex}">
              <span class="fabric-color__cloth detail-color__cloth" aria-hidden="true">
                <span class="detail-color__preview"><img class="detail-color__image" src="${laceColorSprites[activeLaceId].photo}" alt="" style="${getLaceColorSpriteStyle(activeLaceId, color.id)}" loading="lazy" /></span>
              </span>
              <span class="fabric-color__body">
                <span class="fabric-color__heading"><span class="fabric-color__name">${color.name}</span>${selected ? '<span class="fabric-color__check" aria-hidden="true">✓</span>' : ''}</span>
                <span class="fabric-color__sku">SKU ${getProductSku('lace', activeLaceId, color.id)}</span>
                <span class="fabric-color__meta">
                  <span class="fabric-color__datum"><span class="fabric-color__label">HEX</span><span class="fabric-color__value">${color.hex.toUpperCase()}</span></span>
                  <span class="fabric-color__datum"><span class="fabric-color__label">RGB</span><span class="fabric-color__value">${values.rgb}</span></span>
                  <span class="fabric-color__datum fabric-color__datum--cmyk"><span class="fabric-color__label">CMYK</span><span class="fabric-color__value">${values.cmyk}</span></span>
                </span>
              </span>
            </button>`;
        }).join('')}
      </div>
    </section>` : '';

  const showZones = !noLaceSelected && (activeLaceId !== null || laceAssignments.size > 0);
  laceAssignment.hidden = !showZones;
  if (!showZones) {
    laceZoneGrid.innerHTML = '';
    document.querySelector('#lace-status').textContent = laceStatusText;
    return;
  }

  document.querySelector('#lace-guidance').textContent = activePalette
    ? (activeColor
      ? `${activeLace.name} en ${activeColor.name}: elige una o varias zonas.`
      : `${activeLace.name}: elige uno de los ${activePalette.length} colores antes de marcar las zonas.`)
    : activeLace
      ? `${activeLace.name}: elige una o varias zonas. Puedes repetir este encaje en zonas distintas.`
    : 'Tus ubicaciones están guardadas. Elige otro encaje para asignarlo a más partes.';
  laceZoneGrid.innerHTML = laceZones.map((zone) => {
    const assignedLaceId = laceAssignments.get(zone.id);
    const assignedLace = laceTypes.find((lace) => lace.id === assignedLaceId);
    const assignedColor = getLaceColor(assignedLaceId);
    return `
      <button class="lace-zone${assignedLace ? ' is-assigned' : ''}${assignedLaceId === activeLaceId ? ' is-current' : ''}" type="button" data-lace-zone="${zone.id}" aria-pressed="${Boolean(assignedLace)}">
        <span class="lace-zone__name">${zone.name}</span>
        <span class="lace-zone__assignment">${assignedLace ? `${assignedLace.name}${assignedColor ? ` · ${assignedColor.name}` : ''}` : 'Disponible'}</span>
      </button>`;
  }).join('');
  document.querySelector('#lace-status').textContent = laceStatusText;
}

function renderPedreria() {
  pedreriaGrid.innerHTML = pedreriaTypes.map((type) => `
    <article class="pedreria-card">
      <div class="pedreria-card__image-wrap">${type.photo ? `<img class="pedreria-card__image${type.spriteX ? ' pedreria-card__image--sprite' : ''}${pedreriaColorLayouts[type.id]?.sprite ? ' pedreria-card__image--color-sprite' : ''}"${pedreriaColorPalettes[type.id] ? ` data-pedreria-color-photo="${type.id}"` : ''}${pedreriaColorLayouts[type.id]?.sprite ? ` style="${getPedreriaColorSpriteStyle(type.id, getPedreriaPreviewColor(type.id).id)}"` : ''} src="${type.photo}" alt="Detalle de ${type.name.toLowerCase()}"${type.spriteX ? ` style="--sprite-x: ${type.spriteX}; --sprite-y: ${type.spriteY};"` : ''} loading="lazy" />` : '<span class="option-empty-photo" aria-hidden="true">—</span>'}</div>
      <div class="pedreria-card__body">
        <span class="pedreria-card__category">${type.category || 'Pedrería'}</span>
        ${getProductBaseCode('pedreria', type.id) ? `<span class="product-sku">${pedreriaColorPalettes[type.id] ? `Código base ${getProductBaseCode('pedreria', type.id)}` : `SKU ${getProductSku('pedreria', type.id)}`}</span>` : ''}
        <h3>${type.name}</h3>
        <p class="pedreria-card__description">${type.description}</p>
        <button class="add-button pedreria-card__toggle" type="button" data-pedreria-type="${type.id}" aria-pressed="false"><span class="add-button__symbol" aria-hidden="true">＋</span><span class="pedreria-card__choice">Elegir pedrería</span></button>
      </div>
    </article>`).join('');
}

function getPedreriaColor(typeId) {
  return pedreriaColorPalettes[typeId]?.find((color) => color.id === pedreriaColorSelections.get(typeId)) || null;
}

function getPedreriaPreviewColor(typeId) {
  return getPedreriaColor(typeId) || pedreriaColorPalettes[typeId]?.[0] || null;
}

function getPedreriaColorSpriteStyle(typeId, colorId) {
  const layout = pedreriaColorLayouts[typeId];
  return getColorSpriteStyle(pedreriaColorPalettes[typeId], layout.columns, layout.rows, colorId);
}

function updatePedreriaInterface() {
  document.querySelectorAll('[data-pedreria-type]').forEach((button) => {
    const typeId = button.dataset.pedreriaType;
    const isActive = typeId === activePedreriaId;
    const isAssigned = [...pedreriaAssignments.values()].some((typeIds) => typeIds.has(typeId));
    const selected = isActive || selectedPedreriaIds.has(typeId) || isAssigned;
    button.classList.toggle('is-added', selected);
    button.closest('.pedreria-card').classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.querySelector('.add-button__symbol').textContent = selected ? '✓' : '＋';
    button.querySelector('.pedreria-card__choice').textContent = selected ? 'Seleccionada' : 'Elegir pedrería';
  });

  const activeType = pedreriaTypes.find((type) => type.id === activePedreriaId);
  document.querySelectorAll('[data-pedreria-color-photo]').forEach((photo) => {
    const typeId = photo.dataset.pedreriaColorPhoto;
    const previewColor = getPedreriaPreviewColor(typeId);
    if (pedreriaColorLayouts[typeId]?.sprite) photo.setAttribute('style', getPedreriaColorSpriteStyle(typeId, previewColor.id));
    photo.alt = `${pedreriaTypes.find((type) => type.id === typeId).name} en color ${previewColor.name.toLowerCase()}`;
  });

  const activePalette = pedreriaColorPalettes[activePedreriaId];
  const activeColor = getPedreriaColor(activePedreriaId);
  const showColorPicker = Boolean(activePalette) && !noPedreriaSelected;
  pedreriaColorPanels.hidden = !showColorPicker;
  pedreriaColorPanels.innerHTML = showColorPicker ? `
    <section class="fabric-color-panel detail-color-panel" aria-labelledby="pedreria-color-title">
      <h3 id="pedreria-color-title">Color para ${activeType.name.toLowerCase()}</h3>
      <div class="fabric-color-grid pedreria-color-grid${activePalette.length === 1 ? ' pedreria-color-grid--single' : ''}" style="--pedreria-color-columns: ${Math.min(6, activePalette.length)}">
        ${activePalette.map((color) => {
          const values = getColorValues(color.hex);
          const selected = pedreriaColorSelections.get(activePedreriaId) === color.id;
          const isSprite = pedreriaColorLayouts[activePedreriaId].sprite;
          return `
            <button class="fabric-color detail-color-button${selected ? ' is-active' : ''}" type="button" data-pedreria-color-type="${activePedreriaId}" data-color-id="${color.id}" aria-pressed="${selected}" aria-label="${activeType.name} en ${color.name}, ${color.hex}">
              <span class="fabric-color__cloth detail-color__cloth" aria-hidden="true">
                <span class="detail-color__preview"><img class="detail-color__image${isSprite ? '' : ' detail-color__image--single'}" src="${activeType.photo}" alt=""${isSprite ? ` style="${getPedreriaColorSpriteStyle(activePedreriaId, color.id)}"` : ''} loading="lazy" /></span>
              </span>
              <span class="fabric-color__body">
                <span class="fabric-color__heading"><span class="fabric-color__name">${color.name}</span>${selected ? '<span class="fabric-color__check" aria-hidden="true">✓</span>' : ''}</span>
                <span class="fabric-color__sku">SKU ${getProductSku('pedreria', activePedreriaId, color.id)}</span>
                <span class="fabric-color__meta">
                  <span class="fabric-color__datum"><span class="fabric-color__label">HEX</span><span class="fabric-color__value">${color.hex.toUpperCase()}</span></span>
                  <span class="fabric-color__datum"><span class="fabric-color__label">RGB</span><span class="fabric-color__value">${values.rgb}</span></span>
                  <span class="fabric-color__datum fabric-color__datum--cmyk"><span class="fabric-color__label">CMYK</span><span class="fabric-color__value">${values.cmyk}</span></span>
                </span>
              </span>
            </button>`;
        }).join('')}
      </div>
    </section>` : '';

  const showZones = !noPedreriaSelected && (activePedreriaId !== null || pedreriaAssignments.size > 0);
  pedreriaAssignment.hidden = !showZones;
  if (!showZones) {
    pedreriaZoneGrid.innerHTML = '';
    document.querySelector('#pedreria-status').textContent = pedreriaStatusText;
    return;
  }

  document.querySelector('#pedreria-guidance').textContent = activePalette
    ? (activeColor ? `${activeType.name} en ${activeColor.name}: pulsa las zonas donde quieres colocarlas.` : `Elige primero el color de ${activeType.name.toLowerCase()}; después podrás indicar las zonas.`)
    : activeType
      ? `${activeType.name}: pulsa las zonas donde quieres colocarla. Puedes combinar otros tipos en la misma zona.`
    : 'Elige un tipo de pedrería para añadirlo o quitarlo. Las zonas muestran lo que ya asignaste.';
  pedreriaZoneGrid.innerHTML = pedreriaZones.map((zone) => {
    const assignedIds = pedreriaAssignments.get(zone.id) || new Set();
    const assignedTypes = [...assignedIds].map((id) => pedreriaTypes.find((type) => type.id === id)).filter(Boolean);
    const currentAssigned = activePedreriaId && assignedIds.has(activePedreriaId);
    return `
      <button class="pedreria-zone${assignedTypes.length ? ' is-assigned' : ''}${currentAssigned ? ' is-current' : ''}" type="button" data-pedreria-zone="${zone.id}" aria-pressed="${Boolean(currentAssigned)}">
        <span class="pedreria-zone__name">${zone.name}</span>
        <span class="pedreria-zone__list">${assignedTypes.length ? assignedTypes.map((type) => {
          const color = getPedreriaColor(type.id);
          return `<span class="pedreria-chip">${type.name}${color ? ` · ${color.name}` : ''}</span>`;
        }).join('') : '<span class="pedreria-zone__empty">Sin adornos</span>'}</span>
      </button>`;
  }).join('');
  document.querySelector('#pedreria-status').textContent = pedreriaStatusText;
}

function renderBows() {
  bowsGrid.innerHTML = bowTypes.map((bow) => `
    <article class="bow-card">
      <div class="bow-card__image-wrap">${bow.photo ? `<img class="bow-card__image" src="${bow.photo}" alt="Detalle de ${bow.name.toLowerCase()}" loading="lazy" />` : '<span class="option-empty-photo" aria-hidden="true">—</span>'}</div>
      <div class="bow-card__body">
        <span class="bow-card__category">Moños</span>
        ${getProductBaseCode('bow', bow.id) ? `<span class="product-sku">SKU ${getProductSku('bow', bow.id)}</span>` : ''}
        <h3>${bow.name}</h3>
        <p class="bow-card__description">${bow.description}</p>
        <button class="add-button bow-card__toggle" type="button" data-bow-type="${bow.id}" aria-pressed="false"><span class="add-button__symbol" aria-hidden="true">＋</span><span class="bow-card__choice">Elegir moño</span></button>
      </div>
    </article>`).join('');
}

function updateBowsInterface() {
  document.querySelectorAll('[data-bow-type]').forEach((button) => {
    const bowId = button.dataset.bowType;
    const isActive = bowId === activeBowId;
    const isAssigned = [...bowAssignments.values()].includes(bowId);
    const selected = isActive || selectedBowIds.has(bowId) || isAssigned;
    button.classList.toggle('is-added', selected);
    button.closest('.bow-card').classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.querySelector('.add-button__symbol').textContent = selected ? '✓' : '＋';
    button.querySelector('.bow-card__choice').textContent = selected ? (button.dataset.bowType === 'sin-mono' ? 'Sin moño elegido' : 'Moño elegido') : 'Elegir moño';
  });

  const showZones = !noBowSelected && (activeBowId !== null || bowAssignments.size > 0);
  bowsAssignment.hidden = !showZones;
  if (!showZones) {
    bowsZoneGrid.innerHTML = '';
    document.querySelector('#bows-status').textContent = bowStatusText;
    return;
  }

  const activeBow = bowTypes.find((bow) => bow.id === activeBowId);
  document.querySelector('#bows-guidance').textContent = activeBow
    ? `${activeBow.name}: elige una o varias zonas. Puedes repetir este estilo en distintas partes.`
    : 'Tus ubicaciones están guardadas. Elige otro estilo para asignarlo a más partes.';
  bowsZoneGrid.innerHTML = bowZones.map((zone) => {
    const assignedBowId = bowAssignments.get(zone.id);
    const assignedBow = bowTypes.find((bow) => bow.id === assignedBowId);
    return `
      <button class="bow-zone${assignedBow ? ' is-assigned' : ''}${assignedBowId === activeBowId ? ' is-current' : ''}" type="button" data-bow-zone="${zone.id}" aria-pressed="${Boolean(assignedBow)}">
        <span class="bow-zone__name">${zone.name}</span>
        <span class="bow-zone__assignment">${assignedBow ? assignedBow.name : 'Disponible'}</span>
      </button>`;
  }).join('');
  document.querySelector('#bows-status').textContent = bowStatusText;
}

function renderComplements() {
  complementsGrid.innerHTML = complementTypes.map((type) => `
    <article class="complement-card">
      <div class="complement-card__image-wrap">${type.photo ? `<img class="complement-card__image${getComplementColors(type.id) ? ' complement-card__image--color-sprite' : ''}"${getComplementColors(type.id) ? ` data-color-photo="${type.id}" style="${getComplementColorSpriteStyle(type.id, getComplementPreviewColor(type.id).id)}"` : ''} src="${type.photo}" alt="Detalle de ${type.name.toLowerCase()}" loading="lazy" />` : '<span class="option-empty-photo" aria-hidden="true">—</span>'}</div>
      <div class="complement-card__body">
        <span class="complement-card__category">Complementos</span>
        ${getProductBaseCode('complement', type.id) ? `<span class="product-sku">${getComplementColors(type.id) ? `Código base ${getProductBaseCode('complement', type.id)}` : `SKU ${getProductSku('complement', type.id)}`}</span>` : ''}
        <h3>${type.name}</h3>
        <p class="complement-card__description">${type.description}</p>
        <button class="add-button complement-card__toggle" type="button" data-complement-type="${type.id}" aria-pressed="false"><span class="add-button__symbol" aria-hidden="true">＋</span><span class="complement-card__choice">Elegir complemento</span></button>
      </div>
    </article>`).join('');
}

function getComplementColors(typeId) {
  if (typeId === 'flores') return fabricColors;
  return null;
}

function getComplementColor(typeId) {
  return getComplementColors(typeId)?.find((color) => color.id === complementColorSelections.get(typeId)) || null;
}

function getComplementPreviewColor(typeId) {
  const selectedColor = getComplementColor(typeId);
  if (selectedColor) return selectedColor;
  const defaultColorId = typeId === 'flores' ? 'rosa-bebe' : 'verde-oliva';
  return getComplementColors(typeId).find((color) => color.id === defaultColorId);
}

function getComplementColorSpriteStyle(typeId, colorId) {
  const colors = getComplementColors(typeId);
  return getColorSpriteStyle(colors, 3, 3, colorId);
}

function getColorSpriteStyle(colors, columnCount, rowCount, colorId) {
  const colorIndex = Math.max(0, colors.findIndex((color) => color.id === colorId));
  const column = colorIndex % columnCount;
  const row = Math.floor(colorIndex / columnCount);
  const xOffset = -((column + .5) / columnCount) * 100;
  const yOffset = -((row + .5) / rowCount) * 100;
  return `--detail-sprite-height: ${rowCount * 100}%; --detail-sprite-x: ${xOffset}%; --detail-sprite-y: ${yOffset}%;`;
}

function updateComplementsInterface() {
  document.querySelectorAll('[data-complement-type]').forEach((button) => {
    const typeId = button.dataset.complementType;
    const isActive = typeId === activeComplementId;
    const isAssigned = [...complementAssignments.values()].some((typeIds) => typeIds.has(typeId));
    const selected = isActive || selectedComplementIds.has(typeId) || isAssigned;
    button.classList.toggle('is-added', selected);
    button.closest('.complement-card').classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.querySelector('.add-button__symbol').textContent = selected ? '✓' : '＋';
    button.querySelector('.complement-card__choice').textContent = selected ? (button.dataset.complementType === 'sin-aplicaciones' ? 'Sin aplicaciones' : 'Complemento elegido') : 'Elegir complemento';
  });

  document.querySelectorAll('[data-color-photo]').forEach((photo) => {
    const typeId = photo.dataset.colorPhoto;
    const previewColor = getComplementPreviewColor(typeId);
    const type = complementTypes.find((item) => item.id === typeId);
    photo.setAttribute('style', getComplementColorSpriteStyle(typeId, previewColor.id));
    photo.alt = `${type.name} en color ${previewColor.name.toLowerCase()}`;
  });

  const activeColorPalette = getComplementColors(activeComplementId);
  const activeColor = getComplementColor(activeComplementId);
  const activeType = complementTypes.find((type) => type.id === activeComplementId);
  const showColorPicker = Boolean(activeColorPalette) && !noComplementsSelected;
  complementColorPanels.hidden = !showColorPicker;
  complementColorPanels.innerHTML = showColorPicker ? `
    <section class="fabric-color-panel detail-color-panel" aria-labelledby="detail-color-title">
      <h3 id="detail-color-title">Color para ${activeType.name.toLowerCase()}</h3>
      <div class="fabric-color-grid">
        ${activeColorPalette.map((color) => {
          const values = getColorValues(color.hex);
          const selected = complementColorSelections.get(activeComplementId) === color.id;
          return `
            <button class="fabric-color detail-color-button${selected ? ' is-active' : ''}" type="button" data-complement-color-type="${activeComplementId}" data-color-id="${color.id}" aria-pressed="${selected}" aria-label="${activeType.name} en ${color.name}, ${color.hex}">
              <span class="fabric-color__cloth detail-color__cloth" aria-hidden="true">
                <span class="detail-color__preview"><img class="detail-color__image" src="${activeType.photo}" alt="" style="${getComplementColorSpriteStyle(activeComplementId, color.id)}" loading="lazy" /></span>
              </span>
              <span class="fabric-color__body">
                <span class="fabric-color__heading"><span class="fabric-color__name">${color.name}</span>${selected ? '<span class="fabric-color__check" aria-hidden="true">✓</span>' : ''}</span>
                <span class="fabric-color__sku">SKU ${getProductSku('complement', activeComplementId, color.id)}</span>
                <span class="fabric-color__meta">
                  <span class="fabric-color__datum"><span class="fabric-color__label">HEX</span><span class="fabric-color__value">${color.hex.toUpperCase()}</span></span>
                  <span class="fabric-color__datum"><span class="fabric-color__label">RGB</span><span class="fabric-color__value">${values.rgb}</span></span>
                  <span class="fabric-color__datum fabric-color__datum--cmyk"><span class="fabric-color__label">CMYK</span><span class="fabric-color__value">${values.cmyk}</span></span>
                </span>
              </span>
            </button>`;
        }).join('')}
      </div>
    </section>` : '';

  const showZones = !noComplementsSelected && (activeComplementId !== null || complementAssignments.size > 0);
  complementsAssignment.hidden = !showZones;
  if (!showZones) {
    complementsZoneGrid.innerHTML = '';
    document.querySelector('#complements-status').textContent = complementsStatusText;
    return;
  }

  document.querySelector('#complements-guidance').textContent = activeColorPalette
    ? (activeColor ? `${activeType.name} en ${activeColor.name}: elige una o varias zonas.` : `Elige primero el color de ${activeType.name.toLowerCase()}; después podrás elegir las zonas.`)
    : activeType
      ? `${activeType.name}: elige una o varias zonas. Puedes combinar otros complementos en cada parte.`
    : 'Elige un complemento para añadirlo o quitarlo. Las zonas muestran lo que ya asignaste.';
  complementsZoneGrid.innerHTML = complementZones.map((zone) => {
    const assignedIds = complementAssignments.get(zone.id) || new Set();
    const assignedTypes = [...assignedIds].map((id) => complementTypes.find((type) => type.id === id)).filter(Boolean);
    const currentAssigned = activeComplementId && assignedIds.has(activeComplementId);
    return `
      <button class="complement-zone${assignedTypes.length ? ' is-assigned' : ''}${currentAssigned ? ' is-current' : ''}" type="button" data-complement-zone="${zone.id}" aria-pressed="${Boolean(currentAssigned)}">
        <span class="complement-zone__name">${zone.name}</span>
        <span class="complement-zone__list">${assignedTypes.length ? assignedTypes.map((type) => {
          const color = getComplementColor(type.id);
          return `<span class="complement-chip">${type.name}${color ? ` · ${color.name}` : ''}</span>`;
        }).join('') : '<span class="complement-zone__empty">Sin detalles</span>'}</span>
      </button>`;
  }).join('');
  document.querySelector('#complements-status').textContent = complementsStatusText;
}

function updateFabricInterface() {
  document.querySelectorAll('[data-fabric-select]').forEach((button) => {
    const selected = fabricSelections.has(button.dataset.fabricSelect);
    button.classList.toggle('is-added', selected);
    button.closest('.fabric-card').classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.querySelector('.add-button__symbol').textContent = selected ? '✓' : '＋';
    button.querySelector('.fabric-card__choice').textContent = selected ? 'Tela seleccionada' : 'Elegir tela';
  });

  fabricColorPanels.hidden = fabricSelections.size === 0;
  if (!fabricSelections.size) {
    fabricColorPanels.innerHTML = '';
    return;
  }

  fabricColorPanels.innerHTML = [...fabricSelections].map(([fabricId, selectedColorId]) => {
    const fabric = fabrics.find((item) => item.id === fabricId);
    return `
      <section class="fabric-color-panel" aria-labelledby="fabric-color-title-${fabricId}">
        <h3 id="fabric-color-title-${fabricId}">Color para ${fabric.name}</h3>
        <div class="fabric-color-grid">
          ${fabricColors.map((color) => {
            const values = getColorValues(color.hex);
            const selected = selectedColorId === color.id;
            return `
              <button class="fabric-color${selected ? ' is-active' : ''}" type="button" data-fabric-color="${fabricId}" data-color-id="${color.id}" aria-pressed="${selected}" aria-label="${fabric.name} en ${color.name}, ${color.hex}">
                <span class="fabric-color__cloth" aria-hidden="true" style="--fabric-color: ${color.hex}; --fabric-texture: url('${fabric.photo}')"></span>
                <span class="fabric-color__body">
                  <span class="fabric-color__heading"><span class="fabric-color__name">${color.name}</span>${selected ? '<span class="fabric-color__check" aria-hidden="true">✓</span>' : ''}</span>
                  <span class="fabric-color__sku">SKU ${getProductSku('fabric', fabricId, color.id)}</span>
                  <span class="fabric-color__meta">
                    <span class="fabric-color__datum"><span class="fabric-color__label">HEX</span><span class="fabric-color__value">${color.hex.toUpperCase()}</span></span>
                    <span class="fabric-color__datum"><span class="fabric-color__label">RGB</span><span class="fabric-color__value">${values.rgb}</span></span>
                    <span class="fabric-color__datum fabric-color__datum--cmyk"><span class="fabric-color__label">CMYK</span><span class="fabric-color__value">${values.cmyk}</span></span>
                  </span>
                </span>
              </button>`;
          }).join('')}
        </div>
      </section>`;
  }).join('');
}

function getColorValues(hex) {
  const [red, green, blue] = hex.match(/[a-f\d]{2}/gi).map((channel) => parseInt(channel, 16));
  const redUnit = red / 255;
  const greenUnit = green / 255;
  const blueUnit = blue / 255;
  const black = 1 - Math.max(redUnit, greenUnit, blueUnit);
  const divisor = 1 - black || 1;
  const cyan = (1 - redUnit - black) / divisor;
  const magenta = (1 - greenUnit - black) / divisor;
  const yellow = (1 - blueUnit - black) / divisor;
  return {
    rgb: `${red}, ${green}, ${blue}`,
    cmyk: [cyan, magenta, yellow, black].map((value) => Math.round(value * 100)).join(', ')
  };
}

function getItem(id) {
  return allItems.find(item => item.id === id);
}

function getSelectedItems() {
  const items = [...selection].map(getItem).filter(Boolean);
  fabricSelections.forEach((colorId, fabricId) => {
    if (!colorId) return;
    const fabric = fabrics.find((item) => item.id === fabricId);
    const color = fabricColors.find((item) => item.id === colorId);
    items.push({
      id: `fabric-${fabricId}`,
      name: `${fabric.name} · ${color.name}`,
      kind: 'Tela',
      color: color.hex,
      photo: fabric.photo,
      sku: getProductSku('fabric', fabricId, color.id)
    });
  });
  if (noLaceSelected) {
    items.push({ id: 'lace-none', name: 'Sin encaje', kind: 'Encaje' });
  } else {
    laceAssignments.forEach((laceId, zoneId) => {
      const lace = laceTypes.find((item) => item.id === laceId);
      const zone = laceZones.find((item) => item.id === zoneId);
      const laceColor = getLaceColor(laceId);
      items.push({
        id: `lace-${zoneId}`,
        name: `${lace.name}${laceColor ? ` · ${laceColor.name}` : ''} · ${zone.name}`,
        kind: 'Encaje',
        photo: lace.photo,
        color: laceColor?.hex,
        sku: getProductSku('lace', lace.id, laceColor?.id),
        zone: zone.name
      });
    });
    selectedLaceIds.forEach((laceId) => {
      if ([...laceAssignments.values()].includes(laceId)) return;
      const lace = laceTypes.find((item) => item.id === laceId);
      const laceColor = getLaceColor(laceId);
      items.push({
        id: `lace-pending:${laceId}`,
        name: `${lace.name}${laceColor ? ` · ${laceColor.name}` : ''} · Zona por asignar`,
        kind: 'Encaje',
        photo: lace.photo,
        color: laceColor?.hex,
        sku: getProductSku('lace', lace.id, laceColor?.id),
        zone: 'Por asignar'
      });
    });
  }
  if (noPedreriaSelected) {
    items.push({ id: 'gem-none', name: 'Sin pedrería', kind: 'Pedrería' });
  } else {
    pedreriaAssignments.forEach((typeIds, zoneId) => {
      const zone = pedreriaZones.find((item) => item.id === zoneId);
      typeIds.forEach((typeId) => {
        const type = pedreriaTypes.find((item) => item.id === typeId);
        const pedreriaColor = getPedreriaColor(typeId);
        items.push({
          id: `gem:${zoneId}:${typeId}`,
          name: `${type.name}${pedreriaColor ? ` · ${pedreriaColor.name}` : ''} · ${zone.name}`,
          kind: 'Pedrería',
          photo: type.photo,
          color: pedreriaColor?.hex,
          sku: getProductSku('pedreria', type.id, pedreriaColor?.id),
          zone: zone.name
        });
      });
    });
    selectedPedreriaIds.forEach((typeId) => {
      const isAssigned = [...pedreriaAssignments.values()].some((typeIds) => typeIds.has(typeId));
      if (isAssigned) return;
      const type = pedreriaTypes.find((item) => item.id === typeId);
      const pedreriaColor = getPedreriaColor(typeId);
      items.push({
        id: `gem-pending:${typeId}`,
        name: `${type.name}${pedreriaColor ? ` · ${pedreriaColor.name}` : ''} · Zona por asignar`,
        kind: 'Pedrería',
        photo: type.photo,
        color: pedreriaColor?.hex,
        sku: getProductSku('pedreria', type.id, pedreriaColor?.id),
        zone: 'Por asignar'
      });
    });
  }
  if (noBowSelected) {
    items.push({ id: 'bow-none', name: 'Sin moño', kind: 'Moño' });
  } else {
    bowAssignments.forEach((bowId, zoneId) => {
      const bow = bowTypes.find((item) => item.id === bowId);
      const zone = bowZones.find((item) => item.id === zoneId);
      items.push({ id: `bow:${zoneId}`, name: `${bow.name} · ${zone.name}`, kind: 'Moño', photo: bow.photo, sku: getProductSku('bow', bow.id), zone: zone.name });
    });
    selectedBowIds.forEach((bowId) => {
      if ([...bowAssignments.values()].includes(bowId)) return;
      const bow = bowTypes.find((item) => item.id === bowId);
      items.push({
        id: `bow-pending:${bowId}`,
        name: `${bow.name} · Zona por asignar`,
        kind: 'Moño',
        photo: bow.photo,
        sku: getProductSku('bow', bow.id),
        zone: 'Por asignar'
      });
    });
  }
  if (noComplementsSelected) {
    items.push({ id: 'detail-none', name: 'Sin aplicaciones', kind: 'Complemento' });
  } else {
    complementAssignments.forEach((typeIds, zoneId) => {
      const zone = complementZones.find((item) => item.id === zoneId);
      typeIds.forEach((typeId) => {
        const type = complementTypes.find((item) => item.id === typeId);
        const detailColor = getComplementColor(typeId);
        items.push({
          id: `detail:${zoneId}:${typeId}`,
          name: `${type.name}${detailColor ? ` · ${detailColor.name}` : ''} · ${zone.name}`,
          kind: 'Complemento',
          photo: type.photo,
          color: detailColor?.hex,
          sku: getProductSku('complement', type.id, detailColor?.id),
          zone: zone.name
        });
      });
    });
    selectedComplementIds.forEach((typeId) => {
      const isAssigned = [...complementAssignments.values()].some((typeIds) => typeIds.has(typeId));
      if (isAssigned) return;
      const type = complementTypes.find((item) => item.id === typeId);
      const detailColor = getComplementColor(typeId);
      items.push({
        id: `detail-pending:${typeId}`,
        name: `${type.name}${detailColor ? ` · ${detailColor.name}` : ''} · Zona por asignar`,
        kind: 'Complemento',
        photo: type.photo,
        color: detailColor?.hex,
        sku: getProductSku('complement', type.id, detailColor?.id),
        zone: 'Por asignar'
      });
    });
  }
  return items;
}

function updateSelection() {
  const items = getSelectedItems();
  const count = items.length;
  document.querySelector('#header-count').textContent = count;
  document.querySelector('#floating-count').textContent = count;
  document.querySelector('#selection-label').textContent = `${count} ${count === 1 ? 'artículo' : 'artículos'}`;
  const floatingQuote = document.querySelector('#floating-quote');
  floatingQuote.hidden = count === 0;
  floatingQuote.setAttribute('aria-label', `Ver mi selección, ${count} ${count === 1 ? 'artículo' : 'artículos'} seleccionados`);
  fillQuoteButton.disabled = count === 0;
  document.querySelectorAll('[data-select]').forEach((button) => {
    const selected = selection.has(button.dataset.select);
    button.classList.toggle('is-added', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.querySelector('.add-button__symbol').textContent = selected ? '✓' : '＋';
    button.querySelector('span:last-child').textContent = selected ? 'Añadido a mi selección' : 'Añadir a mi selección';
  });
  const list = document.querySelector('#selection-list');
  if (!items.length) {
    list.innerHTML = '<div class="empty-selection"><span aria-hidden="true">✳</span><p>Todavía no has elegido piezas.</p><a href="#vestidos">Explorar vestidos <span aria-hidden="true">↗</span></a></div>';
    return;
  }
  list.innerHTML = items.map(item => `
    <article class="selection-item">
      ${item.color ? `<span class="selection-item__swatch" style="--selection-color: ${item.color}" aria-hidden="true"></span>` : item.photo ? `<img src="${item.photo}" alt="" loading="lazy" />` : `<span class="selection-item__swatch" style="--selection-color: #f8eff3" aria-hidden="true"></span>`}
      <div><span class="selection-item__kind">${item.kind}</span><h4>${item.name}</h4>${item.sku ? `<span class="selection-item__sku">SKU ${item.sku}</span>` : ''}</div>
      <button class="remove-item" type="button" data-remove="${item.id}" aria-label="Quitar ${item.name} de la selección">×</button>
    </article>`).join('');
}

renderDresses();
renderFabrics();
renderLaces();
renderPedreria();
renderBows();
renderComplements();
updateFabricInterface();
updateLaceInterface();
updatePedreriaInterface();
updateBowsInterface();
updateComplementsInterface();
updateSelection();
document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#open-selection').addEventListener('click', () => selectionDialog.showModal());
document.querySelector('#floating-quote').addEventListener('click', () => selectionDialog.showModal());
document.querySelector('#close-selection').addEventListener('click', () => selectionDialog.close());
selectionDialog.addEventListener('click', (event) => {
  if (event.target === selectionDialog) selectionDialog.close();
  if (event.target.closest('.empty-selection a')) selectionDialog.close();
});
fillQuoteButton.addEventListener('click', () => {
  const items = getSelectedItems();
  if (!items.length) return;
  const error = document.querySelector('#selection-dialog-error');
  error.hidden = true;
  try {
    sessionStorage.setItem('acareia-quote-selection', JSON.stringify(items));
  window.location.assign('cotizar.html');
  } catch {
    error.hidden = false;
  }
});

const siteHeader = document.querySelector('.site-header');
const updateHeaderStyle = () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 32);
updateHeaderStyle();
window.addEventListener('scroll', updateHeaderStyle, { passive: true });

document.querySelector('.filter-row')?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  const filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach((chip) => {
    const active = chip === button;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('.dress-card').forEach((card) => {
    card.hidden = filter !== 'todos' && card.dataset.color !== filter;
  });
});

document.querySelector('.collection-categories').addEventListener('click', (event) => {
  const button = event.target.closest('[data-dress-category]');
  if (!button) return;
  const showGirls = button.dataset.dressCategory === 'ninas';
  document.querySelectorAll('[data-dress-category]').forEach((categoryButton) => {
    const active = categoryButton === button;
    categoryButton.classList.toggle('is-active', active);
    categoryButton.setAttribute('aria-pressed', String(active));
  });
  renderDresses(showGirls ? 'ninas' : 'mujer');
});

document.addEventListener('click', (event) => {
  const photoButton = event.target.closest('.dress-thumb');
  if (photoButton) {
    const card = photoButton.closest('.dress-card');
    const dress = dresses.find(item => item.id === card.querySelector('[data-select]').dataset.select);
    const photo = dress.photos[Number(photoButton.dataset.photo)];
    const image = card.querySelector('.dress-card__main-image');
    image.src = photo.src;
    image.alt = photo.alt;
    card.querySelectorAll('.dress-thumb').forEach((thumb) => {
      const active = thumb === photoButton;
      thumb.classList.toggle('is-active', active);
      thumb.setAttribute('aria-pressed', String(active));
    });
    return;
  }
  const fabricButton = event.target.closest('[data-fabric-select]');
  if (fabricButton) {
    const fabricId = fabricButton.dataset.fabricSelect;
    if (fabricSelections.has(fabricId)) fabricSelections.delete(fabricId);
    else fabricSelections.set(fabricId, null);
    updateFabricInterface();
    updateSelection();
    return;
  }
  const colorButton = event.target.closest('[data-fabric-color]');
  if (colorButton) {
    fabricSelections.set(colorButton.dataset.fabricColor, colorButton.dataset.colorId);
    updateFabricInterface();
    updateSelection();
    return;
  }
  const complementColorButton = event.target.closest('[data-complement-color-type]');
  if (complementColorButton) {
    const typeId = complementColorButton.dataset.complementColorType;
    complementColorSelections.set(typeId, complementColorButton.dataset.colorId);
    const color = getComplementColor(typeId);
    const type = complementTypes.find((item) => item.id === typeId);
    complementsStatusText = `${color.name} seleccionado para ${type.name.toLowerCase()}. Ahora elige las zonas.`;
    updateComplementsInterface();
    updateSelection();
    return;
  }
  const laceColorButton = event.target.closest('[data-lace-color]');
  if (laceColorButton) {
    const laceId = laceColorButton.dataset.laceColor;
    const color = getLaceColors(laceId)?.find((item) => item.id === laceColorButton.dataset.colorId);
    if (!color) return;
    laceColorSelections.set(laceId, color.id);
    const lace = laceTypes.find((item) => item.id === laceId);
    laceStatusText = `${color.name} seleccionado para ${lace.name.toLowerCase()}. Ahora elige las zonas.`;
    updateLaceInterface();
    updateSelection();
    return;
  }
  const laceButton = event.target.closest('[data-lace-type]');
  if (laceButton) {
    const laceId = laceButton.dataset.laceType;
    if (laceId === 'sin-encaje') {
      if (noLaceSelected) {
        noLaceSelected = false;
        activeLaceId = null;
        laceStatusText = '';
      } else {
        noLaceSelected = true;
        activeLaceId = 'sin-encaje';
        selectedLaceIds.clear();
        laceAssignments.clear();
        laceColorSelections.clear();
        laceStatusText = 'Elegiste no añadir encaje al vestido.';
      }
    } else {
      noLaceSelected = false;
      if (selectedLaceIds.has(laceId) && activeLaceId === laceId) {
        selectedLaceIds.delete(laceId);
        for (const [zoneId, assignedLaceId] of laceAssignments) {
          if (assignedLaceId === laceId) laceAssignments.delete(zoneId);
        }
        activeLaceId = [...selectedLaceIds].slice(-1)[0] || null;
      } else {
        selectedLaceIds.add(laceId);
        activeLaceId = laceId;
      }
      laceStatusText = 'Elige una o varias zonas. Puedes elegir otros encajes en zonas distintas; cada zona admite uno.';
    }
    updateLaceInterface();
    updateSelection();
    return;
  }
  const laceZoneButton = event.target.closest('[data-lace-zone]');
  if (laceZoneButton) {
    const zoneId = laceZoneButton.dataset.laceZone;
    const zone = laceZones.find((item) => item.id === zoneId);
    const assignedLaceId = laceAssignments.get(zoneId);
    if (!activeLaceId || activeLaceId === 'sin-encaje') {
      laceStatusText = 'Selecciona primero un tipo de encaje.';
    } else if (getLaceColors(activeLaceId) && !getLaceColor(activeLaceId)) {
      const lace = laceTypes.find((item) => item.id === activeLaceId);
      laceStatusText = `Elige uno de los ${getLaceColors(activeLaceId).length} colores de ${lace.name.toLowerCase()} antes de marcar las zonas.`;
    } else if (assignedLaceId && assignedLaceId !== activeLaceId) {
      const assignedLace = laceTypes.find((item) => item.id === assignedLaceId);
      laceStatusText = `${zone.name} ya tiene ${assignedLace.name}. Quita ese encaje antes de elegir otro para esta zona.`;
    } else if (assignedLaceId === activeLaceId) {
      laceAssignments.delete(zoneId);
      laceStatusText = `Quitaste el encaje de ${zone.name}.`;
    } else {
      const lace = laceTypes.find((item) => item.id === activeLaceId);
      laceAssignments.set(zoneId, activeLaceId);
      const laceColor = getLaceColor(activeLaceId);
      laceStatusText = `${lace.name}${laceColor ? ` en ${laceColor.name}` : ''} irá en ${zone.name}. Puedes asignarlo también a otras zonas.`;
    }
    updateLaceInterface();
    updateSelection();
    return;
  }
  const pedreriaButton = event.target.closest('[data-pedreria-type]');
  const pedreriaColorButton = event.target.closest('[data-pedreria-color-type]');
  if (pedreriaColorButton) {
    const typeId = pedreriaColorButton.dataset.pedreriaColorType;
    pedreriaColorSelections.set(typeId, pedreriaColorButton.dataset.colorId);
    const color = getPedreriaColor(typeId);
    const type = pedreriaTypes.find((item) => item.id === typeId);
    pedreriaStatusText = `${color.name} seleccionado para ${type.name.toLowerCase()}. Ahora elige las zonas.`;
    updatePedreriaInterface();
    updateSelection();
    return;
  }
  if (pedreriaButton) {
    const typeId = pedreriaButton.dataset.pedreriaType;
    if (typeId === 'sin-pedreria') {
      if (noPedreriaSelected) {
        noPedreriaSelected = false;
        activePedreriaId = null;
        pedreriaStatusText = '';
      } else {
        noPedreriaSelected = true;
        activePedreriaId = 'sin-pedreria';
        selectedPedreriaIds.clear();
        pedreriaAssignments.clear();
        pedreriaColorSelections.clear();
        pedreriaStatusText = 'Elegiste no añadir pedrería al vestido.';
      }
    } else {
      noPedreriaSelected = false;
      if (selectedPedreriaIds.has(typeId) && activePedreriaId === typeId) {
        selectedPedreriaIds.delete(typeId);
        for (const [zoneId, assignedTypes] of pedreriaAssignments) {
          assignedTypes.delete(typeId);
          if (!assignedTypes.size) pedreriaAssignments.delete(zoneId);
        }
        pedreriaColorSelections.delete(typeId);
        activePedreriaId = [...selectedPedreriaIds].slice(-1)[0] || null;
      } else {
        selectedPedreriaIds.add(typeId);
        activePedreriaId = typeId;
      }
      pedreriaStatusText = 'Elige una o varias zonas. Puedes combinar distintos tipos de pedreria en cada una.';
    }
    updatePedreriaInterface();
    updateSelection();
    return;
  }
  const pedreriaZoneButton = event.target.closest('[data-pedreria-zone]');
  if (pedreriaZoneButton) {
    const zoneId = pedreriaZoneButton.dataset.pedreriaZone;
    const zone = pedreriaZones.find((item) => item.id === zoneId);
    if (!activePedreriaId || activePedreriaId === 'sin-pedreria') {
      pedreriaStatusText = 'Selecciona primero un tipo de pedrería.';
    } else if (pedreriaColorPalettes[activePedreriaId] && !getPedreriaColor(activePedreriaId)) {
      const type = pedreriaTypes.find((item) => item.id === activePedreriaId);
      pedreriaStatusText = `Elige primero el color de ${type.name.toLowerCase()}.`;
    } else {
      const assignedTypes = pedreriaAssignments.get(zoneId) || new Set();
      const type = pedreriaTypes.find((item) => item.id === activePedreriaId);
      if (assignedTypes.has(activePedreriaId)) {
        assignedTypes.delete(activePedreriaId);
        if (assignedTypes.size) pedreriaAssignments.set(zoneId, assignedTypes);
        else pedreriaAssignments.delete(zoneId);
        pedreriaStatusText = `${type.name} se quitó de ${zone.name}.`;
      } else {
        assignedTypes.add(activePedreriaId);
        pedreriaAssignments.set(zoneId, assignedTypes);
        pedreriaStatusText = `${type.name} se añadió a ${zone.name}. Puedes combinar más adornos en esta zona.`;
      }
    }
    updatePedreriaInterface();
    updateSelection();
    return;
  }
  const bowButton = event.target.closest('[data-bow-type]');
  if (bowButton) {
    const bowId = bowButton.dataset.bowType;
    if (bowId === 'sin-mono') {
      if (noBowSelected) {
        noBowSelected = false;
        activeBowId = null;
        bowStatusText = '';
      } else {
        noBowSelected = true;
        activeBowId = 'sin-mono';
        selectedBowIds.clear();
        bowAssignments.clear();
        bowStatusText = 'Elegiste no añadir moños al vestido.';
      }
    } else {
      noBowSelected = false;
      if (selectedBowIds.has(bowId) && activeBowId === bowId) {
        selectedBowIds.delete(bowId);
        for (const [zoneId, assignedBowId] of bowAssignments) {
          if (assignedBowId === bowId) bowAssignments.delete(zoneId);
        }
        activeBowId = [...selectedBowIds].slice(-1)[0] || null;
      } else {
        selectedBowIds.add(bowId);
        activeBowId = bowId;
      }
      bowStatusText = 'Elige una o varias zonas. Puedes seleccionar otros estilos de mono en distintas partes.';
    }
    updateBowsInterface();
    updateSelection();
    return;
  }
  const bowZoneButton = event.target.closest('[data-bow-zone]');
  if (bowZoneButton) {
    const zoneId = bowZoneButton.dataset.bowZone;
    const zone = bowZones.find((item) => item.id === zoneId);
    const assignedBowId = bowAssignments.get(zoneId);
    if (!activeBowId || activeBowId === 'sin-mono') {
      bowStatusText = 'Selecciona primero un estilo de moño.';
    } else if (assignedBowId && assignedBowId !== activeBowId) {
      const assignedBow = bowTypes.find((item) => item.id === assignedBowId);
      bowStatusText = `${zone.name} ya tiene ${assignedBow.name}. Quita ese moño antes de elegir otro para esta zona.`;
    } else if (assignedBowId === activeBowId) {
      bowAssignments.delete(zoneId);
      bowStatusText = `Quitaste el moño de ${zone.name}.`;
    } else {
      const bow = bowTypes.find((item) => item.id === activeBowId);
      bowAssignments.set(zoneId, activeBowId);
      bowStatusText = `${bow.name} irá en ${zone.name}. Puedes asignarlo también a otras zonas.`;
    }
    updateBowsInterface();
    updateSelection();
    return;
  }
  const complementButton = event.target.closest('[data-complement-type]');
  if (complementButton) {
    const typeId = complementButton.dataset.complementType;
    if (typeId === 'sin-aplicaciones') {
      if (noComplementsSelected) {
        noComplementsSelected = false;
        activeComplementId = null;
        complementsStatusText = '';
      } else {
        noComplementsSelected = true;
        activeComplementId = 'sin-aplicaciones';
        selectedComplementIds.clear();
        complementAssignments.clear();
        complementColorSelections.clear();
        complementsStatusText = 'Elegiste no añadir aplicaciones al vestido.';
      }
    } else {
      noComplementsSelected = false;
      if (selectedComplementIds.has(typeId) && activeComplementId === typeId) {
        selectedComplementIds.delete(typeId);
        for (const [zoneId, assignedTypes] of complementAssignments) {
          assignedTypes.delete(typeId);
          if (!assignedTypes.size) complementAssignments.delete(zoneId);
        }
        complementColorSelections.delete(typeId);
        activeComplementId = [...selectedComplementIds].slice(-1)[0] || null;
      } else {
        selectedComplementIds.add(typeId);
        activeComplementId = typeId;
      }
      complementsStatusText = 'Elige una o varias zonas. Puedes combinar varios complementos en cada parte.';
    }
    updateComplementsInterface();
    updateSelection();
    return;
  }
  const complementZoneButton = event.target.closest('[data-complement-zone]');
  if (complementZoneButton) {
    const zoneId = complementZoneButton.dataset.complementZone;
    const zone = complementZones.find((item) => item.id === zoneId);
    if (!activeComplementId || activeComplementId === 'sin-aplicaciones') {
      complementsStatusText = 'Selecciona primero un complemento.';
    } else if (getComplementColors(activeComplementId) && !getComplementColor(activeComplementId)) {
      const type = complementTypes.find((item) => item.id === activeComplementId);
      complementsStatusText = `Elige primero el color de ${type.name.toLowerCase()}.`;
    } else {
      const assignedTypes = complementAssignments.get(zoneId) || new Set();
      const type = complementTypes.find((item) => item.id === activeComplementId);
      if (assignedTypes.has(activeComplementId)) {
        assignedTypes.delete(activeComplementId);
        if (assignedTypes.size) complementAssignments.set(zoneId, assignedTypes);
        else complementAssignments.delete(zoneId);
        complementsStatusText = `${type.name} se quitó de ${zone.name}.`;
      } else {
        assignedTypes.add(activeComplementId);
        complementAssignments.set(zoneId, assignedTypes);
        complementsStatusText = `${type.name} se añadió a ${zone.name}. Puedes combinar más detalles en esta zona.`;
      }
    }
    updateComplementsInterface();
    updateSelection();
    return;
  }
  const selectButton = event.target.closest('[data-select]');
  if (selectButton) {
    const id = selectButton.dataset.select;
    if (selection.has(id)) {
      selection.delete(id);
    } else {
      if (dresses.some((dress) => dress.id === id)) {
        dresses.forEach((dress) => selection.delete(dress.id));
      }
      selection.add(id);
    }
    updateSelection();
    return;
  }
  const removeButton = event.target.closest('[data-remove]');
  if (removeButton) {
    const id = removeButton.dataset.remove;
    if (id.startsWith('fabric-')) fabricSelections.delete(id.slice('fabric-'.length));
    else if (id.startsWith('lace-pending:')) {
      const laceId = id.slice('lace-pending:'.length);
      selectedLaceIds.delete(laceId);
      for (const [zoneId, assignedLaceId] of laceAssignments) {
        if (assignedLaceId === laceId) laceAssignments.delete(zoneId);
      }
      if (activeLaceId === laceId) activeLaceId = [...selectedLaceIds].slice(-1)[0] || null;
      laceStatusText = '';
    }
    else if (id.startsWith('lace-')) {
      if (id === 'lace-none') {
        noLaceSelected = false;
        activeLaceId = null;
      } else {
        const zoneId = id.slice('lace-'.length);
        const laceId = laceAssignments.get(zoneId);
        laceAssignments.delete(zoneId);
        if (laceId && ![...laceAssignments.values()].includes(laceId)) {
          selectedLaceIds.delete(laceId);
          if (activeLaceId === laceId) activeLaceId = [...selectedLaceIds].slice(-1)[0] || null;
        }
      }
      laceStatusText = '';
    }
    else if (id.startsWith('gem-pending:')) {
      const typeId = id.slice('gem-pending:'.length);
      selectedPedreriaIds.delete(typeId);
      for (const [zoneId, assignedTypes] of pedreriaAssignments) {
        assignedTypes.delete(typeId);
        if (!assignedTypes.size) pedreriaAssignments.delete(zoneId);
      }
      pedreriaColorSelections.delete(typeId);
      if (activePedreriaId === typeId) activePedreriaId = [...selectedPedreriaIds].slice(-1)[0] || null;
      pedreriaStatusText = '';
    }
    else if (id.startsWith('gem:')) {
      const [, zoneId, typeId] = id.split(':');
      const assignedTypes = pedreriaAssignments.get(zoneId);
      assignedTypes?.delete(typeId);
      if (assignedTypes && !assignedTypes.size) pedreriaAssignments.delete(zoneId);
      if (![...pedreriaAssignments.values()].some((typeIds) => typeIds.has(typeId))) {
        selectedPedreriaIds.delete(typeId);
        pedreriaColorSelections.delete(typeId);
        if (activePedreriaId === typeId) activePedreriaId = [...selectedPedreriaIds].slice(-1)[0] || null;
      }
      pedreriaStatusText = '';
    }
    else if (id === 'gem-none') {
      noPedreriaSelected = false;
      activePedreriaId = null;
      pedreriaStatusText = '';
    }
    else if (id.startsWith('bow-pending:')) {
      const bowId = id.slice('bow-pending:'.length);
      selectedBowIds.delete(bowId);
      for (const [zoneId, assignedBowId] of bowAssignments) {
        if (assignedBowId === bowId) bowAssignments.delete(zoneId);
      }
      if (activeBowId === bowId) activeBowId = [...selectedBowIds].slice(-1)[0] || null;
      bowStatusText = '';
    }
    else if (id.startsWith('bow:')) {
      const zoneId = id.slice('bow:'.length);
      const bowId = bowAssignments.get(zoneId);
      bowAssignments.delete(zoneId);
      if (bowId && ![...bowAssignments.values()].includes(bowId)) {
        selectedBowIds.delete(bowId);
        if (activeBowId === bowId) activeBowId = [...selectedBowIds].slice(-1)[0] || null;
      }
      bowStatusText = '';
    }
    else if (id === 'bow-none') {
      noBowSelected = false;
      activeBowId = null;
      bowStatusText = '';
    }
    else if (id.startsWith('detail-pending:')) {
      const typeId = id.slice('detail-pending:'.length);
      selectedComplementIds.delete(typeId);
      for (const [zoneId, assignedTypes] of complementAssignments) {
        assignedTypes.delete(typeId);
        if (!assignedTypes.size) complementAssignments.delete(zoneId);
      }
      complementColorSelections.delete(typeId);
      if (activeComplementId === typeId) activeComplementId = [...selectedComplementIds].slice(-1)[0] || null;
      complementsStatusText = '';
    }
    else if (id.startsWith('detail:')) {
      const [, zoneId, typeId] = id.split(':');
      const assignedTypes = complementAssignments.get(zoneId);
      assignedTypes?.delete(typeId);
      if (assignedTypes && !assignedTypes.size) complementAssignments.delete(zoneId);
      if (![...complementAssignments.values()].some((typeIds) => typeIds.has(typeId))) {
        selectedComplementIds.delete(typeId);
        complementColorSelections.delete(typeId);
        if (activeComplementId === typeId) activeComplementId = [...selectedComplementIds].slice(-1)[0] || null;
      }
      complementsStatusText = '';
    }
    else if (id === 'detail-none') {
      noComplementsSelected = false;
      activeComplementId = null;
      complementsStatusText = '';
    }
    else selection.delete(id);
    updateFabricInterface();
    updateLaceInterface();
    updatePedreriaInterface();
    updateBowsInterface();
    updateComplementsInterface();
    updateSelection();
  }
});

