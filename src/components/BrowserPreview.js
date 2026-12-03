import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Browser-framed muted video that only plays while on screen.
 * Changing `videoKey` swaps in a new clip and keeps playing if the frame is visible.
 * Without `onEnded` the clip loops.
 */
const BrowserPreview = ({ url, sources, poster, label, videoKey, onEnded, footer }) => {
  const videoRef = useRef(null);
  const frameRef = useRef(null);
  const visibleRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(prefersReducedMotion);

  const tryPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    const p = video.play();
    if (p && p.catch) p.catch(() => setPlaying(false));
  };

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !userPaused) tryPlay();
        else if (videoRef.current) videoRef.current.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(frame);
    return () => io.disconnect();
  }, [userPaused]);

  // A new clip was swapped in: keep the show going if we were already playing.
  useEffect(() => {
    if (visibleRef.current && !userPaused) tryPlay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoKey]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      tryPlay();
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <div ref={frameRef} className="relative overflow-hidden rounded-feature border border-slate700 bg-ink shadow-subtle">
      <div className="flex items-center gap-2 border-b border-slate700 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-pink" />
        <span className="h-2.5 w-2.5 rounded-full bg-sunshine" />
        <span className="h-2.5 w-2.5 rounded-full bg-mint-pop" />
        <span className="ml-3 truncate rounded-full bg-charcoal px-3 py-1 text-caption text-fog">{url}</span>
      </div>
      <div className="group/video relative aspect-[16/10] bg-charcoal">
        <video
          key={videoKey}
          ref={videoRef}
          className="h-full w-full object-cover"
          poster={poster}
          muted
          loop={!onEnded}
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={onEnded}
          aria-label={label}
        >
          {sources.map((s) => (
            <source key={s.src} src={s.src} type={s.type} />
          ))}
        </video>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause preview' : 'Play preview'}
          className={`absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-paper/90 text-ink backdrop-blur transition-all duration-300 ease-spring hover:scale-110 ${
            playing ? 'opacity-0 focus-visible:opacity-100 group-hover/video:opacity-100' : 'opacity-100'
          }`}
        >
          <Icon name={playing ? 'pause' : 'play'} size={18} />
        </button>
        {!playing && (
          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-caption font-medium text-paper">
            Preview
          </span>
        )}
      </div>
      {footer}
    </div>
  );
};

export default BrowserPreview;
