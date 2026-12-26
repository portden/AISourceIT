import { useEffect, useRef, useState } from 'react';

interface NetworkInformation {
  saveData?: boolean;
  effectiveType?: string;
}

/**
 * SEO- and Core-Web-Vitals-safe ambient AI background video.
 * - Renders zero <video> bytes in SSR or initial paint so LCP/FCP/CLS stay untouched.
 * - Defers network fetch until window load + browser idle time.
 * - Skips playback for prefers-reduced-motion, Save-Data, or 2G connections.
 * - Automatically pauses when the browser tab is hidden to conserve battery/CPU.
 */
export function AmbientAiVideo() {
  const [shouldMountVideo, setShouldMountVideo] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReduced) return;

    const conn = (navigator as Navigator & { connection?: NetworkInformation })
      .connection;
    if (
      conn?.saveData ||
      conn?.effectiveType === 'slow-2g' ||
      conn?.effectiveType === '2g'
    ) {
      return;
    }

    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const scheduleMount = () => {
      if (cancelled) return;
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(
          () => {
            if (!cancelled) setShouldMountVideo(true);
          },
          { timeout: 2200 }
        );
      } else {
        timeoutId = setTimeout(() => {
          if (!cancelled) setShouldMountVideo(true);
        }, 700);
      }
    };

    if (document.readyState === 'complete') {
      scheduleMount();
    } else {
      window.addEventListener('load', scheduleMount, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', scheduleMount);
      if (idleId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  useEffect(() => {
    if (!shouldMountVideo) return;
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = () => {
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Ignore autoplay restriction errors silently on low-power devices
        });
      }
    };

    tryPlay();

    const handleVisibility = () => {
      if (document.hidden) {
        video.pause();
      } else {
        tryPlay();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [shouldMountVideo]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FCFDFF]"
    >
      {shouldMountVideo && (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          poster="/video/ai-bg-poster.webp"
          onCanPlay={() => setIsVisible(true)}
          onPlaying={() => setIsVisible(true)}
          className={`h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${
            isVisible ? 'opacity-90' : 'opacity-0'
          }`}
        >
          <source src="/video/ai-bg.webm" type="video/webm" />
          <source src="/video/ai-bg.mp4" type="video/mp4" />
        </video>
      )}
      {/* Soft luminous veil keeps body typography ultra-crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-white/25 to-white/30" />
    </div>
  );
}
