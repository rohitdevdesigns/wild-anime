/* Chapter: Skybound */
WA.add({
  id: 'health-bar', world: 'sky', type: 'Game HUD', name: 'Health bar', wide: true,
  about: 'Changes from green to yellow to red, with a trailing hit marker.',
  vars: [['--full', 'Healthy', '#5fd63a'], ['--warn', 'Hurt', '#ffc81f'], ['--low', 'Critical', '#ff3b3b']],
  html: `<div class="wa-hp" data-hp="100" role="meter" aria-label="Health" aria-valuemin="0" aria-valuemax="100">
  <strong>Player One</strong>
  <div class="wa-hp-track"><i class="wa-hp-ghost"></i><i class="wa-hp-fill"></i></div>
  <span class="wa-hp-text"></span>
</div>
<div class="wa-hp-controls">
  <button type="button" data-hit="-18">Take a hit</button>
  <button type="button" data-hit="30">Heal</button>
</div>`,
  css: `.wa-hp {
  --full: #5fd63a;
  --warn: #ffc81f;
  --low: #ff3b3b;
  --now: var(--full);
  box-sizing: border-box; position: relative;
  display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 14px;
  width: min(520px, 100%); padding: 14px 34px 28px 18px;
  color: #17304f; background: #fffffff0;
  clip-path: polygon(0 0, 100% 0, calc(100% - 30px) 100%, 0 100%);
}
.wa-hp[data-state="warn"] { --now: var(--warn); }
.wa-hp[data-state="low"] { --now: var(--low); }
.wa-hp-track {
  position: relative; height: 24px; background: #22364f;
  clip-path: polygon(0 0, 100% 0, calc(100% - 9px) 55%, 48% 55%, calc(48% - 9px) 100%, 0 100%);
}
.wa-hp-track i { position: absolute; inset: 0; transform-origin: left; transform: scaleX(var(--hp, 1)); }
.wa-hp-ghost { background: #fff; transition: transform .7s .35s ease-out; }
.wa-hp-fill { background: linear-gradient(#ffffff90 0 22%, transparent 22%), var(--now); transition: transform .18s ease-out, background-color .3s; }
.wa-hp-text { position: absolute; right: 44px; bottom: 7px; font-weight: 700; font-size: 15px; font-variant-numeric: tabular-nums; }
.wa-hp.is-hit { animation: wa-hp-shake .24s steps(4); }
.wa-hp-controls { display: flex; gap: 10px; margin-top: 16px; }
.wa-hp-controls button {
  min-height: 44px; padding: 0 18px; font: inherit; font-weight: 700;
  color: #17304f; background: #fff; border: 0; cursor: pointer;
}
.wa-hp-controls button:hover { background: #17304f; color: #fff; }
.wa-hp-controls button:focus-visible { outline: 3px solid #17304f; outline-offset: 3px; }
@keyframes wa-hp-shake { 25% { translate: -8px 3px; } 50% { translate: 7px -3px; } 75% { translate: -4px 2px; } }
@media (prefers-reduced-motion: reduce) { .wa-hp, .wa-hp i { animation: none !important; transition: none; } }`,
  js: `document.querySelectorAll('.wa-hp').forEach((bar) => {
  let hp = Number(bar.dataset.hp);
  const set = (next) => {
    if (next < hp) {
      bar.classList.remove('is-hit');
      void bar.offsetWidth; // restart the shake
      bar.classList.add('is-hit');
    }
    hp = Math.max(0, Math.min(100, next));
    bar.dataset.state = hp > 50 ? 'full' : hp > 20 ? 'warn' : 'low';
    bar.style.setProperty('--hp', hp / 100);
    bar.setAttribute('aria-valuenow', hp);
    bar.querySelector('.wa-hp-text').textContent = hp + ' / 100';
  };
  bar.nextElementSibling?.querySelectorAll('[data-hit]').forEach((button) => {
    button.addEventListener('click', () => set(hp + Number(button.dataset.hit)));
  });
  set(hp);
});`,
  demo: `setTimeout(()=>document.querySelector('[data-hit]').click(),700)`
});

