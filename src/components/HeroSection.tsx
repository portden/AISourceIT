import { ArrowDownRight, ArrowRight, Globe } from 'lucide-react';
import { UI_COPY, t } from '../data/translations';
import { Language } from '../types/i18n';
import { TiltCard } from './TiltCard';

const GRADUATES_PHOTO_SRC = '/assets/aistudio/sourceit111_ea5ec02e.jpg';

interface HeroSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onPickProgramClick: () => void;
}

export function HeroSection({
  lang,
  onChangeLang,
  onPickProgramClick,
}: HeroSectionProps) {
  const titleText = t(UI_COPY.hero.title, lang);
  const highlightToken = lang === 'uk' ? 'ШІ(AI)' : 'ИИ(AI)';
  const parts = titleText.split(highlightToken);

  return (
    <section
      id="top"
      className="bg-hero-studio relative scroll-mt-20 overflow-hidden border-b border-slate-200/50 pb-14 pt-4 sm:pb-18 sm:pt-5"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Top Utility Strip: Location line + Clear Glass Language Switcher */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 sm:mb-5">
          <p className="text-sm font-medium text-slate-600">
            {t(UI_COPY.hero.locationLine, lang)}
          </p>

          <div className="flex items-center gap-2.5">
            <Globe
              className="h-4 w-4 text-[#008BD0] shrink-0"
              aria-hidden="true"
            />
            <div
              role="group"
              aria-label={t(UI_COPY.langSwitcher.label, lang)}
              className="inline-flex overflow-hidden rounded-full border border-slate-200/80 bg-white/70 p-0.5 backdrop-blur-xl shadow-[inset_0_1px_0_#fff,0_4px_14px_-8px_rgba(15,23,42,0.12)]"
            >
              <button
                type="button"
                onClick={() => onChangeLang('uk')}
                aria-pressed={lang === 'uk'}
                className={`inline-flex min-h-[34px] items-center rounded-full px-4 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF] ${
                  lang === 'uk'
                    ? 'border border-slate-200/80 bg-white text-[#0077C2] shadow-[0_2px_8px_-3px_rgba(15,23,42,0.14)]'
                    : 'border border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {UI_COPY.langSwitcher.ukLabel}
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('ru')}
                aria-pressed={lang === 'ru'}
                className={`inline-flex min-h-[34px] items-center rounded-full px-4 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF] ${
                  lang === 'ru'
                    ? 'border border-slate-200/80 bg-white text-[#0077C2] shadow-[0_2px_8px_-3px_rgba(15,23,42,0.14)]'
                    : 'border border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {UI_COPY.langSwitcher.ruLabel}
              </button>
            </div>
          </div>
        </div>

        {/* Top Graduates Photo Banner (kyiv.sourceit.com.ua pattern) in crystal white glass */}
        <div className="mx-auto max-w-[760px]">
          <div className="hero-stage-shell relative overflow-hidden rounded-[28px] p-2 sm:p-2.5">
            <img
              src={GRADUATES_PHOTO_SRC}
              alt={t(UI_COPY.hero.imageAlt, lang)}
              width={2000}
              height={1334}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="block h-auto w-full rounded-[20px] object-cover object-center select-none"
            />
          </div>
        </div>

        {/* Centered Hero Content over the live crystalline AI neural video */}
        <div className="mx-auto mt-10 max-w-4xl text-center sm:mt-12">
          <h1
            className="font-display text-[clamp(2.25rem,4.6vw,3.9rem)] font-extrabold leading-[1.07] tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            {parts.length === 2 ? (
              <>
                {parts[0]}
                <span className="text-[#008BD0]">{highlightToken}</span>
                {parts[1]}
              </>
            ) : (
              titleText
            )}
          </h1>

          <p className="mx-auto mt-5 max-w-[60ch] rounded-2xl bg-white/45 px-4 py-2 text-base leading-relaxed text-slate-700 backdrop-blur-sm sm:text-lg">
            {t(UI_COPY.hero.subtitle, lang)}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onPickProgramClick}
              className="btn-3d-orange inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-7 py-3 text-base font-bold text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F58220]"
            >
              <span>{t(UI_COPY.hero.primaryCta, lang)}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <a
              href="#programs"
              className="btn-3d-white inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-bold text-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF]"
            >
              <span>{t(UI_COPY.hero.secondaryCta, lang)}</span>
              <ArrowDownRight
                className="h-4 w-4 text-[#008BD0] shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>

          <p className="mt-5 text-xs font-medium text-slate-600 sm:text-sm">
            {t(UI_COPY.hero.visualCaption, lang)}
          </p>
        </div>

        {/* Bottom 4 Crisp Luminous Glass KPI Cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:mt-11 sm:gap-5 lg:grid-cols-4">
          {UI_COPY.hero.metrics.map((metric, idx) => {
            const cardClass =
              idx === 1
                ? 'volumetric-card-orange'
                : idx === 2
                ? 'volumetric-card-sky'
                : 'volumetric-card-white volumetric-card-white-interactive';

            const valueColor =
              idx === 0
                ? 'text-[#008BD0]'
                : idx === 1
                ? 'text-[#E06A05]'
                : idx === 2
                ? 'text-[#0077C2]'
                : 'text-[#F58220]';

            return (
              <TiltCard key={metric.value} className="flex">
                <div
                  className={`${cardClass} flex w-full flex-col justify-center rounded-[24px] px-6 py-5 sm:px-7 sm:py-6`}
                >
                  <div
                    className={`font-display text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl ${valueColor}`}
                  >
                    {metric.value}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-slate-600">
                    {t(metric.label, lang)}
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
