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

WA.add({
  id: 'chapter-tabs', world: 'ink', type: 'Navigation', name: 'Chapter tabs', wide: true,
  about: 'Tabs cut like magazine dividers. Each page wipes in on a slant.',
  vars: [['--ink', 'Ink', '#111111'], ['--paper', 'Paper', '#ffffff'], ['--hit', 'Accent', '#e3122b']],
  html: `<div class="wa-tabs">
  <div role="tablist" aria-label="Chapters">
    <button type="button" role="tab" id="wa-tab-1" aria-controls="wa-page-1" aria-selected="true">Story</button>
    <button type="button" role="tab" id="wa-tab-2" aria-controls="wa-page-2" aria-selected="false" tabindex="-1">Cast</button>
    <button type="button" role="tab" id="wa-tab-3" aria-controls="wa-page-3" aria-selected="false" tabindex="-1">Extras</button>
  </div>
  <section role="tabpanel" id="wa-page-1" aria-labelledby="wa-tab-1" tabindex="0"><h3>The last train north</h3><p>A courier boards with a parcel that hums, and nobody else on the platform can hear it.</p></section>
  <section role="tabpanel" id="wa-page-2" aria-labelledby="wa-tab-2" tabindex="0" hidden><h3>Three strangers</h3><p>The courier, the conductor who never sleeps, and a passenger with no shadow.</p></section>
  <section role="tabpanel" id="wa-page-3" aria-labelledby="wa-tab-3" tabindex="0" hidden><h3>From the sketchbook</h3><p>Rough pages, early costumes and the ending that was cut.</p></section>
</div>`,
  css: `.wa-tabs {
  --ink: #111111;
  --paper: #ffffff;
  --hit: #e3122b;
  width: min(540px, 100%); color: var(--ink);
}
.wa-tabs [role="tablist"] { display: flex; gap: 4px; }
.wa-tabs button {
  min-height: 48px; padding: 0 34px 0 20px; font: inherit; font-size: 17px; font-weight: 900; color: var(--paper); background: var(--ink); border: 0;
  clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 100%, 0 100%); cursor: pointer; transition: background .15s;
}
.wa-tabs button:hover { background: color-mix(in srgb, var(--ink) 65%, var(--hit)); }
.wa-tabs button[aria-selected="true"] { background: var(--hit); }
.wa-tabs button:focus-visible { outline: 3px solid var(--paper); outline-offset: -7px; }
.wa-tabs section {
  box-sizing: border-box; min-height: 156px; padding: 22px 24px; border: 4px solid var(--ink);
  background: linear-gradient(115deg, var(--paper) 78%, transparent 78.2%), radial-gradient(circle, var(--ink) 26%, transparent 30%) 0 0 / 9px 9px, var(--paper);
  animation: wa-tabs-wipe .34s cubic-bezier(.3, 0, .2, 1);
}
.wa-tabs section[hidden] { display: none; }
.wa-tabs section:focus-visible { outline: 4px solid var(--hit); outline-offset: 3px; }
.wa-tabs h3 { margin: 0 0 8px; font-size: 22px; line-height: 1.25; font-weight: 900; }
.wa-tabs p { max-width: 21em; margin: 0; font-size: 17px; line-height: 1.5; }
@keyframes wa-tabs-wipe { from { clip-path: polygon(0 0, 0 0, -30% 100%, 0 100%); } to { clip-path: polygon(0 0, 130% 0, 100% 100%, 0 100%); } }
@media (max-width: 440px) {
  .wa-tabs button { flex: 1; padding: 0 16px 0 8px; }
  .wa-tabs section { background: var(--paper); }
}
@media (prefers-reduced-motion: reduce) { .wa-tabs section { animation: none; } }`,
  js: `document.querySelectorAll('.wa-tabs').forEach((box) => {
  const tabs = [...box.querySelectorAll('[role="tab"]')];
  const show = (tab) => tabs.forEach((other) => {
    const on = other === tab;
    other.setAttribute('aria-selected', on);
    other.tabIndex = on ? 0 : -1;
    document.getElementById(other.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(tab));
    tab.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      const next = tabs[(i + step + tabs.length) % tabs.length];
      show(next);
      next.focus();
    });
  });
});`
});

