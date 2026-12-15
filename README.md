# A Christmas for You

An anonymous Christmas keepsake with five letters, a five-scene full-screen gift carousel and animated envelope, continuous Christmas music, and a printable QR invitation. Built with React, TypeScript, Vite, GSAP, Motion and Howler.

## Run

```sh
npm install
npm run dev
npm run build
npm run preview
```

Letter content is in `src/data/messages.ts`. The site contains no personal photograph, recipient name, or voice recordings. Christmas music plays across the introduction, letters and finale. Browsers may require the first interaction before playback. Sound settings provide music, effects, volume and mute controls.

## Music

Jingle Bells (Calm), Kevin MacLeod, licensed CC BY 4.0. A locally hosted 96 kbps copy repeats continuously. Attribution and source links are in `public/music-credits.html` and `public/audio/music/LICENSE.md`.

## QR invitation

Open `/gift-card.html`, enter the published HTTPS website address and create the QR code. Download a 300 DPI PNG or SVG QR, or print a 2 × 3.5 inch card at the top-left of A4. Print at 100% with background graphics enabled. Test the printed QR on a phone.

Published site: https://letter-ten-theta.vercel.app/

## Optional visit notice and reply

The existing Vercel `api/contact` endpoint exposes an activated opaque FormSubmit endpoint. Set `FORMSUBMIT_FORM_ID` and `FORMSUBMIT_ACTIVATED=true` in Vercel. The visitor sees a disclosure and can leave an optional reply at the end. A visit notice is not proof of who opened the page. Add `?preview=1` to suppress visit notices during review. Local preview has no server endpoint.

## Checks and deployment

`npm run build` checks TypeScript and creates the production bundle. Playwright tests cover the Christmas journey, responsive layout, music continuation and looping, contact configuration and printable/decodable QR output. Deploy through the repository's existing Vercel integration.
