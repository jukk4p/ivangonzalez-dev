export interface Metadata {
  title: string;
  description: string;
  keywords?: string[];
  authors?: { name: string }[];
  creator?: string;
  metadataBase?: URL;
  alternates?: {
    canonical: string;
  };
  openGraph?: {
    type: string;
    locale: string;
    url: string;
    title: string;
    description: string;
    siteName: string;
    images: { url: string; width: number; height: number; alt: string }[];
  };
  twitter?: {
    card: string;
    title: string;
    description: string;
    images: string[];
    creator: string;
  };
  robots?: {
    index: boolean;
    follow: boolean;
  };
}


const siteConfig = {
  name: 'Iván González',
  url: 'https://www.ivangonzalez.cloud',
  ogImage: 'https://www.ivangonzalez.cloud/og-image.jpg',
  description: 'Técnico en informática (SMR) y desarrollador web (DAM) en Sevilla. Páginas web a medida, proyectos propios como VengaQR y soporte técnico cercano.',
  links: {
    linkedin: 'https://www.linkedin.com/in/iván-gonzález-ufano-4ba3ab114',
  },
};

export function constructMetadata({
  title,
  description,
  image = siteConfig.ogImage,
  noIndex = false,
  canonicalUrl,
  keywords = [
    'desarrollador web freelance Sevilla',
    'Next.js React freelance España',
    'programador web Sevilla',
    'desarrollo web a medida',
    'creación de landing pages',
  ],
}: {
  title: string;
  description: string;
  image?: string;
  noIndex?: boolean;
  canonicalUrl: string;
  keywords?: string[];
}): Metadata {
  return {
    title,
    description,
    keywords,
    authors: [{ name: 'Iván González' }],
    creator: 'Iván González',
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      locale: 'es_ES',
      url: canonicalUrl,
      title,
      description,
      siteName: 'Iván González | Desarrollo Web e Informática',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
      creator: '@IvanGonzalezU',
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
  };
}

export const SEO_DATA = {
  home: constructMetadata({
    title: 'Iván González | Desarrollo Web e Informática en Sevilla',
    description: 'Técnico en informática (SMR) y desarrollador web (DAM) en Sevilla. Páginas web a medida, proyectos propios como VengaQR y soporte técnico cercano.',
    canonicalUrl: '/',
    keywords: ['desarrollador web Sevilla', 'soporte informático Sevilla', 'Astro Next.js React', 'VengaQR', 'páginas web a medida'],
  }),
  about: constructMetadata({
    title: 'Sobre mí — Desarrollo Web e Informática en Sevilla',
    description: 'Conoce a Iván González, técnico superior en DAM, técnico en SMR y desarrollador web en Sevilla.',
    canonicalUrl: '/sobre-mi',
    keywords: ['Iván González', 'técnico DAM SMR Sevilla', 'desarrollador web Sevilla', 'soporte informático'],
  }),
  projects: constructMetadata({
    title: 'Proyectos — VengaQR, TuMejorTarifaLuz y Webs a Medida',
    description: 'Explora mis 7 proyectos reales: proyectos propios como VengaQR, TuMejorTarifaLuz, AuraContable y ConhdeHelena, un cliente real y dos demos bajo VengaQR.',
    canonicalUrl: '/proyectos',
    keywords: ['VengaQR', 'TuMejorTarifaLuz', 'AuraContable', 'ConhdeHelena', 'La Abacería', 'proyectos web Sevilla'],
  }),
  services: constructMetadata({
    title: 'Servicios — Páginas Web, Mantenimiento y Soporte Técnico',
    description: 'Páginas web a medida, puesta en marcha y mantenimiento, y soporte informático y sistemas en Sevilla o remoto.',
    canonicalUrl: '/servicios',
    keywords: ['páginas web a medida Sevilla', 'mantenimiento web', 'soporte informático Sevilla', 'redes y sistemas SMR'],
  }),
  contact: constructMetadata({
    title: 'Contacto — Iván González',
    description: '¿Tienes una idea o necesitas ayuda con tu web? Escríbeme directamente y hablamos sin compromiso.',
    canonicalUrl: '/contacto',
    keywords: ['contacto desarrollador web Sevilla', 'presupuesto página web', 'soporte técnico Sevilla'],
  }),
  legal: constructMetadata({
    title: 'Aviso Legal — Iván González',
    description: 'Información legal sobre los servicios de desarrollo web de Iván González.',
    canonicalUrl: '/aviso-legal',
    noIndex: true,
  }),
  privacy: constructMetadata({
    title: 'Política de Privacidad — Iván González',
    description: 'Detalles sobre la protección de datos y privacidad en este sitio web.',
    canonicalUrl: '/privacidad',
    noIndex: true,
  }),
  cookies: constructMetadata({
    title: 'Política de Cookies — Iván González',
    description: 'Información sobre el uso de cookies en la plataforma de Iván González.',
    canonicalUrl: '/cookies',
    noIndex: true,
  }),
};
