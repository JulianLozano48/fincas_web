/* =========================================================
DATOS DE LAS FINCAS
Este archivo se utiliza para editar, cambiar textos, 
fotos y datos de contacto.

FINCAS     -> Cards del inicio.
PRIMAVERA  -> Contenido de la vista de La Primavera.
VELURIA    -> Contenido de la vista de Velúria.

PARA CAMBIAR EL NOMBRE DE UNA FINCA solo edita estas constantes:
  ID_NAME_*  -> id interno y de la URL (#veluria). Solo minúsculas,
                sin tildes ni espacios.
  MARCA_*    -> nombre que se muestra: 'pre' va en letra pequeña
                y 'nombre' en grande (pre puede quedar vacío '').
El resto de textos (mensajes, títulos, cards) se arma solo.
=========================================================== */
const ID_NAME_F1 = 'primavera';
const ID_NAME_F2 = 'veluria';
const MARCA_F1 = { pre: 'La', nombre: 'Primavera' };
const MARCA_F2 = { pre: 'Velúria', nombre: 'Campestre' };

const unirNombre = (m) => [m.pre, m.nombre].filter(Boolean).join(' ');
const NAME_F1 = unirNombre(MARCA_F1); // 'La Primavera'
const NAME_F2 = unirNombre(MARCA_F2); // 'Velúria Campestre'

const FINCAS = [
  {
    id: ID_NAME_F1,
    nombre: NAME_F1,
    etiqueta: 'Confort y tranquilidad - Rozo. Valle del cauca',
    lema: 'Espacio diseñado para el descanso en familia.',
    fondo: 'img/inicio/fc_pri.jpg',
    posicion: '62% center',
    oscurecer: 0.2,
    color: '#8c967e',
    plantilla: ID_NAME_F1
  },
  {
    id: ID_NAME_F2,
    nombre: NAME_F2,
    etiqueta: 'Salón de eventos campestre - Rozo. Valle del cauca',
    lema: 'Espacio diseñado para celebraciones, reuniones, eventos y mas.',
    fondo: 'img/Pasoancho/P (20).jpeg',
    posicion: 'center 60%',
    oscurecer: 0.2,
    color: '#4f8ca3',
    plantilla: ID_NAME_F2
  },
];

/* =========================================================
LA PRIMAVERA · Contenido de su vista especial
========================================================= */

const PATH_IMG_PRIM = new URL('img/Primavera/', document.baseURI).href;
const WHATSAPP_PPAL= '573206596970';
const MSG_WHATSAPP= 'Hola, buen día. Vengo desde su página web y me gustaría recibir más información. ¡Gracias!';
const PRIM_CARRUS = (n) => PATH_IMG_PRIM +`prim-carrus (${n}).jpg`;
const PRIM_KNOW_US = (n) => PATH_IMG_PRIM +`prim-know-us (${n}).jpg`;
const PRIM_SPACES = (n) => PATH_IMG_PRIM +`prim-space (${n}).jpg`;
const PRIM_EXP = (n) => PATH_IMG_PRIM +`prim-exp (${n}).jpg`;
const PRIM_SERVICES = (n) => PATH_IMG_PRIM +`prim-serv (${n}).jpg`;
const PRIM_SERV_EST_PP = (n) => PATH_IMG_PRIM +`prim-est-pp (${n}).jpg`;
const PRIM_SERV_EST_SP = (n) => PATH_IMG_PRIM +`prim-est-sp (${n}).jpg`;
const PRIM_SERV_EST_ESTAD = (n) => PATH_IMG_PRIM +`prim-est-estad (${n}).jpg`;
const PRIM_PASADIA = (n) => PATH_IMG_PRIM +`prim-pas (${n}).jpg`;
const PRIM_EVENTS = (n) => PATH_IMG_PRIM +`prim-event (${n}).jpg`;

