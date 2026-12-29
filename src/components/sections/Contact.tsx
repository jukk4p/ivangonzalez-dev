'use client';

import { useState, type SyntheticEvent } from 'react';

interface ContactProps {
  sectionIndex?: string;
  isPage?: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact({ sectionIndex = '04', isPage = false }: ContactProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (formData.name.trim() === '') {
      next.name = 'Indica tu nombre para poder dirigirme a ti.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Introduce una dirección de email válida.';
    }
    if (formData.message.trim().length < 10) {
      next.message = 'Cuéntame un poco más (mínimo 10 caracteres).';
    }
    return next;
  };

  const clearFieldError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hola@ivangonzalez.cloud');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable; mailto link remains accessible
    }
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || 'No se pudo enviar el mensaje.');
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : 'No se pudo enviar el mensaje.';
      setServerError(msg);
      setStatus('error');
    }
  };

  const HeadingTag = isPage ? 'h1' : 'h2';

  return (
    <section
      id="contacto"
      className={`max-w-[1140px] mx-auto px-5 sm:px-8 ${
        isPage ? 'pt-12 pb-20 md:pt-16 md:pb-24' : 'py-20 md:py-24'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 space-y-5">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-accent tracking-wide">
            {!isPage && <span className="font-mono opacity-80">{sectionIndex}</span>}
            <span>Contacto</span>
          </p>

          <HeadingTag
            className={
              isPage
                ? 'font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-ink-primary'
                : 'font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] leading-[1.12] text-ink-primary'
            }
          >
            ¿Tienes un proyecto en mente? <span className="text-accent">Hablemos.</span>
          </HeadingTag>

          <p className="text-base text-ink-secondary leading-relaxed">
            Cuéntame si necesitas una web, una mejora o alguna duda técnica. Te respondo personalmente en menos de 24 horas.
          </p>

          <dl className="pt-4 border-t border-hairline divide-y divide-hairline text-sm">
            <div className="py-3.5 flex items-center justify-between gap-4">
              <dt className="text-xs font-medium text-ink-muted shrink-0">Email directo</dt>
              <dd className="flex items-center gap-2.5 min-w-0">
                <a
                  href="mailto:hola@ivangonzalez.cloud"
                  className="font-mono text-xs sm:text-sm font-medium text-ink-primary hover:text-accent transition-colors truncate"
                >
                  hola@ivangonzalez.cloud
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar dirección de email"
                  className="inline-flex items-center justify-center px-2 py-1 rounded-md bg-bg-subtle hover:bg-hairline font-mono text-[10px] text-ink-secondary hover:text-ink-primary transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? 'Copiado ✓' : 'Copiar'}
                </button>
              </dd>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-xs font-medium text-ink-muted">Ubicación</dt>
              <dd className="text-ink-primary">Sevilla, España (Remoto)</dd>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-xs font-medium text-ink-muted">Respuesta habitual</dt>
              <dd className="text-ink-primary">Menos de 24 h laborables</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          {status === 'success' ? (
            <div className="bg-bg-surface border border-accent/40 rounded-2xl p-8 sm:p-10 card-elevated space-y-4">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-accent-soft text-accent">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-bold text-ink-primary">
                Mensaje recibido
              </h3>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-md">
                Gracias por escribirme. Revisaré los detalles y te responderé por email en menos de 24 horas.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors pt-2 cursor-pointer"
              >
                <span>Enviar otro mensaje</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-bg-surface border border-hairline rounded-2xl p-6 sm:p-8 card-elevated space-y-5 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-accent/60 to-transparent" aria-hidden="true" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-ink-primary mb-1.5">
                    Nombre
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      clearFieldError('name');
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full bg-bg-canvas border rounded-xl px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted/70 outline-none transition-colors focus:bg-bg-surface focus:ring-2 ${
                      errors.name
                        ? 'border-danger focus:border-danger focus:ring-danger/15'
                        : 'border-hairline focus:border-accent focus:ring-accent/20'
                    }`}
                    placeholder="Juan Pérez"
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-danger">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-ink-primary mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      clearFieldError('email');
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full bg-bg-canvas border rounded-xl px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted/70 outline-none transition-colors focus:bg-bg-surface focus:ring-2 ${
                      errors.email
                        ? 'border-danger focus:border-danger focus:ring-danger/15'
                        : 'border-hairline focus:border-accent focus:ring-accent/20'
                    }`}
                    placeholder="juan@ejemplo.com"
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-danger">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-ink-primary mb-1.5">
                  ¿En qué te puedo ayudar?
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    clearFieldError('message');
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full bg-bg-canvas border rounded-xl px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted/70 outline-none transition-colors resize-y focus:bg-bg-surface focus:ring-2 ${
                    errors.message
                      ? 'border-danger focus:border-danger focus:ring-danger/15'
                      : 'border-hairline focus:border-accent focus:ring-accent/20'
                  }`}
                  placeholder="Cuéntame sobre tu web o idea, objetivos y si tienes alguna fecha en mente..."
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-danger">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'error' && (
                <div role="alert" className="rounded-xl border border-danger/25 bg-danger/5 px-4 py-3 text-sm text-danger">
                  {serverError || 'Algo salió mal al enviar el formulario.'} También puedes escribirme directamente a{' '}
                  <a href="mailto:hola@ivangonzalez.cloud" className="underline font-medium">
                    hola@ivangonzalez.cloud
                  </a>.
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs text-ink-muted">
                  Sin newsletter ni correos comerciales.
                </p>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed text-accent-fg rounded-xl text-sm font-semibold transition-colors whitespace-nowrap btn-primary-specular cursor-pointer"
                >
                  {status === 'loading' ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-accent-fg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <span>Enviar mensaje</span>
                      <span aria-hidden="true">&rarr;</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
