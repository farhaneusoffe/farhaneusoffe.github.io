// Toggles: a group of buttons that swap which [data-view] is shown inside the same [data-toggle-scope].
document.querySelectorAll('[data-toggle-scope]').forEach(function (scope) {
  var buttons = scope.querySelectorAll('.toggle button');
  var views = scope.querySelectorAll('[data-view]');
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var name = button.getAttribute('data-show');
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === button ? 'true' : 'false'); });
      views.forEach(function (view) {
        var on = view.getAttribute('data-view') === name;
        view.hidden = !on;
        var video = view.querySelector('video');
        if (video) { if (on && !reduced) { video.currentTime = 0; video.play().catch(function () {}); } else { video.pause(); } }
      });
    });
  });
});

// Short looping clips play only while on screen, and never when the visitor asked for less motion.
var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var clips = document.querySelectorAll('video[data-clip]');
if (reduced) {
  clips.forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); v.setAttribute('controls', ''); });
} else if ('IntersectionObserver' in window) {
  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var v = entry.target;
      if (entry.isIntersecting && !v.closest('[hidden]')) { v.play().catch(function () {}); } else { v.pause(); }
    });
  }, { threshold: 0.4 });
  clips.forEach(function (v) { watcher.observe(v); });
}

// Gallery viewer: a tile opens its image in a pop-up over a dark backdrop.
(function () {
  var dialog = document.querySelector('dialog.viewer');
  if (!dialog || !dialog.showModal) return;
  var links = Array.prototype.slice.call(document.querySelectorAll('.g-grid a'));
  var img = dialog.querySelector('img');
  var cap = dialog.querySelector('.viewer-cap');
  var at = 0;
  function show(i) {
    at = (i + links.length) % links.length;
    var thumb = links[at].querySelector('img');
    img.src = links[at].getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    cap.textContent = (thumb ? thumb.alt : '') + '  (' + (at + 1) + ' of ' + links.length + ')';
  }
  links.forEach(function (link, i) {
    link.addEventListener('click', function (event) { event.preventDefault(); show(i); dialog.showModal(); });
  });
  dialog.querySelector('.viewer-close').addEventListener('click', function () { dialog.close(); });
  dialog.querySelector('.prev').addEventListener('click', function () { show(at - 1); });
  dialog.querySelector('.next').addEventListener('click', function () { show(at + 1); });
  dialog.addEventListener('click', function (event) { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') show(at - 1);
    if (event.key === 'ArrowRight') show(at + 1);
  });
})();

// Play and pause for a video shown inside a phone: one button at the centre, no browser controls.
(function () {
  document.querySelectorAll('.player').forEach(function (player) {
    var video = player.querySelector('video');
    var button = player.querySelector('.play-toggle');
    if (!video || !button) return;
    var hideTimer;
    function sync() {
      var playing = !video.paused && !video.ended;
      player.classList.toggle('playing', playing);
      player.classList.toggle('ended', video.ended);
      button.setAttribute('aria-label', playing ? 'Pause the reel' : video.ended ? 'Replay the reel' : 'Play the reel');
    }
    function toggle() {
      if (video.ended) video.currentTime = 0;
      if (video.paused || video.ended) video.play(); else video.pause();
    }
    // On touch there is no hover, so a tap shows the pause button for a moment.
    function flash() {
      player.classList.add('show-toggle');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(function () { player.classList.remove('show-toggle'); }, 1600);
    }
    button.addEventListener('click', function () { toggle(); flash(); });
    video.addEventListener('click', function () { toggle(); flash(); });
    ['play', 'pause', 'ended'].forEach(function (name) { video.addEventListener(name, sync); });
    sync();
  });
})();

