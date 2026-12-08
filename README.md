# Klinkvuist Boxing Club

A concept site for **Klinkvuist**, a fictional boxing club in an old harbour warehouse. The club, the classes, the timetable and the prices are made up.

**Live:** https://tygovansteenpaal.github.io/klinkvuist-boxing/

![Klinkvuist Boxing Club](public/images/np-gym.jpg)

## Stack

- **Vue 3** with `<script setup>` and TypeScript
- **Vite** for the dev server and build
- **GitHub Actions** builds and deploys to GitHub Pages

## Features

- Editorial hero with stretched serif type and inline section links
- A statement where every word lights up as you scroll (a computed value driven by a scroll composable)
- Class list with a floating image preview that follows the mouse
- Timetable with day tabs, filtered with a `computed` and animated with `TransitionGroup`
- Fullscreen menu overlay, parallax monogram and a staggered photo gallery
- Works on phones

## Project structure

```
src/
  App.vue
  main.ts
  styles.css
  components/       MenuOverlay, HeroLines, LitStatement, ClassList, Timetable, Gallery, Pricing, SiteFooter
  composables/      useScroll, useReveal
  data/club.ts      all content (classes, timetable, plans)
public/images/      images generated with Higgsfield
.github/workflows/  build and deploy
```

## Run it locally

```bash
npm install
npm run dev
```

Build with `npm run build`. The output goes to `dist/`.

## Credits

Concept, design and code by [Tygo van Steenpaal](https://github.com/tygovansteenpaal). Images generated with Higgsfield.
