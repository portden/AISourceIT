import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { UI_COPY, t } from '../data/translations';
import { Language } from '../types/i18n';
import { SourceItLogo } from './SourceItLogo';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onEnrollClick: () => void;
}

export function Header({ lang, onChangeLang, onEnrollClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#programs', label: t(UI_COPY.nav.programs, lang) },
    { href: '#methodology', label: t(UI_COPY.nav.format, lang) },
    { href: '#calculator', label: t(UI_COPY.nav.calculator, lang) },
    { href: '#outcomes', label: t(UI_COPY.nav.outcomes, lang) },
    { href: '#faq', label: t(UI_COPY.nav.faq, lang) },
  ];

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled ? 'header-glass-dock-scrolled' : 'header-glass-dock'
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="SOURCE iT"
          className="inline-flex items-center whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00AEEF]"
        >
          <SourceItLogo className="h-8 w-auto sm:h-9" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-700"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-depth whitespace-nowrap shrink-0 py-1 hover:text-[#0077C2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00AEEF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onEnrollClick}
            className="btn-3d-orange hidden md:inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-bold text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F58220]"
          >
            {t(UI_COPY.nav.enrollCta, lang)}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? t(UI_COPY.nav.closeMenu, lang) : t(UI_COPY.nav.openMenu, lang)
            }
            className="btn-3d-white inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-800 md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200/70 bg-white/90 px-4 pb-5 pt-4 backdrop-blur-2xl shadow-[0_14px_32px_-14px_rgba(15,23,42,0.12)] md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNav}
                className="flex min-h-[44px] items-center rounded-full px-4 text-base font-semibold text-slate-800 transition-colors hover:bg-slate-900/[0.04] hover:text-[#0077C2]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-200/60 pt-4">
            <div
              role="group"
              aria-label={t(UI_COPY.langSwitcher.label, lang)}
              className="inline-flex overflow-hidden rounded-full border border-slate-200/80 bg-white/70 p-0.5 backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => onChangeLang('uk')}
                aria-pressed={lang === 'uk'}
                className={`min-h-[38px] rounded-full px-4 text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  lang === 'uk'
                    ? 'border border-slate-200/80 bg-white text-[#005B8F] shadow-xs'
                    : 'border border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                UA
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('ru')}
                aria-pressed={lang === 'ru'}
                className={`min-h-[38px] rounded-full px-4 text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  lang === 'ru'
                    ? 'border border-slate-200/80 bg-white text-[#005B8F] shadow-xs'
                    : 'border border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                RU
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onEnrollClick();
              }}
              className="btn-3d-orange inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap cursor-pointer"
            >
              {t(UI_COPY.nav.enrollCta, lang)}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
