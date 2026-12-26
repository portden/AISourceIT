import { BENEFITS, UI_COPY, t } from '../data/translations';
import { Language } from '../types/i18n';
import { TiltCard } from './TiltCard';

interface VolumetricBenefitsSectionProps {
  lang: Language;
}

export function VolumetricBenefitsSection({ lang }: VolumetricBenefitsSectionProps) {
  return (
    <section
      id="methodology"
      className="bg-blue-volumetric-band below-fold-section relative scroll-mt-20 overflow-hidden border-y border-sky-100/80 py-20 sm:py-24"
    >
      {/* Diffused luminous spheres behind frosted glass Bento cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] top-16 h-72 w-72 rounded-full bg-[#00AEEF]/18 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] bottom-10 h-80 w-80 rounded-full bg-[#F58220]/14 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#0082C8]">
            {t(UI_COPY.benefitsSection.eyebrow, lang)}
          </p>
          <h2
            className="font-display mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {t(UI_COPY.benefitsSection.title, lang)}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {t(UI_COPY.benefitsSection.subtitle, lang)}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {BENEFITS.map((item, index) => {
            const surfaceClass =
              index === 1
                ? 'volumetric-card-orange'
                : index === 2
                ? 'volumetric-card-sky'
                : 'volumetric-card-white volumetric-card-white-interactive';

            const numberClass =
              index === 0 || index === 2 ? 'text-[#008BD0]' : 'text-[#E06A05]';

            return (
              <TiltCard
                key={item.number}
                className={`${item.spanWide ? 'lg:col-span-2' : 'lg:col-span-1'} flex`}
              >
                <div
                  className={`${surfaceClass} flex w-full flex-col justify-between rounded-[28px] p-7 sm:p-8`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-slate-200/70 pb-4">
                      <span
                        className={`font-display text-4xl font-extrabold tracking-tight tabular-nums ${numberClass}`}
                      >
                        {item.number}
                      </span>

                      <span className="text-xs font-bold tabular-nums text-slate-500">
                        {t(item.metric, lang)}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                      {t(item.title, lang)}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {t(item.description, lang)}
                    </p>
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
