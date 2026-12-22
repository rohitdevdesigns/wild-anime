/* The component registry. Each file in /components calls WA.add({...}). */
const WA = {
  worlds: [
    { id: 'shadow', name: 'Shadow Gate', about: 'Dungeon rifts, system messages and cold blue auras.', stage: '#080d2b' },
    { id: 'sky', name: 'Skybound', about: 'Game HUDs, glass shards and bright open air.', stage: '#1768bd' },
    { id: 'throne', name: 'Dark Throne', about: 'Summoning circles, gilded frames and embers.', stage: '#24060e' },
    { id: 'ink', name: 'Ink Page', about: 'Speed lines, screentone and sound effects from printed manga.', stage: '#ffffff' },
  ],
  items: [],
  add(item) { this.items.push({ js: '', ...item }); },
};
