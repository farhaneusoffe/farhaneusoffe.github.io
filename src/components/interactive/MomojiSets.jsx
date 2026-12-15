import { useEffect, useRef, useState } from 'react';

// The three Momoji sets. Each starts as a still picture; once the block is near the screen, the
// animation player and data load and live Momoji replace the picture. If anything fails, the picture stays.
const LOTTIE = 'https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js';
const DATA = 'assets/momoji/lottie/';
const EVERY_MS = 600;

const SETS = [
  {
    still: 'assets/momoji/sets/set-1.png',
    alt: 'The first set of twelve Momoji, including star eyes, a camera, a microphone and a bear',
    names: ['star-eyes', 'cool', 'blushing', 'i-love-you', 'party', 'fearful', 'yummy', 'wink', 'camera', 'microphone', 'dog', 'bomb'],
    title: 'Set 1',
    unlock: 'Unlocks at 5 contacts',
  },
  {
    still: 'assets/momoji/sets/set-2.png',
    alt: 'The second set of twelve Momoji, including a crying face, a spaceship, a magic wand and a robot',
    names: ['kiss', 'sleeping', 'crying', 'smirk', 'tears-of-joy', 'pretty', 'rollingeyes', 'headbandage', 'poop', 'ufo', 'magic-wand', 'robot'],
    title: 'Set 2',
    unlock: 'Unlocks at 15 contacts',
  },
  {
    still: 'assets/momoji/sets/set-3.png',
    alt: 'The third set of twelve Momoji, including a purple devil, an ice cream, a ghost and a rubber duck',
    names: ['devil', 'please', 'confused', 'thinking', 'anger', 'sneezy', 'thumb-up', 'mindblown', 'rainbow-poop', 'ice-cream', 'ghost', 'duck'],
    title: 'Set 3',
    unlock: 'Unlocks at 30 contacts',
  },
];

// Two Momoji start off screen, so they rest a little way into their animation.
const REST_AT = { duck: 0.2, 'magic-wand': 0.2 };

// Each script is fetched once, however many blocks ask for it.
const scripts = {};
function loadScript(src) {
  if (!scripts[src]) {
    scripts[src] = new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      tag.src = src;
      tag.async = true;
      tag.onload = resolve;
      tag.onerror = reject;
      document.head.appendChild(tag);
    });
  }
  return scripts[src];
}

function buildGrid(grid, names, cells) {
  return Promise.all(names.map((name) => loadScript(DATA + name + '.js'))).then(() => {
    names.forEach((name) => {
      const box = document.createElement('div');
      grid.appendChild(box);
      const cell = { busy: false };
      cell.anim = window.lottie.loadAnimation({
        container: box,
        renderer: 'svg',
        loop: false,
        autoplay: false,
        // Each block gets its own copy, since the player changes the data it is given.
        animationData: JSON.parse(JSON.stringify(window.MOMOJI[name])),
        rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
      });
      cell.rest = () => {
        cell.busy = false;
        cell.anim.goToAndStop(Math.round(cell.anim.totalFrames * (REST_AT[name] || 0)), true);
      };
      cell.anim.addEventListener('DOMLoaded', cell.rest);
      cell.anim.addEventListener('complete', cell.rest);
      box.addEventListener('pointerenter', () => playOnce(cell));
      box.addEventListener('click', () => playOnce(cell));
      cells.push(cell);
    });
  });
}

function playOnce(cell) {
  if (!cell.anim || cell.busy) return;
  cell.busy = true;
  cell.anim.goToAndPlay(0, true);
}

export default function MomojiSets() {
  const wrap = useRef(null);
  const grids = useRef([]);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cells = [];
    let visible = false;
    let started = false;
    let timer = 0;

    // While the block is on screen, play one at random every so often so the page feels alive.
    const tick = () => {
      if (!visible || calm || !cells.length) return;
      const idle = cells.filter((c) => !c.busy);
      if (idle.length) playOnce(idle[Math.floor(Math.random() * idle.length)]);
    };

    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (!visible || started) return;
      started = true;
      loadScript(LOTTIE)
        .then(() => Promise.all(SETS.map((set, i) => buildGrid(grids.current[i], set.names, cells))))
        .then(() => {
          setLive(true);
          timer = setInterval(tick, EVERY_MS);
        })
        .catch(() => { /* keep the still pictures */ });
    }, { rootMargin: '300px' });
    observer.observe(wrap.current);

    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="momoji-sets" style={{ marginTop: '24px' }} ref={wrap}>
      {SETS.map((set, i) => (
        <figure key={set.title}>
          <img src={set.still} width="1029" height="612" alt={set.alt} loading="lazy" hidden={live} />
          <div className="momoji-grid" aria-hidden="true" hidden={!live} ref={(el) => { grids.current[i] = el; }}></div>
          <figcaption><b>{set.title}</b>{set.unlock}</figcaption>
        </figure>
      ))}
    </div>
  );
}