const PRIMAVERA = {
  id: ID_NAME_F1,
  base: '',
  marca: {
    ...MARCA_F1,
    logo: PATH_IMG_PRIM +'prim-icon.png'
  },
  nav: { 
    about: 'Conócenos', 
    estab: 'Establecimiento', 
    exp: 'Experiencias', 
    services: 'Servicios', 
    contact: 'Contacto', 
    cta: 'Reservar' 
  },
  whatsapp: WHATSAPP_PPAL,
  mensajeWhatsapp: MSG_WHATSAPP,

  hero: {
    eyebrow: 'Finca campestre · Rozo, Valle del Cauca',
    boton: 'Ver servicios',
    lema: 'Naturaleza, piscina y tranquilidad para descansar y compartir en familia.',
    fotos: [PRIM_CARRUS(4), PRIM_CARRUS(2), PRIM_CARRUS(3), PRIM_CARRUS(1)],
  },

  intro: {
    titulo: 'Tu <em>descanso</em> es la prioridad',
    texto:
      'Déjate envolver por la tranquilidad de la naturaleza y desconéctate del ritmo de la ciudad. ' +
      'Nuestra finca es el lugar perfecto para descansar, disfrutar en familia y vivir momentos inolvidables. ' +
      'Rodeada de paisajes únicos, con zonas verdes, piscina y espacios pensados para tu comodidad, aquí encontrarás ' +
      'el equilibrio entre relax, diversión y confort.',
    destacados: ['Piscina', 'Zonas verdes', 'Estadero con bar', 'Asador y fogón de leña', 'Dos pisos de casa'],
  },

  historias: [
    {
      titulo: 'Vive <em>experiencias</em>',
      foto: PRIM_KNOW_US(1),
      texto:
        'Este lugar campestre ha sido creado para quienes buscan desconectarse del ruido, reencontrarse con la naturaleza ' +
        'y disfrutar de una experiencia de descanso auténtica. Rodeado de paisajes verdes y aire puro, el entorno invita a ' +
        'bajar el ritmo. Los ambientes son amplios, frescos y bien iluminados, y en las tardes el silencio del campo y el ' +
        'canto de las aves crean una atmósfera cálida y relajante.',
    },
    {
      titulo: '¡Espacios <em>únicos</em>!',
      foto: PRIM_KNOW_US(2),
      texto:
        'Áreas ideales para compartir en familia o con amigos, y rincones tranquilos para descansar, leer o contemplar la ' +
        'naturaleza. Alrededor de una mesa, en una terraza abierta o caminando por los alrededores, cada paso transmite paz. ' +
        'Una estadía limpia, ordenada y acogedora: el amanecer entre montañas, la brisa al atardecer y noches bajo un cielo despejado.',
    },
  ],

  establecimiento: {
    eyebrow: 'Establecimiento',
    titulo: 'Espacios diseñados para tu <em>tranquilidad</em>',
    fila1: [PRIM_SPACES(1), PRIM_SPACES(2), PRIM_SPACES(3), PRIM_SPACES(4), PRIM_SPACES(5)],
    fila2: [PRIM_SPACES(6), PRIM_SPACES(7), PRIM_SPACES(8), PRIM_SPACES(9), PRIM_SPACES(10)],
  },

  experiencias: {
    eyebrow: 'Experiencias',
    titulo: 'Experiencias diseñadas <em>para ti</em>',
    boton: 'Planear mi visita',
    mensaje: `Hola, quiero vivir una experiencia en ${NAME_F1}. ¿Me dan información?`,
    fotos: [PRIM_EXP(1), PRIM_EXP(2), PRIM_EXP(3)],
    texto: [
      `En Finca Campestre ${NAME_F1} cada detalle ha sido pensado para ofrecer mucho más que un lugar para alquilar: ` +
        'un espacio donde la tranquilidad, la naturaleza y el bienestar se unen para brindarte una experiencia inolvidable.',
      'Es ese refugio natural donde los días se disfrutan sin prisas y las noches se viven bajo un cielo sereno. Ya sea ' +
        'para descansar, celebrar, compartir en familia o simplemente cambiar de ambiente, la finca se adapta a cada ocasión.',
    ],
  },

  servicios: {
    eyebrow: 'Nuestros servicios',
    titulo: 'Comodidad y confort <em>adecuados para ti</em>',
    modalEyebrow: 'Servicio',
    modalEtiqueta: 'Cuenta con',
    mensaje: `Hola, quiero información sobre el servicio de {titulo} en ${NAME_F1}.`,
    items: [
      {
        id: 'estadia',
        titulo: 'Estadía',
        resumen: 'Espacios acogedores para tu descanso.',
        portada: PRIM_SERVICES(1),
        descripcion: 'Un refugio campestre donde la calma y el descanso se viven naturalmente: espacios rodeados de tranquilidad, pensados para el descanso y el confort.',
        pisos: {
          'Primer piso': {
            espacios: ['Sala–comedor', 'Baño', 'Cocina amplia (equipada)', 'Habitación (4 camarotes)', 'Lavadero grande', 'Alcoba trasera'],
            fotos: [PRIM_SERV_EST_PP(1), PRIM_SERV_EST_PP(2), PRIM_SERV_EST_PP(3), PRIM_SERV_EST_PP(4), PRIM_SERV_EST_PP(5), PRIM_SERV_EST_PP(6)],
          },
          'Segundo piso': {
            espacios: ['Sala', 'Baño', 'Balcón frontal', 'Balcón trasero', 'Habitación principal', '2 habitaciones auxiliares'],
            fotos: [PRIM_SERV_EST_SP(1), PRIM_SERV_EST_SP(2), PRIM_SERV_EST_SP(3), PRIM_SERV_EST_SP(4), PRIM_SERV_EST_SP(5), PRIM_SERV_EST_SP(6)],
          },
          Estadero: {
            espacios: ['Piscina', 'Baños', 'Zona de descanso', 'Mini bar', 'Cocina (no equipada)', 'Nevera', 'Asador', 'Fogón de leña', 'Mini lavadero'],
            fotos: [PRIM_SERV_EST_ESTAD(1), PRIM_SERV_EST_ESTAD(2), PRIM_SERV_EST_ESTAD(3), PRIM_SERV_EST_ESTAD(4), PRIM_SERV_EST_ESTAD(5), PRIM_SERV_EST_ESTAD(6)],
          },
        },
      },
      {
        id: 'pasadias',
        titulo: 'Pasadías',
        resumen: 'Comparte a tu gusto jornadas únicas.',
        portada: PRIM_SERVICES(2),
        descripcion: 'Comparte en un espacio cálido y de recreación lleno de experiencias.',
        espacios: ['Piscina', 'Baños mixtos', 'Bar', 'Estadero', 'Juego de sapo'],
        fotos: [PRIM_PASADIA(1), PRIM_PASADIA(2), PRIM_PASADIA(3), PRIM_PASADIA(4), PRIM_PASADIA(5), PRIM_PASADIA(6)],
      },
      {
        id: 'eventos',
        titulo: 'Eventos',
        resumen: 'Disfruta de reuniones y eventos sociales.',
        portada: PRIM_SERVICES(3),
        descripcion: 'Espacios diseñados para reuniones y celebraciones de cualquier índole.',
        espacios: ['Piscina', 'Baños mixtos', 'Bar', 'Estadero', 'Juego de sapo'],
        fotos: [PRIM_EVENTS(1), PRIM_EVENTS(2), PRIM_EVENTS(3), PRIM_EVENTS(4), PRIM_EVENTS(5), PRIM_EVENTS(6)],
      },
    ],
  },

  contacto: {
    titulo: 'Te esperamos en <em>Rozo</em>',
    direccion: 'Cra 18 #10-217 · Callejón Vergara · Rozo, Valle del Cauca, Colombia',
    telefonos: [
      { numero: '3206596970', nombre: 'Sra. Isdaby Nieva' },
      { numero: '3147629185', nombre: 'Sra. Carolina Lozano' },
    ],
    correo: 'fincaprimaverarozo@gmail.com',
    facebook: 'https://www.facebook.com/laprimavera.fincarozo.9/',
    lat: 3.619138,
    lng: -76.409855,
  },

  creditos: 'Designed by Julian Andres Lozano',
};