WA.add({
  id: 'rumble-loader', world: 'ink', type: 'Loaders', name: 'Rumble loader',
  about: 'The low rumble of a printed page (ゴゴゴ) shakes while things load.',
  vars: [['--ink', 'Ink', '#111111'], ['--hit', 'Letters', '#6b3df0']],
  font: 'Dela Gothic One',
  html: `<div class="wa-rumble" role="status" aria-label="Loading">
  <span aria-hidden="true">ゴ</span><span aria-hidden="true">ゴ</span><span aria-hidden="true">ゴ</span>
</div>`,
  css: `.wa-rumble {
  --ink: #111111;
  --hit: #6b3df0;
  display: flex; align-items: flex-end; font: 400 58px/1 "Dela Gothic One", Impact, sans-serif; color: var(--hit);
  -webkit-text-stroke: .16em var(--ink); paint-order: stroke fill;
}
.wa-rumble span { --r: -9deg; transform: rotate(var(--r)); animation: wa-rumble-shake .32s steps(1) infinite, wa-rumble-swell 1.5s ease-in-out infinite; }
.wa-rumble span:nth-child(2) { --r: 5deg; font-size: 1.35em; animation-delay: -.1s, .2s; }
.wa-rumble span:nth-child(3) { --r: -4deg; font-size: 1.75em; animation-delay: -.2s, .4s; }
@keyframes wa-rumble-shake {
  0%, 100% { transform: rotate(var(--r)); }
  33% { transform: rotate(calc(var(--r) + 4deg)) translate(3px, -3px); }
  66% { transform: rotate(calc(var(--r) - 3deg)) translate(-3px, 2px); }
}
@keyframes wa-rumble-swell { 0%, 60%, 100% { scale: 1; } 25% { scale: 1.16; } }
@media (prefers-reduced-motion: reduce) { .wa-rumble span { animation: none; } }`
});

WA.add({
  id: 'tone-slider', world: 'ink', type: 'Forms', name: 'Screentone slider',
  about: 'A range slider that fills with printed dots and shouts its value.',
  vars: [['--ink', 'Ink', '#111111'], ['--hit', 'Fill', '#ffcf1f'], ['--paper', 'Paper', '#ffffff']],
  html: `<label class="wa-tone">
  <span>Power <output>60</output></span>
  <input type="range" min="0" max="100" value="60">
</label>`,
  css: `.wa-tone {
  --ink: #111111;
  --hit: #ffcf1f;
  --paper: #ffffff;
  display: block; width: 270px; max-width: 100%; color: var(--ink);
}
.wa-tone span { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; font-size: 20px; font-weight: 900; }
.wa-tone output {
  display: grid; place-items: center; width: 92px; height: 72px; font-size: 24px; background: var(--hit); font-variant-numeric: tabular-nums;
  clip-path: polygon(50% 0, 60% 18%, 78% 5%, 78% 24%, 99% 24%, 87% 44%, 100% 62%, 81% 66%, 82% 90%, 62% 80%, 50% 100%, 40% 80%, 19% 93%, 20% 68%, 0 64%, 14% 46%, 1% 26%, 22% 25%, 22% 6%, 40% 18%);
}
.wa-tone input {
  appearance: none; box-sizing: border-box; display: block; width: 100%; height: 44px; margin: 0; border: 4px solid var(--ink); border-radius: 0; cursor: grab;
  background:
    linear-gradient(90deg, transparent var(--at, 60%), var(--paper) 0),
    radial-gradient(circle, var(--ink) 28%, transparent 33%) 0 0 / 9px 9px,
    var(--hit);
}
.wa-tone input:active { cursor: grabbing; }
.wa-tone input:focus-visible { outline: 4px solid var(--ink); outline-offset: 4px; }
.wa-tone input::-webkit-slider-thumb { appearance: none; box-sizing: border-box; width: 24px; height: 36px; background: var(--paper); border: solid var(--ink); border-width: 0 5px; }
.wa-tone input::-moz-range-thumb { box-sizing: border-box; width: 24px; height: 36px; background: var(--paper); border: solid var(--ink); border-width: 0 5px; border-radius: 0; }`,
  js: `document.querySelectorAll('.wa-tone').forEach((box) => {
  const input = box.querySelector('input');
  const output = box.querySelector('output');
  const update = () => {
    const at = (input.value - input.min) / (input.max - input.min);
    input.style.setProperty('--at', at * 100 + '%');
    output.textContent = input.value;
    output.style.transform = 'scale(' + (0.8 + at * 0.4) + ') rotate(' + (at * 16 - 8) + 'deg)';
  };
  input.addEventListener('input', update);
  update();
});`
});

