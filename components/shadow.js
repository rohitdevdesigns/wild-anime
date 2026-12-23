/* Chapter: Shadow Gate. Each entry is one copy-paste component.
   Any variable listed in `vars` must be declared once in `css` as `--name: value;` */
{
const blade = 'M60 60C62 38 78 20 104 18C90 28 80 44 82 62C78 54 70 54 60 60Z';
const ring = (n, cls, s) => `  <g class="${cls}">\n` + Array.from({length: n}, (_, i) =>
  `    <path transform="rotate(${360 / n * i} 60 60) translate(${60 - 60 * s} ${60 - 60 * s}) scale(${s})" d="${blade}"/>`).join('\n') + '\n  </g>';

WA.add({
  id: 'system-window', world: 'shadow', type: 'Panels', name: 'System window', wide: true,
  about: 'A game-system message that snaps open from a single line of light.',
  vars: [['--glow', 'Glow', '#4cc3ff'], ['--panel', 'Panel', '#071a3d']],
  html: `<section class="wa-system" role="dialog" aria-labelledby="wa-system-title">
  <h2 id="wa-system-title"><span aria-hidden="true">!</span>Notice</h2>
  <p>A hidden trial has opened.<br>Do you want to <b>enter the gate</b>?</p>
  <div class="wa-system-actions">
    <button type="button" data-close>Accept</button>
    <button type="button" data-close>Decline</button>
  </div>
</section>`,
  css: `.wa-system {
  --glow: #4cc3ff;
  --panel: #071a3d;
  position: relative;
  box-sizing: border-box;
  width: min(440px, 100%);
  padding: 26px 28px 24px;
  color: #eaf7ff;
  text-align: center;
  background:
    linear-gradient(115deg, transparent 0 58%, color-mix(in srgb, var(--glow) 14%, transparent) 58% 74%, transparent 74%),
    var(--panel);
  border: 2px solid var(--glow);
  box-shadow: 0 0 0 5px color-mix(in srgb, var(--panel) 70%, transparent),
    0 0 0 6px color-mix(in srgb, var(--glow) 45%, transparent),
    0 0 46px color-mix(in srgb, var(--glow) 42%, transparent);
  animation: wa-system-open .5s cubic-bezier(.2, .9, .3, 1);
}
.wa-system::before, .wa-system::after {
  content: "";
  position: absolute;
  left: -14px; right: -14px;
  height: 7px;
  background: linear-gradient(90deg, var(--glow) 0 34px, transparent 34px calc(100% - 34px), var(--glow) calc(100% - 34px));
}
.wa-system::before { top: -10px; }
.wa-system::after { bottom: -10px; }
.wa-system h2 {
  display: inline-flex; align-items: center; gap: 12px;
  margin: 0 0 16px; padding: 6px 20px 6px 8px;
  font-size: 20px; line-height: 1.2;
  border: 1px solid var(--glow);
  text-shadow: 0 0 12px var(--glow);
}
.wa-system h2 span {
  display: grid; place-items: center;
  width: 28px; height: 28px;
  color: var(--panel); background: var(--glow);
  text-shadow: none;
}
.wa-system p { margin: 0 0 22px; font-size: 17px; line-height: 1.55; }
.wa-system b { color: var(--glow); }
.wa-system-actions { display: flex; justify-content: center; gap: 12px; }
.wa-system button {
  min-height: 44px; padding: 0 24px;
  font: inherit; font-weight: 700; color: #eaf7ff;
  background: transparent; border: 1px solid var(--glow);
  cursor: pointer; transition: background .15s, color .15s;
}
.wa-system button:hover, .wa-system button:focus-visible { color: var(--panel); background: var(--glow); outline: none; }
.wa-system.is-closing { animation: wa-system-close .28s ease-in both; }
@keyframes wa-system-open {
  0% { clip-path: inset(49.4% 50%); background-color: var(--glow); }
  45% { clip-path: inset(49.4% -60px); background-color: var(--glow); }
  100% { clip-path: inset(-60px); }
}
@keyframes wa-system-close {
  0% { clip-path: inset(-60px); }
  60% { clip-path: inset(49.4% -60px); background-color: var(--glow); }
  100% { clip-path: inset(49.4% 50%); background-color: var(--glow); visibility: hidden; }
}
@media (prefers-reduced-motion: reduce) { .wa-system, .wa-system.is-closing { animation-duration: .01s; } }`,
  js: `document.querySelectorAll('.wa-system').forEach((box) => {
  box.querySelectorAll('[data-close]').forEach((button) => {
    button.addEventListener('click', () => box.classList.add('is-closing'));
  });
});`,
  demo: `document.addEventListener('click',e=>{if(e.target.closest('[data-close]'))setTimeout(()=>document.querySelector('.wa-system').classList.remove('is-closing'),1100)})`
});

WA.add({
  id: 'aura-button', world: 'shadow', type: 'Buttons', name: 'Aura button',
  about: 'Hand-cut flames flicker in held frames, the way anime is drawn on twos.',
  vars: [['--aura', 'Aura', '#5a3bff'], ['--core', 'Core', '#7fe3ff'], ['--body', 'Button', '#0a0a1f']],
  html: `<button class="wa-aura" type="button"><span>Arise</span></button>`,
  css: `.wa-aura {
  --aura: #5a3bff;
  --core: #7fe3ff;
  --body: #0a0a1f;
  position: relative; isolation: isolate;
  min-width: 190px; min-height: 62px; padding: 0;
  font: inherit; font-size: 22px; font-weight: 900; color: #fff;
  background: none; border: 0; cursor: pointer;
}
.wa-aura span {
  display: grid; place-items: center;
  min-height: 62px; padding: 0 34px;
  background: var(--body);
  clip-path: polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%);
  transition: color .15s;
}
.wa-aura::before, .wa-aura::after {
  content: ""; position: absolute; z-index: -1;
  inset: -34px -16px -7px; background: var(--aura);
  animation: wa-aura-burn .48s steps(1) infinite;
}
.wa-aura::after { inset: -17px -7px -4px; background: var(--core); animation-delay: -.16s; }
.wa-aura:hover::before { inset: -58px -26px -10px; }
.wa-aura:hover::after { inset: -32px -12px -6px; }
.wa-aura:hover span { color: var(--core); }
.wa-aura:active { transform: translateY(2px); }
.wa-aura:focus-visible { outline: 3px solid var(--core); outline-offset: 10px; }
@keyframes wa-aura-burn {
  0%, 100% { clip-path: polygon(3% 100%, 0 52%, 5% 60%, 7% 22%, 13% 46%, 19% 8%, 25% 40%, 33% 18%, 38% 44%, 47% 0, 54% 40%, 61% 14%, 67% 42%, 76% 5%, 81% 44%, 89% 20%, 92% 56%, 100% 38%, 97% 100%); }
  33% { clip-path: polygon(3% 100%, 1% 36%, 6% 56%, 11% 12%, 16% 44%, 23% 24%, 28% 42%, 36% 2%, 43% 42%, 51% 20%, 57% 44%, 66% 0, 71% 40%, 79% 22%, 85% 46%, 92% 8%, 94% 54%, 99% 50%, 97% 100%); }
  66% { clip-path: polygon(3% 100%, 0 60%, 4% 50%, 9% 30%, 14% 48%, 21% 0, 29% 44%, 35% 26%, 41% 40%, 49% 10%, 55% 46%, 63% 24%, 69% 44%, 73% 14%, 82% 42%, 87% 4%, 93% 50%, 100% 28%, 97% 100%); }
}
@media (prefers-reduced-motion: reduce) { .wa-aura::before, .wa-aura::after { animation: none; clip-path: polygon(3% 100%, 0 52%, 7% 22%, 13% 46%, 19% 8%, 25% 40%, 33% 18%, 38% 44%, 47% 0, 54% 40%, 61% 14%, 67% 42%, 76% 5%, 81% 44%, 89% 20%, 92% 56%, 97% 100%); } }`
});

WA.add({
  id: 'gate-loader', world: 'shadow', type: 'Loaders', name: 'Gate loader',
  about: 'A dungeon rift that keeps turning while your page loads.',
  vars: [['--outer', 'Outer', '#2b2bd6'], ['--mid', 'Middle', '#3f9bff'], ['--inner', 'Inner', '#d8fbff']],
  html: `<svg class="wa-gate" viewBox="0 0 120 120" role="img" aria-label="Loading">
${ring(9, 'wa-gate-outer', 1)}
${ring(7, 'wa-gate-mid', .74)}
${ring(5, 'wa-gate-inner', .46)}
</svg>`,
  css: `.wa-gate {
  --outer: #2b2bd6;
  --mid: #3f9bff;
  --inner: #d8fbff;
  width: 190px; max-width: 100%; height: auto; overflow: visible;
}
.wa-gate g { transform-origin: 60px 60px; animation: wa-gate-turn 5s linear infinite; }
.wa-gate-outer { fill: var(--outer); }
.wa-gate .wa-gate-mid { fill: var(--mid); animation-duration: 2.8s; }
.wa-gate .wa-gate-inner { fill: var(--inner); animation-duration: 1.5s; }
@keyframes wa-gate-turn { to { transform: rotate(-360deg); } }
@media (prefers-reduced-motion: reduce) { .wa-gate g { animation-duration: 30s !important; } }`
});

WA.add({
  id: 'status-sheet', world: 'shadow', type: 'Panels', name: 'Status sheet', wide: true,
  about: 'Spend points on stats. The bars and the counter update as you click.',
  vars: [['--glow', 'Glow', '#5ea8ff'], ['--panel', 'Panel', '#0b1130']],
  html: `<section class="wa-status" data-points="5" aria-label="Status">
  <header><strong>Night Hunter</strong><span>Level 42</span></header>
  <ul>
    <li data-value="68"><span>Strength</span><i></i><b></b><button type="button" aria-label="Raise strength">+</button></li>
    <li data-value="81"><span>Agility</span><i></i><b></b><button type="button" aria-label="Raise agility">+</button></li>
    <li data-value="47"><span>Senses</span><i></i><b></b><button type="button" aria-label="Raise senses">+</button></li>
  </ul>
  <footer>Points left <output></output></footer>
</section>`,
  css: `.wa-status {
  --glow: #5ea8ff;
  --panel: #0b1130;
  box-sizing: border-box; width: min(460px, 100%); padding: 20px 24px;
  color: #eef4ff; background: var(--panel);
  border: 2px solid var(--glow);
  clip-path: polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 26px 100%, 0 calc(100% - 26px));
}
.wa-status header { display: flex; justify-content: space-between; align-items: baseline; padding-right: 14px; font-size: 22px; }
.wa-status header span { font-size: 16px; color: var(--glow); }
.wa-status ul { margin: 14px 0; padding: 0; list-style: none; }
.wa-status li { display: grid; grid-template-columns: 76px 1fr 32px 40px; align-items: center; gap: 12px; padding: 5px 0; }
.wa-status i { height: 12px; background: color-mix(in srgb, var(--glow) 22%, transparent); transform: skewX(-24deg); overflow: hidden; }
.wa-status i::before {
  content: ""; display: block; width: var(--fill, 0%); height: 100%;
  background: linear-gradient(#fff 0 25%, var(--glow) 25%);
  transition: width .5s cubic-bezier(.2, 1.4, .4, 1);
}
.wa-status b { text-align: right; font-variant-numeric: tabular-nums; }
.wa-status button {
  width: 40px; height: 40px; font: 700 20px/1 inherit; font-size: 20px; color: var(--glow);
  background: none; border: 1px solid var(--glow); cursor: pointer;
}
.wa-status button:hover:not(:disabled), .wa-status button:focus-visible { color: var(--panel); background: var(--glow); outline: none; }
.wa-status button:disabled { opacity: .3; cursor: not-allowed; }
.wa-status footer { padding-left: 14px; text-align: right; }
.wa-status output { font-size: 24px; font-weight: 900; color: var(--glow); }
@media (prefers-reduced-motion: reduce) { .wa-status i::before { transition: none; } }`,
  js: `document.querySelectorAll('.wa-status').forEach((sheet) => {
  let points = Number(sheet.dataset.points);
  const rows = [...sheet.querySelectorAll('li')];
  const draw = () => {
    sheet.querySelector('output').textContent = points;
    rows.forEach((row) => {
      const value = Number(row.dataset.value);
      row.querySelector('b').textContent = value;
      row.style.setProperty('--fill', Math.min(value, 100) + '%');
      row.querySelector('button').disabled = points === 0 || value >= 100;
    });
  };
  rows.forEach((row) => row.querySelector('button').addEventListener('click', () => {
    row.dataset.value = Number(row.dataset.value) + 1;
    points -= 1;
    draw();
  }));
  draw();
});`
});

WA.add({
  id: 'level-up', world: 'shadow', type: 'Text effects', name: 'Level-up title', wide: true,
  about: 'Slams in, flashes, then settles. Click the title to play it again.',
  vars: [['--glow', 'Glow', '#38a6ff'], ['--text', 'Text', '#ffffff']],
  font: 'Dela Gothic One',
  html: `<h2 class="wa-levelup" data-replay><span>Level up!</span></h2>`,
  css: `.wa-levelup {
  --glow: #38a6ff;
  --text: #ffffff;
  position: relative; isolation: isolate;
  margin: 0; padding: .35em .7em;
  font-family: "Dela Gothic One", Impact, sans-serif;
  font-size: clamp(38px, 11vw, 78px); font-weight: 400; line-height: 1;
  white-space: nowrap; cursor: pointer;
}
.wa-levelup span {
  display: block; color: var(--text);
  -webkit-text-stroke: .14em var(--glow); paint-order: stroke fill;
  transform: rotate(-4deg) skewX(-8deg);
  animation: wa-levelup-slam .5s cubic-bezier(.2, 1.6, .4, 1) both;
}
.wa-levelup::before, .wa-levelup::after {
  content: ""; position: absolute; z-index: -1; left: -6%; right: -6%; top: 50%;
  height: 34%; background: var(--glow);
  clip-path: polygon(0 60%, 30% 22%, 62% 40%, 100% 0, 72% 58%, 40% 62%, 12% 100%);
  animation: wa-levelup-streak .6s .12s cubic-bezier(.1, .9, .3, 1) both;
}
.wa-levelup::after { top: 18%; height: 22%; background: var(--text); animation-delay: .2s; transform-origin: right; }
@keyframes wa-levelup-slam {
  0% { transform: rotate(-4deg) skewX(-8deg) scale(3.4); opacity: 0; }
  45% { transform: rotate(-4deg) skewX(-8deg) scale(.92); opacity: 1; filter: brightness(3); }
  100% { filter: none; }
}
@keyframes wa-levelup-streak { from { transform: scaleX(0); } }
@media (prefers-reduced-motion: reduce) { .wa-levelup *, .wa-levelup::before, .wa-levelup::after { animation: none; } }`,
  js: `document.querySelectorAll('.wa-levelup[data-replay]').forEach((title) => {
  title.addEventListener('click', () => {
    title.getAnimations({ subtree: true }).forEach((a) => { a.cancel(); a.play(); });
  });
});`
});

WA.add({
  id: 'rank-card', world: 'shadow', type: 'Cards', name: 'Rank card',
  about: 'A licence card that tilts under the pointer and catches the light.',
  vars: [['--rank', 'Rank colour', '#8b5cff'], ['--light', 'Light', '#8ff0ff'], ['--ink', 'Card', '#0d0b22']],
  font: 'Dela Gothic One',
  html: `<article class="wa-rank">
  <div class="wa-rank-face">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path class="a" d="M60 4 108 32V88L60 116 12 88V32Z"/>
      <path class="b" d="M60 16 98 38V82L60 104Z"/>
      <path class="c" d="M88 22 58 66 52 60ZM50 58 62 70 56 74 50 80 44 88 34 92 30 88 34 78 42 72 48 66Z"/>
      <path class="c" d="M32 22 62 66 68 60ZM70 58 58 70 64 74 70 80 76 88 86 92 90 88 86 78 78 72 72 66Z"/>
    </svg>
    <strong>S</strong>
    <p>Rank<br><b>Shadow class</b></p>
  </div>
</article>`,
  css: `.wa-rank {
  --rank: #8b5cff;
  --light: #8ff0ff;
  --ink: #0d0b22;
  width: 190px; perspective: 700px; color: #fff;
}
.wa-rank-face {
  position: relative; overflow: hidden; box-sizing: border-box;
  height: 256px; padding: 14px;
  background: linear-gradient(155deg, var(--rank) 0 46%, var(--ink) 46.4%);
  border: 3px solid var(--light);
  transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform .18s ease-out;
}
.wa-rank-face::after {
  content: ""; position: absolute; inset: -40%; pointer-events: none;
  background: linear-gradient(115deg, transparent 44%, #fff8 44% 48%, transparent 48% 50%, #fff5 50% 57%, transparent 57%);
  transform: translateX(var(--shine, -34%)); transition: transform .18s ease-out;
}
.wa-rank svg { position: absolute; left: 32px; top: 34px; width: 120px; }
.wa-rank .a { fill: var(--ink); stroke: var(--light); stroke-width: 3; }
.wa-rank .b { fill: var(--rank); opacity: .45; }
.wa-rank .c { fill: var(--light); stroke: var(--ink); stroke-width: 2; }
.wa-rank strong {
  position: absolute; right: 12px; bottom: 2px;
  font: 400 76px/1 "Dela Gothic One", Impact, sans-serif; color: var(--light);
}
.wa-rank p { position: absolute; left: 14px; bottom: 14px; margin: 0; font-size: 13px; line-height: 1.35; }
.wa-rank b { font-size: 15px; }
@media (prefers-reduced-motion: reduce) { .wa-rank-face { transform: none; } }`,
  js: `document.querySelectorAll('.wa-rank').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.setProperty('--ry', x * 34 + 'deg');
    card.style.setProperty('--rx', y * -26 + 'deg');
    card.style.setProperty('--shine', x * 70 + '%');
  });
  card.addEventListener('pointerleave', () => {
    ['--rx', '--ry', '--shine'].forEach((name) => card.style.removeProperty(name));
  });
});`
});

WA.add({
  id: 'quest-list', world: 'shadow', type: 'Forms', name: 'Daily quest list', wide: true,
  about: 'A checklist that fills its bar as you tick, then stamps itself cleared.',
  vars: [['--glow', 'Glow', '#4cc3ff'], ['--panel', 'Panel', '#071a3d'], ['--clear', 'Cleared', '#ffd84a']],
  html: `<section class="wa-quest" aria-labelledby="wa-quest-title">
  <header><h2 id="wa-quest-title">Daily quest</h2><span class="wa-quest-count" role="status"></span></header>
  <div class="wa-quest-bar" aria-hidden="true"><i></i></div>
  <label><input type="checkbox" checked><span>Sketch for twenty minutes</span></label>
  <label><input type="checkbox"><span>Fix one small thing</span></label>
  <label><input type="checkbox"><span>Share your progress</span></label>
  <strong class="wa-quest-stamp" aria-hidden="true">Cleared</strong>
</section>`,
  css: `.wa-quest {
  --glow: #4cc3ff;
  --panel: #071a3d;
  --clear: #ffd84a;
  position: relative; box-sizing: border-box; width: min(460px, 100%); padding: 22px 24px 16px;
  color: #eaf7ff; border: 2px solid var(--glow);
  background:
    linear-gradient(45deg, transparent 17px, var(--glow) 17px 20px, transparent 20px) 0 100% / 30px 30px no-repeat border-box,
    linear-gradient(225deg, transparent 17px, var(--glow) 17px 20px, transparent 20px) 100% 0 / 30px 30px no-repeat border-box,
    var(--panel);
  clip-path: polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 26px 100%, 0 calc(100% - 26px));
}
.wa-quest header { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding-right: 14px; }
.wa-quest h2 { margin: 0; font-size: 22px; line-height: 1.2; }
.wa-quest-count { font-weight: 700; color: var(--glow); font-variant-numeric: tabular-nums; }
.wa-quest-bar { height: 10px; margin: 14px 0 8px; background: color-mix(in srgb, var(--glow) 22%, transparent); }
.wa-quest-bar i { display: block; height: 100%; background: var(--glow); transform: scaleX(var(--done, 0)); transform-origin: left; transition: transform .35s cubic-bezier(.2, .9, .3, 1); }
.wa-quest label { display: flex; align-items: center; gap: 14px; min-height: 48px; font-size: 17px; cursor: pointer; }
.wa-quest input {
  appearance: none; flex: none; display: grid; place-items: center; width: 24px; height: 24px; margin: 0;
  border: 2px solid var(--glow); cursor: pointer;
}
.wa-quest input::before { content: ""; width: 14px; height: 14px; background: var(--glow); clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); transform: scale(0) rotate(-90deg); transition: transform .25s cubic-bezier(.2, 1.8, .4, 1); }
.wa-quest input:checked::before { transform: scale(1.15); }
.wa-quest input:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
.wa-quest input:checked + span { opacity: .72; text-decoration: line-through; text-decoration-color: var(--glow); }
.wa-quest-stamp {
  position: absolute; right: 26px; bottom: 26px; padding: 6px 16px; font-size: 24px; font-weight: 900; line-height: 1.2;
  color: var(--clear); background: var(--panel); border: 4px solid var(--clear); transform: rotate(-11deg); visibility: hidden; pointer-events: none;
}
.wa-quest.is-clear .wa-quest-stamp { visibility: visible; animation: wa-quest-stamp .3s cubic-bezier(.3, 0, .2, 1); }
@keyframes wa-quest-stamp { from { transform: rotate(8deg) scale(3); opacity: 0; } 70% { transform: rotate(-11deg) scale(.9); opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .wa-quest *, .wa-quest *::before { animation: none !important; transition: none !important; } }`,
  js: `document.querySelectorAll('.wa-quest').forEach((quest) => {
  const boxes = [...quest.querySelectorAll('input')];
  const update = () => {
    const done = boxes.filter((box) => box.checked).length;
    quest.style.setProperty('--done', done / boxes.length);
    quest.querySelector('.wa-quest-count').textContent = done + ' of ' + boxes.length + ' done';
    quest.classList.toggle('is-clear', done === boxes.length);
  };
  quest.addEventListener('change', update);
  update();
});`
});

WA.add({
  id: 'aura-switch', world: 'shadow', type: 'Forms', name: 'Aura switch',
  about: 'On and off toggles. The gem spins across and its track catches fire.',
  vars: [['--glow', 'Aura', '#7a5cff'], ['--hot', 'Core', '#c9f1ff'], ['--off', 'Off', '#2a3566']],
  html: `<div class="wa-switches">
  <label class="wa-switch"><span>Night mode</span><input type="checkbox" role="switch" checked></label>
  <label class="wa-switch"><span>Sound effects</span><input type="checkbox" role="switch"></label>
</div>`,
  css: `.wa-switches {
  --glow: #7a5cff;
  --hot: #c9f1ff;
  --off: #2a3566;
  display: grid; gap: 18px; width: 260px; max-width: 100%;
}
.wa-switch { display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 48px; font-size: 18px; font-weight: 700; color: #fff; cursor: pointer; }
.wa-switch input {
  appearance: none; position: relative; flex: none; width: 82px; height: 36px; margin: 0;
  background: var(--off); cursor: pointer; transition: background .2s;
  clip-path: polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%);
}
.wa-switch input::before {
  content: ""; position: absolute; inset: 0; opacity: 0;
  background: var(--hot);
  clip-path: polygon(0 100%, 0 60%, 14% 74%, 22% 36%, 34% 66%, 46% 22%, 56% 60%, 70% 10%, 78% 48%, 92% 0, 100% 30%, 100% 100%);
}
.wa-switch input::after {
  content: ""; position: absolute; left: 14px; top: 7px; width: 22px; height: 22px;
  background: linear-gradient(135deg, #fff 50%, #b9c4ee 50%); transform: rotate(45deg) scale(.8);
  transition: left .3s cubic-bezier(.2, 1.5, .4, 1), transform .3s;
}
.wa-switch input:checked { background: var(--glow); }
.wa-switch input:checked::before { opacity: .55; animation: wa-switch-burn .36s steps(1) infinite; }
.wa-switch input:checked::after { left: 46px; transform: rotate(225deg) scale(.8); }
.wa-switch:focus-within:has(:focus-visible) { outline: 3px solid #fff; outline-offset: 5px; }
@keyframes wa-switch-burn {
  33% { clip-path: polygon(0 100%, 0 74%, 12% 48%, 24% 70%, 36% 30%, 44% 62%, 58% 26%, 68% 56%, 80% 14%, 90% 44%, 100% 6%, 100% 100%); }
  66% { clip-path: polygon(0 100%, 0 50%, 16% 80%, 26% 44%, 32% 72%, 48% 34%, 60% 68%, 72% 24%, 84% 58%, 94% 12%, 100% 40%, 100% 100%); }
}
@media (prefers-reduced-motion: reduce) { .wa-switch input, .wa-switch input::before, .wa-switch input::after { animation: none !important; transition: none; } }`
});
}
