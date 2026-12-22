{
const $ = (id) => document.getElementById(id);
const FONTS = 'https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@500;700;900&display=swap';
const worldOf = (item) => WA.worlds.find((w) => w.id === item.world);
const find = (id) => WA.items.find((item) => item.id === id);

/* ---------- Code output ---------- */
const NOTICE = 'Wild Anime, (c) 2026 rohitdevdesigns, MIT licence: https://github.com/rohitdevdesigns/wild-anime/blob/main/LICENSE';
const recolour = (item, colors = {}) => item.vars.reduce(
  (css, [name, , value]) => css.replace(`${name}: ${value};`, `${name}: ${colors[name] || value};`), item.css);
const snippet = (item, colors) => [
  `<!-- ${NOTICE} -->`,
  item.html,
  `<style>\n${recolour(item, colors)}\n</style>`,
  item.js && `<script>\n${item.js}\n</script>`,
].filter(Boolean).join('\n\n');
const page = (item, colors, demo) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${item.name}</title>
<link rel="stylesheet" href="${FONTS.replace(/&/g, '&amp;')}">
<style>
html, body { height: 100%; margin: 0; }
body { font-family: "Zen Kaku Gothic New", system-ui, sans-serif; font-weight: 500; background: ${worldOf(item).stage}; }
.stage { display: grid; box-sizing: border-box; min-height: 100%; ${item.full ? 'align-items: stretch;' : 'padding: 20px; grid-template-columns: minmax(0, 1fr); align-content: center; justify-items: center;'}${demo ? ' overflow: hidden;' : ''} }
</style>
</head>
<body>
<div class="stage">
${snippet(item, colors)}
</div>
${demo && item.demo ? `<script>${item.demo}</script>` : ''}
</body>
</html>`;

const frame = (item, colors) => {
  const el = document.createElement('iframe');
  el.title = `${item.name} preview`;
  el.setAttribute('sandbox', 'allow-scripts');
  el.srcdoc = page(item, colors, true);
  return el;
};

let toastTimer;
const toast = (text) => {
  ($('detail').open ? $('detail') : document.body).append($('toast')); // stay above the modal
  $('toast').textContent = text;
  $('toast').classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('is-on'), 1800);
};
const copy = async (text, label) => {
  try {
    await navigator.clipboard.writeText(text);
  } catch { // clipboard API is blocked on some file:// and http:// pages
    const area = Object.assign(document.createElement('textarea'), { value: text });
    ($('detail').open ? $('detail') : document.body).append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    if (!ok) return toast('Copy was blocked. Select the code instead.');
  }
  toast(`${label} copied`);
};

/* ---------- Worlds ---------- */
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const paintScene = () => { $('scene').innerHTML = drawScene(document.body.dataset.world); };
const setWorld = (id) => {
  document.body.dataset.world = id;
  for (const b of $('worlds').children) b.setAttribute('aria-pressed', b.dataset.id === id);
  paintScene();
  store.set('wa-world', id);
};
$('worlds').innerHTML = WA.worlds.map((w) => `<button type="button" class="world" data-id="${w.id}" aria-label="${w.name}">${drawScene(w.id, true)}<b>${w.name}</b></button>`).join('');
$('worlds').addEventListener('click', (e) => {
  const button = e.target.closest('.world');
  if (!button || button.dataset.id === document.body.dataset.world) return;
  setWorld(button.dataset.id);
  $('scene').classList.remove('is-cutting');
  void $('scene').offsetWidth;
  $('scene').classList.add('is-cutting');
});
matchMedia('(max-width: 759px)').addEventListener('change', paintScene);
const saved = store.get('wa-world');
setWorld(WA.worlds.some((w) => w.id === saved) ? saved : 'shadow');

/* ---------- Library ---------- */
$('chapters').innerHTML = WA.worlds.map((w) => `<section class="chapter" data-world="${w.id}" style="--stage:${w.stage}">
  <header><h2>${w.name}</h2><p>${w.about}</p></header>
  <div class="grid">${WA.items.filter((i) => i.world === w.id).map((i) => `<article class="card${i.wide ? ' wide' : ''}" data-id="${i.id}">
    <div class="stage"></div>
    <footer><h3><button type="button" class="open">${i.name}</button></h3><button type="button" class="copy" aria-label="Copy ${i.name} code">Copy</button></footer>
  </article>`).join('')}</div></section>`).join('');

// Previews only run while they are near the viewport
const watcher = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting && !target.firstChild) target.append(frame(find(target.parentElement.dataset.id)));
    else if (!isIntersecting) target.replaceChildren();
  }
}, { rootMargin: '250px' });
document.querySelectorAll('.card .stage').forEach((el) => watcher.observe(el));

$('chapters').addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  const item = find(card.dataset.id);
  if (e.target.closest('.copy')) copy(snippet(item), item.name);
  if (e.target.closest('.open')) location.hash = `c/${item.id}`;
});

let type = 'All';
const types = ['All', ...new Set(WA.items.map((i) => i.type))];
$('chips').innerHTML = types.map((t) => `<button type="button" aria-pressed="${t === 'All'}">${t}</button>`).join('');
const filter = () => {
  const words = $('search').value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  document.querySelectorAll('.chapter').forEach((chapter) => {
    let any = false;
    chapter.querySelectorAll('.card').forEach((card) => {
      const i = find(card.dataset.id);
      const text = `${i.name} ${i.type} ${i.about} ${worldOf(i).name}`.toLowerCase();
      const ok = (type === 'All' || i.type === type) && words.every((w) => text.includes(w) || text.includes(w.replace(/s$/, '')));
      card.hidden = !ok;
      card.style.display = ok ? '' : 'none';
      if (ok) { any = true; shown++; }
    });
    chapter.hidden = !any;
  });
  $('empty').hidden = shown > 0;
  $('count').textContent = `${shown} components shown`;
};
const setType = (next) => {
  type = next;
  for (const b of $('chips').children) b.setAttribute('aria-pressed', b.textContent === type);
  filter();
};
$('chips').addEventListener('click', (e) => {
  if (!e.target.matches('button')) return;
  setType(e.target.textContent);
  $('library').scrollIntoView();
});
$('search').addEventListener('input', filter);
$('reset').addEventListener('click', () => { $('search').value = ''; setType('All'); });

/* ---------- Detail dialog, linkable as #c/<id> ---------- */
const dialog = $('detail');
let current, colors, tab;
const parts = () => ({
  HTML: `<!-- ${NOTICE} -->\n${current.html}`,
  CSS: `/* ${NOTICE} */\n${recolour(current, colors)}`,
  JavaScript: current.js && `/* ${NOTICE} */\n${current.js}`,
});
const showCode = () => {
  $('d-code').textContent = parts()[tab];
  $('d-panel').setAttribute('aria-labelledby', `tab-${tab.toLowerCase()}`);
  for (const b of $('d-tabs').children) {
    b.setAttribute('aria-selected', b.textContent === tab);
    b.tabIndex = b.textContent === tab ? 0 : -1;
  }
};
const showColors = () => {
  $('d-colors').innerHTML = current.vars.map(([name, label, value]) => `<label><input type="color" name="${name}" value="${value}">${label}</label>`).join('');
};
const showPreview = () => $('d-stage').replaceChildren(frame(current, colors));
const open = (item) => {
  current = item; colors = {}; tab = 'HTML';
  dialog.dataset.world = item.world;
  dialog.style.setProperty('--stage', worldOf(item).stage);
  $('d-name').textContent = item.name;
  $('d-about').textContent = item.about;
  $('d-font').textContent = item.font ? `Uses the free Google Font ${item.font}. Add it to your page, or it falls back to Impact.` : '';
  $('d-tabs').innerHTML = Object.entries(parts()).filter(([, code]) => code).map(([name]) => `<button type="button" role="tab" id="tab-${name.toLowerCase()}" aria-controls="d-panel">${name}</button>`).join('');
  showColors(); showCode(); showPreview();
  if (!dialog.open) dialog.showModal();
};
const route = () => {
  const item = location.hash.startsWith('#c/') && find(location.hash.slice(3));
  if (item) open(item);
  else if (dialog.open) dialog.close();
};
let colorTimer;
$('d-colors').addEventListener('submit', (e) => e.preventDefault());
$('d-colors').addEventListener('input', (e) => {
  colors[e.target.name] = e.target.value;
  $('d-code').textContent = parts()[tab];
  clearTimeout(colorTimer);
  colorTimer = setTimeout(showPreview, 120);
});
$('d-reset').addEventListener('click', () => { colors = {}; showColors(); showCode(); showPreview(); });
$('d-tabs').addEventListener('click', (e) => { if (e.target.matches('button')) { tab = e.target.textContent; showCode(); } });
$('d-tabs').addEventListener('keydown', (e) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  const all = [...$('d-tabs').children];
  const next = all[(all.indexOf(document.activeElement) + step + all.length) % all.length];
  tab = next.textContent; showCode(); next.focus();
});
$('d-copy').addEventListener('click', () => copy(snippet(current, colors), current.name));
$('d-copy-part').addEventListener('click', () => copy(parts()[tab], tab));
$('d-download').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([page(current, colors)], { type: 'text/html' }));
  Object.assign(document.createElement('a'), { href: url, download: `${current.id}.html` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
$('d-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => {
  clearTimeout(colorTimer);
  $('d-stage').replaceChildren();
  if (location.hash.startsWith('#c/')) history.replaceState(null, '', location.pathname + location.search);
});
addEventListener('hashchange', route);
route();
}
