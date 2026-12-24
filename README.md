# Hammad Meer's portfolio

An animated, single-page portfolio built with Next.js 14, React and TypeScript.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

- `content/site.ts`: every project, job, tool, link and contact detail. Edit this to update the site.
- `app/page.tsx`: the page, scene by scene.
- `components/Director.tsx`: the one script that runs all animation. It moves the diamond between `<Dock />` marks and gives each `data-scene` its scroll progress as `--p` and `--q`, which `app/globals.css` turns into motion.
- `brand/`: logo files and usage guide.

Visitors who ask their device for less motion get the same page without animation.
