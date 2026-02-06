# Forever Valentine

## Overview
An immersive, editorial-style Valentine's love website personalized for M & N. Black and red theme inspired by Acne Studios magazine aesthetics. Features vintage love letters from around the world (with special focus on Saudi Arabia/Medina, Turkey/Istanbul, and Palestine/Jerusalem), a clickable love songs radio with YouTube playback, vintage B&W romance video section, and builds to the final question: "Will you be my forever Valentine?"

## Architecture
- **Frontend-only experience** - Single page scrolling site with no backend data requirements
- **Framework**: React + Vite + TypeScript
- **Styling**: Tailwind CSS with custom dark theme (black/red)
- **Animations**: Framer Motion for scroll-triggered reveals, parallax, and ambient effects
- **Music**: YouTube iframe embeds for seamless song playback with sticky player controls
- **Videos**: YouTube embed cards for vintage romance clips
- **Fonts**: Playfair Display (serif headlines), Cormorant Garamond (serif body), Space Mono (mono accents), Inter (sans), Lora (serif)

## Key Sections
1. **Hero** - Full-screen editorial masthead with M & N monogram, "Forever Valentine" title, "From Istanbul to Al-Madinah" subtitle
2. **Editorial Quote** - Mediterranean to Medina divider
3. **Love Letters** - 10 vintage love letters: Saudi Arabia (Medina), Turkey (Istanbul), Palestine (Jerusalem), France, Japan, Brazil, India, Italy, Argentina, Greece. Cultural letters highlighted with red borders.
4. **Animated Quote Carousel** - Cycling poetic phrases referencing M & N
5. **Radio Valentine** - 16 clickable love songs from worldwide (including Turkish "Seni Seviyorum", Arabic "Ahwak", "Enta Omri"), with sticky player bar (prev/pause/next), animated equalizer
6. **Reels of Romance** - 3 vintage B&W YouTube video cards (slow dancing, kissing, hand-holding)
7. **Every Day Is Love** - Statistics section (365 days, 8760 hours, infinity reasons)
8. **M & N Section** - Personal section showing Istanbul-to-Al-Madinah connection
9. **Worldwide Love Ticker** - Scrolling "I love you" in many languages including Turkish "Seni seviyorum" and Arabic, with "M & N" in the ticker
10. **Final Question** - "Will you be my forever Valentine?" with heart reveal and M & N monogram
11. **Footer** - "Forever & Always, M & N"

## Personalization
- Initials **M & N** woven throughout: hero monogram, masthead, side markers, ticker, quotes, footer
- **N's name means "cloud"** — cloud imagery and metaphors woven throughout: hero subtitle, editorial divider, M & N section, editorial carousel quote, final question intro, stats section, footer. Subtle animated cloud shapes drift in hero background.
- Cultural love letters from **Medina**, **Istanbul**, and **Jerusalem**
- Turkish and Arabic love songs in the radio
- "M & N" floating as ambient text
- "Est. The Day M Met N" in hero masthead
- Dedicated M & N section: "Two letters. Two cities. Two hearts." with cloud meaning reveal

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
