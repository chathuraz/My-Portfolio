# Chathura Sajeewa: portfolio

Portfolio of Chathura Sajeewa, Associate Software Engineer (Laravel) at 7Needle, Colombo.

A 3D ring of real project screens orbits through the name in the hero, uncoils into a helix as you scroll, and closes again at the contact form. Client projects are a horizontal run of full-height colour panels.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Change the content

Everything you read on the page (projects, roles, skills, certificates, links) is in `src/data/content.ts`. Project screenshots are in `public/work`, and the CV is `public/Chathura-Sajeewa-CV.pdf`.

## How it is put together

| File | What it does |
| --- | --- |
| `src/components/Orbit.tsx` | The three.js ring of screens and its scroll choreography |
| `src/components/Hero.tsx` | Name with letters that stretch near the cursor, drag to spin |
| `src/components/Work.tsx` | Pinned horizontal project panels |
| `src/lib/motion.ts` | Shared GSAP, Lenis and ring state |
| `src/app/globals.css` | Colours, type and layout |

Built with Next.js 14, TypeScript, GSAP ScrollTrigger, Lenis and three.js. Visitors who prefer reduced motion get a still page. The contact form uses Web3Forms, see `EMAIL_SETUP.md`.

## License

MIT
