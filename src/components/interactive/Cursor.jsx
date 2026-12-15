import { useEffect, useRef } from 'react';

// Figma-style arrow that replaces the mouse pointer on desktop. Touch screens keep their own behaviour.
const KEEP_NATIVE = '.g-grid a, input, textarea, select, [contenteditable]';

export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const cur = ref.current;
    const root = document.documentElement;
    root.classList.add('has-you-cursor');
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      cur.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      const native = e.target.closest && e.target.closest(KEEP_NATIVE);
      cur.classList.toggle('is-on', !native);
      root.classList.toggle('native-cursor', !!native);
    };
    const down = () => cur.classList.add('is-down');
    const up = () => cur.classList.remove('is-down');
    const out = (e) => { if (!e.relatedTarget) cur.classList.remove('is-on'); };
    const blur = () => cur.classList.remove('is-on');
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerdown', down);
    document.addEventListener('pointerup', up);
    document.addEventListener('mouseout', out);
    window.addEventListener('blur', blur);
    return () => {
      root.classList.remove('has-you-cursor', 'native-cursor');
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerdown', down);
      document.removeEventListener('pointerup', up);
      document.removeEventListener('mouseout', out);
      window.removeEventListener('blur', blur);
    };
  }, []);

  return (
    <div className="you-cursor" aria-hidden="true" ref={ref}>
      <svg width="20" height="20" viewBox="0 0 20 20">
        <path d="M2 2 L18 8.9 L10.8 11 L7.9 18.4 Z" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
