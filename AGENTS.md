# Agent notes

## Dev server

A dev server is always running on `http://localhost:4321`. **Do not start your own** (`npm run dev`, `astro dev`, `astro preview`). It would grab another port and confuse things. If the server does not respond, tell the user rather than starting one.

Pages: `/` (English, with language detection), `/en/`, `/pl/`, `/en/blog/`, `/pl/blog/`, `/en/cv/`, `/pl/cv/`.

## Testing changes

A successful `npm run build` and `npm run check` are not enough for UI changes. Also **visit the pages in a real browser** using the `playwright-cli` skill (`.pi/skills/playwright-cli/SKILL.md`; read it first):

- Open the page you changed (for example `http://localhost:4321/en/` and `/pl/`), not only the home page when you touched something else.
- Check that it renders, that the text is in the right language, and that there are no console errors.
- Check the interactions you touched, such as the language picker and anchor links.
- Check at least one desktop and one mobile viewport (the layout changes at 1100px and 760px).

## Other commands

- `npm run check` runs `astro check` (type errors, including missing translations).
- `npm run build` builds to `dist/`.
- Astro 7 needs Node >= 22.23. Use the flake's Node 24 (`nix develop`) if the default `node` is older.

## i18n

Short strings live in each component's frontmatter as `i18n(Astro.currentLocale, { en: {...}, pl: {...} })`. Long prose lives in Markdown under `src/content/`. See `plan.md` for the reasoning.
