import { useState } from 'react';
import { TESTIMONIALS, UI_COPY, t } from '../data/translations';
import { Language } from '../types/i18n';

interface OutcomesSectionProps {
  lang: Language;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SI';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function OutcomesSection({ lang }: OutcomesSectionProps) {
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  return (
    <section
      id="outcomes"
      className="bg-white below-fold-section scroll-mt-20 border-t border-sky-100 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#0082C2]">
            {t(UI_COPY.outcomesSection.eyebrow, lang)}
          </p>
          <h2
            className="font-display mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {t(UI_COPY.outcomesSection.title, lang)}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => {
            const isOrange = idx === 1;
            const authorName = t(item.name, lang);
            const showFallback = Boolean(failedAvatars[item.id]);

            return (
              <article
                key={item.id}
                className="volumetric-card-white group flex flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div className="text-xs font-bold text-slate-500">
                    {t(item.courseTag, lang)}
                  </div>

                  <div
                    className={`font-display mt-2 text-2xl font-extrabold tracking-tight tabular-nums ${
                      isOrange ? 'text-[#E06805]' : 'text-[#0082C2]'
                    }`}
                  >
                    {t(item.metricBadge, lang)}
                  </div>

                  <div className="mt-5 space-y-3 border-t border-sky-100 pt-5 text-sm leading-relaxed">
                    <p className="text-slate-600">
                      <span className="font-bold text-slate-900">
                        {t(UI_COPY.outcomesSection.beforeLabel, lang)}{' '}
                      </span>
                      {t(item.beforeText, lang)}
                    </p>
                    <p className="text-slate-800">
                      <span className="font-bold text-[#D96200]">
                        {t(UI_COPY.outcomesSection.afterLabel, lang)}{' '}
                      </span>
                      {t(item.outcomeText, lang)}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex items-center gap-3.5 border-t border-sky-100 pt-5">
                  <div
                    className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white p-[2px] shadow-[0_8px_18px_-8px_rgba(2,132,199,0.35)] ring-2 ${
                      isOrange ? 'ring-[#F58220]/45' : 'ring-[#00AEEF]/45'
                    }`}
                  >
                    {showFallback ? (
                      <div
                        aria-hidden="true"
                        className={`flex h-full w-full items-center justify-center rounded-full text-sm font-extrabold ${
                          isOrange
                            ? 'bg-orange-50 text-[#D96200]'
                            : 'bg-sky-50 text-[#0082C2]'
                        }`}
                      >
                        {getInitials(authorName)}
                      </div>
                    ) : (
                      <img
                        src={item.avatarSrc}
                        alt={authorName}
                        width={56}
                        height={56}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedAvatars((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="h-full w-full rounded-full object-cover object-top transition-transform duration-200 ease-out group-hover:scale-105"
                      />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="font-display truncate text-base font-extrabold text-slate-950">
                      {authorName}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold leading-snug text-slate-500">
                      {t(item.role, lang)}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
