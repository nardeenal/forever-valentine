# Forever Valentine

## Overview
An immersive, editorial-style Valentine's love website. Black and red theme inspired by Acne Studios magazine aesthetics. Features vintage love letters from around the world, a love songs radio section, and builds to the final question: "Will you be my forever Valentine?"

## Architecture
- **Frontend-only experience** - Single page scrolling site with no backend data requirements
- **Framework**: React + Vite + TypeScript
- **Styling**: Tailwind CSS with custom dark theme (black/red)
- **Animations**: Framer Motion for scroll-triggered reveals, parallax, and ambient effects
- **Fonts**: Playfair Display (serif headlines), Cormorant Garamond (serif body), Space Mono (mono accents), Inter (sans), Lora (serif)

## Key Sections
1. **Hero** - Full-screen editorial masthead with "Forever Valentine" title, ambient glow
2. **Editorial Quote** - Rotating love phrases
3. **Love Letters** - 8 vintage love letters from France, Japan, Brazil, India, Italy, Morocco, Argentina, Greece
4. **Animated Quote Carousel** - Cycling poetic phrases
5. **Radio Valentine** - Love songs list with animated equalizer bars
6. **Every Day Is Love** - Statistics section (365 days, 8760 hours, infinity reasons)
7. **Worldwide Love Ticker** - Scrolling "I love you" in many languages
8. **Final Question** - "Will you be my forever Valentine?" with heart reveal
9. **Footer** - "Forever & Always"

## Project Structure
- `client/src/pages/home.tsx` - Main immersive page with all sections
- `client/src/index.css` - Custom dark theme (black/red editorial)
- `client/src/App.tsx` - Router setup
- `server/routes.ts` - Minimal Express server (no API routes needed)

## Theme
- Background: Near-black (#0a0a0a)
- Accent: Red (hsl 0 85% 40%)
- Text: White at various opacities for hierarchy
- Fonts: Serif for headlines/quotes, mono for labels/metadata
