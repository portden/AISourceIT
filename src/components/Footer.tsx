import { UI_COPY, t } from '../data/translations';
import { Language } from '../types/i18n';
import { SourceItLogo } from './SourceItLogo';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function Footer({ lang, onChangeLang }: FooterProps) {
  return (
    <footer className="below-fold-section relative border-t border-[#00AEEF]/25 bg-[#F4FAFF]/88 py-14 backdrop-blur-xl">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              aria-label="SOURCE iT"
              className="inline-flex items-center transition-opacity duration-150 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00AEEF]"
            >
              <SourceItLogo withTagline className="h-12 w-auto" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              {t(UI_COPY.footer.tagline, lang)}
            </p>
            <address className="mt-2 not-italic text-xs font-medium text-slate-400">
              {t(UI_COPY.footer.address, lang)}
            </address>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-extrabold text-slate-900">
              {t(UI_COPY.footer.navigationTitle, lang)}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li>
                <a href="#programs" className="nav-link-depth inline-block hover:text-[#0077C2]">
                  {t(UI_COPY.nav.programs, lang)}
                </a>
              </li>
              <li>
                <a href="#methodology" className="nav-link-depth inline-block hover:text-[#0077C2]">
                  {t(UI_COPY.nav.format, lang)}
                </a>
              </li>
              <li>
                <a href="#calculator" className="nav-link-depth inline-block hover:text-[#0077C2]">
                  {t(UI_COPY.nav.calculator, lang)}
                </a>
              </li>
              <li>
                <a href="#outcomes" className="nav-link-depth inline-block hover:text-[#0077C2]">
                  {t(UI_COPY.nav.outcomes, lang)}
                </a>
              </li>
              <li>
                <a href="#faq" className="nav-link-depth inline-block hover:text-[#0077C2]">
                  {t(UI_COPY.nav.faq, lang)}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-extrabold text-slate-900">
              {t(UI_COPY.footer.contactsTitle, lang)}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li>
                <a
                  href="tel:+380665532222"
                  className="nav-link-depth inline-block whitespace-nowrap tabular-nums hover:text-[#0077C2]"
                >
                  +38 (066) 553-22-22
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@sourceit.com.ua"
                  className="nav-link-depth inline-block hover:text-[#0077C2]"
                >
                  info@sourceit.com.ua
                </a>
              </li>
              <li>
                <a
                  href="https://sourceit.com.ua/"
                  target="_blank"
                  rel="noreferrer"
                  className="nav-link-depth inline-block hover:text-[#0077C2]"
                >
                  sourceit.com.ua
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-extrabold text-slate-900">
              {t(UI_COPY.footer.languageTitle, lang)}
            </h3>
            <div className="mt-3 inline-flex items-center rounded-full border border-slate-200/80 bg-white/65 p-0.5 backdrop-blur-md">
              <a
                href="/"
                hrefLang="uk-UA"
                onClick={(e) => {
                  e.preventDefault();
                  onChangeLang('uk');
                }}
                aria-current={lang === 'uk' ? 'page' : undefined}
                className={`inline-flex min-h-[34px] items-center rounded-full px-3.5 text-xs font-bold transition-colors cursor-pointer ${
                  lang === 'uk'
                    ? 'border border-slate-200/80 bg-white text-[#0068A3] shadow-xs'
                    : 'border border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                UA
              </a>
              <a
                href="/?lang=ru"
                hrefLang="ru-UA"
                onClick={(e) => {
                  e.preventDefault();
                  onChangeLang('ru');
                }}
                aria-current={lang === 'ru' ? 'page' : undefined}
                className={`inline-flex min-h-[34px] items-center rounded-full px-3.5 text-xs font-bold transition-colors cursor-pointer ${
                  lang === 'ru'
                    ? 'border border-slate-200/80 bg-white text-[#0068A3] shadow-xs'
                    : 'border border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                RU
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 text-xs font-medium text-slate-400">
          {t(UI_COPY.footer.copyright, lang)}
        </div>
      </div>
    </footer>
  );
}
