import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { PointerEvent, useEffect, useRef, useState } from 'react';
import { Course, Language } from '../types/i18n';
import { SceneAtmosphereCanvas } from './SceneAtmosphereCanvas';

interface CourseAnimatedVisualProps {
  course: Course;
  lang: Language;
}

const EASE_SMOOTH = [0.42, 0, 0.58, 1] as const;

export function CourseAnimatedVisual({ course, lang }: CourseAnimatedVisualProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const isHoveredRef = useRef(false);
  const isVisibleRef = useRef(false);
  const [isVisible, setIsVisible] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 120, damping: 20, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 120, damping: 20, mass: 0.6 });

  useEffect(() => {
    const el = stageRef.current;
    if (!el || prefersReduced) return;
    const io = new IntersectionObserver(
      (entries) => {
        const nextVisible = entries[0]?.isIntersecting ?? false;
        isVisibleRef.current = nextVisible;
        setIsVisible(nextVisible);
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [prefersReduced]);

  // Smooth autonomous 3D spatial figure-8 orbit when not hovered
  useAnimationFrame((timeMs) => {
    if (prefersReduced || !isVisibleRef.current || isHoveredRef.current) return;
    const t = timeMs / 1000;
    const phase =
      course.id === 'prompt-creative'
        ? 0
        : course.id === 'ai-automation'
        ? 1.4
        : course.id === 'ai-engineering'
        ? 2.8
        : 4.1;
    rawRotateY.set(Math.sin(t * 0.65 + phase) * 2.1);
    rawRotateX.set(Math.cos(t * 0.5 + phase) * 1.4);
  });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    isHoveredRef.current = true;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(nx * 7.5);
    rawRotateX.set(-ny * 5.5);
  };

  const handlePointerLeave = () => {
    isHoveredRef.current = false;
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-full w-full overflow-hidden bg-slate-950 select-none"
      style={{ perspective: '950px' }}
    >
      <motion.div
        className="relative h-full w-full"
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
      >
        {/* Depth Plane 0: Crisp original photography + surface-locked light highlights */}
        <div
          className="absolute inset-0 h-full w-full"
          style={{ transform: 'translateZ(0px) scale(1.06)' }}
        >
          <img
            src={course.imageSrc}
            srcSet={`${course.imageSrc.replace('.webp', '_640.webp')} 640w, ${course.imageSrc} 960w`}
            sizes="(max-width: 767px) 92vw, 520px"
            width={960}
            height={536}
            alt={course.imageAlt[lang]}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <SurfaceHighlightOverlay courseId={course.id} reduced={prefersReduced || !isVisible} />
        </div>

        {/* Depth Plane 1: 60fps Volumetric Canvas atmosphere (sunbeams, glass sweep, lamp aura, daylight) */}
        <div
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ transform: 'translateZ(14px) scale(1.04)' }}
        >
          <SceneAtmosphereCanvas courseId={course.id} reducedMotion={prefersReduced} />
        </div>

        {/* Depth Plane 2: Floating 3D Foreground Interactive Kinetic Stage */}
        <div
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ transform: 'translateZ(36px)' }}
        >
          <KineticStageDeck courseId={course.id} lang={lang} reduced={prefersReduced || !isVisible} />
        </div>
      </motion.div>
    </div>
  );
}

