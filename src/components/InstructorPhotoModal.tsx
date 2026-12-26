import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { UI_COPY, t } from '../data/translations';
import { Course, Language } from '../types/i18n';

interface InstructorPhotoModalProps {
  course: Course;
  lang: Language;
  onClose: () => void;
}

export function InstructorPhotoModal({
  course,
  lang,
  onClose,
}: InstructorPhotoModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [course.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [onClose]);

  const isOrange = course.accentColor === 'orange';
  const instructorName = t(course.instructor.name, lang);
  const photoSrc = imageError
    ? course.instructor.avatarSrc
    : course.instructor.avatarFullSrc;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/35 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="instructor-photo-modal-name"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-[30px] border border-white/95 bg-white/90 shadow-[inset_0_1px_0_#fff,0_26px_64px_-16px_rgba(15,45,80,0.28)] backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t(UI_COPY.modal.closePhotoLabel, lang)}
          className="btn-3d-white absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-800 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-square w-full overflow-hidden bg-sky-50">
          <img
            src={photoSrc}
            alt={instructorName}
            width={768}
            height={768}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="p-5 sm:p-6">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {t(UI_COPY.coursesSection.instructorLabel, lang)} ·{' '}
            {t(course.title, lang)}
          </div>
          <h3
            id="instructor-photo-modal-name"
            className="font-display mt-1 text-xl font-extrabold tracking-tight text-slate-900"
          >
            {instructorName}
          </h3>
          <div
            className={`mt-0.5 text-sm font-bold ${
              isOrange ? 'text-[#E06A05]' : 'text-[#0082C8]'
            }`}
          >
            {t(course.instructor.role, lang)}
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {t(course.instructor.experience, lang)}
          </p>
        </div>
      </div>
    </div>
  );
}
