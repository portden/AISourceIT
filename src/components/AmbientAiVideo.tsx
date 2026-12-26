import { useEffect, useState } from 'react';

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function shouldSkipBackgroundVideo(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return true;
  }
  const nav = navigator as Navigator & { connection?: NetworkInformationLike };
  if (nav.connection?.saveData) return true;
  const eff = nav.connection?.effectiveType;
  if (eff === 'slow-2g' || eff === '2g') return true;
  return false;
}

export function AmbientAiVideo() {
  const [shouldMountVideo, setShouldMountVideo] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (shouldSkipBackgroundVideo()) return;

    let cancelled = false;
    let idleHandle: number | undefined;
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;

    const scheduleMount = () => {
      if (cancelled) return;
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof win.requestIdleCallback === 'function') {
        idleHandle = win.requestIdleCallback(
          () => {
            if (!cancelled) setShouldMountVideo(true);
          },
          { timeout: 2000 }
        );
      } else {
        timeoutHandle = setTimeout(() => {
          if (!cancelled) setShouldMountVideo(true);
        }, 650);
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
      const win = window as Window & {
        cancelIdleCallback?: (id: number) => void;
      };
      if (idleHandle !== undefined && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== undefined) {
        clearTimeout(timeoutHandle);
      }
    };
  }, []);

  useEffect(() => {
    if (!shouldMountVideo) return;
    const handleVisibility = () => {
      const video = document.getElementById('ambient-ai-bg-video') as HTMLVideoElement | null;
      if (!video) return;
      if (document.hidden) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [shouldMountVideo]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white"
    >
      {shouldMountVideo && (
        <video
          id="ambient-ai-bg-video"
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          poster="/video/ai-bg-poster.webp"
          onCanPlay={() => setIsReady(true)}
          onPlaying={() => setIsReady(true)}
          className={`h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${
            isReady ? 'opacity-95' : 'opacity-0'
          }`}
        >
          <source src="/video/ai-bg.webm" type="video/webm" />
          <source src="/video/ai-bg.mp4" type="video/mp4" />
        </video>
      )}
      {/* Pure crisp white optical stabilizer — ZERO pink/orange tint */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-white/15" />
    </div>
  );
}