/* Pixel-locked subtle surface highlights anchored strictly to physical screens, glass & models */
function SurfaceHighlightOverlay({
  courseId,
  reduced,
}: {
  courseId: string;
  reduced: boolean;
}) {
  if (reduced) return null;

  switch (courseId) {
    case 'prompt-creative':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 480 300"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <motion.rect
            width="16"
            height="44"
            rx="2.5"
            stroke="#00AEEF"
            strokeWidth="1.6"
            fill="rgba(0, 174, 239, 0.14)"
            animate={{
              x: [63, 84, 106, 126, 63],
              y: [114, 113, 112, 111, 114],
            }}
            transition={{ duration: 4.8, repeat: Infinity, ease: EASE_SMOOTH }}
          />
          <motion.circle
            cx="124"
            cy="137.5"
            r="6"
            stroke="#00AEEF"
            strokeWidth="1.6"
            animate={{ r: [3, 13], opacity: [0.85, 0] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeOut' }}
          />
        </svg>
      );

    case 'ai-automation':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 480 300"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <defs>
            <clipPath id="auto-tab-clip">
              <polygon points="186,252 262,240 248,266 176,274" />
            </clipPath>
          </defs>
          <motion.path
            d="M 332 145 L 374 109 L 394 145 Z"
            stroke="#F58220"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="20 120"
            animate={{ strokeDashoffset: [140, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'linear' }}
          />
          <motion.circle
            cx="384"
            cy="136"
            r="7"
            stroke="#F58220"
            strokeWidth="1.8"
            animate={{ r: [4, 15], opacity: [0.85, 0] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeOut' }}
          />
          <g clipPath="url(#auto-tab-clip)">
            {[207, 214, 221, 228].map((bx, idx) => (
              <motion.rect
                key={bx}
                x={bx}
                y={256 - idx * 3}
                width="4"
                height={8 + idx * 2.5}
                rx="1"
                fill="#00AEEF"
                transform="rotate(-8 218 258)"
                style={{ transformOrigin: `${bx + 2}px ${264}px` }}
                animate={{ scaleY: [0.4, 1, 0.5, 0.4] }}
                transition={{
                  duration: 2.0,
                  repeat: Infinity,
                  ease: EASE_SMOOTH,
                  delay: idx * 0.25,
                }}
              />
            ))}
          </g>
        </svg>
      );

    case 'ai-engineering':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 480 300"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <defs>
            <clipPath id="eng-left-clip">
              <polygon points="48,96 128,90 130,192 52,222" />
            </clipPath>
            <clipPath id="eng-kbd-clip">
              <polygon points="152,243 212,223 222,238 164,259" />
            </clipPath>
            <linearGradient id="eng-kbd-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0)" />
              <stop offset="50%" stopColor="rgba(56, 189, 248, 0.45)" />
              <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
            </linearGradient>
          </defs>
          <g clipPath="url(#eng-left-clip)">
            <motion.rect
              x="68"
              width="52"
              height="4"
              rx="1.5"
              fill="rgba(56, 189, 248, 0.35)"
              transform="skewY(-7)"
              animate={{ y: [116, 152, 180, 126, 116] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: EASE_SMOOTH }}
            />
          </g>
          <g clipPath="url(#eng-kbd-clip)">
            <motion.rect
              x="146"
              y="218"
              width="24"
              height="44"
              fill="url(#eng-kbd-grad)"
              transform="rotate(-17 185 240)"
              animate={{ x: [148, 206, 148] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: EASE_SMOOTH }}
            />
          </g>
        </svg>
      );

    case 'ai-leadership':
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 480 300"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <defs>
            <clipPath id="lead-vitrine-clip">
              <polygon points="15,175 72,163 121,175 121,216 68,225 15,212" />
            </clipPath>
            <linearGradient id="lead-beam" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0, 174, 239, 0)" />
              <stop offset="50%" stopColor="rgba(0, 174, 239, 0.34)" />
              <stop offset="100%" stopColor="rgba(0, 174, 239, 0)" />
            </linearGradient>
          </defs>
          <g clipPath="url(#lead-vitrine-clip)">
            <motion.rect
              x="12"
              y="160"
              width="20"
              height="68"
              fill="url(#lead-beam)"
              animate={{ x: [12, 106, 12] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: EASE_SMOOTH }}
            />
          </g>
        </svg>
      );
  }
}

/* Shared interval hook driving discrete live UI choreography across all 4 cards */
function useCycleIndex(count: number, intervalMs: number, disabled: boolean): number {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (disabled) return;
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % count);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [count, intervalMs, disabled]);
  return idx;
}

