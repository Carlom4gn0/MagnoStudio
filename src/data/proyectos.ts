// Fuente única de proyectos: la usan la sección de la home y la página /proyectos.
// Solo datos verificables: no agregar cifras que no estén medidas.

export interface Proyecto {
  slug: string;
  nombre: string;
  categoria: string;
  etiqueta: string; // 'Cliente' o 'Proyecto propio · Demo'
  esCliente: boolean;
  desc: string;
  resultado: string;
  incluye: string[];
  stack: string[];
  img: string;
  url: string;
}

export const proyectos: Proyecto[] = [
  {
    slug: 'camees',
    nombre: 'CAMEES',
    categoria: 'Sitio institucional + blog',
    etiqueta: 'Cliente · Proyecto real',
    esCliente: true,
    desc: 'Sitio de la Cámara de Mujeres Empresarias y Emprendedoras Santafesinas. Presenta la institución, sus servicios y alianzas, publica novedades y permite asociarse desde un formulario.',
    resultado: 'Más emprendedoras llegaron a consultar a través del sitio y se sumaron como nuevas integrantes.',
    incluye: [
      'Blog de novedades editable desde un panel propio',
      'Formulario de asociación y formulario de contacto',
      'Secciones de servicios, alianzas y testimonios',
    ],
    stack: ['Astro', 'Keystatic', 'Netlify', 'Node.js'],
    img: '/images/portfolio/camees.jpg',
    url: 'https://camees.netlify.app/',
  },
  {
    slug: 'malu-peluqueria',
    nombre: 'Malu Peluquería',
    categoria: 'Landing + turnos por WhatsApp',
    etiqueta: 'Cliente · Proyecto real',
    esCliente: true,
    desc: 'Landing para un salón de Santa Fe: presenta servicios y promociones, muestra trabajos reales y permite pedir turno eligiendo servicio, día y horario.',
    resultado: 'Después del lanzamiento le llegaron más turnos desde el celular.',
    incluye: [
      'Reserva de turno con confirmación por WhatsApp',
      'Promociones y servicios a la vista',
      'Galería de trabajos y vínculo con sus redes',
    ],
    stack: ['Astro', 'HTML', 'CSS'],
    img: '/images/portfolio/malu-pelu.jpg',
    url: 'https://malu-peluqueria.vercel.app/',
  },
  {
    slug: 'reloop-apple-lab',
    nombre: 'ReLoop Apple Lab',
    categoria: 'E-commerce de iPhones',
    etiqueta: 'Proyecto propio · Demo',
    esCliente: false,
    desc: 'Demo propia de una tienda de iPhones nuevos y certificados, para mostrar cómo funciona una tienda sin comisiones por venta.',
    resultado: 'Demo propia: no es un cliente ni tiene resultados medidos.',
    incluye: [
      'Catálogo con selector de color y capacidad, y precio dinámico',
      'Cuotas y Plan Canje',
      'Cierre de venta directo por WhatsApp',
    ],
    stack: ['Astro', 'Tailwind CSS'],
    img: '/images/portfolio/iphone-page.png',
    url: 'https://re-loop-app.vercel.app/',
  },
];