WA.add({
  id: 'orb-menu', world: 'sky', type: 'Navigation', name: 'Orb menu',
  about: 'Round menu buttons drop in one after another from the top orb.',
  vars: [['--active', 'Active', '#ff9d1c'], ['--orb', 'Orb', '#ffffff'], ['--icon', 'Icon', '#4b5d75']],
  html: `<nav class="wa-orbs" aria-label="Menu">
  <button type="button" class="wa-orbs-main" aria-expanded="true" aria-label="Toggle menu">
    <svg viewBox="0 0 24 24"><path d="M12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9Z"/></svg>
  </button>
  <ul>
    <li><a href="#"><svg viewBox="0 0 24 24"><path d="M12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM3 21c0-5 4-7 9-7s9 2 9 7Z"/></svg>Profile</a></li>
    <li><a href="#"><svg viewBox="0 0 24 24"><path d="M21 2 19 8 10 17 7 14 16 5ZM5 13 11 19 9 21 7 19 4 22 2 20 5 17 3 15Z"/></svg>Gear</a></li>
    <li><a href="#"><svg viewBox="0 0 24 24"><path d="M3 4H21V16H12L7 21V16H3Z"/></svg>Messages</a></li>
  </ul>
</nav>`,
  css: `.wa-orbs {
  --active: #ff9d1c;
  --orb: #ffffff;
  --icon: #4b5d75;
  width: 168px; min-height: 270px;
}
.wa-orbs ul { margin: 0; padding: 0; list-style: none; }
.wa-orbs svg { width: 24px; height: 24px; fill: currentColor; }
.wa-orbs-main, .wa-orbs a svg {
  box-sizing: border-box; width: 56px; height: 56px; padding: 13px;
  color: var(--icon); background: var(--orb);
  border: 3px solid var(--icon); border-radius: 50%;
}
.wa-orbs-main { display: block; cursor: pointer; color: #fff; background: var(--active); border-color: #fff; outline: 3px solid var(--active); }
.wa-orbs-main svg { display: block; transition: transform .4s cubic-bezier(.2, 1.6, .4, 1); }
.wa-orbs-main[aria-expanded="true"] svg { transform: rotate(135deg); }
.wa-orbs li { margin-top: 14px; transition: transform .38s cubic-bezier(.2, 1.5, .4, 1), opacity .2s, visibility .2s; }
.wa-orbs li:nth-child(2) { transition-delay: .06s; }
.wa-orbs li:nth-child(3) { transition-delay: .12s; }
.wa-orbs-main[aria-expanded="false"] + ul li { transform: translateY(-70px) scale(.4); opacity: 0; visibility: hidden; }
.wa-orbs a { display: flex; align-items: center; gap: 12px; font-weight: 700; color: #fff; text-decoration: none; }
.wa-orbs a:hover svg, .wa-orbs a:focus-visible svg { color: #fff; background: var(--active); border-color: #fff; outline: 3px solid var(--active); }
.wa-orbs a:focus-visible { outline: none; }
@media (prefers-reduced-motion: reduce) { .wa-orbs li, .wa-orbs svg { transition: none !important; } }`,
  js: `document.querySelectorAll('.wa-orbs-main').forEach((button) => {
  button.addEventListener('click', () => {
    button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') !== 'true');
  });
});`,
  demo: `document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()})`
});

WA.add({
  id: 'shatter-button', world: 'sky', type: 'Buttons', name: 'Shatter button',
  about: 'Click it and it bursts into glass polygons, then rebuilds itself.',
  vars: [['--glass', 'Glass', '#19c2f0'], ['--edge', 'Edge', '#e9fcff'], ['--text', 'Text', '#06304a']],
  html: `<button class="wa-shatter" type="button">Defeat</button>`,
  css: `.wa-shatter {
  --glass: #19c2f0;
  --edge: #e9fcff;
  --text: #06304a;
  position: relative; min-width: 180px; min-height: 60px; padding: 0 32px;
  font: inherit; font-size: 20px; font-weight: 900; color: var(--text);
  background: linear-gradient(120deg, var(--edge) 0 22%, transparent 22% 28%, var(--edge) 28% 32%, transparent 32%), var(--glass);
  border: 2px solid var(--edge); cursor: pointer;
}
.wa-shatter:hover { filter: brightness(1.1); }
.wa-shatter:focus-visible { outline: 3px solid var(--edge); outline-offset: 5px; }
.wa-shatter.is-broken { color: transparent; background: none; border-color: transparent; }
.wa-shatter i {
  position: absolute; pointer-events: none;
  background: linear-gradient(130deg, var(--edge) 40%, var(--glass) 40%);
}`,
  js: `document.querySelectorAll('.wa-shatter').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.classList.contains('is-broken')) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { width, height } = button.getBoundingClientRect();
    button.classList.add('is-broken');
    const shards = Array.from({ length: 34 }, () => {
      const shard = document.createElement('i');
      const size = 12 + Math.random() * 34;
      const x = Math.random() * width;
      const y = Math.random() * height;
      const point = () => Math.random() * 100 + '%';
      Object.assign(shard.style, {
        left: x - size / 2 + 'px', top: y - size / 2 + 'px',
        width: size + 'px', height: size + 'px',
        clipPath: \`polygon(\${point()} 0, 100% \${point()}, \${point()} 100%)\`,
      });
      button.append(shard);
      const dx = (x - width / 2) * 1.5, dy = (y - height / 2) * 3 - 50 * Math.random();
      return shard.animate([
        { transform: 'none', opacity: 1 },
        { transform: \`translate(\${dx}px, \${dy}px) rotate(\${Math.random() * 540 - 270}deg) scale(.1)\`, opacity: 0 },
      ], { duration: 650 + Math.random() * 500, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'forwards' })
        .finished.then(() => shard.remove());
    });
    Promise.all(shards).then(() => button.classList.remove('is-broken'));
  });
});`
});

