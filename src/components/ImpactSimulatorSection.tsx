import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { COURSES, UI_COPY, t } from '../data/translations';
import { AutomationLevel, Language } from '../types/i18n';
import { calculateWeeklySavings } from '../utils/courses';

interface ImpactSimulatorSectionProps {
  lang: Language;
  onSelectRecommendedCourse: (courseId: string) => void;
}

const LEVELS: AutomationLevel[] = ['basic', 'workflows', 'agents'];

export function ImpactSimulatorSection({
  lang,
  onSelectRecommendedCourse,
}: ImpactSimulatorSectionProps) {
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(10);
  const [teamSize, setTeamSize] = useState<number>(3);
  const [level, setLevel] = useState<AutomationLevel>('workflows');

  const result = calculateWeeklySavings(hoursPerWeek, teamSize, level);
  const recommendedCourse =
    COURSES.find((c) => c.id === result.recommendedCourseId) ?? COURSES[1];

  const hoursPct = ((hoursPerWeek - 2) / (30 - 2)) * 100;
  const teamPct = ((teamSize - 1) / (25 - 1)) * 100;
  const efficiencyRatio =
    level === 'basic' ? 42 : level === 'workflows' ? 68 : 88;

  return (
    <section
      id="calculator"
      className="bg-atmospheric below-fold-section relative scroll-mt-20 overflow-hidden py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-12 h-72 w-72 rounded-full bg-[#00AEEF]/14 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] bottom-10 h-64 w-64 rounded-full bg-[#F58220]/10 blur-[90px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="volumetric-card-white rounded-[32px] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-bold text-[#E06A05]">
                {t(UI_COPY.calculatorSection.eyebrow, lang)}
              </p>
              <h2
                className="font-display mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t(UI_COPY.calculatorSection.title, lang)}
              </h2>
              <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-slate-600">
                {t(UI_COPY.calculatorSection.subtitle, lang)}
              </p>

              <div className="mt-8 space-y-5">
                <div className="well-recessed-light rounded-[20px] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor="sim-hours"
                      className="text-sm font-semibold text-slate-900"
                    >
                      {t(UI_COPY.calculatorSection.hoursLabel, lang)}
                    </label>
                    <span className="shrink-0 whitespace-nowrap font-mono text-sm font-bold text-[#E06A05] tabular-nums">
                      {hoursPerWeek} {t(UI_COPY.calculatorSection.hoursUnit, lang)}
                    </span>
                  </div>
                  <input
                    id="sim-hours"
                    type="range"
                    min={2}
                    max={30}
                    step={1}
                    value={hoursPerWeek}
                    onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(90deg, #F58220 0%, #F58220 ${hoursPct}%, #E2ECF6 ${hoursPct}%, #E2ECF6 100%)`,
                    }}
                    className="slider-3d slider-3d-orange mt-4 w-full cursor-pointer"
                  />
                </div>

                <div className="well-recessed-light rounded-[20px] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor="sim-team"
                      className="text-sm font-semibold text-slate-900"
                    >
                      {t(UI_COPY.calculatorSection.teamLabel, lang)}
                    </label>
                    <span className="shrink-0 whitespace-nowrap font-mono text-sm font-bold text-[#0082C8] tabular-nums">
                      {teamSize} {t(UI_COPY.calculatorSection.teamUnit, lang)}
                    </span>
                  </div>
                  <input
                    id="sim-team"
                    type="range"
                    min={1}
                    max={25}
                    step={1}
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(90deg, #0099DF 0%, #0099DF ${teamPct}%, #E2ECF6 ${teamPct}%, #E2ECF6 100%)`,
                    }}
                    className="slider-3d slider-3d-sky mt-4 w-full cursor-pointer"
                  />
                </div>

                <div>
                  <span className="block text-sm font-semibold text-slate-900">
                    {t(UI_COPY.calculatorSection.depthLabel, lang)}
                  </span>
                  <div
                    role="group"
                    aria-label={t(UI_COPY.calculatorSection.depthLabel, lang)}
                    className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3"
                  >
                    {LEVELS.map((lvl) => {
                      const active = level === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setLevel(lvl)}
                          aria-pressed={active}
                          className={`flex min-h-[76px] flex-col items-start justify-center rounded-[20px] px-4 py-3 text-left backdrop-blur-md cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF] ${
                            active
                              ? 'bg-[#E6F5FE]/90 border border-[#7AC8F5] text-[#005B8F] shadow-[inset_0_1px_0_#fff,0_6px_16px_-8px_rgba(0,119,194,0.2)]'
                              : 'bg-white/65 border border-slate-200/80 text-slate-800 hover:bg-white/95'
                          }`}
                        >
                          <span className="flex w-full items-center justify-between gap-1 text-sm font-bold whitespace-nowrap">
                            <span>{t(UI_COPY.calculatorSection.levels[lvl].label, lang)}</span>
                            {active && (
                              <Check className="h-4 w-4 shrink-0 text-[#0082C8]" aria-hidden="true" />
                            )}
                          </span>
                          <span className="mt-0.5 text-xs leading-snug text-slate-500">
                            {t(UI_COPY.calculatorSection.levels[lvl].desc, lang)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Luminous Frosted Sky Glass Summary */}
            <div className="lg:col-span-5">
              <div className="volumetric-card-sky rounded-[28px] p-6 text-slate-900 sm:p-7">
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="well-recessed-glass rounded-[20px] p-4">
                    <div className="text-xs font-medium text-slate-500">
                      {t(UI_COPY.calculatorSection.resultMonthLabel, lang)}
                    </div>
                    <div className="font-display mt-1.5 text-3xl font-extrabold tracking-tight tabular-nums text-[#0082C8] sm:text-4xl">
                      {result.savedHoursPerMonth}{' '}
                      <span className="text-base font-semibold text-slate-500">
                        {t(UI_COPY.calculatorSection.hoursShort, lang)}
                      </span>
                    </div>
                  </div>

                  <div className="well-recessed-glass rounded-[20px] p-4">
                    <div className="text-xs font-medium text-slate-500">
                      {t(UI_COPY.calculatorSection.resultYearLabel, lang)}
                    </div>
                    <div className="font-display mt-1.5 text-3xl font-extrabold tracking-tight tabular-nums text-[#E06A05] sm:text-4xl">
                      {result.savedWorkdaysPerYear}{' '}
                      <span className="text-base font-semibold text-slate-500">
                        {t(UI_COPY.calculatorSection.daysShort, lang)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="well-recessed-glass mt-3.5 rounded-[20px] px-4 py-3.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500">
                      {t(UI_COPY.calculatorSection.resultPaybackLabel, lang)}
                    </span>
                    <span className="font-display text-xl font-extrabold tabular-nums text-slate-900">
                      ~{result.paybackWeeks} {t(UI_COPY.calculatorSection.weeksShort, lang)}
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-sky-100/90">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#F58220] to-[#00AEEF] transition-all duration-300 ease-out"
                      style={{ width: `${efficiencyRatio}%` }}
                    />
                  </div>
                </div>

                <div className="mt-5 border-t border-sky-200/70 pt-5">
                  <p className="text-xs font-medium text-slate-500">
                    {t(UI_COPY.calculatorSection.recommendedPrefix, lang)}
                  </p>
                  <p
                    className="font-display mt-1 text-lg font-extrabold text-slate-900"
                    style={{ textWrap: 'balance' }}
                  >
                    {t(recommendedCourse.title, lang)}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectRecommendedCourse(recommendedCourse.id)}
                    className="btn-3d-orange mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F58220]"
                  >
                    <span>{t(UI_COPY.calculatorSection.applyRecommendationCta, lang)}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
