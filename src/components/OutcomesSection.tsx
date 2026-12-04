import { Star } from 'lucide-react';
import { useState } from 'react';
import { COURSES, TESTIMONIALS, UI_COPY, t } from '../data/translations';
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
  const pageUrl =
    lang === 'ru' ? 'https://ai.sourceit.com.ua/?lang=ru' : 'https://ai.sourceit.com.ua/';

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
            const reviewedCourse =
              COURSES.find((c) => c.id === item.courseId) ?? COURSES[idx] ?? COURSES[0];
            const reviewedCourseUrl = `${pageUrl}#course-${reviewedCourse.id}`;

            return (
              <article
                key={item.id}
                itemScope
                itemType="https://schema.org/Review"
                className="volumetric-card-white group flex flex-col justify-between rounded-3xl p-7"
              >
                <meta itemProp="datePublished" content={item.datePublished} />
                <span
                  itemProp="itemReviewed"
                  itemScope
                  itemType="https://schema.org/Course"
                >
                  <meta
                    itemProp="name"
                    content={t(reviewedCourse.title, lang)}
                  />
                  <meta
                    itemProp="description"
                    content={`${t(reviewedCourse.subtitle, lang)} ${t(
                      reviewedCourse.outcome,
                      lang
                    )}`}
                  />
                  <link itemProp="url" href={reviewedCourseUrl} />
                  <span
                    itemProp="provider"
                    itemScope
                    itemType="https://schema.org/EducationalOrganization"
                  >
                    <meta itemProp="name" content="SOURCE iT" />
                    <link itemProp="url" href="https://ai.sourceit.com.ua/" />
                  </span>
                </span>

                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-xs font-bold text-slate-500">
                      {t(item.courseTag, lang)}
                    </div>

                    <div
                      itemProp="reviewRating"
                      itemScope
                      itemType="https://schema.org/Rating"
                      aria-label={t(UI_COPY.outcomesSection.ratingAriaLabel, lang)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-amber-50 px-2 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-amber-200/80"
                    >
                      <meta
                        itemProp="ratingValue"
                        content={String(item.ratingValue)}
                      />
                      <meta itemProp="bestRating" content="5" />
                      <meta itemProp="worstRating" content="1" />
                      <Star
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">
                        {item.ratingValue.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`font-display mt-2 text-2xl font-extrabold tracking-tight tabular-nums ${
                      isOrange ? 'text-[#E06805]' : 'text-[#0082C2]'
                    }`}
                  >
                    {t(item.metricBadge, lang)}
                  </div>

                  <div
                    itemProp="reviewBody"
                    className="mt-5 space-y-3 border-t border-sky-100 pt-5 text-sm leading-relaxed"
                  >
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

                <div
                  itemProp="author"
                  itemScope
                  itemType="https://schema.org/Person"
                  className="mt-7 flex items-center gap-3.5 border-t border-sky-100 pt-5"
                >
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
                    <div
                      itemProp="name"
                      className="font-display truncate text-base font-extrabold text-slate-950"
                    >
                      {authorName}
                    </div>
                    <div
                      itemProp="jobTitle"
                      className="mt-0.5 text-xs font-semibold leading-snug text-slate-500"
                    >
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
