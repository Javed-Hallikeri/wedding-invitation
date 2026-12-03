# Wedding Invitation (Next.js 15, frontend-only)

Premium animated invitation: envelope cover, hero, couple, countdown, events + calendar, love story, gallery lightbox, optional gift info, music player, light/dark theme. No backend, database, RSVP or guestbook.

## Run
```bash
npm install        # also generates package-lock.json
cp .env.example .env.local
npm run dev        # http://localhost:3000/?to=Javed%20Hallikeri
npm run typecheck && npm run lint && npm run build
```

## Customize (everything lives in `data/wedding.ts`)
Names, bios, event dates (ISO with timezone offset, e.g. `2027-02-14T11:00:00+05:30`), venues, Maps URLs, story, gallery, music, gift, social links.
- **Images:** upload to Cloudinary, put the public IDs in the config, and set `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`. Sample IDs use Cloudinary's public `demo` cloud.
- **Music:** add your file at `public/audio/music.mp3` (not included; the player hides itself if the file is missing). Use music you have rights to.
- **Gift section:** hidden unless `NEXT_PUBLIC_SHOW_GIFT=true`. Replace the sample bank details first. Anything in this file is public in the browser bundle.
- **Guest links:** `/?to=Name%20Here`. Names are sanitized and capped at 60 characters; missing means "Guest".

## Deploy to Vercel
1. Push to GitHub. 2. Import the repo at vercel.com/new (Next.js is auto-detected). 3. Add the env vars from `.env.example` (set `NEXT_PUBLIC_SITE_URL` to your final URL). 4. Deploy.

## Status
This code was written without running `npm install`, so type-check, lint, build and browser tests have **not** been run. Run the commands above first and fix anything they report.