function KineticStageDeck({
  courseId,
  lang,
  reduced,
}: {
  courseId: string;
  lang: Language;
  reduced: boolean;
}) {
  switch (courseId) {
    case 'prompt-creative':
      return <PromptStudioStage lang={lang} reduced={reduced} />;
    case 'ai-automation':
      return <AutomationPipelineStage lang={lang} reduced={reduced} />;
    case 'ai-engineering':
      return <EngineeringCursorStage lang={lang} reduced={reduced} />;
    case 'ai-leadership':
    default:
      return <LeadershipStrategyStage lang={lang} reduced={reduced} />;
  }
}

/* 1. PROMPT STUDIO: Live Prompt Typing -> UI Design Layout Morph (top-left over shelf, never covering people) */
function PromptStudioStage({ lang, reduced }: { lang: Language; reduced: boolean }) {
  const step = useCycleIndex(3, 3000, reduced);
  const presets = [
    {
      prompt: lang === 'uk' ? 'SaaS-лендінг · чистий UX' : 'SaaS-лендинг · чистый UX',
      tag: 'UI Grid',
      accent: '#00AEEF',
      secondary: '#E0F2FE',
    },
    {
      prompt: lang === 'uk' ? 'Візуал бренду · 3D світло' : 'Визуал бренда · 3D свет',
      tag: 'Brand',
      accent: '#F58220',
      secondary: '#FFEDD5',
    },
    {
      prompt: lang === 'uk' ? 'Рекламний креатив · CTR+' : 'Рекламный креатив · CTR+',
      tag: 'Ad Pack',
      accent: '#0B1F33',
      secondary: '#BAE6FD',
    },
  ];
  const current = presets[step];

  return (
    <div className="absolute top-2.5 left-2.5 w-[42%] rounded-xl border border-white/60 bg-white/86 p-2 shadow-[0_12px_28px_-10px_rgba(11,31,51,0.35)] backdrop-blur-md">
      {/* Live typing prompt bar */}
      <div className="flex items-center justify-between gap-1.5 rounded-lg bg-slate-900 px-2 py-1 text-white">
        <AnimatePresence mode="wait">
          <motion.span
            key={current.prompt}
            initial={reduced ? undefined : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            animate={reduced ? undefined : { opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.75, ease: EASE_SMOOTH }}
            className="truncate text-[10px] font-semibold tracking-tight"
          >
            {current.prompt}
          </motion.span>
        </AnimatePresence>
        {!reduced && (
          <motion.span
            className="h-3 w-0.5 shrink-0 bg-[#F58220]"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        )}
      </div>

      {/* Live morphing generated UI preview */}
      <div className="mt-1.5 flex items-center gap-1.5">
        <motion.div
          animate={{ backgroundColor: current.secondary }}
          transition={{ duration: 0.45 }}
          className="flex flex-1 items-center gap-1.5 rounded-lg p-1.5"
        >
          <motion.div
            animate={{
              backgroundColor: current.accent,
              scale: step === 1 ? 1.06 : 1,
            }}
            transition={{ duration: 0.45 }}
            className="h-5 w-6 shrink-0 rounded"
          />
          <div className="flex-1 space-y-1">
            <motion.div
              animate={{ width: step === 0 ? '88%' : step === 1 ? '68%' : '95%' }}
              transition={{ duration: 0.5, ease: EASE_SMOOTH }}
              className="h-1.5 rounded-full bg-slate-800/80"
            />
            <motion.div
              animate={{
                width: step === 0 ? '58%' : step === 1 ? '84%' : '62%',
                backgroundColor: current.accent,
              }}
              transition={{ duration: 0.5, ease: EASE_SMOOTH }}
              className="h-1.5 rounded-full"
            />
          </div>
        </motion.div>

        <span className="rounded-md bg-sky-100 px-1.5 py-0.5 text-[9px] font-extrabold text-[#0077B6]">
          {current.tag}
        </span>
      </div>
    </div>
  );
}

/* 2. AUTOMATION: Real Streaming n8n Event Waterfall (top-right above her pointing hand) */
function AutomationPipelineStage({ lang, reduced }: { lang: Language; reduced: boolean }) {
  const step = useCycleIndex(3, 2400, reduced);
  const events = [
    {
      id: '#408',
      src: 'Webhook',
      dst: lang === 'uk' ? 'Лід у CRM' : 'Лид в CRM',
      time: '0.4s',
    },
    {
      id: '#409',
      src: 'Gmail API',
      dst: lang === 'uk' ? 'Рахунок AI' : 'Счёт AI',
      time: '0.6s',
    },
    {
      id: '#410',
      src: 'Telegram',
      dst: lang === 'uk' ? 'Звіт команді' : 'Отчёт команде',
      time: '0.3s',
    },
  ];
  const current = events[step];

  return (
    <div className="absolute top-2.5 right-2.5 w-[35%] rounded-xl border border-sky-200/70 bg-white/88 p-2 shadow-[0_12px_28px_-10px_rgba(11,31,51,0.3)] backdrop-blur-md">
      <div className="flex items-center justify-between text-[9px] font-extrabold text-slate-500">
        <span>n8n AI Flow</span>
        <span className="text-[#D96200] tabular-nums">{current.time}</span>
      </div>

      {/* Animated sliding event card with locked height so exit transitions never collapse */}
      <div className="mt-1.5 flex min-h-[38px] items-center overflow-hidden rounded-lg bg-slate-900/95 p-1.5 text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={reduced ? undefined : { opacity: 0, y: 6 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_SMOOTH }}
            className="w-full space-y-1"
          >
            <div className="flex items-center justify-between text-[9px] sm:text-[9.5px] font-bold">
              <span className="text-sky-300">{current.src}</span>
              <span className="text-slate-400">{current.id}</span>
            </div>
            <div className="flex items-center justify-between gap-1">
              <span className="truncate text-[9.5px] sm:text-[10px] font-semibold text-white">
                {current.dst}
              </span>
              <span className="shrink-0 rounded bg-[#F58220] px-1 py-0.5 text-[8px] font-extrabold text-white">
                OK
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* 3. AI ENGINEERING: Live Streaming Cursor Code + RAG Similarity Bar (top-left above monitors) */
function EngineeringCursorStage({ lang, reduced }: { lang: Language; reduced: boolean }) {
  const step = useCycleIndex(3, 2500, reduced);
  const snippets = [
    {
      cmd: 'rag.search({ topK: 5 })',
      score: '0.94',
      label: lang === 'uk' ? 'Векторний індекс' : 'Векторный индекс',
    },
    {
      cmd: 'agent.callTool("sql")',
      score: '0.97',
      label: lang === 'uk' ? 'Виклик інструмента' : 'Вызов инструмента',
    },
    {
      cmd: 'eval.run(dataset)',
      score: '96%',
      label: lang === 'uk' ? 'Тести якості' : 'Тесты качества',
    },
  ];
  const current = snippets[step];

  return (
    <div className="absolute top-2.5 left-2.5 w-[44%] rounded-xl border border-sky-400/35 bg-[#071629]/88 p-2 text-white shadow-[0_14px_30px_-10px_rgba(0,0,0,0.65)] backdrop-blur-md">
      <div className="flex items-center justify-between text-[9px] font-bold text-sky-300">
        <span>Cursor + RAG</span>
        <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[8.5px] font-extrabold text-sky-200 tabular-nums">
          {current.score}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.cmd}
          initial={reduced ? undefined : { opacity: 0, x: -6 }}
          animate={reduced ? undefined : { opacity: 1, x: 0 }}
          exit={reduced ? undefined : { opacity: 0, x: 6 }}
          transition={{ duration: 0.35, ease: EASE_SMOOTH }}
          className="mt-1.5 space-y-1"
        >
          <div className="truncate font-mono text-[9.5px] font-semibold text-amber-300">
            &gt; {current.cmd}
          </div>
          <div className="flex items-center justify-between gap-2 text-[9px] text-slate-300">
            <span className="truncate">{current.label}</span>
            <div className="h-1.5 w-14 overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full rounded-full bg-[#00AEEF]"
                initial={false}
                animate={{ width: step === 0 ? '82%' : step === 1 ? '94%' : '96%' }}
                transition={{ duration: 0.55, ease: EASE_SMOOTH }}
              />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* 4. EXECUTIVE LEADERSHIP: Kinetic 3-Phase Roadmap + Ascending 3D Pillars (strictly on dark right wall) */
function LeadershipStrategyStage({ lang, reduced }: { lang: Language; reduced: boolean }) {
  const step = useCycleIndex(3, 2700, reduced);
  const phases = [
    {
      label: lang === 'uk' ? 'Аудит' : 'Аудит',
      roi: '+140%',
      bars: [42, 34, 28],
    },
    {
      label: lang === 'uk' ? 'Пілот' : 'Пилот',
      roi: '+225%',
      bars: [54, 72, 58],
    },
    {
      label: lang === 'uk' ? 'Масштаб' : 'Масштаб',
      roi: '+310%',
      bars: [60, 82, 100],
    },
  ];
  const current = phases[step];

  return (
    <div className="absolute top-2.5 right-2.5 bottom-2.5 flex w-[38%] sm:w-[32.5%] flex-col justify-between rounded-xl border border-sky-300/40 bg-[#072442]/86 p-2 text-white shadow-[0_14px_30px_-10px_rgba(7,36,66,0.7)] backdrop-blur-md">
      {/* Phase stepper with shared layout indicator */}
      <div>
        <div className="flex items-baseline justify-between">
          <span className="text-[9px] font-bold tracking-wide text-sky-200">ROI</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={current.roi}
              initial={reduced ? undefined : { opacity: 0, y: -4 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: 4 }}
              transition={{ duration: 0.2 }}
              className="font-display text-xs sm:text-sm font-extrabold text-[#FF9B42] tabular-nums"
            >
              {current.roi}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="mt-1.5 grid grid-cols-3 gap-0.5 rounded-lg bg-white/10 p-0.5 text-center text-[6.8px] sm:text-[7.5px] font-bold">
          {phases.map((p, i) => {
            const active = i === step;
            return (
              <div key={p.label} className="relative py-1 whitespace-nowrap">
                {active && (
                  <motion.div
                    layoutId="leadership-phase-tab"
                    className="absolute inset-0 rounded-md bg-[#00AEEF]"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  />
                )}
                <span className={`relative z-10 ${active ? 'text-white' : 'text-sky-100/75'}`}>
                  {p.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ascending 30d / 60d / 90d strategy pillars */}
      <div className="grid grid-cols-3 items-end gap-1.5 pt-2">
        {['30d', '60d', '90d'].map((horizon, i) => (
          <div key={horizon} className="flex flex-col items-center gap-1">
            <div className="flex h-16 w-full items-end justify-center">
              <motion.div
                className="w-full rounded-t-md"
                style={{
                  background:
                    i === 2
                      ? 'linear-gradient(180deg, #FF9B42 0%, #D96200 100%)'
                      : i === 1
                      ? 'linear-gradient(180deg, #38BDF8 0%, #0082C2 100%)'
                      : 'linear-gradient(180deg, #9BE4FF 0%, #00AEEF 100%)',
                }}
                initial={false}
                animate={{ height: `${current.bars[i]}%` }}
                transition={{ duration: 0.6, ease: EASE_SMOOTH }}
              />
            </div>
            <span className="text-[8px] font-bold text-sky-100/80">{horizon}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
