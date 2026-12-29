import type { Project } from '@/data/projects';

const getHostname = (url?: string) => {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
};

export default function ProjectCard({ project }: { project: Project }) {
  const visibleTopics = project.tech.slice(0, 4);
  const hostname = getHostname(project.liveUrl);

  return (
    <article className="group bg-bg-surface border border-hairline hover:border-hairline-strong rounded-2xl p-5 sm:p-6 card-elevated flex flex-col h-full">
      {project.image && (
        <div className="bg-bg-recessed border border-hairline rounded-xl p-2 mb-5 overflow-hidden browser-frame">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-hairline/70 bg-bg-surface">
            {project.darkImage ? (
              <>
                <img
                  src={project.image}
                  alt={`Captura real de ${project.title} (modo claro)`}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="theme-img-light w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <img
                  src={project.darkImage}
                  alt={`Captura real de ${project.title} (modo oscuro)`}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="theme-img-dark w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </>
            ) : (
              <img
                src={project.image}
                alt={`Captura real de ${project.title}`}
                width={1280}
                height={800}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            )}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-3 mb-2.5 text-xs">
        <span className="font-mono text-ink-muted truncate">{hostname || 'Demo interna'}</span>
        <span
          className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-semibold shrink-0 ${
            project.kind === 'client'
              ? 'bg-[var(--status-ok)]/15 text-[var(--status-ok)] border border-[var(--status-ok)]/25'
              : project.kind === 'own'
                ? 'bg-accent-soft text-accent'
                : project.underBrand
                  ? 'bg-accent-soft/80 text-accent border border-accent/20'
                  : 'bg-bg-subtle text-ink-secondary'
          }`}
        >
          {project.underBrand
            ? `${project.underBrand.name} · ${project.underBrand.line}`
            : project.kindLabel}
        </span>
      </div>

      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] leading-snug text-ink-primary group-hover:text-accent transition-colors mb-2">
        <a href={`/proyectos/${project.slug}`}>{project.title}</a>
      </h3>

      <p className="text-sm text-ink-secondary leading-relaxed mb-5 flex-grow line-clamp-3">
        {project.description}
      </p>

      <div className="mt-auto space-y-4">
        {visibleTopics.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {visibleTopics.map((topic) => (
              <span
                key={topic}
                className="font-mono text-[11px] text-ink-secondary bg-bg-subtle px-2.5 py-1 rounded-md"
              >
                {topic}
              </span>
            ))}
          </div>
        )}

        <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3 text-sm">
          <a
            href={`/proyectos/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-semibold text-accent hover:text-accent-hover transition-colors"
          >
            <span>Ver proyecto</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink-primary transition-colors"
            >
              <span>Visitar web</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
