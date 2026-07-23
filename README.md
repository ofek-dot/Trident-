# Trident

A focused web app you understand in **five seconds**: one question, one input, one action.

The demo experience — **Today's One Thing** — asks a new user a single question, lets
them commit to one focus for the day, and gets out of the way. It's a working example of
the UX principle behind Trident: *clarity over clutter*.

## Why it reads in 5 seconds

- **One headline, one job** — the screen states its purpose in plain language.
- **One primary action** — a single, obvious next step (never competing buttons).
- **Progressive states** — capture → focus → finish, shown as a simple 3-step trail.
- **No signup wall** — it just works; state persists locally per day.
- **Light & dark** out of the box, keyboard-accessible, responsive down to mobile.

## Tech stack

- [Vite](https://vite.dev) + [React 18](https://react.dev) + TypeScript
- A small token-based design system in `src/index.css` (change the tokens, re-skin everything)

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build into dist/
npm run preview  # preview the production build
```

## Project structure

```
index.html          # app entry
public/trident.svg  # logo / favicon
src/
  main.tsx          # React bootstrap
  App.tsx           # the app (empty → active → done states)
  App.css           # component styles
  index.css         # design tokens (color, type, spacing, motion)
```

## Making it yours

This is a re-themeable foundation. To point it at a different product:

1. **Re-skin:** edit the CSS variables at the top of `src/index.css` (`--brand`, radii, shadows).
2. **Re-content:** change the headline, sub-copy, and steps in `src/App.tsx`.
3. **Re-wire:** swap the `FocusState` model for your own data and actions.

Tell me the actual product you have in mind and I'll grow this into it.
