# Shreya's Birthday Scrapbook

A mobile-first React + Vite birthday website with a heart-and-arrow reveal, personal note, interactive stickers, a 10-photo album with lightbox navigation, love-note cards, an interactive gift box, and a live countdown.

## Run locally

1. Install Node.js (18 or newer).
2. Extract this ZIP.
3. Open a terminal in the extracted `shreya-birthday-site` folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite.

## Build for deployment

```bash
npm run build
```

Vite writes the production website to `dist/`.

## Deploy to Vercel

- Push this folder to a GitHub repository.
- In Vercel, import that repository.
- Framework preset: **Vite** (usually detected automatically).
- Build command: `npm run build`
- Output directory: `dist`
- No environment variables are required.

## Personalize

Edit `src/config.js` to change the name, birthday date, and messages. The date is currently set to **December 12, 2027** (the next upcoming December 12); update the year/date if needed.

Replace images in `public/photos/` while keeping the names `photo-01.jpg` through `photo-10.jpg` to change the album. Photo captions are intentionally not included.
