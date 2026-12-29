'use client';

import { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (consent) return;

    const reveal = () => setShowBanner(true);
    const onScroll = () => {
      if (window.scrollY > 120) {
        reveal();
        window.removeEventListener('scroll', onScroll);
        clearTimeout(timer);
      }
    };

    const timer = setTimeout(() => {
      reveal();
      window.removeEventListener('scroll', onScroll);
    }, 5000);

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setShowBanner(false);
  };

  const declineCookies = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div
      role="region"
      aria-label="Aviso de privacidad y cookies"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 sm:w-[320px] z-50 fade-up"
    >
      <div className="bg-bg-surface/95 backdrop-blur-md border border-hairline rounded-xl p-4 shadow-[0_12px_32px_-10px_rgba(20,20,19,0.16)]">
        <p className="text-xs text-ink-secondary leading-relaxed mb-3">
          Uso cookies técnicas y analíticas para mejorar la web.{' '}
          <a href="/cookies" className="text-ink-primary underline underline-offset-2 hover:text-accent">
            Más info
          </a>
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={acceptCookies}
            className="flex-1 px-3 py-1.5 bg-ink-primary hover:bg-accent text-bg-canvas hover:text-accent-fg text-xs font-medium rounded-lg transition-colors cursor-pointer"
          >
            Aceptar
          </button>
          <button
            type="button"
            onClick={declineCookies}
            className="flex-1 px-3 py-1.5 bg-bg-subtle hover:bg-hairline text-ink-primary text-xs font-medium rounded-lg transition-colors cursor-pointer"
          >
            Rechazar
          </button>
        </div>
      </div>
    </div>
  );
}
