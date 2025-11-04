## Star Rangers: The Neon Orbit

A cinematic pitch site for an original animated series, crafted for a cartoon channel. Built with Next.js 14 and Framer Motion, the experience highlights a teaser bumper, season arc beats, character spotlights, and launch strategy collateral — ready for deployment on Vercel.

### Local Development

```bash
npm install
npm run dev
```

Navigate to `http://localhost:3000` to view the site in development mode.

### Production Build

```bash
npm run build
npm start
```

This produces the optimized build served from `.next/`.

### Linting

```bash
npm run lint
```

Ensures the project adheres to Next.js ESLint defaults.

### Stack

- Next.js 14 (App Router)
- React 18
- Framer Motion for animation
- Google Fonts (Nunito Sans)

### Project Highlights

- Animated hero headline with orbiting planets and show metadata.
- Interactive teaser panel simulating the first channel bumper.
- Episode arc grid with stakes and hooks for the pilot season.
- Character spotlight cards featuring animated avatars.
- Launch and distribution timeline with motion cues.

### Deployment

The project is configured for direct deployment to Vercel. Use the provided CLI command:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-993b6868
```

Once deployed, verify the production URL:

```bash
curl https://agentic-993b6868.vercel.app
```