// Animated Momoji: any block marked data-player swaps in live animations once it is near the screen.
// The player and the animation data load only then. If anything fails, a still picture (where there is one) stays.
(function () {
  var wraps = document.querySelectorAll('[data-player]');
  if (!wraps.length || !('IntersectionObserver' in window)) return;
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var base = 'assets/momoji/lottie/';
  var loaded = {};

  // Each script is fetched once, however many blocks ask for it.
  function load(src) {
    if (!loaded[src]) {
      loaded[src] = new Promise(function (resolve, reject) {
        var tag = document.createElement('script');
        tag.src = src; tag.async = true;
        tag.onload = resolve; tag.onerror = reject;
        document.head.appendChild(tag);
      });
    }
    return loaded[src];
  }

  function playOnce(cell) {
    if (!cell.anim || cell.busy) return;
    cell.busy = true;
    cell.anim.goToAndPlay(0, true);
  }

  function build(grid, cells) {
    var names = grid.getAttribute('data-momoji').split(',');
    return Promise.all(names.map(function (name) { return load(base + name + '.js'); })).then(function () {
      names.forEach(function (name) {
        var box = document.createElement('div');
        grid.appendChild(box);
        var cell = { box: box, busy: false };
        cell.anim = window.lottie.loadAnimation({
          container: box, renderer: 'svg', loop: false, autoplay: false,
          // Each block gets its own copy, since the player changes the data it is given.
          animationData: JSON.parse(JSON.stringify(window.MOMOJI[name])),
          rendererSettings: { preserveAspectRatio: 'xMidYMid meet' }
        });
        // Rest on the first frame. Two Momoji start off screen, so they rest a little way in.
        var restAt = { 'duck': 0.2, 'magic-wand': 0.2 }[name] || 0;
        cell.rest = function () { cell.busy = false; cell.anim.goToAndStop(Math.round(cell.anim.totalFrames * restAt), true); };
        cell.anim.addEventListener('DOMLoaded', cell.rest);
        cell.anim.addEventListener('complete', cell.rest);
        box.addEventListener('pointerenter', function () { playOnce(cell); });
        box.addEventListener('click', function () { playOnce(cell); });
        cells.push(cell);
      });
      var still = grid.parentNode.querySelector(':scope > img');
      if (still) still.hidden = true;
      grid.hidden = false;
    });
  }

  Array.prototype.forEach.call(wraps, function (wrap) {
    var cells = [];
    var visible = false;
    var started = false;
    // While the block is on screen, play one at random every so often so the page feels alive.
    function tick() {
      if (!visible || calm || !cells.length) return;
      var idle = cells.filter(function (c) { return !c.busy; });
      if (idle.length) playOnce(idle[Math.floor(Math.random() * idle.length)]);
    }
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible && !started) {
        started = true;
        load(wrap.getAttribute('data-player')).then(function () {
          return Promise.all(Array.prototype.map.call(wrap.querySelectorAll('.momoji-grid'), function (g) { return build(g, cells); }));
        }).then(function () {
          setInterval(tick, Number(wrap.getAttribute('data-every')) || 600);
        }).catch(function () { /* keep the still pictures */ });
      }
    }, { rootMargin: '300px' }).observe(wrap);
  });
})();

// "You" cursor: a Figma-style arrow and name tag that replaces the mouse pointer on desktop.
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var keepNative = '.g-grid a, input, textarea, select, [contenteditable]';
  var cur = document.createElement('div');
  cur.className = 'you-cursor';
  cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20"><path d="M2 2 L18 8.9 L10.8 11 L7.9 18.4 Z" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><span>You</span>';
  document.body.appendChild(cur);
  var root = document.documentElement;
  root.classList.add('has-you-cursor');
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    cur.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
    var native = e.target.closest && e.target.closest(keepNative);
    cur.classList.toggle('is-on', !native);
    root.classList.toggle('native-cursor', !!native);
  }, { passive: true });
  document.addEventListener('pointerdown', function () { cur.classList.add('is-down'); });
  document.addEventListener('pointerup', function () { cur.classList.remove('is-down'); });
  document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) cur.classList.remove('is-on'); });
  window.addEventListener('blur', function () { cur.classList.remove('is-on'); });
})();
