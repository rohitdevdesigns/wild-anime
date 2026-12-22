# Wild Anime

A library of anime-style UI components. No build step: open `index.html`, or host the folder on any static host.

- `components/*.js`: the components, one file per chapter
- `registry.js`: the four chapters and their preview backgrounds
- `scene.js`: the hero artwork, generated as SVG
- `app.js`, `styles.css`: the site itself

## Add a component

Add a call to `WA.add({...})` in one of the files in `components/`:

| Field | Meaning |
| --- | --- |
| `id`, `name`, `about` | Link slug, title, one-line description |
| `world` | `shadow`, `sky`, `throne` or `ink` |
| `type` | Filter name. A new value creates a new filter |
| `vars` | Editable colours: `[['--glow', 'Glow', '#4cc3ff']]`. Declare each in `css` exactly as `--glow: #4cc3ff;` |
| `html`, `css`, `js` | The code people copy. Prefix classes with `wa-` |
| `wide`, `full` | Optional: double-width card, edge-to-edge preview |
| `font` | Optional: Google Font the component uses |
| `demo` | Optional: script that runs only in the preview |

## Licence

[MIT](LICENSE). Free to use, including in commercial projects, as long as the copyright notice stays with the code.
