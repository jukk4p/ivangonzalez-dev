import type { GitHubRepo, FormattedRepo } from '@/types/github';
import { projects } from '@/data/projects';

const findProjectBySlug = (slug?: string) =>
  slug ? projects.find((p) => p.slug === slug) : undefined;

const FALLBACK_PROJECTS: FormattedRepo[] = [
  {
    id: 0,
    title: 'VengaQR — Plataforma Multi-Bar',
    desc: 'SaaS multi-bar en tiempo real con carta QR, comandas de cocina y barra en vivo, 14 alérgenos UE y SQLite aislado por local.',
    url: 'https://github.com/jukk4p/VengaQR',
    liveUrl: 'https://vengaqr.es',
    updated_at: new Date().toISOString(),
    language: 'TypeScript',
    topics: ['Node.js', 'SQLite', 'Socket.IO', 'React'],
    stars: 0,
    isFork: false,
    name: 'VengaQR',
    slug: 'vengaqr',
    image: '/projects/vengaqr.webp',
    category: 'web',
  },
  {
    id: 1,
    title: 'TuMejorTarifaLuz',
    desc: 'Plataforma de análisis de tarifas eléctricas en España. Optimizada para SEO y rendimiento con Next.js.',
    url: 'https://github.com/jukk4p/TuMejorTarifaLuz',
    liveUrl: 'https://tumejortarifaluz.es',
    updated_at: new Date().toISOString(),
    language: 'TypeScript',
    topics: ['Next.js', 'React', 'SEO'],
    stars: 0,
    isFork: false,
    name: 'TuMejorTarifaLuz',
    slug: 'tumejortarifaluz',
    image: '/projects/tumejortarifaluz.webp',
    category: 'web',
  },
  {
    id: 2,
    title: 'La Abacería — Jamones y Gourmet',
    desc: 'Plataforma digital para comercio tradicional gourmet que fusiona identidad editorial cuidada con Astro.',
    url: 'https://github.com/jukk4p/laabaceria',
    liveUrl: 'https://laabaceriayolandadelgado.es',
    updated_at: new Date().toISOString(),
    language: 'TypeScript',
    topics: ['Astro', 'Tailwind', 'GSAP'],
    stars: 0,
    isFork: false,
    name: 'laabaceria',
    slug: 'la-abaceria',
    image: '/projects/la-abaceria.webp',
    category: 'web',
  },
  {
    id: 3,
    title: 'AuraContable',
    desc: 'Software de gestión contable para autónomos y PYMES. Dashboard financiero con métricas clave.',
    url: 'https://github.com/jukk4p/AuraContable',
    liveUrl: 'https://auracontable.ivangonzalez.cloud',
    updated_at: new Date().toISOString(),
    language: 'TypeScript',
    topics: ['Next.js', 'Firebase', 'Tailwind CSS'],
    stars: 0,
    isFork: false,
    name: 'AuraContable',
    slug: 'auracontable',
    image: '/projects/auracontable.webp',
    category: 'web',
  },
  {
    id: 4,
    title: 'ConhdeHelena',
    desc: 'Tienda de artesanía y regalos personalizados hechos en Sevilla, con navegación cuidada y estética delicada.',
    url: 'https://github.com/jukk4p/ConhdeHelena',
    liveUrl: 'https://conhdehelena.es',
    updated_at: new Date().toISOString(),
    language: 'TypeScript',
    topics: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    stars: 0,
    isFork: false,
    name: 'ConHdeHelena',
    slug: 'con-h-de-helena',
    image: '/projects/con-h-de-helena.webp',
    category: 'web',
  },
  {
    id: 5,
    title: 'TuMejorTarifaLuz Android',
    desc: 'Asistente energético nativo para Android con escaneo OCR de facturas en Kotlin y Jetpack Compose.',
    url: 'https://github.com/jukk4p/TuMejorTarifaLuz_Kotlin',
    liveUrl: null,
    updated_at: new Date().toISOString(),
    language: 'Kotlin',
    topics: ['Kotlin', 'Jetpack Compose', 'OCR'],
    stars: 0,
    isFork: false,
    name: 'TuMejorTarifaLuz_Kotlin',
    slug: 'tumejortarifaluz-android',
    category: 'mobile',
  },
  {
    id: 6,
    title: 'PulsoOdds — Sports Analytics',
    desc: 'Plataforma avanzada de análisis de pronósticos deportivos y seguimiento de cuotas en tiempo real.',
    url: 'https://github.com/jukk4p/PulsoOdds',
    liveUrl: 'https://pulsoodds.ivangonzalez.cloud/',
    updated_at: new Date().toISOString(),
    language: 'TypeScript',
    topics: ['Next.js', 'Supabase', 'n8n'],
    stars: 0,
    isFork: false,
    name: 'PulsoOdds',
    slug: 'pulso-odds',
    category: 'web',
  },
  {
    id: 7,
    title: 'Cafe Bar Titi — Hostelería Digital',
    desc: 'Solución web integral para el sector de la hostelería con carta interactiva y gestión de alérgenos.',
    url: 'https://github.com/jukk4p/CafeBarTiti',
    liveUrl: 'https://bartiti.ivangonzalez.cloud',
    updated_at: new Date().toISOString(),
    language: 'TypeScript',
    topics: ['Next.js', 'Tailwind', 'PWA'],
    stars: 0,
    isFork: false,
    name: 'CafeBarTiti',
    slug: 'cafe-bar-titi',
    category: 'web',
  },
];

