# Mahitha's Birthday Scrapbook ♡

A Pinterest-inspired digital scrapbook & coquette birthday moodboard built for **Mahitha** (January 5, 2027) using React, Vite, Tailwind CSS, and Framer Motion.

## Customizing Content (`src/config/birthdayConfig.ts`)

All names, nicknames, messages, Polaroid metadata, `Open When...` envelopes, and secret surprise settings live in one configuration file:

- `src/config/birthdayConfig.ts`

### Replacing Photos

1. **Directly in the website:** Click **upload your own photo** in the *Our Little Memories* section, or click the camera icon on any existing Polaroid to swap its photo and edit its handwritten caption inline.
2. **Replacing placeholder files:** Replace `public/photos/memory-1.jpg` through `memory-6.jpg` with your own photos (or update `memories.items` in `src/config/birthdayConfig.ts`).

## Commands

```bash
npm install
npm run dev
npm test
npm run build
```
