/* Chapter: Ink Page */
WA.add({
  id: 'speed-lines', world: 'ink', type: 'Backgrounds', name: 'Speed lines', wide: true, full: true,
  about: 'Focus lines that jitter in three held frames around your headline.',
  vars: [['--ink', 'Ink', '#111111'], ['--paper', 'Paper', '#ffffff'], ['--hit', 'Accent', '#e3122b']],
  font: 'Dela Gothic One',
  html: `<div class="wa-speed"><h2>No way!</h2></div>`,
  css: `.wa-speed {
  --ink: #111111;
  --paper: #ffffff;
  --hit: #e3122b;
  position: relative; isolation: isolate; display: grid; place-items: center;
  width: 100%; min-height: 320px; overflow: hidden; background: var(--paper);
}
.wa-speed::before {
  content: ""; position: absolute; z-index: -1; left: 50%; top: 50%;
  width: 200vmax; height: 200vmax; margin: -100vmax;
  background:
    repeating-conic-gradient(var(--ink) 0 .5deg, transparent .8deg 3.1deg, var(--ink) 3.2deg 3.9deg, transparent 4.3deg 7deg),
    repeating-conic-gradient(from 2deg, var(--ink) 0 1.3deg, transparent 1.7deg 11deg);
  -webkit-mask: radial-gradient(closest-side, transparent 9%, #000 19%);
  mask: radial-gradient(closest-side, transparent 9%, #000 19%);
  animation: wa-speed-jitter .3s steps(1) infinite;
}
.wa-speed h2 {
  margin: 0; font: 400 clamp(40px, 11vw, 82px)/1 "Dela Gothic One", Impact, sans-serif; color: var(--hit);
  -webkit-text-stroke: .16em var(--paper); paint-order: stroke fill;
  transform: rotate(-7deg);
}
@keyframes wa-speed-jitter {
  0%, 100% { transform: rotate(0); }
  33% { transform: rotate(4.7deg) scale(1.05); }
  66% { transform: rotate(-3.3deg) scale(.97); }
}
@media (prefers-reduced-motion: reduce) { .wa-speed::before { animation: none; } }`
});

WA.add({
  id: 'impact-button', world: 'ink', type: 'Buttons', name: 'Impact button',
  about: 'A sound-effect burst (ドン, “boom”) explodes on every press.',
  vars: [['--hit', 'Button', '#e3122b'], ['--burst', 'Burst', '#ffe03a'], ['--ink', 'Ink', '#111111']],
  font: 'Dela Gothic One',
  html: `<button class="wa-impact" type="button" data-sfx="ドン">Punch it</button>`,
  css: `.wa-impact {
  --hit: #e3122b;
  --burst: #ffe03a;
  --ink: #111111;
  position: relative; min-height: 64px; padding: 0 32px;
  font: 400 21px/1 "Dela Gothic One", Impact, sans-serif; color: #fff;
  background: var(--hit); border: 4px solid var(--ink); box-shadow: 7px 7px 0 var(--ink);
  cursor: pointer; transition: transform .08s, box-shadow .08s;
}
.wa-impact:hover { transform: translate(-2px, -2px); box-shadow: 9px 9px 0 var(--ink); }
.wa-impact:active { transform: translate(7px, 7px); box-shadow: 0 0 0 var(--ink); }
.wa-impact:focus-visible { outline: 4px solid var(--ink); outline-offset: 5px; }
.wa-impact-sfx {
  position: absolute; left: 50%; top: 50%; display: grid; place-items: center;
  width: 170px; height: 150px; margin: -125px 0 0 -30px; pointer-events: none;
  font-size: 40px; color: var(--ink); background: var(--burst);
  clip-path: polygon(50% 0, 59% 22%, 78% 6%, 76% 29%, 100% 28%, 83% 46%, 100% 62%, 78% 64%, 84% 90%, 62% 74%, 50% 100%, 41% 75%, 18% 92%, 24% 66%, 0 66%, 17% 49%, 2% 30%, 25% 31%, 22% 8%, 41% 23%);
}`,
  js: `document.querySelectorAll('.wa-impact').forEach((button) => {
  button.addEventListener('click', () => {
    const sfx = document.createElement('span');
    sfx.className = 'wa-impact-sfx';
    sfx.setAttribute('aria-hidden', 'true');
    sfx.textContent = button.dataset.sfx;
    button.append(sfx);
    const tilt = Math.random() * 30 - 15;
    sfx.animate([
      { transform: \`scale(.2) rotate(\${tilt - 20}deg)\` },
      { transform: \`scale(1.15) rotate(\${tilt}deg)\`, offset: 0.2 },
      { transform: \`scale(1) rotate(\${tilt}deg)\`, offset: 0.75, opacity: 1 },
      { transform: \`scale(1.1) rotate(\${tilt}deg)\`, opacity: 0 },
    ], { duration: 720, easing: 'ease-out' }).finished.then(() => sfx.remove());
  });
});`,
  demo: `setTimeout(()=>document.querySelector('.wa-impact').click(),500)`
});

