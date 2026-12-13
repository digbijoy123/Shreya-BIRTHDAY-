# A Little World Made for Shreya ♡

A mobile-first React + Vite romantic scrapbook with:
- Animated ribbon-and-heart introduction with an arrow reveal.
- Handmade paper textures, stationery details, and floating decorations.
- Personal letter and interactive sticker surprises.
- A horizontally swipeable 12-frame vintage film reel (10 current photos + 2 ready-to-fill slots).
- Full-screen photo lightbox with touch-swipe and keyboard navigation.
- Flip-to-reveal editable love-note cards.
- Interactive gift box and editable birthday letter.
- Live Asia/Kolkata countdown with a birthday-day celebration state.
- Optional background music (never autoplayed) and reduced-motion support.

## Run locally
Install Node.js 18+, then run:

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```
Vite outputs the site to `dist/`.

## Deploy to Vercel
Import this GitHub repository. Use framework preset **Vite**, build command `npm run build`, and output directory `dist`. No environment variables are required.

## Personalize everything
Edit **`src/config.js`** to change:
- Her name, birthday date/time, and timezone.
- Opening and letter copy.
- Love-note fronts and backs.
- Photo paths and captions.
- Gift reveal, birthday message, signature, secret note, and optional music path.

### Photos
Replace `public/photos/photo-01.jpg` through `photo-10.jpg` to update the existing album. The final two frames are empty slots ready for future memories. Keep the paths in `src/config.js` aligned with the filenames.

### Optional music
Add an audio file under `public/music/` and set `musicSrc` in `src/config.js`, for example `/music/our-song.mp3`. Audio starts only after the visitor taps the music control.
