/* Draws the hero key visual: one hunter, four worlds. Everything is generated SVG. */
const drawScene = (() => {
  const W = 1600, H = 900, CX = 1130, CY = 400;
  let seed = 7;
  const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
  const f = (n) => n.toFixed(1);
  const at = (r, a) => `${f(r * Math.cos(a))} ${f(r * Math.sin(a))}`;
  const sky = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const field = (fill) => `<rect x="-400" y="-900" width="2400" height="2000" fill="${fill}"/>`;

  /* Curved cel-shaded blades swirling round a centre */
  const swirl = (n, inner, outer, fill, sweep = 0.9) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rnd(-.12, .12), r = outer * rnd(.74, 1.08), w = (Math.PI * 2 / n) * rnd(.6, 1.05);
      d += `M${at(inner, a)}Q${at((inner + r) * .62, a + sweep * .25)} ${at(r, a + sweep)}Q${at((inner + r) * .5, a + sweep * .3 + w)} ${at(inner, a + w)}Z`;
    }
    return `<path d="${d}" fill="${fill}"/>`;
  };
  const spin = (cls, inner) => `<g class="spin ${cls}">${inner}</g>`;

  const towers = (base, min, max, fill, step) => {
    let d = `M-400 1100V${base}`, x = -400;
    while (x < 2000) {
      const w = rnd(step * .5, step * 1.3), top = base - rnd(min, max);
      d += rnd() > .5
        ? `L${f(x)} ${f(top)}L${f(x + w * .3)} ${f(top - rnd(6, 40))}L${f(x + w * .45)} ${f(top + 14)}L${f(x + w)} ${f(top + rnd(0, 50))}`
        : `L${f(x)} ${f(top)}L${f(x + w)} ${f(top)}`;
      x += w;
    }
    return `<path d="${d}V1100Z" fill="${fill}"/>`;
  };

  /* Puffy cloud: shadow circles, then the same circles shifted towards the light */
  const cloud = (x, y, s, lit, shade) => {
    const puffs = Array.from({ length: 11 }, (_, i) => { const t = i / 10; return [x + (t - .5) * 520 * s, y - Math.sin(t * Math.PI) * 120 * s * rnd(.5, 1.1), rnd(52, 98) * s * (.55 + Math.sin(t * Math.PI) * .6)]; });
    const dots = (dx, dy, k) => puffs.map(([a, b, r]) => `<circle cx="${f(a + dx * s)}" cy="${f(b + dy * s)}" r="${f(r * k)}"/>`).join('');
    return `<g class="drift"><g fill="${shade}">${dots(0, 0, 1)}</g><g fill="${lit}">${dots(12, -16, .88)}</g></g>`;
  };

  const sparks = (n, colors) => Array.from({ length: n }, (_, i) => {
    const x = CX + rnd(-520, 420), y = rnd(80, 860), s = rnd(3, 10);
    return `<path class="spark" style="animation-delay:${f(-rnd(0, 6))}s;animation-duration:${f(rnd(3, 7))}s" fill="${colors[i % colors.length]}" d="M${f(x)} ${f(y - s * 2)}l${f(s * .7)} ${f(s * 2)}l${f(-s * .7)} ${f(s * 2)}l${f(-s * .7)} ${f(-s * 2)}Z"/>`;
  }).join('');

  const ledge = (fill, edge) => `
    <path d="M560 1100 610 905 700 880 742 836 846 822 902 778 1010 764 1060 742 1240 738 1300 762 1392 768 1450 806 1560 818 1650 870 2000 880V1100Z" fill="${edge}"/>
    <path d="M540 1100 622 916 706 893 752 846 850 832 908 788 1012 773 1066 750 1236 747 1294 772 1386 779 1444 818 1552 830 1640 884 2000 900V1100Z" fill="${fill}"/>
    <path d="M908 788 940 850 890 930 960 1100M1236 747 1262 830 1230 900M1444 818 1420 880 1480 960" fill="none" stroke="${edge}" stroke-width="4" opacity=".35"/>`;

  /* The hunter, seen from behind. Origin at the feet. */
  const COAT = 'M-18-378C-48-372-66-360-70-338L-54-250C-58-190-74-128-66-74L-40-104-24-46 8-98 34-38 58-92 118-52 104-102 196-108 150-140 226-178C142-176 84-206 52-252L68-338C64-360 46-372 18-378Z';
  const hunter = ({ body, mid, rim, blade, scarf }) => {
    const LEGS = 'M-52 6-58-8-40-22-36-190H4L-12-70-16 6ZM66 6H26L22-12 8-190H44L52-24 70-8Z';
    const ARMS = 'M-62-352C-88-344-98-300-104-256L-122-190-100-178-74-238-52-290ZM-126-196-130-172-114-160-96-168-98-186ZM116-202 120-178 104-166 86-174 88-192ZM62-352C86-344 98-306 102-262L112-196 90-186 74-240 50-290Z';
    const HEAD = 'M-26-374-32-404-48-398-38-424-54-436-34-444-38-468-16-458-2-482 10-460 34-474 32-448 56-450 40-428 54-410 34-406 25-376Q0-362-25-376Z';
    const sword = (x, y, turn, len) => `<g transform="translate(${x} ${y}) rotate(${turn}) translate(0 26)"><path d="M-6 0-9 ${len * .82} 0 ${len} 9 ${len * .8} 7 0Z" fill="${blade}"/><path d="M0 0V${len}L9 ${len * .8} 7 0Z" fill="${mid}"/><path d="M-22-6 22-6 15 6-15 6ZM-5-34H5V-4H-5Z" fill="${rim}"/></g>`;
    const all = `${LEGS}${ARMS}`;
    return `<g transform="translate(1146 756) scale(1.12)">
      <path d="M-120 2Q0-14 180 4L300 30Q60 40-150 22Z" fill="#000" opacity=".35"/>
      ${sword(-110, -184, 34, 196)}${sword(102, -190, -30, 190)}
      <path d="${all}" fill="${rim}" stroke="${rim}" stroke-width="9" stroke-linejoin="round"/>
      <path d="${all}" fill="${body}"/>
      <g class="coat">
        <path d="${COAT}" fill="${rim}" stroke="${rim}" stroke-width="9" stroke-linejoin="round"/>
        <path d="${COAT}" fill="${body}"/>
        <path d="M-4-366 6-250-2-120 12-104 24-248 16-366ZM-54-250-46-246-46-128-60-90C-68-130-56-190-54-250ZM44-246C78-200 120-172 196-168L140-142 172-116 110-114C70-150 48-200 36-246Z" fill="${mid}"/>
        <path d="M-56-262H54L50-240H-54Z" fill="${mid}"/>
      </g>
      <path class="scarf" d="M-34-384C-10-366 20-366 34-384L42-362C90-372 130-398 206-392 176-380 168-368 196-352 130-362 96-340 40-342 10-334-26-340-40-358Z" fill="${scarf}"/>
      <path d="${HEAD}" fill="${rim}" stroke="${rim}" stroke-width="8" stroke-linejoin="round"/>
      <path d="${HEAD}" fill="${body}"/>
      <path d="M-31-424Q0-450 33-426L27-414 21-424 13-413 5-426-3-415-11-425-19-413-25-422Z" fill="${mid}"/>
    </g>`;
  };

  const worlds = {
    shadow: (id) => `<defs>${sky(id, [[0, '#050820'], [.55, '#0d1c66'], [1, '#2447c9']])}</defs>${field(`url(#${id})`)}
      <path d="M1130 400 1500-900H2000V-200ZM1130 400 700-900H300L1130 400ZM1130 400-400 200V520Z" fill="#2a50e0" opacity=".22"/>
      ${towers(720, 120, 380, '#0c1a5c', 120)}
      <g transform="translate(${CX} ${CY})">
        ${spin('s1', swirl(26, 180, 455, '#1c2bb8', .7))}
        ${spin('s2', swirl(22, 150, 372, '#3a5cff', .85))}
        ${spin('s3', swirl(18, 90, 300, '#42a5ff', 1))}
        ${spin('s2', swirl(15, 50, 235, '#8fe6ff', 1.15))}
        ${spin('s3', swirl(11, 20, 160, '#f2feff', 1.3))}
        <circle r="62" fill="#f2feff"/>
      </g>
      ${towers(830, 60, 210, '#080f3c', 90)}
      ${sparks(34, ['#8fe6ff', '#4f7dff', '#ffffff'])}
      ${ledge('#04071c', '#4fb4ff')}
      ${hunter({ body: '#050820', mid: '#18257a', rim: '#a5efff', blade: '#dffaff', scarf: '#4a35e8' })}`,

    sky: (id, small) => `<defs>${sky(id, [[0, '#0d55b8'], [.62, '#1470c8'], [1, '#8fd8fc']])}</defs>${field(`url(#${id})`)}
      <circle cx="1480" cy="235" r="74" fill="#fff"/><circle cx="1480" cy="235" r="128" fill="#fff" opacity=".22"/>
      <path d="M1480 235 500 1100H760ZM1480 235 980 1100H1130Z" fill="#fff" opacity=".13"/>
      ${cloud(330, 850, 1.1, '#e9f8ff', '#9ed3f5')}${cloud(1500, 560, 1.15, '#f6fcff', '#9ccdf0')}
      <g transform="${small ? 'translate(433 160) scale(.62)' : ''}"><g class="float">
        <path d="M850 372 900 330 1010 312 1240 306 1370 326 1424 366 1340 440 1290 540 1220 560 1160 690 1110 570 1010 540 960 452Z" fill="#5b6f96"/>
        <path d="M850 372 900 330 1010 312 1240 306 1370 326 1424 366 1290 400 1210 384 1150 430 1060 392 960 406Z" fill="#48b04f"/>
        <path d="M1150 430 1210 384 1290 400 1340 440 1290 540 1220 560 1160 690 1170 560Z" fill="#8296bb"/>
        <path d="M940 330V214L965 160 990 214V322ZM1010 316V130L1046 40 1082 130V312ZM1090 312V70L1140-70 1190 70V310ZM1204 310V150L1236 74 1268 150V314ZM1284 320V236L1306 188 1328 236V326Z" fill="#dfe9f7"/>
        <path d="M940 330V214L965 160V326ZM1010 316V130L1046 40V314ZM1090 312V70L1140-70V311ZM1204 310V150L1236 74V312ZM1284 320V236L1306 188V322Z" fill="#8fa9d4"/>
        <path d="M932 216 965 140 998 216ZM1000 132 1046 14 1092 132ZM1080 72 1140-108 1200 72ZM1196 152 1236 52 1276 152ZM1277 238 1306 170 1335 238Z" fill="#f07c1d"/>
        <path d="M932 216 965 140V216ZM1000 132 1046 14V132ZM1080 72 1140-108V72ZM1196 152 1236 52V152ZM1277 238 1306 170V238Z" fill="#b9480f"/>
        <path d="M920 334V270H1350V330Q1130 296 920 334Z" fill="#c3d3ec"/><path d="M920 270H1350V282H920Z" fill="#fff"/>
        <path d="M1112 306V262Q1140 232 1168 262V305Z" fill="#2c426e"/>
        <path d="M1328 344 1366 340 1376 700 1346 780 1330 700Z" fill="#fff" opacity=".85"/>
      </g></g>
      ${cloud(860, 800, .95, '#fff', '#b6dff7')}${cloud(1420, 830, 1.15, '#fff', '#b6dff7')}
      ${sparks(16, ['#ffffff', '#ffe27a'])}
      ${ledge('#1d5a43', '#86dc62')}
      ${hunter({ body: '#152447', mid: '#33508e', rim: '#ffffff', blade: '#e4fbff', scarf: '#ff8a1f' })}`,

    throne: (id) => {
      const star = (r, n, k) => 'M' + Array.from({ length: n }, (_, i) => at(r, -Math.PI / 2 + i * k * 2 * Math.PI / n)).join('L') + 'Z';
      const teeth = Array.from({ length: 60 }, (_, i) => `M${at(i % 5 ? 372 : 350, i * Math.PI / 30)}L${at(392, i * Math.PI / 30)}`).join('');
      const spire = (x, base, w, h, a, b) => `<path d="M${x - w} ${base}V${base - h * .55}L${x - w * 1.25} ${base - h * .6} ${x - w * .5} ${base - h * .72} ${x} ${base - h} ${x + w * .5} ${base - h * .72} ${x + w * 1.25} ${base - h * .6} ${x + w} ${base - h * .55}V${base}Z" fill="${a}"/><path d="M${x} ${base}V${base - h}L${x + w * .5} ${base - h * .72} ${x + w * 1.25} ${base - h * .6} ${x + w} ${base - h * .55}V${base}Z" fill="${b}"/><path d="M${x - w * .22} ${base - h * .3}V${base - h * .48}L${x} ${base - h * .56} ${x + w * .22} ${base - h * .48}V${base - h * .3}Z" fill="#ffb52e"/>`;
      return `<defs>${sky(id, [[0, '#14030a'], [.6, '#6a0b1d'], [1, '#e0432a']])}</defs>${field(`url(#${id})`)}
      <circle cx="${CX}" cy="${CY - 30}" r="300" fill="#ffc34a"/><circle cx="${CX - 26}" cy="${CY - 48}" r="262" fill="#ffe08a"/>
      <g transform="translate(${CX} ${CY - 30})" fill="none" stroke="#ff6a3a" stroke-width="5">
        ${spin('s1', `<circle r="398"/><circle r="336"/><path d="${teeth}"/>`)}
        ${spin('s2 back', `<path d="${star(334, 7, 3)}"/>`)}
      </g>
      ${towers(770, 40, 170, '#4a0716', 80)}
      ${spire(800, 860, 48, 420, '#2c0510', '#480a1b')}${spire(1460, 860, 50, 450, '#2c0510', '#480a1b')}
      ${spire(930, 860, 60, 590, '#200309', '#3a0715')}${spire(1335, 860, 60, 610, '#200309', '#3a0715')}
      <path d="M700 1100 760 780 1010 740 1040 560 1130 480 1220 560 1250 740 1500 780 1580 1100Z" fill="#180207"/>
      ${sparks(36, ['#ffd36b', '#ff5a2b'])}
      ${ledge('#0f0105', '#ff7a35')}
      ${hunter({ body: '#120207', mid: '#5c0d20', rim: '#ffd977', blade: '#fff3cf', scarf: '#e0162f' })}`;
    },

    ink: () => {
      let d = '';
      for (let i = 0; i < 230; i++) {
        const a = rnd(0, Math.PI * 2), r = rnd(290, 480), w = rnd(.002, .013);
        d += `M${f(CX + r * Math.cos(a))} ${f(CY + r * Math.sin(a))}L${f(CX + 2100 * Math.cos(a - w))} ${f(CY + 2100 * Math.sin(a - w))} ${f(CX + 2100 * Math.cos(a + w))} ${f(CY + 2100 * Math.sin(a + w))}Z`;
      }
      let dots = '';
      for (let y = 0; y < 19; y++) for (let x = 0; x < 19; x++) {
        const px = (x - 9 + (y % 2) / 2) * 36, py = (y - 9) * 31, dist = Math.hypot(px, py);
        if (dist < 300) dots += `<circle cx="${CX + px}" cy="${CY + py}" r="${f(3 + (py + 300) / 46)}"/>`;
      }
      return `${field('#fff')}
      <path class="jitter" d="${d}" fill="#111"/>
      <circle cx="${CX}" cy="${CY}" r="296" fill="#e3122b"/>
      <g fill="#a80a1e">${dots}</g>
      <path d="M560 1100 700 700 780 760 860 640 900 800Z M1640 1100 1540 640 1470 740 1400 660 1380 820Z" fill="#111" stroke="#fff" stroke-width="7"/>
      ${ledge('#111', '#fff')}
      ${hunter({ body: '#0c0c0c', mid: '#5b5b5b', rim: '#ffffff', blade: '#ffffff', scarf: '#ffe03a' })}`;
    },
  };

  let uid = 0;
  return (world, thumb) => {
    seed = 7;
    const portrait = !thumb && innerWidth < 760;
    const box = thumb ? '700 196 860 290' : portrait ? '800 -560 660 1430' : `0 0 ${W} ${H}`;
    return `<svg viewBox="${box}" preserveAspectRatio="${thumb ? 'xMidYMin' : portrait ? 'xMidYMax' : 'xMaxYMax'} slice" class="${thumb ? 'is-still' : ''}">${worlds[world]('sky' + uid++, portrait)}</svg>`;
  };
})();