const CACHE_TTL_MS = 10 * 60 * 1000;
let cachedRepos: FormattedRepo[] | null = null;
let cachedAt = 0;

export async function getGitHubRepos(): Promise<FormattedRepo[]> {
  if (cachedRepos && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedRepos;
  }

  const GITHUB_USERNAME = 'jukk4p';
  const endpoint = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

  try {
    const response = await fetch(endpoint, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (!response.ok) {
      console.error(`GitHub API returned ${response.status} for ${endpoint}`);
      return cachedRepos || FALLBACK_PROJECTS;
    }

    const repos: GitHubRepo[] = await response.json();

    const EXCLUDED_REPOS = [
      'GestordeTareasDAM',
      'OroManager',
      'ivangonzalezufano',
      'ivangonzalez-dev',
      'ivangonzalez.cloud',
    ];

    const repoOverrides: Record<string, Partial<FormattedRepo>> = {
      VengaQR: {
        title: 'VengaQR — Plataforma Multi-Bar',
        desc: 'SaaS multi-bar en tiempo real con carta QR, comandas de cocina y barra en vivo, 14 alérgenos UE y SQLite aislado por local.',
        liveUrl: 'https://vengaqr.es',
        slug: 'vengaqr',
      },
      TuMejorTarifaLuz: {
        title: 'TuMejorTarifaLuz',
        desc: 'Solución enfocada en el análisis de facturas eléctricas. Permite comparar precios entre las principales comercializadoras para optimizar el ahorro doméstico.',
        liveUrl: 'https://tumejortarifaluz.es',
        slug: 'tumejortarifaluz',
      },
      TuMejorTarifaLuz_Kotlin: {
        title: 'TuMejorTarifaLuz (Android)',
        desc: 'Versión nativa para Android adaptada de la plataforma web. Desarrollada en Kotlin con Jetpack Compose y escaneo OCR de facturas.',
        slug: 'tumejortarifaluz-android',
        category: 'mobile',
      },
      CafeBarTiti: {
        title: 'Cafe Bar Titi — Hostelería Digital',
        desc: 'Solución web integral para el sector de la hostelería con carta interactiva y gestión de alérgenos.',
        liveUrl: 'https://bartiti.ivangonzalez.cloud',
        slug: 'cafe-bar-titi',
      },
      HGNPinturas: {
        title: 'HGNPinturas',
        desc: 'Solución digital para el sector de la pintura y reformas integrales orientada a comunidades y edificios.',
        liveUrl: 'https://hgnpinturas.ivangonzalez.cloud',
        slug: 'hgn-pinturas',
      },
      AuraContable: {
        desc: 'Software de gestión contable para autónomos y PYMES. Dashboard financiero con métricas clave y control de facturación.',
        liveUrl: 'https://auracontable.ivangonzalez.cloud',
        slug: 'auracontable',
      },
      ConHdeHelena: {
        title: 'ConhdeHelena',
        desc: 'Tienda de artesanía y regalos personalizados hechos en Sevilla, con navegación cuidada y estética delicada.',
        liveUrl: 'https://conhdehelena.es',
        slug: 'con-h-de-helena',
      },
      PulsoOdds: {
        title: 'PulsoOdds — Sports Analytics',
        desc: 'Plataforma avanzada de análisis de pronósticos deportivos y seguimiento de cuotas en tiempo real con n8n y Supabase.',
        liveUrl: 'https://pulsoodds.ivangonzalez.cloud/',
        slug: 'pulso-odds',
      },
      laabaceria: {
        title: 'La Abacería — Jamones y Gourmet',
        desc: 'Plataforma digital para comercio tradicional gourmet que fusiona identidad editorial cuidada con Astro.',
        liveUrl: 'https://laabaceriayolandadelgado.es',
        slug: 'la-abaceria',
      },
      EspacioReiki: {
        title: 'Espacio Reiki',
        desc: 'Sitio web dedicado al bienestar y formación con un diseño limpio, sereno y rápido.',
        liveUrl: 'https://espacioreiki.ivangonzalez.cloud/',
        slug: 'espacio-reiki',
      },
    };

    const PINNED_REPOS = [
      'VengaQR',
      'TuMejorTarifaLuz',
      'laabaceria',
      'AuraContable',
      'ConHdeHelena',
      'TuMejorTarifaLuz_Kotlin',
      'PulsoOdds',
      'CafeBarTiti',
    ];

    const finalRepos: FormattedRepo[] = repos
      .filter((repo) => {
        const isExcluded = EXCLUDED_REPOS.some((ex) => ex.toLowerCase() === repo.name.toLowerCase());
        const isPinned = PINNED_REPOS.some((p) => p.toLowerCase() === repo.name.toLowerCase());
        return !isExcluded && (!repo.fork || isPinned);
      })
      .map((repo) => {
        const overrideKey = Object.keys(repoOverrides).find(
          (key) => key.toLowerCase() === repo.name.toLowerCase()
        );
        const override = overrideKey ? repoOverrides[overrideKey] : {};
        const proj = findProjectBySlug(override.slug);
        return {
          id: repo.id,
          name: repo.name,
          title: override.title || repo.name,
          desc: override.desc || repo.description || 'Repositorio publicado en GitHub.',
          url: repo.html_url,
          liveUrl: override.liveUrl || repo.homepage || null,
          updated_at: repo.updated_at,
          language: repo.language || 'Software',
          topics: proj?.tech || repo.topics || [],
          stars: repo.stargazers_count,
          isFork: repo.fork,
          slug: override.slug,
          image: proj?.image,
          category: override.category || proj?.category || 'web',
        };
      });

    // Ensure pinned private/missing repos are always included
    PINNED_REPOS.forEach((pinnedName) => {
      const alreadyExists = finalRepos.some((r) => r.name?.toLowerCase() === pinnedName.toLowerCase());
      if (!alreadyExists) {
        const fallback = FALLBACK_PROJECTS.find((f) => f.name?.toLowerCase() === pinnedName.toLowerCase());
        if (fallback) {
          finalRepos.push(fallback);
        }
      }
    });

    const sorted = finalRepos.sort((a, b) => {
      const aIndex = PINNED_REPOS.findIndex((p) => p.toLowerCase() === (a.name || '').toLowerCase());
      const bIndex = PINNED_REPOS.findIndex((p) => p.toLowerCase() === (b.name || '').toLowerCase());

      if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
      if (aIndex !== -1) return -1;
      if (bIndex !== -1) return 1;
      return b.stars - a.stars;
    });

    cachedRepos = sorted;
    cachedAt = Date.now();
    return sorted;
  } catch (error) {
    console.error('Error fetching GitHub repos:', error);
    return cachedRepos || FALLBACK_PROJECTS;
  }
}
