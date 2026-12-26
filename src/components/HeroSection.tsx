import { ArrowDownRight, ArrowRight, Globe } from 'lucide-react';
import { Suspense, lazy, useState } from 'react';
import heroSculptureSrc from '../assets/images/hero_sculpture.webp';
import { UI_COPY, t } from '../data/translations';
import { Language } from '../types/i18n';
import { TiltCard } from './TiltCard';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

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
  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const [is3DReady, setIs3DReady] = useState(false);
  const titleText = t(UI_COPY.hero.title, lang);
  const highlightToken = lang === 'uk' ? 'ШІ(AI)' : 'ИИ(AI)';
  const parts = titleText.split(highlightToken);

  const activate3D = () => {
    if (!shouldLoad3D) {
      setShouldLoad3D(true);
    }
  };

  return (
    <section
      id="top"
      className="bg-hero-studio relative scroll-mt-20 overflow-hidden border-b border-slate-100 pb-14 pt-5 sm:pb-18 sm:pt-6"
    >
      {/* Luminous airy ambient orbs behind frosted glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-12 h-[340px] w-[340px] rounded-full bg-[#00AEEF]/18 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] bottom-10 h-[280px] w-[280px] rounded-full bg-[#F58220]/12 blur-[85px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Top utility strip: Location line + Frosted Language Switcher */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/60 pb-4 sm:mb-9">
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
              className="inline-flex overflow-hidden rounded-full border border-white/90 bg-white/70 p-0.5 backdrop-blur-lg shadow-[0_2px_12px_-4px_rgba(15,45,80,0.08)]"
            >
              <button
                type="button"
                onClick={() => onChangeLang('uk')}
                aria-pressed={lang === 'uk'}
                className={`inline-flex min-h-[34px] items-center rounded-full px-4 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF] ${
                  lang === 'uk'
                    ? 'bg-[#E6F5FE] text-[#0068A3] shadow-[inset_0_1px_0_#fff]'
                    : 'text-slate-600 hover:text-slate-900'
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
                    ? 'bg-[#E6F5FE] text-[#0068A3] shadow-[inset_0_1px_0_#fff]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {UI_COPY.langSwitcher.ruLabel}
              </button>
            </div>
          </div>
        </div>

        {/* 2-Column Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h1
              className="font-display text-[clamp(2.35rem,4.5vw,3.85rem)] font-extrabold leading-[1.06] tracking-tight text-slate-900"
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

            <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-slate-600 sm:text-lg">
              {t(UI_COPY.hero.subtitle, lang)}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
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

            <p className="mt-6 text-xs font-medium text-slate-500 sm:text-sm">
              {t(UI_COPY.hero.visualCaption, lang)}
            </p>
          </div>

          <div className="lg:col-span-6">
            <TiltCard className="relative mx-auto max-w-[580px] lg:max-w-none">
              <div
                onPointerEnter={activate3D}
                onPointerDown={activate3D}
                onTouchStart={activate3D}
                className="hero-stage-shell relative h-[310px] w-full overflow-hidden rounded-[32px] sm:h-[370px] lg:h-[405px]"
              >
                {/* Soft crystalline light rings */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 440"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                  fill="none"
                >
                  <circle cx="460" cy="90" r="160" fill="rgba(255,255,255,0.2)" />
                  <circle cx="130" cy="360" r="130" fill="rgba(255,255,255,0.14)" />
                </svg>

                <img
                  src={heroSculptureSrc}
                  alt={t(UI_COPY.hero.imageAlt, lang)}
                  width={680}
                  height={524}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className={`hero-sculpture-float pointer-events-none relative z-10 h-full w-full object-contain object-center select-none transition-opacity duration-300 ${
                    is3DReady ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                {shouldLoad3D && (
                  <Suspense fallback={null}>
                    <div
                      className={`absolute inset-0 z-20 h-full w-full transition-opacity duration-300 ${
                        is3DReady ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <HeroScene3D
                        ariaLabel={t(UI_COPY.hero.imageAlt, lang)}
                        onReady={() => setIs3DReady(true)}
                      />
                    </div>
                  </Suspense>
                )}
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Bottom 4 Frosted White Glass KPI Cards */}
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
