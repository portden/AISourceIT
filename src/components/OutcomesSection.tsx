import { ArrowDown, Star } from 'lucide-react';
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
      className="bg-atmospheric below-fold-section relative scroll-mt-20 overflow-hidden border-t border-slate-100 py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] top-16 h-72 w-72 rounded-full bg-[#00AEEF]/10 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] bottom-10 h-72 w-72 rounded-full bg-[#F58220]/9 blur-[95px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#0082C8]">
            {t(UI_COPY.outcomesSection.eyebrow, lang)}
          </p>
          <h2
            className="font-display mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {t(UI_COPY.outcomesSection.title, lang)}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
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
                className={`group flex h-full flex-col justify-between rounded-[28px] p-7 hover:-translate-y-1 ${
                  isOrange
                    ? 'volumetric-card-orange lg:-translate-y-2'
                    : 'volumetric-card-white volumetric-card-white-interactive'
                }`}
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
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-orange-200/70 bg-white/75 px-2.5 py-0.5 text-xs font-extrabold text-[#C95A00] backdrop-blur-sm"
                    >
                      <meta
                        itemProp="ratingValue"
                        content={String(item.ratingValue)}
                      />
                      <meta itemProp="bestRating" content="5" />
                      <meta itemProp="worstRating" content="1" />
                      <Star
                        className="h-3.5 w-3.5 fill-[#F58220] text-[#F58220]"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">
                        {item.ratingValue.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`font-display mt-3 text-2xl font-extrabold tracking-tight tabular-nums sm:text-[1.7rem] ${
                      isOrange ? 'text-[#E06A05]' : 'text-[#0082C8]'
                    }`}
                  >
                    {t(item.metricBadge, lang)}
                  </div>

                  <div
                    itemProp="reviewBody"
                    className="mt-5 space-y-2.5 text-sm leading-relaxed"
                  >
                    <div className="well-recessed-glass rounded-[20px] p-4">
                      <p className="text-slate-600">
                        <span className="font-bold text-slate-900">
                          {t(UI_COPY.outcomesSection.beforeLabel, lang)}{' '}
                        </span>
                        {t(item.beforeText, lang)}
                      </p>
                    </div>

                    <div className="flex justify-center" aria-hidden="true">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full border border-white/80 text-white shadow-sm ${
                          isOrange ? 'bg-[#F58220]' : 'bg-[#0095D9]'
                        }`}
                      >
                        <ArrowDown className="h-4 w-4" />
                      </span>
                    </div>

                    <div
                      className={`rounded-[20px] border p-4 backdrop-blur-md ${
                        isOrange
                          ? 'border-orange-200/70 bg-white/75'
                          : 'border-sky-200/70 bg-white/75'
                      }`}
                    >
                      <p className="text-slate-800">
                        <span
                          className={`font-bold ${
                            isOrange ? 'text-[#D96200]' : 'text-[#0077C2]'
                          }`}
                        >
                          {t(UI_COPY.outcomesSection.afterLabel, lang)}{' '}
                        </span>
                        {t(item.outcomeText, lang)}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  itemProp="author"
                  itemScope
                  itemType="https://schema.org/Person"
                  className="mt-7 flex items-center gap-3.5 border-t border-slate-200/60 pt-5"
                >
                  <div
                    className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white p-[2px] ring-2 ${
                      isOrange
                        ? 'ring-[#F58220]/45'
                        : 'ring-[#00AEEF]/45'
                    }`}
                  >
                    {showFallback ? (
                      <div
                        aria-hidden="true"
                        className={`flex h-full w-full items-center justify-center rounded-full text-sm font-extrabold ${
                          isOrange
                            ? 'bg-orange-50 text-[#D96200]'
                            : 'bg-sky-50 text-[#0077C2]'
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
                      className="font-display truncate text-base font-extrabold text-slate-900"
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
