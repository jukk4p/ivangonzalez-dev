export interface ProjectGalleryItem {
  label: string;
  light: string;
  dark?: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  year?: string;
  group: 'own' | 'web';
  kind: 'own' | 'client' | 'demo';
  kindLabel: string;
  underBrand?: {
    name: string;
    line: string;
    href: string;
  };
  description: string;
  longDescription: string;
  tech: string[];
  metrics?: string[];
  liveUrl?: string;
  image?: string;
  darkImage?: string;
  gallery?: ProjectGalleryItem[];
  features: string[];
  category: 'web' | 'mobile' | 'api';
}

export const projects: Project[] = [
  {
    slug: 'vengaqr',
    title: 'VengaQR — Hostelería y Eventos',
    subtitle: 'Marca propia · Cartas QR, comandas e invitaciones digitales',
    year: '2026',
    group: 'own',
    kind: 'own',
    kindLabel: 'Marca propia',
    description:
      'Marca propia bajo la que desarrollo dos líneas conectadas por QR: cartas digitales y comandas en vivo para bares y ventas, e invitaciones digitales interactivas para bodas y eventos.',
    longDescription:
      'VengaQR es mi marca propia de soluciones digitales basadas en QR, dividida en dos líneas prácticas: por un lado VengaQR Hostelería (cartas QR desde la mesa, comandas en vivo de cocina y barra con Socket.IO, base de datos SQLite por local, 14 alérgenos UE e impresión térmica 58/80mm) y por otro VengaQR Eventos (invitaciones digitales estilo papelería con sobre animado, confirmación RSVP y galería de fotos mediante QR).',
    tech: ['React 18', 'Node.js 22', 'Express', 'Socket.IO', 'SQLite', 'Tailwind CSS', 'Docker'],
    metrics: ['Hostelería · Comandas', 'Eventos · Invitaciones', 'Tiempo real · QR'],
    liveUrl: 'https://vengaqr.es',
    image: '/projects/vengaqr.webp',
    gallery: [
      {
        label: 'Landing',
        light: '/projects/vengaqr.webp',
        caption: 'Landing pública en vengaqr.es con formulario para solicitar demo.',
      },
      {
        label: 'Carta QR',
        light: '/projects/vengaqr-cliente-light.webp',
        dark: '/projects/vengaqr-cliente-dark.webp',
        caption: 'Vista del cliente al escanear el QR: formatos Tapa/Media/Ración, fotos, alérgenos y cuenta en vivo.',
      },
      {
        label: 'Cocina y Barra',
        light: '/projects/vengaqr-cocina-light.webp',
        dark: '/projects/vengaqr-cocina-dark.webp',
        caption: 'Pantalla para cocina y barra filtrada por estación, con aviso sonoro al entrar comandas.',
      },
      {
        label: 'Mesas y Caja',
        light: '/projects/vengaqr-mesas-light.webp',
        dark: '/projects/vengaqr-mesas-dark.webp',
        caption: 'Panel de administración con orden de mesas, confirmación de borrados y pre-cuenta térmica.',
      },
      {
        label: 'Eventos',
        light: '/projects/boda-gloria-y-jose.webp',
        caption: 'Línea VengaQR Eventos (bodagloriayjose.vengaqr.es): invitación digital estilo papelería con sobre animado, RSVP y galería QR.',
      },
    ],
    features: [
      'Cada establecimiento funciona con su propia base de datos SQLite independiente y su dirección.',
      'Actualización al instante entre mesa, cocina/barra y caja mediante WebSocket (Socket.IO).',
      'Carta con los 14 alérgenos oficiales UE, fotos optimizadas a WebP y formatos Tapa / Media / Ración.',
      'Impresión de pre-cuenta térmica 58/80mm con logo, dirección y pie personalizable por bar.',
      'Línea VengaQR Eventos: invitaciones digitales con sobre animado, mapa, RSVP con alergias y galería de fotos con código QR.',
    ],
    category: 'web',
  },
  {
    slug: 'tumejortarifaluz',
    title: 'TuMejorTarifaLuz',
    subtitle: 'Comparador independiente de tarifas de luz',
    year: '2026',
    group: 'own',
    kind: 'own',
    kindLabel: 'Producto propio',
    description:
      'Web propia para comparar tarifas eléctricas de forma clara, subir tu factura en PDF y consultar el precio de la luz sin anuncios ni llamadas.',
    longDescription:
      'TuMejorTarifaLuz es un proyecto personal pensado para ayudar a entender la factura de la luz y comparar tarifas de distintas comercializadoras con datos claros. Permite subir el PDF de tu factura o meter los datos a mano, ver el desglose por tramos y consultar guías sencillas sin publicidad ni comisiones.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'SQLite', 'Gemini AI'],
    metrics: ['Análisis PDF', 'Carga rápida', 'Guías y blog'],
    liveUrl: 'https://tumejortarifaluz.es',
    image: '/projects/tumejortarifaluz.webp',
    features: [
      'Comparador sencillo sin llamadas comerciales ni letra pequeña.',
      'Lectura de facturas PDF y cálculo estimado de ahorro por consumo real.',
      'Desglose claro de energía (Punta, Llano y Valle) y potencia contratada.',
      'Fichas por comercializadora, precio del día y blog de guías prácticas.',
    ],
    category: 'web',
  },
  {
    slug: 'auracontable',
    title: 'AuraContable',
    subtitle: 'App de facturación y gastos para autónomos',
    year: '2026',
    group: 'own',
    kind: 'own',
    kindLabel: 'Producto propio',
    description:
      'Proyecto propio de gestión sencilla de facturas, clientes y gastos para autónomos y pequeños negocios.',
    longDescription:
      'AuraContable nació para practicar y ofrecer una herramienta clara para llevar facturas, clientes y gastos sin hojas de cálculo liosas. Incluye generación de facturas, seguimiento de cobros y resúmenes visuales por trimestre.',
    tech: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'NextAuth', 'Stripe', 'Recharts'],
    metrics: ['Facturación', 'Gastos', 'Panel resumen'],
    liveUrl: 'https://auracontable.ivangonzalez.cloud',
    image: '/projects/auracontable.webp',
    features: [
      'Emisión de facturas y listado ordenado con estado de cobro.',
      'Registro de clientes y control básico de gastos.',
      'Resumen visual de ingresos y balances por trimestre.',
      'Acceso con cuenta propia y separación de datos por usuario.',
    ],
    category: 'web',
  },
  {
    slug: 'la-abaceria',
    title: 'La Abacería — Jamones y Gourmet',
    subtitle: 'Web comercial a medida para cliente · Coria del Río',
    year: '2026',
    group: 'web',
    kind: 'client',
    kindLabel: 'Cliente',
    description:
      'Mi primera web comercial vendida a un cliente real: tienda y catálogo de jamones ibéricos y productos gourmet en Coria del Río (Sevilla).',
    longDescription:
      'Encargo real para La Abacería en Coria del Río (Sevilla). La idea era llevar el ambiente y el trato cercano de la tienda física a internet, mostrando sus jamones, paletas y lotes con fotografía cuidada, carga rápida en móvil y encargos directos por WhatsApp.',
    tech: ['Astro', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'PocketBase'],
    metrics: ['Encargo real', 'Catálogo ibérico', 'Pedidos WhatsApp'],
    liveUrl: 'https://laabaceriayolandadelgado.es',
    image: '/projects/la-abaceria.webp',
    features: [
      'Diseño limpio y cálido pensado para transmitir el oficio de la abacería.',
      'Imágenes optimizadas para que la web cargue rápido incluso desde datos móviles.',
      'Secciones por categorías (jamones, embutidos, gourmet y lotes).',
      'Botón directo de encargo y consulta por WhatsApp.',
    ],
    category: 'web',
  },
  {
    slug: 'con-h-de-helena',
    title: 'ConhdeHelena',
    subtitle: 'Proyecto propio familiar · Regalos personalizados en Sevilla',
    year: '2026',
    group: 'own',
    kind: 'own',
    kindLabel: 'Proyecto propio',
    description:
      'Proyecto propio compartido con mi mujer: ella diseña y prepara los regalos personalizados y cajas de recuerdo en Sevilla, y yo me encargo de la web y la parte técnica.',
    longDescription:
      'ConhdeHelena es un proyecto propio familiar en activo en Sevilla. Mi mujer lleva toda la parte creativa y artesanal de los regalos personalizados y cajas de recuerdo hechas a mano, y yo desarrollo y mantengo la web y la parte técnica. Está pensada para que las fotografías luzcan limpias y se puedan consultar piezas y pedir encargos cómodamente desde el móvil.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'Three.js', 'Tailwind CSS 4'],
    metrics: ['Proyecto familiar', 'En producción', 'Encargos directos'],
    liveUrl: 'https://conhdehelena.es',
    image: '/projects/con-h-de-helena.webp',
    features: [
      'Galería de productos personalizados con estética cuidada.',
      'Diseño adaptado a móvil para consultar y escribir con comodidad.',
      'Imágenes optimizadas y navegación clara por categorías.',
    ],
    category: 'web',
  },
  {
    slug: 'venta-nuevo-trompeta',
    title: 'Venta el Nuevo Trompeta',
    subtitle: 'Bajo VengaQR Hostelería · Carta digital QR y comandas',
    year: '2026',
    group: 'web',
    kind: 'demo',
    kindLabel: 'Demo · VengaQR',
    underBrand: {
      name: 'VengaQR',
      line: 'Hostelería',
      href: '/proyectos/vengaqr',
    },
    description:
      'Prueba real de VengaQR aplicada a una venta andaluza: carta con 99 platos, precios por Tapa/Media/Ración, alérgenos y modo claro/oscuro.',
    longDescription:
      'Ejemplo práctico construido sobre VengaQR para una venta tradicional. Incluye toda la carta separada por categorías, iconos propios en duotono, los 14 alérgenos oficiales de la UE, recorte automático de fotos de platos a WebP y gestión de mesas y cocina.',
    tech: ['VengaQR', 'React 18', 'Node.js 22', 'Socket.IO', 'SQLite', 'Tailwind CSS'],
    metrics: ['99 platos', 'Iconos duotono', 'Fotos WebP 4:3'],
    image: '/projects/venta-nuevo-trompeta-light.webp',
    darkImage: '/projects/venta-nuevo-trompeta-dark.webp',
    features: [
      'Precios ordenados por Tapa, Media y Ración en escritorio y chips claros en móvil.',
      'Iconos de categoría propios en duotono y los 14 alérgenos oficiales UE.',
      'Optimizador de fotos de platos desde el móvil con encuadre 4:3 y salida WebP.',
      'Modo claro y oscuro adaptado a los colores del local.',
    ],
    category: 'web',
  },
  {
    slug: 'boda-gloria-y-jose',
    title: 'Boda Gloria & José — Invitación Digital',
    subtitle: 'Bajo VengaQR Eventos · Invitación digital y galería QR',
    year: '2026',
    group: 'web',
    kind: 'demo',
    kindLabel: 'Demo · VengaQR',
    underBrand: {
      name: 'VengaQR',
      line: 'Eventos',
      href: '/proyectos/vengaqr',
    },
    description:
      'Ejemplo de la línea VengaQR Eventos para compartir por WhatsApp: sobre animado con sello, mapa, confirmación de asistencia y galería con QR.',
    longDescription:
      'Invitación digital creada bajo la línea VengaQR Eventos (bodagloriayjose.vengaqr.es) en formato editorial móvil para la boda de Gloria y José en Sevilla. Al abrir el enlace aparece un sobre animado con sello que da paso a los horarios, mapa a la hacienda, formulario de confirmación con alergias y una galería donde los invitados suben fotos usando un QR.',
    tech: ['HTML5 / CSS3', 'JavaScript', 'Node.js', 'Express', 'n8n', 'Docker'],
    metrics: ['Sobre animado', 'RSVP + alergias', 'Galería QR'],
    liveUrl: 'https://bodagloriayjose.vengaqr.es/',
    image: '/projects/boda-gloria-y-jose.webp',
    gallery: [
      {
        label: 'Invitación abierta',
        light: '/projects/boda-gloria-y-jose.webp',
        caption: 'Diseño estilo papelería con acuarela de Hacienda El Triunfo (Sevilla) y música opcional.',
      },
      {
        label: 'Sobre inicial',
        light: '/projects/boda-gloria-y-jose-sobre.webp',
        caption: 'Portada animada con sobre en papel crema y sello dorado antes de abrir.',
      },
    ],
    features: [
      'Portada con sobre animado, sello personalizado y música opcional.',
      'Horarios, cuenta atrás y enlace directo al mapa de la celebración.',
      'Confirmación de asistencia (RSVP) con espacio para acompañantes y alergias.',
      'Código QR para recopilar las fotos y vídeos que hagan los invitados.',
    ],
    category: 'web',
  },
];
