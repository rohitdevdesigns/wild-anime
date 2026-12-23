/* Chapter: Dark Throne */
{
const P = (r, deg) => { const a = (deg - 90) * Math.PI / 180; return (100 + r * Math.cos(a)).toFixed(1) + ' ' + (100 + r * Math.sin(a)).toFixed(1); };
const poly = (r, n, off = 0, step = 1) => 'M' + Array.from({length: n}, (_, i) => P(r, off + 360 / n * i * step)).join('L') + 'Z';
const ticks = Array.from({length: 36}, (_, i) => `M${P(i % 3 ? 88 : 83, i * 10)}L${P(93, i * 10)}`).join('');
const runes = ['M0-6V6M0-6 5-2 0 2', 'M-4 6V-6L4 6V-6', 'M0-6V6M-5-2 0-6 5-2', 'M-4-6 4 6M4-6-4 6', 'M-4 6V-6L4-1-4 2', 'M0-6 5 0 0 6-5 0Z'];
const runeRing = Array.from({length: 12}, (_, i) => `    <path transform="rotate(${i * 30} 100 100) translate(100 26)" d="${runes[i % 6]}"/>`).join('\n');

WA.add({
  id: 'magic-circle', world: 'throne', type: 'Loaders', name: 'Summoning circle', wide: true,
  about: 'Counter-rotating rings and runes. Use it as a loader or behind a hero.',
  vars: [['--gold', 'Lines', '#ffc94d'], ['--core', 'Core', '#ff3148']],
  html: `<svg class="wa-circle" viewBox="0 0 200 200" role="img" aria-label="Loading">
  <g class="wa-circle-a">
    <circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="80"/>
    <path d="${ticks}"/>
  </g>
  <g class="wa-circle-b">
    <circle cx="100" cy="100" r="65"/>
${runeRing}
  </g>
  <g class="wa-circle-a"><path d="${poly(64, 7, 0, 3)}"/></g>
  <g class="wa-circle-core"><circle cx="100" cy="100" r="31"/><path d="${poly(30, 5, 0, 2)}"/></g>
</svg>`,
  css: `.wa-circle {
  --gold: #ffc94d;
  --core: #ff3148;
  width: 270px; max-width: 100%; height: auto;
  fill: none; stroke: var(--gold); stroke-width: 1.6; stroke-linejoin: round;
}
.wa-circle g { transform-origin: 100px 100px; animation: wa-circle-turn 18s linear infinite; }
.wa-circle .wa-circle-b { animation-duration: 12s; animation-direction: reverse; }
.wa-circle .wa-circle-core { stroke: var(--core); stroke-width: 2.4; animation: wa-circle-pulse 1.6s ease-in-out infinite alternate; }
@keyframes wa-circle-turn { to { transform: rotate(360deg); } }
@keyframes wa-circle-pulse { from { transform: scale(.86) rotate(-14deg); } to { transform: scale(1.08); } }
@media (prefers-reduced-motion: reduce) { .wa-circle g { animation: none !important; } }`
});

WA.add({
  id: 'cooldown-skill', world: 'throne', type: 'Game HUD', name: 'Cooldown skills',
  about: 'Cast a skill and a shadow sweeps round it until it is ready.',
  vars: [['--gold', 'Frame', '#ffc94d'], ['--spell', 'Spell', '#d3172e']],
  html: `<div class="wa-skills">
  <button type="button" data-cooldown="3" aria-label="Cast fireball"><svg viewBox="0 0 24 24"><path d="M12 1C13 6 19 8 19 15A7 7 0 0 1 5 15C5 11 8 10 8 6 11 8 10 11 12 12 14 9 12 5 12 1Z"/></svg></button>
  <button type="button" data-cooldown="5" aria-label="Cast lightning"><svg viewBox="0 0 24 24"><path d="M14 1 4 14H11L9 23 20 9H13Z"/></svg></button>
</div>`,
  css: `.wa-skills {
  --gold: #ffc94d;
  --spell: #d3172e;
  display: flex; gap: 20px;
}
.wa-skills button {
  position: relative; overflow: hidden; width: 84px; height: 84px; padding: 16px;
  color: #fff1cf; background: linear-gradient(145deg, #ffffff40 0 38%, transparent 38%), var(--spell);
  border: 4px double var(--gold); cursor: pointer;
}
.wa-skills svg { display: block; width: 100%; fill: currentColor; transition: transform .2s; }
.wa-skills button:hover:not(:disabled) svg { transform: scale(1.16) rotate(-6deg); }
.wa-skills button:focus-visible { outline: 3px solid var(--gold); outline-offset: 4px; }
.wa-skills button:disabled { cursor: wait; }
.wa-skills button::before {
  content: ""; position: absolute; inset: 0;
  background: conic-gradient(transparent var(--done, 360deg), #0b0206d9 0);
}
.wa-skills button::after {
  content: attr(data-left); position: absolute; inset: 0;
  display: grid; place-items: center; font: inherit; font-size: 30px; font-weight: 900; color: var(--gold);
}
.wa-skills button.is-ready { animation: wa-skill-ready .4s; }
@keyframes wa-skill-ready { 40% { filter: brightness(2.4); transform: scale(1.12); } }
@media (prefers-reduced-motion: reduce) { .wa-skills button.is-ready { animation: none; } }`,
  js: `document.querySelectorAll('.wa-skills button').forEach((button) => {
  button.addEventListener('click', () => {
    const total = Number(button.dataset.cooldown) * 1000;
    const start = performance.now();
    button.disabled = true;
    button.classList.remove('is-ready');
    const tick = (now) => {
      const done = Math.min(Math.max(now - start, 0) / total, 1);
      button.style.setProperty('--done', done * 360 + 'deg');
      button.dataset.left = done < 1 ? Math.ceil((1 - done) * total / 1000) : '';
      if (done < 1) return requestAnimationFrame(tick);
      button.disabled = false;
      button.classList.add('is-ready');
    };
    requestAnimationFrame(tick);
  });
});`,
  demo: `setTimeout(()=>document.querySelectorAll('button')[1].click(),500)`
});

WA.add({
  id: 'rune-field', world: 'throne', type: 'Forms', name: 'Rune input',
  about: 'A text field whose gem lights up and frame draws in on focus.',
  vars: [['--gold', 'Gold', '#ffc94d'], ['--gem', 'Gem', '#ff3148'], ['--field', 'Field', '#26080f']],
  html: `<label class="wa-rune">
  <span>True name</span>
  <input type="text" placeholder="Speak, traveller" autocomplete="off">
  <i aria-hidden="true"></i>
</label>`,
  css: `.wa-rune {
  --gold: #ffc94d;
  --gem: #ff3148;
  --field: #26080f;
  position: relative; display: block; width: 270px; max-width: 100%; color: #fff1cf;
}
.wa-rune span { display: block; margin-bottom: 8px; font-weight: 700; color: var(--gold); }
.wa-rune input {
  box-sizing: border-box; width: 100%; height: 56px; padding: 0 48px 0 18px;
  font: inherit; font-size: 17px; color: inherit;
  background:
    linear-gradient(var(--gold), var(--gold)) 0 0 / var(--draw, 22%) 2px no-repeat,
    linear-gradient(var(--gold), var(--gold)) 100% 100% / var(--draw, 22%) 2px no-repeat,
    linear-gradient(var(--gold), var(--gold)) 0 0 / 2px var(--draw, 40%) no-repeat,
    linear-gradient(var(--gold), var(--gold)) 100% 100% / 2px var(--draw, 40%) no-repeat,
    var(--field);
  border: 0; border-radius: 0; outline: none;
  transition: background-size .45s cubic-bezier(.2, .9, .3, 1);
}
.wa-rune input::placeholder { color: #d6b79a; opacity: 1; }
.wa-rune input:focus { --draw: 100%; }
.wa-rune i {
  position: absolute; right: 17px; bottom: 19px; width: 18px; height: 18px;
  background: linear-gradient(135deg, #0004 50%, transparent 50%), color-mix(in srgb, var(--gem) 45%, #000);
  outline: 2px solid var(--gold); outline-offset: 2px;
  transform: rotate(45deg); transition: transform .5s cubic-bezier(.2, 1.6, .4, 1), background .2s, box-shadow .2s;
}
.wa-rune input:focus + i {
  background: linear-gradient(135deg, #fff9 50%, transparent 50%), var(--gem);
  box-shadow: 0 0 24px 4px var(--gem); transform: rotate(225deg);
}
@media (prefers-reduced-motion: reduce) { .wa-rune * { transition: none; } }`
});

WA.add({
  id: 'dialogue-box', world: 'throne', type: 'Panels', name: 'Dialogue box', wide: true,
  about: 'Types out each line like a visual novel. Click or press Enter for the next.',
  vars: [['--gold', 'Gold', '#ffc94d'], ['--panel', 'Panel', '#1c060c'], ['--name', 'Name tag', '#b3122a']],
  html: `<button class="wa-talk" type="button"
  data-lines="So you made it past the gate.|Few travellers do. Fewer leave.|Kneel, or draw your blade.">
  <strong>The Regent</strong>
  <span class="wa-talk-line" aria-live="polite"></span>
  <i aria-hidden="true"></i>
</button>`,
  css: `.wa-talk {
  --gold: #ffc94d;
  --panel: #1c060c;
  --name: #b3122a;
  position: relative; box-sizing: border-box; display: block;
  width: min(540px, 100%); min-height: 132px; margin-top: 20px; padding: 34px 48px 22px 26px;
  font: inherit; font-size: 19px; line-height: 1.5; text-align: left; color: #fff1cf;
  background: var(--panel); border: 2px solid var(--gold); outline: 1px solid var(--gold); outline-offset: -9px;
  cursor: pointer;
}
.wa-talk:focus-visible { box-shadow: 0 0 0 4px var(--gold); }
.wa-talk strong {
  position: absolute; left: 20px; top: -20px; padding: 5px 28px 5px 16px; font-size: 17px; color: #fff;
  background: var(--name);
  clip-path: polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%);
}
.wa-talk i {
  position: absolute; right: 24px; bottom: 22px; border: 9px solid transparent; border-top: 13px solid var(--gold); border-bottom: 0;
  opacity: 0;
}
.wa-talk.is-done i { opacity: 1; animation: wa-talk-nudge .7s steps(2) infinite; }
@keyframes wa-talk-nudge { to { transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) { .wa-talk i { animation: none !important; } }`,
  js: `document.querySelectorAll('.wa-talk').forEach((box) => {
  const lines = box.dataset.lines.split('|');
  const out = box.querySelector('.wa-talk-line');
  let index = 0, timer;
  const finish = () => {
    clearInterval(timer);
    out.textContent = lines[index];
    box.classList.add('is-done');
  };
  const play = () => {
    let count = 0;
    box.classList.remove('is-done');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    timer = setInterval(() => {
      out.textContent = lines[index].slice(0, ++count);
      if (count >= lines[index].length) finish();
    }, 38);
  };
  box.addEventListener('click', () => {
    if (!box.classList.contains('is-done')) return finish();
    index = (index + 1) % lines.length;
    play();
  });
  play();
});`
});

WA.add({
  id: 'ember-field', world: 'throne', type: 'Backgrounds', name: 'Ember field', wide: true, full: true,
  about: 'Sparks climb out of the dark behind any content you place inside.',
  vars: [['--ember', 'Ember', '#ff5a2b'], ['--spark', 'Spark', '#ffd36b'], ['--night', 'Background', '#16040a']],
  font: 'Dela Gothic One',
  html: `<div class="wa-embers">
  <canvas aria-hidden="true"></canvas>
  <h2>The throne awaits</h2>
</div>`,
  css: `.wa-embers {
  --ember: #ff5a2b;
  --spark: #ffd36b;
  --night: #16040a;
  position: relative; display: grid; place-items: center;
  width: 100%; min-height: 320px; overflow: hidden;
  background: radial-gradient(120% 70% at 50% 112%, color-mix(in srgb, var(--ember) 62%, var(--night)), var(--night) 72%);
}
.wa-embers canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.wa-embers h2 {
  position: relative; margin: 0; padding: 0 16px; text-align: center;
  font: 400 clamp(28px, 7vw, 46px)/1.1 "Dela Gothic One", Impact, sans-serif; color: #fff1cf;
}`,
  js: `document.querySelectorAll('.wa-embers').forEach((box) => {
  const canvas = box.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const style = getComputedStyle(box);
  const colors = ['--ember', '--spark'].map((name) => style.getPropertyValue(name).trim());
  const embers = Array.from({ length: 70 }, (_, i) => ({
    x: Math.random(), y: Math.random(),
    size: 2 + Math.random() * 6, speed: 0.001 + Math.random() * 0.003,
    phase: Math.random() * 6.28, color: colors[i % 2],
  }));
  const draw = (time = 0) => {
    const { width: w, height: h } = canvas;
    const dpr = Math.min(devicePixelRatio, 2);
    ctx.clearRect(0, 0, w, h);
    for (const e of embers) {
      const size = e.size * dpr * e.y;
      const x = e.x * w + Math.sin(time / 900 + e.phase) * 16 * dpr;
      const y = e.y * h;
      ctx.fillStyle = e.color;
      ctx.beginPath(); // a slim diamond reads as a cel-drawn spark
      ctx.moveTo(x, y - size * 1.6);
      ctx.lineTo(x + size * 0.6, y);
      ctx.lineTo(x, y + size * 1.6);
      ctx.lineTo(x - size * 0.6, y);
      ctx.fill();
    }
  };
  new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = box.clientWidth * dpr;
    canvas.height = box.clientHeight * dpr;
    draw();
  }).observe(box);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const tick = (time) => {
    for (const e of embers) e.y = e.y - e.speed < 0 ? 1 : e.y - e.speed;
    draw(time);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});`
});

WA.add({
  id: 'grimoire-card', world: 'throne', type: 'Cards', name: 'Grimoire card',
  about: 'A gilded pricing or feature card. The seal opens on hover.',
  vars: [['--gold', 'Gold', '#ffc94d'], ['--cover', 'Cover', '#5c0c1a'], ['--gem', 'Gem', '#ff3148']],
  html: `<article class="wa-grimoire">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <path class="l" d="M50 4 96 50 50 96 4 50Z"/><path class="l" d="M18 18H82V82H18Z"/>
    <path class="eye" d="M20 50Q50 22 80 50 50 78 20 50Z"/><circle cx="50" cy="50" r="11"/>
  </svg>
  <h3>Sealed tome</h3>
  <p>Ninth-tier spells, bound in iron and gold.</p>
  <a href="#">Break the seal</a>
</article>`,
  css: `.wa-grimoire {
  --gold: #ffc94d;
  --cover: #5c0c1a;
  --gem: #ff3148;
  box-sizing: border-box; width: 230px; padding: 24px 20px 22px; text-align: center; color: #fff1cf;
  background:
    linear-gradient(135deg, var(--gold) 20px, transparent 21px),
    linear-gradient(225deg, var(--gold) 20px, transparent 21px),
    linear-gradient(45deg, var(--gold) 20px, transparent 21px),
    linear-gradient(315deg, var(--gold) 20px, transparent 21px),
    linear-gradient(100deg, #0005 0 16px, transparent 16px), var(--cover);
  border: 3px solid var(--gold); outline: 1px solid var(--gold); outline-offset: 4px;
}
.wa-grimoire svg { width: 92px; }
.wa-grimoire .l { fill: none; stroke: var(--gold); stroke-width: 3; transform-origin: 50px 50px; transition: transform .6s cubic-bezier(.2, 1.4, .4, 1); }
.wa-grimoire .eye { fill: #14030a; stroke: var(--gold); stroke-width: 3; transform-origin: 50px 50px; transform: scaleY(.22); transition: transform .35s cubic-bezier(.2, 1.6, .4, 1); }
.wa-grimoire circle { fill: var(--gem); transform-origin: 50px 50px; transform: scale(1, .3); transition: transform .35s; }
.wa-grimoire:is(:hover, :focus-within) .l { transform: rotate(45deg); }
.wa-grimoire:is(:hover, :focus-within) :is(.eye, circle) { transform: none; }
.wa-grimoire h3 { margin: 10px 0 4px; font-size: 21px; color: var(--gold); }
.wa-grimoire p { margin: 0 0 14px; font-size: 15px; line-height: 1.45; }
.wa-grimoire a {
  display: grid; place-items: center; min-height: 44px; font-weight: 900; color: #26060d; text-decoration: none;
  background: linear-gradient(#fff6 0 45%, transparent 45%), var(--gold);
}
.wa-grimoire a:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .wa-grimoire * { transition: none !important; } }`,
  demo: `document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()})`
});

WA.add({
  id: 'class-picker', world: 'throne', type: 'Forms', name: 'Class picker', wide: true,
  about: 'Radio buttons as gilded cards. Use it for plans, roles or characters.',
  vars: [['--gold', 'Gold', '#ffc94d'], ['--card', 'Card', '#3a0c18'], ['--chosen', 'Chosen', '#b3122a']],
  html: `<fieldset class="wa-class">
  <legend>Choose your class</legend>
  <label><input type="radio" name="wa-class" value="blade" checked>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 2 20 8 10 18 6 14 16 4ZM4 13 11 20 9 22 7 20 4 23 1 20 4 17 2 15Z"/></svg>
    <b>Blade</b><span>Strikes first</span></label>
  <label><input type="radio" name="wa-class" value="oracle">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M1 12Q12 0 23 12 12 24 1 12ZM12 7 9 12 12 17 15 12Z"/></svg>
    <b>Oracle</b><span>Sees further</span></label>
  <label><input type="radio" name="wa-class" value="warden">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 1 21 4V12C21 18 17 21 12 23 7 21 3 18 3 12V4ZM12 5V19C15 17 17 15 17 12V6.5Z"/></svg>
    <b>Warden</b><span>Never falls</span></label>
</fieldset>`,
  css: `.wa-class {
  --gold: #ffc94d;
  --card: #3a0c18;
  --chosen: #b3122a;
  box-sizing: border-box; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px;
  width: min(540px, 100%); min-width: 0; margin: 0; padding: 0; border: 0; color: #fff1cf;
}
.wa-class legend { margin-bottom: 30px; padding: 0; font-size: 22px; font-weight: 900; color: var(--gold); }
.wa-class label {
  position: relative; display: grid; justify-items: center; align-content: center; gap: 2px; min-height: 172px; padding: 14px 8px; text-align: center;
  background: var(--card); outline: 2px solid color-mix(in srgb, var(--gold) 50%, var(--card)); cursor: pointer;
  transition: transform .28s cubic-bezier(.2, 1.6, .4, 1), background .2s;
}
.wa-class input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.wa-class svg { width: 54px; height: 54px; margin-bottom: 8px; fill: var(--gold); }
.wa-class b { font-size: 19px; }
.wa-class span { font-size: 15px; }
.wa-class label:hover { background: color-mix(in srgb, var(--chosen) 45%, var(--card)); }
.wa-class label:has(:checked) { background: var(--chosen); outline: 4px double var(--gold); outline-offset: 2px; transform: translateY(-8px); }
.wa-class label:has(:checked)::after { content: ""; position: absolute; left: 50%; top: -11px; width: 16px; height: 16px; margin-left: -8px; background: linear-gradient(135deg, #fff 50%, var(--gold) 50%); transform: rotate(45deg); }
.wa-class label:has(:checked) svg { fill: #fff; }
.wa-class label:has(:focus-visible) { box-shadow: 0 0 0 11px #fff; }
@media (max-width: 440px) {
  .wa-class label { grid-template-columns: 44px 1fr; justify-items: start; column-gap: 16px; min-height: 54px; padding: 10px 18px; text-align: left; }
  .wa-class svg { grid-row: span 2; width: 44px; height: 44px; margin: 0; }
  .wa-class legend { margin-bottom: 16px; }
  .wa-class { grid-template-columns: minmax(0, 1fr); padding: 0 8px; }
  .wa-class label:has(:checked) { transform: none; }
  .wa-class label:has(:checked)::after { left: auto; right: 24px; top: 50%; margin-top: -8px; }
}
@media (prefers-reduced-motion: reduce) { .wa-class label { transition: none; } }`
});

WA.add({
  id: 'tome-accordion', world: 'throne', type: 'Panels', name: 'Tome accordion',
  about: 'Questions and answers that unfold one at a time. No JavaScript needed.',
  vars: [['--gold', 'Gold', '#ffc94d'], ['--cover', 'Cover', '#4a0f1e'], ['--page', 'Page', '#f6e6c4']],
  html: `<div class="wa-tome">
  <details name="wa-tome" open><summary>Can I use this at work?</summary><p>Yes. Commercial projects are welcome.</p></details>
  <details name="wa-tome"><summary>Do I need a framework?</summary><p>No. Paste it into any page.</p></details>
  <details name="wa-tome"><summary>Can I change the colours?</summary><p>Yes. Edit the variables at the top.</p></details>
</div>`,
  css: `.wa-tome {
  --gold: #ffc94d;
  --cover: #4a0f1e;
  --page: #f6e6c4;
  display: grid; gap: 8px; width: 300px; max-width: 100%;
}
.wa-tome details { overflow: hidden; background: var(--cover); border: 2px solid var(--gold); }
.wa-tome summary { display: flex; align-items: center; justify-content: space-between; gap: 14px; min-height: 52px; padding: 6px 18px 6px 14px; box-sizing: border-box; font-weight: 700; line-height: 1.3; color: #fff1cf; list-style: none; cursor: pointer; }
.wa-tome summary::-webkit-details-marker { display: none; }
.wa-tome summary::after { content: ""; flex: none; width: 12px; height: 12px; background: var(--gold); transform: rotate(45deg); transition: transform .3s cubic-bezier(.2, 1.6, .4, 1); }
.wa-tome [open] summary::after { transform: rotate(225deg) scale(1.35); }
.wa-tome summary:hover { background: color-mix(in srgb, var(--gold) 18%, var(--cover)); }
.wa-tome summary:focus-visible { outline: 3px solid #fff; outline-offset: -5px; }
.wa-tome p { margin: 0; padding: 14px; line-height: 1.5; color: #2c0a12; background: var(--page); animation: wa-tome-open .3s cubic-bezier(.2, .9, .3, 1); }
@keyframes wa-tome-open { from { clip-path: inset(0 0 100%); transform: translateY(-14px); } to { clip-path: inset(0); } }
@media (prefers-reduced-motion: reduce) { .wa-tome * { animation: none !important; } .wa-tome summary::after { transition: none; } }`
});
}
