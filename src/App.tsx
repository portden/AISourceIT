import { Suspense, lazy, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { COURSES } from './data/translations';
import { Course, Language } from './types/i18n';
import { getInitialLanguage, syncLanguageUrl, syncSeoHead } from './utils/seo';

const CoursesSection = lazy(() =>
  import('./components/CoursesSection').then((m) => ({ default: m.CoursesSection }))
);
const VolumetricBenefitsSection = lazy(() =>
  import('./components/VolumetricBenefitsSection').then((m) => ({
    default: m.VolumetricBenefitsSection,
  }))
);
const ImpactSimulatorSection = lazy(() =>
  import('./components/ImpactSimulatorSection').then((m) => ({
    default: m.ImpactSimulatorSection,
  }))
);
const OutcomesSection = lazy(() =>
  import('./components/OutcomesSection').then((m) => ({ default: m.OutcomesSection }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const EnrollmentSection = lazy(() =>
  import('./components/EnrollmentSection').then((m) => ({
    default: m.EnrollmentSection,
  }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);
const SyllabusModal = lazy(() =>
  import('./components/SyllabusModal').then((m) => ({ default: m.SyllabusModal }))
);

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(COURSES[0].id);
  const [syllabusCourse, setSyllabusCourse] = useState<Course | null>(null);

  useEffect(() => {
    syncLanguageUrl(lang);
    syncSeoHead(lang);
  }, [lang]);

  const scrollToEnroll = (courseId?: string) => {
    if (courseId) {
      setSelectedCourseId(courseId);
    }
    const target = document.getElementById('enroll');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Header
        lang={lang}
        onChangeLang={setLang}
        onEnrollClick={() => scrollToEnroll()}
      />

      <main>
        <HeroSection
          lang={lang}
          onChangeLang={setLang}
          onPickProgramClick={() => scrollToEnroll()}
        />

        <Suspense
          fallback={
            <div className="bg-atmospheric min-h-[1400px]" aria-hidden="true" />
          }
        >
          <CoursesSection
            lang={lang}
            onSelectCourseForSyllabus={(course) => setSyllabusCourse(course)}
            onEnrollInCourse={(courseId) => scrollToEnroll(courseId)}
          />

          <VolumetricBenefitsSection lang={lang} />

          <ImpactSimulatorSection
            lang={lang}
            onSelectRecommendedCourse={(courseId) => scrollToEnroll(courseId)}
          />

          <OutcomesSection lang={lang} />

          <FaqSection lang={lang} />

          <EnrollmentSection
            lang={lang}
            selectedCourseId={selectedCourseId}
            onChangeCourseId={setSelectedCourseId}
          />
        </Suspense>
      </main>

      <Suspense fallback={<div className="h-[260px] bg-white" aria-hidden="true" />}>
        <Footer lang={lang} onChangeLang={setLang} />
      </Suspense>

      {syllabusCourse && (
        <Suspense fallback={null}>
          <SyllabusModal
            course={syllabusCourse}
            lang={lang}
            onClose={() => setSyllabusCourse(null)}
            onEnroll={(courseId) => scrollToEnroll(courseId)}
          />
        </Suspense>
      )}
    </div>
  );
}
