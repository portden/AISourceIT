import { motion, useReducedMotion } from 'motion/react';
import { Course, Language } from '../types/i18n';

interface CourseAnimatedVisualProps {
  course: Course;
  lang: Language;
}

const EASE_SMOOTH = [0.42, 0, 0.58, 1] as const;

export function CourseAnimatedVisual({ course, lang }: CourseAnimatedVisualProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-900/5 select-none">
      {/* Shared container keeps photographic sharpness 100% intact and overlays pixel-locked */}
      <motion.div
        className="relative h-full w-full"
        animate={prefersReduced ? undefined : { scale: [1, 1.024, 1] }}
        transition={
          prefersReduced
            ? undefined
            : { duration: 15, repeat: Infinity, ease: EASE_SMOOTH }
        }
      >
        <img
          src={course.imageSrc}
          alt={course.imageAlt[lang]}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />

        {/* Landmark-locked AR/UI effects matching exact screens, hands, glass sketches & models */}
        <SceneActionOverlay courseId={course.id} lang={lang} reduced={prefersReduced} />
      </motion.div>
    </div>
  );
}

function SceneActionOverlay({
  courseId,
  lang,
  reduced,
}: {
  courseId: string;
  lang: Language;
  reduced: boolean;
}) {
  switch (courseId) {
    /* 1. PROMPT STUDIO: Exact wireframe mobile selection + Feedback highlight + stylus touch + iPad sync */
    case 'prompt-creative':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 480 300"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <defs>
            <clipPath id="prompt-tablet-clip">
              <polygon points="175,213 236,242 216,257 153,227" />
            </clipPath>
            <linearGradient id="prompt-sweep-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0, 174, 239, 0)" />
              <stop offset="50%" stopColor="rgba(0, 174, 239, 0.34)" />
              <stop offset="100%" stopColor="rgba(0, 174, 239, 0)" />
            </linearGradient>
          </defs>

          {/* Exact step-by-step highlight across the 4 User Journey wireframe phone screens */}
          {!reduced && (
            <motion.rect
              width="16"
              height="44"
              rx="2.5"
              stroke="#00AEEF"
              strokeWidth="1.8"
              fill="rgba(0, 174, 239, 0.14)"
              animate={{
                x: [63, 84, 106, 126, 63],
                y: [114, 113, 112, 111, 114],
              }}
              transition={{ duration: 4.8, repeat: Infinity, ease: EASE_SMOOTH }}
            />
          )}

          {/* Subtle active wireframe card glow in the Feedback panel (top-right of Dell monitor) */}
          <motion.rect
            x="161"
            y="109"
            width="17"
            height="19"
            rx="2"
            stroke="#F58220"
            strokeWidth="1.4"
            fill="rgba(245, 130, 32, 0.12)"
            animate={reduced ? { opacity: 0.45 } : { opacity: [0.15, 0.85, 0.25, 0.15] }}
            transition={reduced ? undefined : { duration: 4.8, repeat: Infinity, ease: EASE_SMOOTH }}
          />

          {/* Interactive stylus tip pulse locked directly at white Apple Pencil tip (124, 137.5) */}
          {!reduced && (
            <>
              <motion.circle
                cx="124"
                cy="137.5"
                r="6"
                stroke="#00AEEF"
                strokeWidth="1.8"
                animate={{ r: [3, 13], opacity: [0.9, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.circle
                cx="124"
                cy="137.5"
                r="2.2"
                fill="#F58220"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: EASE_SMOOTH }}
              />
            </>
          )}

          {/* Synced diagonal scan highlight across her handheld iPad wireframe screen */}
          {!reduced && (
            <g clipPath="url(#prompt-tablet-clip)">
              <motion.rect
                x="145"
                y="206"
                width="26"
                height="62"
                fill="url(#prompt-sweep-grad)"
                transform="rotate(24 190 235)"
                animate={{ x: [142, 224, 142] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: EASE_SMOOTH }}
              />
            </g>
          )}
        </svg>
      );

    /* 2. AUTOMATION GLASS WALL: Live AR glow directly tracing the real marker lines + fingertip + man's tablet chart */
    case 'ai-automation':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 480 300"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <defs>
            <clipPath id="auto-tablet-clip">
              <polygon points="186,252 262,240 248,266 176,274" />
            </clipPath>
          </defs>

          {/* Animated cyan trace along the real hand-drawn upper wireframe rectangle on glass */}
          {!reduced && (
            <motion.path
              d="M 326 42 L 392 42 L 392 77 L 326 77 Z"
              stroke="#00AEEF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="24 180"
              animate={{ strokeDashoffset: [204, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
            />
          )}

          {/* Animated cyan & orange traces directly following the marker-drawn glass triangle */}
          <path
            d="M 332 145 L 374 109 L 394 145 Z"
            stroke="rgba(0, 174, 239, 0.25)"
            strokeWidth="1.5"
          />
          {!reduced && (
            <motion.path
              d="M 332 145 L 374 109 L 394 145 Z"
              stroke="#F58220"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="22 118"
              animate={{ strokeDashoffset: [140, 0] }}
              transition={{ duration: 1.85, repeat: Infinity, ease: 'linear' }}
            />
          )}

          {/* Active AR trace along the lower hand-drawn schematic arrow lines below her hand */}
          {!reduced && (
            <motion.path
              d="M 338 202 L 378 170 L 408 222"
              stroke="#00AEEF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="16 96"
              animate={{ strokeDashoffset: [112, 0] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: 'linear', delay: 0.4 }}
            />
          )}

          {/* Link connecting the triangle vertex directly to clean open-glass micro-nodes on the right */}
          {!reduced && (
            <motion.path
              d="M 394 145 C 408 145, 410 112, 420 112"
              stroke="#00AEEF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="10 38"
              animate={{ strokeDashoffset: [48, 0] }}
              transition={{ duration: 1.3, repeat: Infinity, ease: 'linear' }}
            />
          )}

          {/* Compact floating workflow chips cleanly in open glass strip (zero hand obstruction) */}
          <motion.g
            animate={reduced ? undefined : { y: [0, -2, 0] }}
            transition={reduced ? undefined : { duration: 2.6, repeat: Infinity, ease: EASE_SMOOTH }}
          >
            <rect
              x="420"
              y="92"
              width="50"
              height="38"
              rx="9"
              fill="rgba(245, 130, 32, 0.92)"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1"
            />
            <text
              x="445"
              y="109"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9"
              fontWeight="800"
              fontFamily="Manrope, sans-serif"
            >
              n8n AI
            </text>
            <text
              x="445"
              y="121"
              textAnchor="middle"
              fill="rgba(255,255,255,0.92)"
              fontSize="7.5"
              fontWeight="600"
              fontFamily="Onest, sans-serif"
            >
              {lang === 'uk' ? 'Агент' : 'Агент'}
            </text>
          </motion.g>

          <motion.g
            animate={reduced ? undefined : { y: [0, 2, 0] }}
            transition={
              reduced ? undefined : { duration: 2.6, repeat: Infinity, ease: EASE_SMOOTH, delay: 0.6 }
            }
          >
            <rect
              x="420"
              y="142"
              width="50"
              height="34"
              rx="9"
              fill="rgba(11, 31, 51, 0.88)"
              stroke="rgba(0, 174, 239, 0.55)"
              strokeWidth="1"
            />
            <text
              x="445"
              y="157"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.5"
              fontWeight="800"
              fontFamily="Manrope, sans-serif"
            >
              CRM
            </text>
            <rect x="428" y="164" width="34" height="3.5" rx="1.75" fill="rgba(255,255,255,0.22)" />
            <motion.rect
              x="428"
              y="164"
              width="28"
              height="3.5"
              rx="1.75"
              fill="#00AEEF"
              style={{ transformOrigin: '428px 165.75px' }}
              animate={reduced ? undefined : { scaleX: [0.25, 1, 0.25] }}
              transition={reduced ? undefined : { duration: 2.2, repeat: Infinity, ease: EASE_SMOOTH }}
            />
          </motion.g>

          {/* Finger tap pulse locked directly on her pointing fingertip (384, 136) */}
          {!reduced && (
            <>
              <motion.circle
                cx="384"
                cy="136"
                r="8"
                stroke="#F58220"
                strokeWidth="1.9"
                animate={{ r: [4, 16], opacity: [0.9, 0] }}
                transition={{ duration: 1.65, repeat: Infinity, ease: 'easeOut' }}
              />
              <circle cx="384" cy="136" r="2.2" fill="#00AEEF" />
            </>
          )}

          {/* Synced live bars right over the chart on the man's tablet screen */}
          <g clipPath="url(#auto-tablet-clip)">
            {[
              { x: 207, y: 256, h: 8, d: 0 },
              { x: 214, y: 253, h: 11, d: 0.25 },
              { x: 221, y: 250, h: 14, d: 0.5 },
              { x: 228, y: 247, h: 16, d: 0.75 },
            ].map((bar) => (
              <motion.rect
                key={bar.x}
                x={bar.x}
                y={bar.y}
                width="4"
                height={bar.h}
                rx="1.2"
                fill="#00AEEF"
                transform="rotate(-8 218 258)"
                style={{ transformOrigin: `${bar.x + 2}px ${bar.y + bar.h}px` }}
                animate={reduced ? { opacity: 0.55 } : { scaleY: [0.4, 1, 0.5, 0.4], opacity: [0.45, 0.9, 0.6, 0.45] }}
                transition={
                  reduced ? undefined : { duration: 2.1, repeat: Infinity, ease: EASE_SMOOTH, delay: bar.d }
                }
              />
            ))}
          </g>
        </svg>
      );

    /* 3. DEV NIGHT WORKSPACE: Perspective-locked IDE line scan, AI ghost completion, terminal output & RGB keyboard */
    case 'ai-engineering':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 480 300"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <defs>
            <clipPath id="dev-left-clip">
              <polygon points="48,96 128,90 130,192 52,222" />
            </clipPath>
            <clipPath id="dev-right-code-clip">
              <polygon points="163,97 230,96 230,144 163,146" />
            </clipPath>
            <clipPath id="dev-term-clip">
              <polygon points="140,154 226,151 226,174 140,178" />
            </clipPath>
            <clipPath id="dev-kbd-clip">
              <polygon points="152,243 212,223 222,238 164,259" />
            </clipPath>
            <radialGradient id="dev-lamp-glow">
              <stop offset="0%" stopColor="rgba(245, 165, 65, 0.42)" />
              <stop offset="100%" stopColor="rgba(245, 165, 65, 0)" />
            </radialGradient>
            <linearGradient id="dev-kbd-wave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0)" />
              <stop offset="50%" stopColor="rgba(56, 189, 248, 0.48)" />
              <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
            </linearGradient>
          </defs>

          {/* Subtle warm desk lamp breathe matching actual bulb (40, 64) */}
          <motion.circle
            cx="40"
            cy="64"
            r="26"
            fill="url(#dev-lamp-glow)"
            animate={reduced ? { opacity: 0.3 } : { opacity: [0.22, 0.5, 0.22] }}
            transition={reduced ? undefined : { duration: 3.6, repeat: Infinity, ease: EASE_SMOOTH }}
          />

          {/* Left monitor: crisp IDE active-line highlight scanning the vertical code column */}
          {!reduced && (
            <g clipPath="url(#dev-left-clip)">
              <motion.rect
                x="68"
                width="54"
                height="4"
                rx="1.5"
                fill="rgba(56, 189, 248, 0.34)"
                transform="skewY(-7)"
                animate={{ y: [116, 146, 174, 128, 116] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: EASE_SMOOTH }}
              />
            </g>
          )}

          {/* Right monitor code editor: realistic slim AI autocomplete lines strictly inside editor box */}
          <g clipPath="url(#dev-right-code-clip)" transform="skewY(-1.5)">
            {[
              { x: 168, y: 109, w: 46, color: '#38BDF8', delay: 0 },
              { x: 174, y: 117, w: 38, color: '#F58220', delay: 0.35 },
              { x: 174, y: 125, w: 50, color: '#6BD6FF', delay: 0.7 },
              { x: 168, y: 133, w: 34, color: '#FFFFFF', delay: 1.05 },
            ].map((line) => (
              <motion.rect
                key={line.y}
                x={line.x}
                y={line.y}
                width={line.w}
                height="2.4"
                rx="1.2"
                fill={line.color}
                style={{ transformOrigin: `${line.x}px ${line.y + 1}px` }}
                animate={
                  reduced
                    ? { opacity: 0.55 }
                    : { scaleX: [0.08, 1, 0.95, 0.08], opacity: [0.25, 0.95, 0.85, 0.25] }
                }
                transition={
                  reduced
                    ? undefined
                    : { duration: 2.4, repeat: Infinity, ease: EASE_SMOOTH, delay: line.delay }
                }
              />
            ))}
          </g>

          {/* Right monitor integrated Terminal: blinking cursor + cyan eval status progress */}
          <g clipPath="url(#dev-term-clip)" transform="skewY(-2.5)">
            <motion.rect
              x="144"
              y="159"
              width="54"
              height="2.2"
              rx="1"
              fill="#38BDF8"
              style={{ transformOrigin: '144px 160px' }}
              animate={reduced ? { opacity: 0.6 } : { scaleX: [0.15, 1, 0.15], opacity: [0.4, 0.9, 0.4] }}
              transition={reduced ? undefined : { duration: 2.0, repeat: Infinity, ease: EASE_SMOOTH }}
            />
            {!reduced && (
              <motion.rect
                x="144"
                y="165"
                width="3"
                height="4.5"
                fill="#F58220"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
              />
            )}
          </g>

          {/* Mechanical keyboard RGB backlight wave directly across keys under his fingers */}
          {!reduced && (
            <g clipPath="url(#dev-kbd-clip)">
              <motion.rect
                x="146"
                y="218"
                width="24"
                height="44"
                fill="url(#dev-kbd-wave)"
                transform="rotate(-17 185 240)"
                animate={{ x: [148, 206, 148] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: EASE_SMOOTH }}
              />
            </g>
          )}
        </svg>
      );

    /* 4. EXECUTIVE LOUNGE: Scale-model vitrine holo scan under his hand + unobstructed dark-wall ROI HUD */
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
            <clipPath id="lead-model-clip">
              <polygon points="15,175 72,163 121,175 121,216 68,225 15,212" />
            </clipPath>
            <linearGradient id="lead-scan-beam" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0, 174, 239, 0)" />
              <stop offset="50%" stopColor="rgba(0, 174, 239, 0.36)" />
              <stop offset="100%" stopColor="rgba(0, 174, 239, 0)" />
            </linearGradient>
          </defs>

          {/* Subtle holographic elevation scan inside the architectural model vitrine (under his gesturing hand) */}
          {!reduced && (
            <g clipPath="url(#lead-model-clip)">
              <motion.rect
                x="10"
                y="160"
                width="20"
                height="68"
                fill="url(#lead-scan-beam)"
                animate={{ x: [12, 108, 12] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: EASE_SMOOTH }}
              />
              <motion.circle
                cx="66"
                cy="185"
                r="2.4"
                fill="#00AEEF"
                animate={{ opacity: [0.2, 0.95, 0.2] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: EASE_SMOOTH }}
              />
              <motion.circle
                cx="96"
                cy="191"
                r="2.4"
                fill="#F58220"
                animate={{ opacity: [0.2, 0.95, 0.2] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: EASE_SMOOTH, delay: 0.9 }}
              />
            </g>
          )}

          {/* Subtle notebook writing point shimmer where her pen writes */}
          {!reduced && (
            <motion.circle
              cx="244"
              cy="286"
              r="5"
              stroke="#00AEEF"
              strokeWidth="1.4"
              animate={{ r: [2, 8], opacity: [0.75, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
            />
          )}

          {/* Floating Architectural Glass Analytics HUD strictly inside the dark right-side wall (> 338px) */}
          <rect
            x="346"
            y="42"
            width="118"
            height="186"
            rx="14"
            fill="rgba(7, 36, 66, 0.78)"
            stroke="rgba(107, 214, 255, 0.45)"
            strokeWidth="1.4"
          />

          {/* Orbiting Zero-Data-Retention AI Ring */}
          <g transform="translate(405 84)">
            <motion.circle
              r="21"
              stroke="#38BDF8"
              strokeWidth="1.5"
              strokeDasharray="7 7"
              animate={reduced ? undefined : { rotate: 360 }}
              transition={reduced ? undefined : { duration: 14, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              r="14"
              stroke="#F58220"
              strokeWidth="1.4"
              strokeDasharray="5 5"
              animate={reduced ? undefined : { rotate: -360 }}
              transition={reduced ? undefined : { duration: 10, repeat: Infinity, ease: 'linear' }}
            />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9"
              fontWeight="800"
              fontFamily="Manrope, sans-serif"
            >
              ROI
            </text>
          </g>

          <text
            x="405"
            y="120"
            textAnchor="middle"
            fill="#9BE4FF"
            fontSize="7.5"
            fontWeight="700"
            fontFamily="Onest, sans-serif"
          >
            {lang === 'uk' ? 'Безпека та масштаб' : 'Защита и масштаб'}
          </text>

          {/* Animated Rising 30d / 60d / 90d Strategy Bars */}
          {[
            { x: 362, h: 32, label: '30d', color: '#6BD6FF', delay: 0 },
            { x: 394, h: 52, label: '60d', color: '#00AEEF', delay: 0.3 },
            { x: 426, h: 72, label: '90d', color: '#F58220', delay: 0.6 },
          ].map((bar) => (
            <g key={bar.label}>
              <motion.rect
                x={bar.x}
                y={198 - bar.h}
                width="22"
                height={bar.h}
                rx="5"
                fill={bar.color}
                style={{ transformOrigin: `${bar.x + 11}px 198px` }}
                animate={reduced ? undefined : { scaleY: [0.35, 1, 0.94, 0.35] }}
                transition={
                  reduced
                    ? undefined
                    : { duration: 3.4, repeat: Infinity, ease: EASE_SMOOTH, delay: bar.delay }
                }
              />
              <text
                x={bar.x + 11}
                y="214"
                textAnchor="middle"
                fill="#CFE8FA"
                fontSize="8"
                fontWeight="700"
                fontFamily="Manrope, sans-serif"
              >
                {bar.label}
              </text>
            </g>
          ))}

          {/* Dynamic ROI Curve Drawing Upward */}
          <motion.path
            d="M 366 168 C 390 162, 412 142, 442 114"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={false}
            animate={reduced ? { pathLength: 1 } : { pathLength: [0.1, 1, 1, 0.1] }}
            transition={reduced ? undefined : { duration: 3.4, repeat: Infinity, ease: EASE_SMOOTH }}
          />
        </svg>
      );
  }
}
