# FC Punjab – Next.js starter

Starter project inspired by the provided Figma mockups.

## Stack
- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide Icons

## Pages
- `/` Home
- `/achievements`
- `/team`
- `/story`
- `/contact`

## Launch locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`

## Notes
- The visual structure already matches the dark premium football direction from the mockups.
- Placeholder gradient blocks are ready to be replaced with real exported images from Figma.
- Contact form is UI-only for now. To make it functional, connect it to Formspree, Resend, a custom API route or your preferred backend.
- If you want full fidelity, replace placeholder text/content with the exact copy and assets from the Figma file.

## Next improvements
- Add real images/video assets from Figma exports
- Connect CMS (Sanity, Prismic, Strapi, etc.)
- Add working contact API
- Add advanced scroll animations and page transitions
- Deploy on Vercel or OVH
# punjabfc
# punjabfc
# punjabfc

## Vestiaire 3D

Le vestiaire 3D (maillots des joueurs en 3D) est un projet Astro rangé dans `vestuario-3d/`. Il est compilé dans `public/vestiaire` et s'affiche sur `/maillots` (sous le menu) et sur `/vestiaire` (plein écran).

```bash
npm run vestiaire   # à relancer après chaque changement d'effectif, de stats ou de maillot
```

Il faut Node 22 ou plus. Effectif, stats, textes et maillots : voir `vestuario-3d/PUNJAB.md`.
