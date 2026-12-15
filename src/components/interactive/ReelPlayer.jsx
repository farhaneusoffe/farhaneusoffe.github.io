import { useEffect, useRef, useState } from 'react';

// The Yearbook reel inside a phone: one play, pause and replay button at the centre, no browser controls.
export default function ReelPlayer({ src, poster, label }) {
  const video = useRef(null);
  const hideTimer = useRef(0);
  const [state, setState] = useState('paused');
  const [showToggle, setShowToggle] = useState(false);

  useEffect(() => {
    const v = video.current;
    const sync = () => setState(v.ended ? 'ended' : !v.paused ? 'playing' : 'paused');
    ['play', 'pause', 'ended'].forEach((name) => v.addEventListener(name, sync));
    return () => {
      ['play', 'pause', 'ended'].forEach((name) => v.removeEventListener(name, sync));
      clearTimeout(hideTimer.current);
    };
  }, []);

  function toggle() {
    const v = video.current;
    if (v.ended) v.currentTime = 0;
    if (v.paused || v.ended) v.play(); else v.pause();
    // On touch there is no hover, so a tap shows the pause button for a moment.
    setShowToggle(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowToggle(false), 1600);
  }

  const className = ['screen large player', state === 'playing' && 'playing', state === 'ended' && 'ended', showToggle && 'show-toggle']
    .filter(Boolean).join(' ');
  const buttonLabel = state === 'playing' ? 'Pause the reel' : state === 'ended' ? 'Replay the reel' : 'Play the reel';

  return (
    <div className={className}>
      <video ref={video} preload="metadata" playsInline poster={poster} src={src} aria-label={label} onClick={toggle}></video>
      <button type="button" className="play-toggle" aria-label={buttonLabel} onClick={toggle}>
        <svg className="i-play" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.500z" />
        </svg>
        <svg className="i-pause" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
        <svg className="i-replay" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 5V2.2a.6.6 0 0 0-1-.45L6.300 5.550a.6.6 0 0 0 0 .9L11 10.250a.6.6 0 0 0 1-.45V7a6 6 0 1 1-5.800 7.550 1 1 0 0 0-1.940.5A8 8 0 1 0 12 5z" />
        </svg>
      </button>
    </div>
  );
}