/* =========================================================
VELURIA - Salón campestre para eventos
(se abre al hacer clic en la segunda card)
Fotos locales en img/Pasoancho/ (respeta mayúsculas: GitHub Pages las 
distingue)
========================================================= */
const FOTO_PA = (n) => `img/Pasoancho/P (${n}).jpeg`; // atajo para las fotos numeradas

const VELURIA = {
  id: ID_NAME_F2,
  tema: 'azul',
  base: '',
  whatsapp: PRIMAVERA.whatsapp,
  mensajeWhatsapp: `Hola, buen día. Vengo desde su página web y quisiera cotizar un evento en ${NAME_F2}.`,
  marca: { 
    ...MARCA_F2,
    logo: '' 
  },
  nav: { 
    about: 'El lugar', 
    estab: 'Instalaciones', 
    exp: 'A tu medida', 
    services: 'Eventos', 
    contact: 'Contacto', 
    cta: 'Cotizar' 
  },

  hero: {
    eyebrow: 'Salón campestre para eventos',
    lema: 'Celebra tus momentos más importantes en un espacio amplio, verde y listo para eventos de toda índole.',
    boton: 'Ver eventos',
    fotos: [FOTO_PA(18), FOTO_PA(1), FOTO_PA(16), FOTO_PA(10), FOTO_PA(19)],
  },

  intro: {
    titulo: 'Cada <em>celebración</em> merece su lugar',
    texto:
      `${NAME_F2} es un espacio campestre pensado para que tu evento salga perfecto: un salón cubierto amplio, ` +
      'zonas verdes, piscina y todo lo necesario para recibir a tus invitados con comodidad. Desde una primera ' +
      'comunión hasta una reunión empresarial, aquí cada detalle está listo para que solo te preocupes por disfrutar.',
    destacados: ['Salón cubierto amplio', 'Piscina', 'Zona verde', 'Barra y cocina de apoyo', 'Asador', 'Baños damas y caballeros'],
  },

  historias: [
    {
      titulo: 'Un salón <em>para todo</em>',
      foto: FOTO_PA(19),
      texto:
        'Nuestro salón cubierto, con piso en cerámica y un gran espacio libre, se adapta a la distribución que imagines: ' +
        'mesas para un almuerzo familiar, auditorio para una capacitación o pista de baile para la fiesta. ' +
        'Fresco, iluminado y protegido del sol y de la lluvia.',
    },
    {
      titulo: 'Naturaleza y <em>piscina</em>',
      foto: FOTO_PA(1),
      texto:
        'Alrededor del salón, la zona verde y la piscina con su colorido mural crean el ambiente ideal para que niños y ' +
        'adultos disfruten. Un entorno campestre, tranquilo y seguro que convierte cualquier reunión en una experiencia diferente.',
    },
  ],

  establecimiento: {
    eyebrow: 'Instalaciones',
    titulo: 'Espacios listos para <em>tu evento</em>',
    fila1: [FOTO_PA(18), FOTO_PA(10), FOTO_PA(16), FOTO_PA(11), FOTO_PA(21), FOTO_PA(23)],
    fila2: [FOTO_PA(19), FOTO_PA(20), FOTO_PA(22), 'img/Pasoancho/1.jpeg', FOTO_PA(12), FOTO_PA(17)],
  },

  experiencias: {
    eyebrow: 'A tu medida',
    titulo: 'Eventos <em>de toda índole</em>',
    texto: [
      'Primeras comuniones, bautizos, cumpleaños, quinceañeros, grados, despedidas, reuniones familiares, integraciones ' +
        `y encuentros empresariales: en ${NAME_F2} adaptamos el espacio a lo que necesitas.`,
      'Cuéntanos la fecha, el número de invitados y el tipo de celebración, y te ayudamos a organizar el lugar para ' +
        'que tu evento sea cómodo, seguro e inolvidable.',
    ],
    boton: 'Cotizar mi evento',
    mensaje: `Hola, quiero cotizar un evento en ${NAME_F2}. ¿Me pueden dar información?`,
    fotos: [FOTO_PA(18), FOTO_PA(20), FOTO_PA(16)],
  },

  servicios: {
    eyebrow: 'Tipos de eventos',
    titulo: 'Celebra lo que quieras, <em>como quieras</em>',
    modalEyebrow: 'Evento',
    modalEtiqueta: 'Espacios disponibles',
    mensaje: `Hola, quiero información para realizar un evento de {titulo} en ${NAME_F2}.`,
    items: [
      {
        id: 'sociales',
        titulo: 'Eventos sociales',
        resumen: 'Primeras comuniones, bautizos y reuniones empresariales.',
        portada: FOTO_PA(18),
        descripcion:
          'Primeras comuniones, bautizos, confirmaciones, reuniones familiares, capacitaciones, integraciones y ' +
          'celebraciones de fin de año: un salón cubierto amplio y zonas al aire libre que se adaptan a cada ocasión.',
        espacios: ['Salón cubierto amplio', 'Zona verde', 'Piscina', 'Barra y cocina de apoyo', 'Asador', 'Baños damas y caballeros'],
        fotos: [FOTO_PA(18), FOTO_PA(19), FOTO_PA(16), 'img/Pasoancho/1.jpeg', FOTO_PA(22), FOTO_PA(13)],
      },
      {
        id: 'fiestas',
        titulo: 'Cumpleaños y fiestas',
        resumen: 'Quinceañeros, grados, aniversarios y más.',
        portada: FOTO_PA(11),
        descripcion:
          'Cumpleaños, quinceañeros, grados, despedidas, aniversarios y reuniones familiares: música, piscina y un amplio ' +
          'salón para celebrar a lo grande.',
        espacios: ['Salón para baile', 'Piscina', 'Zona verde', 'Asador', 'Barra', 'Baños damas y caballeros'],
        fotos: [FOTO_PA(20), FOTO_PA(1), FOTO_PA(11), FOTO_PA(21), FOTO_PA(23), FOTO_PA(17)],
      },
    ],
  },

  // Mismos celulares de La Primavera, con la ubicación propia del salón.
  // Los campos vacíos ('') no se muestran.
  contacto: {
    titulo: 'Hablemos de <em>tu evento</em>',
    direccion: '', // ⚠️ escribe aquí la dirección cuando la tengas
    telefonos: PRIMAVERA.contacto.telefonos,
    correo: '',
    facebook: '',
    // Coordenadas exactas de https://maps.app.goo.gl/Vy8W2676kWRSbcoEA
    // "¿Cómo llegar?" abre la ruta en Google Maps hasta este punto
    lat: 3.610252,
    lng: -76.396245,
  },

  creditos: 'Designed by Julian Andres Lozano',
};