WA.add({
  id: 'sword-slash', world: 'sky', type: 'Text effects', name: 'Sword-slash title', wide: true,
  about: 'One clean cut splits the heading. Hover or focus to swing again.',
  vars: [['--text', 'Text', '#ffffff'], ['--blade', 'Blade', '#ff9d1c']],
  font: 'Dela Gothic One',
  html: `<h2 class="wa-slash" tabindex="0" aria-label="Swift strike">
  <span aria-hidden="true">Swift strike</span>
  <span aria-hidden="true">Swift strike</span>
  <i></i>
</h2>`,
  css: `.wa-slash {
  --text: #ffffff;
  --blade: #ff9d1c;
  position: relative; display: grid; margin: 0;
  font-family: "Dela Gothic One", Impact, sans-serif;
  font-size: clamp(34px, 10vw, 70px); font-weight: 400; line-height: 1.5; white-space: nowrap;
  color: var(--text); cursor: default; outline: none;
}
.wa-slash span { grid-area: 1 / 1; padding: 0 .1em; animation: 1.7s cubic-bezier(.2, .9, .3, 1) both; }
.wa-slash span:nth-child(1) { clip-path: polygon(-9% -20%, 109% -20%, 109% 34%, -9% 66%); --x: .14em; --y: -.08em; }
.wa-slash span:nth-child(2) { clip-path: polygon(-9% 66%, 109% 34%, 109% 120%, -9% 120%); --x: -.14em; --y: .08em; }
.wa-slash i {
  position: absolute; inset: 0 -9%; background: var(--blade);
  clip-path: polygon(0 66%, 60% 45%, 100% 34%, 60% 52%);
  transform: scaleX(0); animation: 1.7s both;
}
.wa-slash span { animation-name: wa-slash-split; }
.wa-slash i { animation-name: wa-slash-cut; }
.wa-slash:hover span, .wa-slash:focus span { animation-name: wa-slash-split-again; }
.wa-slash:hover i, .wa-slash:focus i { animation-name: wa-slash-cut-again; }
@keyframes wa-slash-split { 0%, 14% { translate: 0; } 26%, 62% { translate: var(--x) var(--y); } 100% { translate: 0; } }
@keyframes wa-slash-split-again { 0%, 14% { translate: 0; } 26%, 62% { translate: var(--x) var(--y); } 100% { translate: 0; } }
@keyframes wa-slash-cut { 0% { transform: scaleX(0); transform-origin: left; } 14% { transform: none; transform-origin: left; } 15% { transform: none; transform-origin: right; } 45%, 100% { transform: scaleX(0); transform-origin: right; } }
@keyframes wa-slash-cut-again { 0% { transform: scaleX(0); transform-origin: left; } 14% { transform: none; transform-origin: left; } 15% { transform: none; transform-origin: right; } 45%, 100% { transform: scaleX(0); transform-origin: right; } }
@media (prefers-reduced-motion: reduce) { .wa-slash * { animation: none !important; } }`
});

