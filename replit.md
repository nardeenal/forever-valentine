# Forever Valentine

## Overview
An immersive, editorial-style Valentine's love website personalized for M & N. Black and red theme inspired by Acne Studios magazine aesthetics. Features real love letters from history's greatest romantics, a "write a letter" feature with database storage, a clickable radio with real music playback, romantic gesture images, and builds to the final question "Will you be my forever Valentine?" with Enta Omri by Umm Kulthum playing when she says yes.

## Architecture
- **Full-stack**: React frontend + Express backend with PostgreSQL database
- **Framework**: React + Vite + TypeScript
- **Database**: PostgreSQL via Drizzle ORM for user-submitted love letters
- **Styling**: Tailwind CSS with custom dark theme (black/red)
- **Animations**: Framer Motion for scroll-triggered reveals, parallax, and ambient effects
- **Music**: YouTube iframe embeds for seamless song playback with sticky player controls
- **Gesture Images**: Built-in stock images of romantic gestures (no external video embeds)
- **Fonts**: Playfair Display (serif headlines), Cormorant Garamond (serif body), Space Mono (mono accents), Inter (sans), Lora (serif)

## Key Sections
1. **Hero** - Full-screen editorial masthead with M & N monogram, "Forever Valentine" title
2. **Editorial Quote** - Poetic divider with cloud metaphor
3. **Love Letters** - 10 authentic historical love letters + user-submitted letters from database + "Write a Letter" form
4. **Animated Quote Carousel** - Cycling poetic phrases referencing M & N
5. **Radio Valentine** - 16 clickable love songs from 12 countries, with sticky player bar
6. **Gestures of Romance** - 6 stock images of romantic gestures with hover effects
7. **Every Day Is Love** - Statistics section (365 days, 8760 hours, infinity reasons)
8. **M & N Section** - Personal section with cloud meaning reveal
9. **Worldwide Love Ticker** - Scrolling "I love you" in many languages
10. **Final Question** - "Will you be my forever Valentine?" with "Yes, forever" button that triggers Enta Omri by Umm Kulthum
11. **Footer** - "Forever & Always, M & N"

## Database Schema
- **love_letters** table: id (serial PK), sender_name, recipient_name, message, created_at
- API: GET /api/letters, POST /api/letters

## Personalization
- Initials **M & N** woven throughout
- **N's name means "cloud"** — cloud imagery and metaphors throughout
- Cultural letters from Turkey, Palestine, Syria highlighted with red borders
- Turkish and Arabic love songs in the radio
- "Enta Omri" plays when she clicks "Yes" on the final question

## Project Structure
- `client/src/pages/home.tsx` - Main immersive page with all sections
- `client/src/index.css` - Custom dark theme (black/red editorial)
- `client/src/App.tsx` - Router setup
- `client/src/assets/images/` - Romantic gesture stock images
- `server/routes.ts` - Express API routes (GET/POST /api/letters)
- `server/storage.ts` - Database storage interface
- `server/db.ts` - Drizzle ORM database connection
- `shared/schema.ts` - Database schema (users, love_letters)

## Theme
- Background: Near-black (#0a0a0a)
- Accent: Red (hsl 0 85% 40%)
- Text: White at various opacities for hierarchy
- Fonts: Serif for headlines/quotes, mono for labels/metadata
