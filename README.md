# Mall of America — Interactive Digideck

A fully interactive, Digideck-style browser-based sales presentation for **Mall of America** — North America's largest retail and entertainment complex.

## Live Demo

> Coming soon on Vercel

**Local Development:** Run `npm run dev` and open [http://localhost:3000](http://localhost:3000)

## What This Is

A **slide deck engine** (not a scrollable website). Full-screen slides, chapter-based navigation, keyboard controls, cinematic transitions — modeled on the Digideck format used by Caruso, TD Garden, and Celebrity Cruises.

## Tech Stack

| Layer      | Technology                                 | Version      |
| ---------- | ------------------------------------------ | ------------ |
| Framework  | Next.js (App Router)                       | 14.2.5       |
| Runtime    | React                                      | 18.x         |
| Styling    | Tailwind CSS                               | 3.4.1        |
| Animation  | Framer Motion                              | 11.3.0       |
| Icons      | Lucide React                               | 0.400.0      |
| Utilities  | clsx                                       | 2.1.1        |
| Language   | TypeScript                                 | 5.x          |
| Linting    | ESLint                                     | 8.x          |
| Fonts      | Playfair Display · Outfit · JetBrains Mono | Google Fonts |
| State      | React Context + Hooks                      | Built-in     |
| Deployment | Vercel                                     | —            |
| IDE        | VS Code + GitHub Copilot                   | Recommended  |

## AI Tools Used

| Tool                  | Usage                                     |
| --------------------- | ----------------------------------------- |
| GitHub Copilot        | Component scaffolding, logic completion   |
| Claude (Anthropic)    | Architecture, deck content, design system |
| Midjourney / Ideogram | AI-generated backgrounds and renders      |

## Navigation

- **Arrow keys** ← → navigate between slides
- **Space / Enter** advance forward
- **Chapter pills** (top bar) jump to any chapter
- **Hamburger menu** (top right) full chapter overview
- **Click zones** (left/right screen edges) prev/next

## Structure

```
8 Chapters · 21 Slides total

01 Welcome        → 2 slides (Cinematic hero · Overview)
02 Why MOA        → 3 slides (Stats · Demographics · Location)
03 Retail         → 3 slides (Intro · Tenants · Luxury)
04 Entertainment  → 2 slides (Intro · Attractions)
05 Dining         → 2 slides (Intro · Concepts)
06 Events         → 3 slides (Intro · Venues · Booking)
07 Sponsorship    → 2 slides (Intro · Tiers)
08 Leasing        → 3 slides (Intro · Paths · CTA)
```

## Setup

### Prerequisites

- **Node.js** 18.17 or later
- **npm** 9.x or later (or yarn/pnpm)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/moa-digideck.git
cd moa-digideck

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The deck will hot-reload on file changes.

### Available Scripts

```bash
npm run dev      # Start development server (port 3000)
npm run build    # Build for production
npm start        # Run production build locally
npm run lint     # Run ESLint checks
```

### Project Structure

```
moa-digideck/
├── app/                    # Next.js app directory (layouts, pages)
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout wrapper
│   └── page.tsx           # Main deck entry point
├── components/
│   ├── engine/            # Deck engine (controls, transitions, cursor)
│   │   ├── ChapterNav.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Deck.tsx (main orchestrator)
│   │   ├── SlideControls.tsx
│   │   ├── SlideRenderer.tsx
│   │   └── SlideTransition.tsx
│   ├── slides/            # 13 slide components (8 chapters)
│   └── ui/                # Reusable UI atoms (buttons, pills, etc.)
├── lib/
│   ├── deckContext.tsx    # React Context (navigation state)
│   └── slides.ts          # Slide metadata & routing
├── public/                # Static assets (MP4, JPG images)
│   ├── intro.mp4          # Hero video
│   ├── nicklodeon.jpg     # Entertainment attraction cards
│   ├── sealife.jpg
│   ├── flyover.jpg
│   ├── crayosola.jpg
│   ├── hungtington.jpg    # Event venue photos
│   └── Atrium.jpg
├── tailwind.config.js     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies & scripts
```

## Deploy

### Vercel (Recommended)

1. Push your repository to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **"Add New..."** → **"Project"**
4. Select your GitHub repo
5. Vercel auto-detects Next.js — no config needed
6. Click **"Deploy"**

Your deck will be live at `your-project.vercel.app`

### Environment Variables

No environment variables required for basic deployment. Remote image sources (Unsplash, Pexels) are configured in `next.config.mjs`.

### Production Build Checklist

```bash
# Build locally to test
npm run build

# Start production server
npm start
# → http://localhost:3000
```

Verify:

- [ ] All slides load without errors
- [ ] Video (intro.mp4) plays on hero slide
- [ ] Images load correctly from /public folder
- [ ] Navigation works (arrow keys, clicks, chapter pills)
- [ ] Animations are smooth (transitions, counters, hover effects)
- [ ] Responsive design works on mobile/tablet

## Design Decisions

- **Playfair Display** — editorial serif, projects confidence and luxury without being stiff
- **Obsidian/void dark palette** — cinematic, lets data and imagery breathe
- **Gold (#b8965a)** as sole accent — restraint signals premium positioning
- **Full-screen snap** — every slide fills the viewport, no scrolling, true deck UX
- **Custom cursor** — gold dot + lagging ring, small detail that signals craft
- **Chapter number watermarks** — large background numbers give editorial scale
- **Framer Motion transitions** — directional slide-fade at 650ms, feels intentional not flashy

## Troubleshooting

### Port 3000 Already in Use

```bash
# Use a different port
npm run dev -- -p 3001
```

### Node Modules Issues

```bash
# Clear npm cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Fails with TypeScript Errors

```bash
# Verify type checking
npx tsc --noEmit

# Fix common issues
npm run lint --fix
```

### Video/Images Not Loading

- Ensure all media files are in `/public` folder
- Video file: `/public/intro.mp4`
- Images: `/public/*.jpg` (nicklodeon, sealife, flyover, crayosola, hungtington, Atrium)
- Clear browser cache and hard refresh (Ctrl+Shift+R / Cmd+Shift+R)

### Animations Not Smooth / Performance Issues

- Check browser DevTools Performance tab
- Reduce animation duration in component CSS
- Disable motion on lower-end devices (prefers-reduced-motion)

### Hot Reload Not Working

- Ensure `.next` folder exists (created on first `npm run dev`)
- Try stopping dev server and restarting: `npm run dev`
- Check that no file has syntax errors

## Contributing

This deck is built for Mall of America investors. For content/design changes:

1. Create a feature branch: `git checkout -b feature/your-change`
2. Make changes and test locally
3. Commit with clear messages: `git commit -m "Add: description"`
4. Push and create a pull request

## License

Proprietary — Mall of America, Inc. All rights reserved.
