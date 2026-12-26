import { Suspense, lazy, useEffect, useState } from 'react';
import { AmbientAiVideo } from './components/AmbientAiVideo';
import { CoursesSection } from './components/CoursesSection';
import { EnrollmentSection } from './components/EnrollmentSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ImpactSimulatorSection } from './components/ImpactSimulatorSection';
import { OutcomesSection } from './components/OutcomesSection';
import { VolumetricBenefitsSection } from './components/VolumetricBenefitsSection';
import { COURSES } from './data/translations';
import { Course, Language } from './types/i18n';
import { getInitialLanguage, syncLanguageUrl, syncSeoHead } from './utils/seo';
import { initMaterialRipples } from './utils/ripple';

const SyllabusModal = lazy(() =>
  import('./components/SyllabusModal').then((m) => ({ default: m.SyllabusModal }))
);

const InstructorPhotoModal = lazy(() =>
  import('./components/InstructorPhotoModal').then((m) => ({
    default: m.InstructorPhotoModal,
  }))
);

interface AppProps {
  initialLang?: Language;
}

export default function App({ initialLang }: AppProps) {
  const [lang, setLang] = useState<Language>(
    () => initialLang ?? getInitialLanguage()
  );
  const [selectedCourseId, setSelectedCourseId] = useState<string>(COURSES[0].id);
  const [syllabusCourse, setSyllabusCourse] = useState<Course | null>(null);
  const [zoomedInstructorCourse, setZoomedInstructorCourse] =
    useState<Course | null>(null);

  useEffect(() => {
    syncLanguageUrl(lang);
    syncSeoHead(lang);
  }, [lang]);

  useEffect(() => initMaterialRipples(), []);

  const scrollToPrograms = () => {
    const target =
      document.getElementById('programs-heading') ??
      document.getElementById('programs');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
    <div className="relative min-h-screen bg-[#FCFDFF] text-slate-950">
      <AmbientAiVideo />

      <Header
        lang={lang}
        onChangeLang={setLang}
        onEnrollClick={() => scrollToEnroll()}
      />

      <main className="relative z-10">
        <HeroSection
          lang={lang}
          onChangeLang={setLang}
          onPickProgramClick={scrollToPrograms}
        />

        <CoursesSection
          lang={lang}
          onSelectCourseForSyllabus={(course) => setSyllabusCourse(course)}
          onSelectInstructorPhoto={(course) => setZoomedInstructorCourse(course)}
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
      </main>

      <div className="relative z-10">
        <Footer lang={lang} onChangeLang={setLang} />
      </div>

      {syllabusCourse && (
        <Suspense fallback={null}>
          <SyllabusModal
            course={syllabusCourse}
            lang={lang}
            onClose={() => setSyllabusCourse(null)}
            onSelectInstructorPhoto={(course) =>
              setZoomedInstructorCourse(course)
            }
            onEnroll={(courseId) => scrollToEnroll(courseId)}
          />
        </Suspense>
      )}

      {zoomedInstructorCourse && (
        <Suspense fallback={null}>
          <InstructorPhotoModal
            course={zoomedInstructorCourse}
            lang={lang}
            onClose={() => setZoomedInstructorCourse(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
