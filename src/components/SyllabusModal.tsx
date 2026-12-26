import { ArrowUpRight, CheckCircle2, X, ZoomIn } from 'lucide-react';
import { useEffect } from 'react';
import { UI_COPY, t } from '../data/translations';
import { Course, Language } from '../types/i18n';
import { formatPriceUah } from '../utils/courses';

interface SyllabusModalProps {
  course: Course | null;
  lang: Language;
  onClose: () => void;
  onSelectInstructorPhoto: (course: Course) => void;
  onEnroll: (courseId: string) => void;
}

export function SyllabusModal({
  course,
  lang,
  onClose,
  onSelectInstructorPhoto,
  onEnroll,
}: SyllabusModalProps) {
  useEffect(() => {
    if (!course) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/28 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="syllabus-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/95 bg-white/88 p-6 shadow-[inset_0_1px_0_#fff,0_24px_60px_-18px_rgba(15,45,80,0.22)] backdrop-blur-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold text-[#0082C8]">
              <span>{t(course.duration, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{t(course.lessonsCount, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{t(course.level, lang)}</span>
            </div>
            <h3
              id="syllabus-modal-title"
              className="font-display mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
            >
              {t(course.title, lang)}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t(UI_COPY.modal.closeLabel, lang)}
            className="btn-3d-white inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          {t(course.subtitle, lang)}
        </p>

        <div className="well-recessed-light mt-4 flex items-start gap-3.5 rounded-[20px] p-4">
          <button
            type="button"
            onClick={() => onSelectInstructorPhoto(course)}
            aria-label={`${t(UI_COPY.coursesSection.zoomPhotoLabel, lang)}: ${t(course.instructor.name, lang)}`}
            title={t(UI_COPY.coursesSection.zoomPhotoLabel, lang)}
            className="group/avatar relative h-12 w-12 shrink-0 cursor-zoom-in rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF]"
          >
            <img
              src={course.instructor.avatarSrc}
              alt={t(course.instructor.name, lang)}
              width={48}
              height={48}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-12 w-12 rounded-full object-cover object-top ring-2 ring-[#00AEEF]/45 transition-transform duration-200 group-hover/avatar:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-white text-slate-700 shadow-xs transition-colors group-hover/avatar:bg-[#0095D9] group-hover/avatar:text-white"
            >
              <ZoomIn className="h-2.5 w-2.5" />
            </span>
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {t(UI_COPY.coursesSection.instructorLabel, lang)}
              </span>
              <span className="text-xs font-bold text-[#0082C8]">
                {t(course.instructor.role, lang)}
              </span>
            </div>
            <div className="font-display text-sm font-extrabold text-slate-900">
              {t(course.instructor.name, lang)}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {t(course.instructor.experience, lang)}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h4 className="font-display text-sm font-bold text-slate-900">
            {t(UI_COPY.modal.modulesHeading, lang)}
          </h4>
          <div className="mt-3 space-y-3">
            {course.modules.map((mod, idx) => (
              <div
                key={mod.id}
                className="well-recessed-light rounded-[20px] p-4"
              >
                <div className="font-display text-base font-extrabold text-slate-900">
                  <span className="mr-2 text-[#E06A05] tabular-nums">
                    {t(UI_COPY.modal.modulePrefix, lang)} 0{idx + 1}.
                  </span>
                  {t(mod.title, lang)}
                </div>
                <ul className="mt-2.5 space-y-1.5 text-sm text-slate-600">
                  {mod.topics[lang].map((topic, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0099DF]"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-[20px] border border-orange-200/70 bg-orange-50/65 p-4 text-sm text-slate-800">
          <span className="font-bold text-[#D96200]">
            {t(UI_COPY.modal.outcomeHeading, lang)}{' '}
          </span>
          {t(course.outcome, lang)}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
          <div>
            <div className="text-xs font-semibold text-slate-500">
              {t(UI_COPY.coursesSection.nextStartLabel, lang)}{' '}
              <span className="font-bold text-slate-900">
                {t(course.nextCohort, lang)}
              </span>
            </div>
            <div className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
              {formatPriceUah(course.priceUah)}{' '}
              <span className="text-sm font-semibold text-slate-500">
                {t(UI_COPY.coursesSection.currency, lang)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onEnroll(course.id);
            }}
            className="btn-3d-orange inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white whitespace-nowrap cursor-pointer"
          >
            <span>{t(UI_COPY.modal.chooseCourseBtn, lang)}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