WA.add({
  id: 'dive-tunnel', world: 'sky', type: 'Backgrounds', name: 'Full-dive tunnel', wide: true, full: true,
  about: 'Rushing streaks of colour for a hero section or a page change.',
  vars: [['--c1', 'Streak 1', '#1aa7ff'], ['--c2', 'Streak 2', '#ff9d1c'], ['--c3', 'Streak 3', '#ff4f86'], ['--paper', 'Background', '#ffffff']],
  html: `<div class="wa-dive">
  <canvas aria-hidden="true"></canvas>
  <p>Enter the world</p>
</div>`,
  css: `.wa-dive {
  --c1: #1aa7ff;
  --c2: #ff9d1c;
  --c3: #ff4f86;
  --paper: #ffffff;
  position: relative; display: grid; place-items: center;
  width: 100%; min-height: 320px; overflow: hidden; background: var(--paper);
}
.wa-dive canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.wa-dive p {
  position: relative; margin: 0; padding: 12px 26px;
  font-size: 24px; font-weight: 900; color: #10294a; background: var(--paper);
  transform: skewX(-10deg);
}`,
  js: `document.querySelectorAll('.wa-dive').forEach((box) => {
  const canvas = box.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const style = getComputedStyle(box);
  const colors = ['--c1', '--c2', '--c3'].map((name) => style.getPropertyValue(name).trim());
  const streaks = Array.from({ length: 150 }, (_, i) => ({
    angle: Math.random() * Math.PI * 2,
    depth: Math.random(),
    speed: 0.004 + Math.random() * 0.012,
    width: 0.006 + Math.random() * 0.02,
    color: colors[i % colors.length],
  }));
  const resize = () => {
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = box.clientWidth * dpr;
    canvas.height = box.clientHeight * dpr;
    draw();
  };
  const draw = () => {
    const { width: w, height: h } = canvas;
    const reach = Math.hypot(w, h) / 2;
    ctx.clearRect(0, 0, w, h);
    for (const s of streaks) {
      const near = s.depth ** 3 * reach + reach * 0.09;
      const far = near + (s.depth ** 2) * reach * 0.7 + 4;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.moveTo(w / 2 + Math.cos(s.angle) * near, h / 2 + Math.sin(s.angle) * near);
      ctx.lineTo(w / 2 + Math.cos(s.angle - s.width) * far, h / 2 + Math.sin(s.angle - s.width) * far);
      ctx.lineTo(w / 2 + Math.cos(s.angle + s.width) * far, h / 2 + Math.sin(s.angle + s.width) * far);
      ctx.fill();
    }
  };
  const tick = () => {
    for (const s of streaks) s.depth = (s.depth + s.speed) % 1;
    draw();
    requestAnimationFrame(tick);
  };
  new ResizeObserver(resize).observe(box);
  if (!still) tick();
});`
});

WA.add({
  id: 'item-toast', world: 'sky', type: 'Panels', name: 'Item toast',
  about: 'A reward pop-up that slides in when something is unlocked.',
  vars: [['--accent', 'Accent', '#ff8a1f'], ['--card', 'Card', '#ffffff']],
  html: `<button class="wa-toast-trigger" type="button">Open chest</button>
<div class="wa-toast" role="status">
  <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3 42 16 24 45 6 16Z"/><path d="M24 3 32 16 24 45 16 16Z"/></svg>
  <p>Item obtained<br><b>Skystone crystal</b></p>
</div>`,
  css: `.wa-toast {
  --accent: #ff8a1f;
  --card: #ffffff;
  box-sizing: border-box; display: flex; align-items: center; gap: 14px;
  width: 270px; max-width: 100%; margin-top: 18px; padding: 12px 24px 12px 12px;
  color: #1b2d45; background: var(--card);
  border-bottom: 5px solid var(--accent);
  clip-path: polygon(0 0, 100% 0, calc(100% - 18px) 100%, 0 100%);
  transform: translateX(40px); opacity: 0; visibility: hidden;
  transition: transform .4s cubic-bezier(.2, 1.5, .4, 1), opacity .2s, visibility .4s;
}
.wa-toast.is-open { transform: none; opacity: 1; visibility: visible; }
.wa-toast svg { flex: none; width: 50px; fill: var(--accent); }
.wa-toast path + path { fill: #fff; opacity: .55; }
.wa-toast p { margin: 0; font-size: 15px; line-height: 1.4; }
.wa-toast b { font-size: 17px; }
.wa-toast-trigger {
  min-height: 48px; padding: 0 22px; font: inherit; font-weight: 900;
  color: #1b2d45; background: #fff; border: 0; cursor: pointer;
}
.wa-toast-trigger:hover { background: #1b2d45; color: #fff; }
.wa-toast-trigger:focus-visible { outline: 3px solid #1b2d45; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .wa-toast { transition: none; } }`,
  js: `document.querySelectorAll('.wa-toast-trigger').forEach((button) => {
  const toast = button.nextElementSibling;
  let timer;
  button.addEventListener('click', () => {
    toast.classList.add('is-open');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('is-open'), 3200);
  });
});`,
  demo: `document.querySelector('.wa-toast-trigger').click()`
});
