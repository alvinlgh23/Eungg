# Original fonts, kept for regeneration

`public/fonts/*.ttf` are **subsets** built from these by `npm run subset:fonts`. These full files are
the only copies; they are outside `public/` so they are never served.

Regenerate after changing any on-screen copy that could introduce a character the subsets do not
carry — a new menu label, a new sticky-note string, a renamed wordmark:

```sh
npm run subset:fonts
```

The character sets live in `scripts/subset-fonts.mts`. Korean, Japanese and Chinese are deliberately
absent: the `:lang()` stacks in `app/globals.css` hand those to system faces, and so do the language
selector's own option labels.

Licences (OFL) are in this folder and in `public/fonts/`, as the licence requires them to travel
with the fonts.
