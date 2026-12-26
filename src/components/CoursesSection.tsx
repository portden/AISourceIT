import { ArrowUpRight, BookOpen, ZoomIn } from 'lucide-react';
import { useState } from 'react';
import { COURSES, UI_COPY, t } from '../data/translations';
import { Course, CourseCategory, Language } from '../types/i18n';
import { filterCourses, formatPriceUah } from '../utils/courses';
import { CourseAnimatedVisual } from './CourseAnimatedVisual';
import { TiltCard } from './TiltCard';

interface CoursesSectionProps {
  lang: Language;
  onSelectCourseForSyllabus: (course: Course) => void;
  onSelectInstructorPhoto: (course: Course) => void;
  onEnrollInCourse: (courseId: string) => void;
}

const CATEGORIES: CourseCategory[] = ['all', 'specialists', 'developers', 'business'];

export function CoursesSection({
  lang,
  onSelectCourseForSyllabus,
  onSelectInstructorPhoto,
  onEnrollInCourse,
}: CoursesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('all');
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  const visibleCourses = filterCourses(COURSES, activeCategory);

  const getInitials = (name: string) => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'SI';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  };

  return (
    <section
      id="programs"
      className="bg-atmospheric relative scroll-mt-4 overflow-hidden py-18 sm:scroll-mt-2 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-40 h-72 w-72 rounded-full bg-[#00AEEF]/10 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-[#F58220]/9 blur-[95px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div id="programs-heading" className="max-w-2xl scroll-mt-24">
            <p className="text-sm font-bold text-[#E06A05]">
              {t(UI_COPY.coursesSection.eyebrow, lang)}
            </p>
            <h2
              className="font-display mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {t(UI_COPY.coursesSection.title, lang)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t(UI_COPY.coursesSection.subtitle, lang)}
            </p>
          </div>

          <div
            role="group"
            aria-label={t(UI_COPY.coursesSection.eyebrow, lang)}
            className="flex flex-wrap gap-2 shrink-0"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[40px] items-center rounded-full px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-md transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF] ${
                    active
                      ? 'bg-[#E6F5FE]/90 text-[#0068A3] border border-[#9CD6F7] shadow-[inset_0_1px_0_#fff,0_4px_12px_-6px_rgba(0,119,194,0.22)]'
                      : 'bg-white/65 text-slate-600 border border-slate-200/80 hover:bg-white/95 hover:text-slate-900'
                  }`}
                >
                  {t(UI_COPY.coursesSection.filters[category], lang)}
                </button>
              );
            })}
          </div>
        </div>

        {visibleCourses.length === 0 ? (
          <div className="volumetric-card-white mt-10 rounded-[28px] p-10 text-center text-slate-600">
            {t(UI_COPY.coursesSection.emptyState, lang)}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
            {visibleCourses.map((course) => {
              const isOrange = course.accentColor === 'orange';
              const instructorName = t(course.instructor.name, lang);
              const showInstructorFallback = Boolean(failedAvatars[course.id]);
              const courseUrl = `https://ai.sourceit.com.ua/${
                lang === 'ru' ? '?lang=ru' : ''
              }#course-${course.id}`;

              return (
                <TiltCard key={course.id} className="flex">
                  <article
                    id={`course-${course.id}`}
                    className="volumetric-card-white volumetric-card-white-interactive group relative flex w-full scroll-mt-24 flex-col overflow-hidden rounded-[28px]"
                  >
                    <div className="p-4 pb-0 sm:p-5 sm:pb-0">
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-white/80 bg-slate-900 shadow-[0_8px_24px_-12px_rgba(15,45,80,0.2)]">
                        <CourseAnimatedVisual course={course} lang={lang} />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-500">
                          <span
                            className={
                              isOrange ? 'font-bold text-[#E06A05]' : 'font-bold text-[#0082C8]'
                            }
                          >
                            {t(course.duration, lang)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{t(course.lessonsCount, lang)}</span>
                          <span aria-hidden="true">·</span>
                          <span>{t(course.level, lang)}</span>
                        </div>

                        <h3
                          className="font-display mt-2.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl"
                          style={{ textWrap: 'balance' }}
                        >
                          {t(course.title, lang)}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                          {t(course.subtitle, lang)}
                        </p>

                        <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm">
                          <p className="text-slate-700">
                            <span className="font-bold text-slate-900">
                              {t(UI_COPY.coursesSection.toolsPrefix, lang)}{' '}
                            </span>
                            {course.tools.join(', ')}
                          </p>
                          <p className="text-slate-600">{t(course.outcome, lang)}</p>
                        </div>
                      </div>

                      <div
                        itemScope
                        itemType="https://schema.org/EducationEvent"
                        className="mt-5 border-t border-slate-100 pt-4"
                      >
                        <meta
                          itemProp="name"
                          content={
                            lang === 'ru'
                              ? `Старт курса «${t(course.title, lang)}» — SOURCE iT`
                              : `Старт курсу «${t(course.title, lang)}» — SOURCE iT`
                          }
                        />
                        <meta
                          itemProp="description"
                          content={`${t(course.subtitle, lang)} ${t(course.outcome, lang)}`}
                        />
                        <meta itemProp="endDate" content={course.cohortEndIso} />
                        <meta
                          itemProp="eventStatus"
                          content="https://schema.org/EventScheduled"
                        />
                        <meta
                          itemProp="eventAttendanceMode"
                          content="https://schema.org/OnlineEventAttendanceMode"
                        />
                        <link
                          itemProp="image"
                          href={`https://ai.sourceit.com.ua${course.imageSrc}`}
                        />
                        <link itemProp="url" href={courseUrl} />
                        <span
                          itemProp="location"
                          itemScope
                          itemType="https://schema.org/VirtualLocation"
                        >
                          <meta itemProp="name" content="Online · SOURCE iT" />
                          <link itemProp="url" href={courseUrl} />
                        </span>
                        <span
                          itemProp="organizer"
                          itemScope
                          itemType="https://schema.org/Organization"
                        >
                          <meta itemProp="name" content="SOURCE iT" />
                          <link itemProp="url" href="https://ai.sourceit.com.ua/" />
                        </span>
                        <span
                          itemProp="offers"
                          itemScope
                          itemType="https://schema.org/Offer"
                        >
                          <meta
                            itemProp="price"
                            content={String(course.priceUah)}
                          />
                          <meta itemProp="priceCurrency" content="UAH" />
                          <link
                            itemProp="availability"
                            href="https://schema.org/InStock"
                          />
                          <meta
                            itemProp="validFrom"
                            content="2026-12-01T00:00:00+02:00"
                          />
                          <link
                            itemProp="url"
                            href={`https://ai.sourceit.com.ua/${
                              lang === 'ru' ? '?lang=ru' : ''
                            }#enroll`}
                          />
                        </span>

                        <div
                          itemProp="performer"
                          itemScope
                          itemType="https://schema.org/Person"
                          className="well-recessed-light mb-4 rounded-[20px] p-3.5"
                        >
                          <link
                            itemProp="image"
                            href={`https://ai.sourceit.com.ua${course.instructor.avatarFullSrc}`}
                          />

                          <div className="flex items-start gap-3">
                            <button
                              type="button"
                              onClick={() => onSelectInstructorPhoto(course)}
                              aria-label={`${t(UI_COPY.coursesSection.zoomPhotoLabel, lang)}: ${instructorName}`}
                              title={t(UI_COPY.coursesSection.zoomPhotoLabel, lang)}
                              className="group/avatar relative h-12 w-12 shrink-0 cursor-zoom-in rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF]"
                            >
                              <span
                                className={`block h-full w-full overflow-hidden rounded-full bg-white ring-2 transition-transform duration-200 group-hover/avatar:scale-105 ${
                                  isOrange ? 'ring-[#F58220]/50' : 'ring-[#00AEEF]/50'
                                }`}
                              >
                                {showInstructorFallback ? (
                                  <span
                                    aria-hidden="true"
                                    className={`flex h-full w-full items-center justify-center rounded-full text-xs font-extrabold ${
                                      isOrange
                                        ? 'bg-orange-50 text-[#C95A00]'
                                        : 'bg-sky-50 text-[#006AA8]'
                                    }`}
                                  >
                                    {getInitials(instructorName)}
                                  </span>
                                ) : (
                                  <img
                                    src={course.instructor.avatarSrc}
                                    alt={instructorName}
                                    width={48}
                                    height={48}
                                    loading="lazy"
                                    decoding="async"
                                    referrerPolicy="no-referrer"
                                    onError={() =>
                                      setFailedAvatars((prev) => ({
                                        ...prev,
                                        [course.id]: true,
                                      }))
                                    }
                                    className="h-full w-full rounded-full object-cover object-top"
                                  />
                                )}
                              </span>
                              <span
                                aria-hidden="true"
                                className={`absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-white/95 text-slate-700 shadow-sm transition-colors ${
                                  isOrange
                                    ? 'group-hover/avatar:bg-[#F58220] group-hover/avatar:text-white'
                                    : 'group-hover/avatar:bg-[#0095D9] group-hover/avatar:text-white'
                                }`}
                              >
                                <ZoomIn className="h-2.5 w-2.5" />
                              </span>
                            </button>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                  {t(UI_COPY.coursesSection.instructorLabel, lang)}
                                </span>
                                <span
                                  itemProp="jobTitle"
                                  className={`text-[11px] font-bold ${
                                    isOrange ? 'text-[#D96200]' : 'text-[#0077C2]'
                                  }`}
                                >
                                  {t(course.instructor.role, lang)}
                                </span>
                              </div>
                              <div
                                itemProp="name"
                                className="font-display mt-0.5 text-sm font-extrabold text-slate-900"
                              >
                                {instructorName}
                              </div>
                            </div>
                          </div>

                          <p
                            itemProp="description"
                            className="mt-2 text-xs leading-relaxed text-slate-600"
                          >
                            {t(course.instructor.experience, lang)}
                          </p>

                          <span
                            itemProp="worksFor"
                            itemScope
                            itemType="https://schema.org/Organization"
                          >
                            <meta itemProp="name" content="SOURCE iT" />
                            <link
                              itemProp="url"
                              href="https://ai.sourceit.com.ua/"
                            />
                          </span>
                        </div>

                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="text-xs font-medium text-slate-500">
                            {t(UI_COPY.coursesSection.nextStartLabel, lang)}{' '}
                            <time
                              itemProp="startDate"
                              dateTime={course.cohortStartIso}
                              className="font-bold text-slate-900"
                            >
                              {t(course.nextCohort, lang)}
                            </time>
                          </div>

                          <div className="font-display text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-[1.7rem]">
                            {formatPriceUah(course.priceUah)}{' '}
                            <span className="text-sm font-semibold text-slate-500">
                              {t(UI_COPY.coursesSection.currency, lang)}
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <button
                            type="button"
                            onClick={() => onSelectCourseForSyllabus(course)}
                            className="btn-3d-white inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-slate-800 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF]"
                          >
                            <BookOpen
                              className="h-4 w-4 text-[#008BD0] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{t(UI_COPY.coursesSection.syllabusBtn, lang)}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onEnrollInCourse(course.id)}
                            className={`${
                              isOrange ? 'btn-3d-orange' : 'btn-3d-sky'
                            } inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF]`}
                          >
                            <span>{t(UI_COPY.coursesSection.enrollBtn, lang)}</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
