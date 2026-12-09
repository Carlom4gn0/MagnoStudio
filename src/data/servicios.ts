// Fuente única de los servicios: la usan las tarjetas de la home y las páginas /servicios/[slug].
// Editá acá el contenido; no hay precios públicos.

export interface Servicio {
  slug: string;
  num: string;
  icon: string;
  titulo: string;
  desc: string;
  bullets: string[];
  cta: string;
  valor: string; // debe coincidir con las opciones del brief
  seoTitle: string;
  seoDesc: string;
  eyebrow: string;
  heroTitulo: string;
  heroBajada: string;
  problemas: string[];
  incluye: { titulo: string; texto: string }[];
  proyecto: { nombre: string; etiqueta: string; resultado: string; img: string; url: string };
}

export const servicios: Servicio[] = [
  {
    slug: 'tienda-online',
    num: '01',
    icon: '🛒',
    titulo: 'Tienda Online sin comisiones por venta',
    desc: 'Tu catálogo online con diseño a tu marca, para vender productos físicos sin que una plataforma se quede con un porcentaje de cada venta.',
    bullets: ['Sin comisiones por venta', 'Diseño a medida de tu marca', 'Cierre de venta por WhatsApp', 'Pensada para celular'],
    cta: 'Ver cómo funciona',
    valor: 'Tienda online sin comisiones',
    seoTitle: 'Tienda online sin comisiones por venta',
    seoDesc: 'Tienda online a medida para vender productos físicos sin comisiones por venta. Diseño a tu marca, pensada para celular y con cierre de venta por WhatsApp.',
    eyebrow: 'Tienda online',
    heroTitulo: 'Vendé tus productos online, sin comisiones por venta.',
    heroBajada: 'Una tienda a medida de tu marca, pensada para el celular y para cerrar ventas. Lo que vendés es tuyo: no pagás un porcentaje por cada operación.',
    problemas: [
      'Las plataformas se quedan con un porcentaje de cada venta.',
      'Tu catálogo vive en redes y cada consulta se pierde entre mensajes.',
      'Tu web actual no transmite confianza o no se ve bien en el celular.',
    ],
    incluye: [
      { titulo: 'Diseño a medida', texto: 'Una tienda con la identidad de tu marca, no una plantilla genérica.' },
      { titulo: 'Catálogo claro', texto: 'Tus productos con fotos, detalles y opciones para que el cliente decida rápido.' },
      { titulo: 'Cierre por WhatsApp', texto: 'El cliente elige y te escribe con el pedido ya armado.' },
      { titulo: 'Rápida en el celular', texto: 'Carga veloz y pensada para quien compra desde el teléfono.' },
    ],
    proyecto: {
      nombre: 'ReLoop Apple Lab',
      etiqueta: 'Proyecto propio · Demo',
      resultado: 'Tienda de iPhones con selector de color y capacidad, y cierre de venta por WhatsApp.',
      img: '/images/portfolio/iphone-page.png',
      url: 'https://re-loop-app.vercel.app/',
    },
  },
  {
    slug: 'turnero-online',
    num: '02',
    icon: '📅',
    titulo: 'Web con Turnero Online 24/7',
    desc: 'Para peluquerías, estética, uñas y barberías: tus clientes reservan solos a cualquier hora y vos dejás de coordinar turnos por mensaje.',
    bullets: ['Reservas las 24 horas', 'Funciona desde el celular', 'Integración con WhatsApp', 'Diseño a medida de tu negocio'],
    cta: 'Ver cómo funciona',
    valor: 'Web con turnero online 24/7',
    seoTitle: 'Web con turnero online 24/7',
    seoDesc: 'Web a medida con turnero online para peluquerías, estética, uñas y barberías. Tus clientes reservan desde el celular a cualquier hora.',
    eyebrow: 'Turnero online',
    heroTitulo: 'Que tus clientes reserven turnos solos, a cualquier hora.',
    heroBajada: 'Una web con turnero online para peluquerías, estética, uñas y barberías. Tus clientes reservan desde el celular y vos dejás de coordinar todo por mensaje.',
    problemas: [
      'Pasás el día respondiendo mensajes para coordinar turnos.',
      'Te escriben fuera de horario y nadie contesta a tiempo.',
      'Los turnos se superponen o se olvidan.',
    ],
    incluye: [
      { titulo: 'Reservas 24/7', texto: 'Tus clientes eligen su turno a cualquier hora, sin esperar tu respuesta.' },
      { titulo: 'Pensado para celular', texto: 'La mayoría reserva desde el teléfono, así que se diseña primero para ahí.' },
      { titulo: 'Integración con WhatsApp', texto: 'Los turnos te llegan por el canal que ya usás todos los días.' },
      { titulo: 'Diseño de tu negocio', texto: 'Tu estilo, tus servicios y tus fotos, no una página genérica.' },
    ],
    proyecto: {
      nombre: 'Malu Peluquería',
      etiqueta: 'Cliente · Turnos online',
      resultado: 'Después del lanzamiento le llegaron más turnos desde el celular.',
      img: '/images/portfolio/malu-pelu.jpg',
      url: 'https://malu-peluqueria.vercel.app/',
    },
  },
  {
    slug: 'landing-institucional',
    num: '03',
    icon: '🏢',
    titulo: 'Landing Page o Sitio Institucional',
    desc: 'Desde una página enfocada en una sola acción hasta un sitio con varias secciones: diseño a medida, rápido y pensado para que te contacten.',
    bullets: ['Landing de alta conversión', 'Sitio institucional multi-sección', 'Formularios y WhatsApp', 'Optimizado para buscadores'],
    cta: 'Ver cómo funciona',
    valor: 'Landing page o sitio institucional',
    seoTitle: 'Landing page y sitio institucional a medida',
    seoDesc: 'Landing pages de alta conversión y sitios institucionales a medida, rápidos y optimizados para buscadores, para que tus clientes te contacten.',
    eyebrow: 'Landing y sitio institucional',
    heroTitulo: 'Una web profesional que transmite confianza y genera consultas.',
    heroBajada: 'Elegís el formato: una landing enfocada en una sola acción, o un sitio institucional con varias secciones. En los dos casos, diseño a medida y carga rápida.',
    problemas: [
      'Tu presencia online no refleja la calidad de tu trabajo.',
      'Te visitan, pero nadie te escribe.',
      'Tu sitio actual es lento o difícil de mantener.',
    ],
    incluye: [
      { titulo: 'Landing de alta conversión', texto: 'Una sola página, un solo objetivo: que consulten, compren o se suscriban.' },
      { titulo: 'Sitio institucional', texto: 'Varias secciones y formularios para empresas y organizaciones.' },
      { titulo: 'Contacto directo', texto: 'Formularios y botón de WhatsApp para que escribirte sea inmediato.' },
      { titulo: 'Base para buscadores', texto: 'Estructura técnica pensada para que Google entienda tu sitio.' },
    ],
    proyecto: {
      nombre: 'CAMEES',
      etiqueta: 'Cliente · Sitio institucional',
      resultado: 'Más emprendedoras llegaron a consultar a través del sitio y se sumaron como nuevas integrantes.',
      img: '/images/portfolio/camees.jpg',
      url: 'https://camees.netlify.app/',
    },
  },
];