WA.add({
  id: 'undrawn-page', world: 'ink', type: 'Panels', name: 'Undrawn 404', wide: true, full: true,
  about: 'A “page not found” screen that never got past the pencil stage.',
  vars: [['--ink', 'Ink', '#111111'], ['--paper', 'Paper', '#ffffff'], ['--pencil', 'Pencil', '#6fb4e8'], ['--hit', 'Button', '#e3122b']],
  font: 'Dela Gothic One',
  html: `<section class="wa-undrawn">
  <svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M18 18H372L330 196H18ZM390 18H582V196H348ZM18 214H582V322H18Z"/>
    <path d="M18 18 330 196M18 196 372 18M348 196 582 18M390 18 582 196M18 322 582 214M18 214 582 322"/>
    <path d="M426 104a42 50 0 1 0 84 0a42 50 0 1 0-84 0M468 48V164M424 108Q468 122 512 108M440 150 420 196M496 150 520 196"/>
  </svg>
  <div>
    <h1>404</h1>
    <p>This page was never drawn.</p>
    <a href="/">Back to page one</a>
  </div>
</section>`,
  css: `.wa-undrawn {
  --ink: #111111;
  --paper: #ffffff;
  --pencil: #6fb4e8;
  --hit: #e3122b;
  position: relative; isolation: isolate; box-sizing: border-box; display: grid; align-items: center;
  width: 100%; min-height: 340px; padding: 32px 9%; overflow: hidden; color: var(--ink); background: var(--paper);
}
.wa-undrawn svg { position: absolute; z-index: -1; inset: 0; width: 100%; height: 100%; fill: none; stroke: var(--pencil); stroke-width: 2; stroke-linecap: round; animation: wa-undrawn-boil .5s steps(1) infinite; }
.wa-undrawn path:nth-child(2) { stroke-width: 1; stroke-dasharray: 7 6; }
.wa-undrawn div { justify-self: start; }
.wa-undrawn h1 { margin: 0; font: 400 clamp(84px, 22vw, 150px)/.95 "Dela Gothic One", Impact, sans-serif; -webkit-text-stroke: .1em var(--paper); paint-order: stroke fill; }
.wa-undrawn p { width: fit-content; margin: 10px 0 18px; padding: 2px 8px; font-size: 19px; font-weight: 700; background: var(--paper); }
.wa-undrawn a { display: inline-grid; align-items: center; min-height: 52px; padding: 0 24px; font-weight: 900; color: #fff; background: var(--hit); border: 4px solid var(--ink); text-decoration: none; transition: background .15s; }
.wa-undrawn a:hover { background: var(--ink); }
.wa-undrawn a:focus-visible { outline: 4px solid var(--ink); outline-offset: 4px; }
@keyframes wa-undrawn-boil { 33% { transform: translate(1.5px, -1px) rotate(.25deg); } 66% { transform: translate(-1px, 1.5px) rotate(-.2deg); } }
@media (prefers-reduced-motion: reduce) { .wa-undrawn svg { animation: none; } }`,
  demo: `document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()})`
});