WA.add({
  id: 'speech-bubble', world: 'ink', type: 'Text effects', name: 'Speech bubbles',
  about: 'Talk, shout and think bubbles for tooltips, chats and quotes.',
  vars: [['--ink', 'Ink', '#111111'], ['--paper', 'Paper', '#ffffff'], ['--shout', 'Shout', '#ffe03a']],
  html: `<div class="wa-bubbles">
  <p class="wa-bubble">Did you hear that?</p>
  <p class="wa-bubble wa-bubble-shout"><span>Behind you!</span></p>
</div>`,
  css: `.wa-bubbles {
  --ink: #111111;
  --paper: #ffffff;
  --shout: #ffe03a;
  display: grid; gap: 26px; width: 260px; max-width: 100%; font-weight: 700; color: var(--ink);
}
.wa-bubble { position: relative; justify-self: start; margin: 0; padding: 16px 26px; background: var(--paper); border: 3px solid var(--ink); border-radius: 50% / 60%; }
.wa-bubble::before, .wa-bubble::after { content: ""; position: absolute; left: 38px; bottom: -20px; width: 26px; height: 24px; background: var(--ink); clip-path: polygon(0 0, 100% 0, 10% 100%); }
.wa-bubble::after { left: 42px; bottom: -11px; width: 18px; height: 17px; background: var(--paper); }
.wa-bubble-shout { justify-self: end; padding: 0; border: 0; border-radius: 0; background: var(--ink); font-size: 21px; font-weight: 900; }
.wa-bubble-shout, .wa-bubble-shout span {
  clip-path: polygon(6% 22%, 16% 24%, 18% 4%, 31% 18%, 42% 0, 53% 17%, 68% 2%, 72% 20%, 90% 8%, 88% 30%, 100% 36%, 91% 54%, 100% 76%, 85% 76%, 82% 98%, 66% 82%, 54% 100%, 42% 83%, 26% 97%, 22% 78%, 4% 88%, 9% 62%, 0 46%, 10% 40%);
}
.wa-bubble-shout span { display: block; margin: 4px 5px; padding: 30px 34px; background: var(--shout); }
.wa-bubble-shout::before, .wa-bubble-shout::after { content: none; }
.wa-bubble-shout { animation: wa-bubble-shake .36s steps(1) infinite; }
@keyframes wa-bubble-shake { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(-1deg) scale(1.03); } }
@media (prefers-reduced-motion: reduce) { .wa-bubble-shout { animation: none; } }`
});

WA.add({
  id: 'panel-grid', world: 'ink', type: 'Cards', name: 'Manga panel grid', wide: true,
  about: 'Slanted comic panels. The one you point at pushes the others aside.',
  vars: [['--ink', 'Ink', '#111111'], ['--paper', 'Paper', '#ffffff'], ['--hit', 'Accent', '#e3122b']],
  html: `<div class="wa-panels">
  <a href="#" class="wa-panel wa-panel-lines"><span>The chase</span></a>
  <a href="#" class="wa-panel wa-panel-dots"><span>The storm</span></a>
  <a href="#" class="wa-panel wa-panel-moon"><span>The duel</span></a>
</div>`,
  css: `.wa-panels {
  --ink: #111111;
  --paper: #ffffff;
  --hit: #e3122b;
  display: flex; box-sizing: border-box; width: min(600px, 100%); height: 250px; padding: 8px 32px; gap: 10px;
}
.wa-panel {
  position: relative; flex: 1; min-width: 0; overflow: hidden;
  border: 4px solid var(--ink); background-color: var(--paper);
  transform: skewX(-9deg); transition: flex .35s cubic-bezier(.2, 1.2, .4, 1);
}
.wa-panel:hover, .wa-panel:focus-visible { flex: 2.1; outline: none; }
.wa-panel span {
  position: absolute; left: 0; bottom: 0; padding: 7px 14px; font-weight: 900; font-size: 15px;
  white-space: nowrap; color: var(--paper); background: var(--ink); transition: background .2s;
}
.wa-panel:hover span, .wa-panel:focus-visible span { background: var(--hit); }
.wa-panel-lines { background-image: repeating-conic-gradient(from 0deg at 72% 34%, var(--ink) 0 1.4deg, transparent 1.9deg 6deg, var(--ink) 6.2deg 7deg, transparent 7.4deg 13deg); }
.wa-panel-dots {
  background-image: linear-gradient(105deg, transparent 47%, var(--paper) 47% 53%, transparent 53%), radial-gradient(circle, var(--ink) 34%, transparent 37%), linear-gradient(var(--paper), var(--ink));
  background-size: auto, 11px 11px, auto;
}
.wa-panel-moon { background-image: linear-gradient(168deg, transparent 66%, var(--ink) 66.5%), radial-gradient(circle at 50% 40%, var(--paper) 46px, transparent 47px), repeating-linear-gradient(0deg, var(--hit) 0 5px, var(--ink) 5px 7px); }
@media (prefers-reduced-motion: reduce) { .wa-panel { transition: none; } }`,
  demo: `document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()})`
});
