# Maison Café — Digital Menu

A static, responsive digital menu for Maison Café. Plain HTML, CSS and JavaScript — no build step.

## Run locally

From the repository root:

```powershell
python -m http.server 5510 --directory maison-cafe
```

Then open http://localhost:5510.

## Files

- `index.html` — page structure: hero, house signatures, menu, story, visit, footer, dialogs
- `styles.css` — design tokens (cream / beige / soft brown / dark chocolate), layout and responsive rules
- `script.js` — menu data, rendering, search and filters, sticky category tabs, item details, "My List"

## Motion

- Smooth scrolling uses [Lenis](https://github.com/darkroomengineering/lenis) (MIT), saved in `vendor/lenis.min.js`, so the site needs no CDN. Page links and category tabs glide to their section.
- Sections fade up as they enter, and anything that enters together is staggered. Headings with `data-split` rise word by word, and photos with `reveal-img` uncover from the bottom.
- Parallax: `data-parallax-img="0.06"` moves a photo inside its frame, and `data-parallax="-0.08"` moves an element. The number is a share of the parent's height.
- With "reduce motion" turned on in the operating system, all of this is switched off.

## Editing the menu

All items live in the `MENU` array at the top of `script.js`. Each item has:

| Field   | Meaning                                                   |
| ------- | --------------------------------------------------------- |
| `name`  | Display name                                              |
| `price` | Price in thousand rupiah (`48` → Rp 48.000)               |
| `desc`  | Short description                                         |
| `img`   | Unsplash photo id (the part after `photo-`)               |
| `temp`  | `'hot'`, `'iced'`, `'both'` (drinks only)                 |
| `tags`  | Any of `'best'`, `'veg'`, `'new'`                         |
| `notes` | Tasting notes or a helpful tip shown in the detail view   |
| `extra` | Allergen info shown in the detail view                    |

The three featured dishes are set in `SIGNATURES`, just below `MENU`.

Address, hours and contact details are placeholders in `index.html` — swap in the real ones before going live.
Photos are loaded from Unsplash. To use your own photography, put the files in an `images/` folder and change the `imgUrl` helper in `script.js` to build paths into it.
