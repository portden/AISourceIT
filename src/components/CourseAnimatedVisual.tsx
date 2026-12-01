import { motion, useReducedMotion } from 'motion/react';
import { Course, Language } from '../types/i18n';
import { LiveSceneCanvas, MotionZone } from './LiveSceneCanvas';

interface CourseAnimatedVisualProps {
  course: Course;
  lang: Language;
}

const EASE_SMOOTH = [0.42, 0, 0.58, 1] as const;

/* Wide, non-overlapping whole-person motion envelopes (strain < 3% so faces and hands stay razor-sharp) */
const MOTION_ZONES_BY_COURSE: Record<string, MotionZone[]> = {
  'prompt-creative': [
    { x: 0.33, y: 0.45, rx: 0.16, ry: 0.34, ampX: 0.004, ampY: 0.005, freq: 1.45, phase: 0.0 },
    { x: 0.70, y: 0.45, rx: 0.17, ry: 0.34, ampX: -0.004, ampY: 0.005, freq: 1.35, phase: 2.2 },
  ],
  'ai-automation': [
    { x: 0.21, y: 0.50, rx: 0.14, ry: 0.35, ampX: 0.004, ampY: 0.005, freq: 1.4, phase: 0.3 },
    { x: 0.49, y: 0.52, rx: 0.12, ry: 0.32, ampX: 0.002, ampY: 0.005, freq: 1.55, phase: 1.8 },
    { x: 0.78, y: 0.48, rx: 0.15, ry: 0.36, ampX: -0.004, ampY: 0.005, freq: 1.35, phase: 3.1 },
  ],
  'ai-engineering': [
    { x: 0.34, y: 0.48, rx: 0.15, ry: 0.34, ampX: 0.004, ampY: 0.005, freq: 1.4, phase: 0.0 },
    { x: 0.55, y: 0.45, rx: 0.13, ry: 0.32, ampX: -0.0035, ampY: 0.005, freq: 1.5, phase: 2.0 },
  ],
  'ai-leadership': [
    { x: 0.20, y: 0.48, rx: 0.14, ry: 0.34, ampX: 0.004, ampY: 0.005, freq: 1.4, phase: 0.2 },
    { x: 0.50, y: 0.48, rx: 0.13, ry: 0.32, ampX: 0.002, ampY: 0.005, freq: 1.55, phase: 1.7 },
    { x: 0.80, y: 0.48, rx: 0.15, ry: 0.34, ampX: -0.004, ampY: 0.005, freq: 1.35, phase: 3.0 },
  ],
};

export function CourseAnimatedVisual({ course, lang }: CourseAnimatedVisualProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const zones = MOTION_ZONES_BY_COURSE[course.id] ?? MOTION_ZONES_BY_COURSE['prompt-creative'];

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-sky-50 to-orange-50/40 select-none">
      {/* Crisp WebGL Living Motion + 2.5D Parallax Renderer */}
      <LiveSceneCanvas
        src={course.imageSrc}
        alt={course.imageAlt[lang]}
        zones={zones}
        reducedMotion={prefersReduced}
      />

      {/* Subtle Ambient Specular Light Bounce from Hologram onto Scene */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-screen"
          style={{
            background:
              course.accentColor === 'orange'
                ? 'radial-gradient(circle at 54% 50%, rgba(245,130,32,0.14) 0%, rgba(0,174,239,0.10) 35%, transparent 65%)'
                : 'radial-gradient(circle at 54% 50%, rgba(0,174,239,0.16) 0%, rgba(245,130,32,0.08) 38%, transparent 65%)',
          }}
          animate={{ opacity: [0.45, 0.9, 0.45] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: EASE_SMOOTH }}
        />
      )}

      {/* Synchronized Holographic AI Motion Overlay */}
      {!prefersReduced && <HolographicOverlay courseId={course.id} />}
    </div>
  );
}

function HolographicOverlay({ courseId }: { courseId: string }) {
  switch (courseId) {
    case 'prompt-creative':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 480 300"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          {/* Holographic orbit rings around the central 3D AI prism cube (246, 174) */}
          <g transform="translate(246 174)">
            <motion.circle
              r="52"
              stroke="rgba(0, 198, 255, 0.5)"
              strokeWidth="1.5"
              strokeDasharray="10 14"
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              r="68"
              stroke="rgba(245, 130, 32, 0.42)"
              strokeWidth="1.2"
              strokeDasharray="6 18"
              animate={{ rotate: -360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            />
          </g>

          {/* Creative energy arcs between both specialists' hands & central hologram */}
          <motion.path
            d="M 190 162 C 218 134, 272 134, 306 164"
            stroke="#5CD3FF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="18 120"
            animate={{ strokeDashoffset: [138, 0] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M 198 188 C 228 212, 270 210, 302 184"
            stroke="#FFB15E"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="14 110"
            animate={{ strokeDashoffset: [124, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', delay: 0.6 }}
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
          {/* Traveling data packets along the floating 3D workflow graph between the 3 colleagues */}
          <motion.path
            d="M 184 166 C 204 142, 224 132, 238 132 C 254 132, 272 146, 286 150"
            stroke="#38BDF8"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeDasharray="16 140"
            animate={{ strokeDashoffset: [156, 0] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M 184 170 L 284 152"
            stroke="#FF962E"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeDasharray="14 120"
            animate={{ strokeDashoffset: [134, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'linear', delay: 0.45 }}
          />
          <motion.path
            d="M 240 166 C 258 178, 270 190, 284 196"
            stroke="#5CD3FF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="12 96"
            animate={{ strokeDashoffset: [108, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear', delay: 0.85 }}
          />

          <motion.circle
            cx="286"
            cy="150"
            r="22"
            stroke="rgba(245, 130, 32, 0.55)"
            strokeWidth="1.5"
            animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.55, 0, 0.55] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: EASE_SMOOTH }}
          />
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
          {/* Orbiting neural telemetry rings locked to the floating orange AI core (356, 146) */}
          <g transform="translate(356 146)">
            <motion.circle
              r="36"
              stroke="rgba(255, 177, 94, 0.62)"
              strokeWidth="1.6"
              strokeDasharray="12 10"
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              r="54"
              stroke="rgba(92, 211, 255, 0.5)"
              strokeWidth="1.4"
              strokeDasharray="8 14"
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              r="26"
              stroke="rgba(255, 255, 255, 0.52)"
              strokeWidth="1.5"
              animate={{ r: [22, 68], opacity: [0.65, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
            />
          </g>

          <motion.path
            d="M 280 166 C 304 154, 328 148, 352 146"
            stroke="#5CD3FF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="12 84"
            animate={{ strokeDashoffset: [96, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          />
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
          {/* Luminous growth sweep aligned with the floating 3D ROI arrow */}
          <motion.path
            d="M 216 222 L 246 196 L 266 204 L 292 146"
            stroke="#5CD3FF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="22 180"
            animate={{ strokeDashoffset: [202, 0] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: 'linear' }}
          />

          {/* Orbiting protection perimeter centered on the floating AI shield (314, 108) */}
          <g transform="translate(314 108)">
            <motion.circle
              r="28"
              stroke="rgba(56, 189, 248, 0.58)"
              strokeWidth="1.5"
              strokeDasharray="7 9"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              r="20"
              fill="rgba(245, 130, 32, 0.14)"
              animate={{ scale: [0.88, 1.28, 0.88], opacity: [0.5, 0.1, 0.5] }}
              transition={{ duration: 2.9, repeat: Infinity, ease: EASE_SMOOTH }}
            />
          </g>
        </svg>
      );
  }
}
