# Ram Maharaj — Dual-Spectrum Portfolio

Personal portfolio for **Ram Maharaj** (Legal Name: **Ram Das**), independent full-stack AI developer and system architect based in Karachi, Pakistan.

Built with Next.js 15 App Router, React 19, TypeScript (`strict: true`), Tailwind CSS v4, Motion (`motion/react`), Lucide React, and Zod. Zero database required.

## Configuration

All editable profile constants live in `data/profile.ts`:
- `email`: Pre-filled with `maharajram32@gmail.com`
- `linkedinUrl`: `https://www.linkedin.com/in/rammaharaj`
- Replace remaining placeholder constants when ready: `[YOUR_DOMAIN]`, `[YOUR_GITHUB_URL]`, `[YOUR_UPWORK_URL]`, `[YOUR_FIVERR_URL]`, `[YOUR_CV_PDF_PATH]`.
- `SHOW_UNIVERSITY_DETAILS`: Set to `false` by default; toggle to `true` to show the single-line academic enrollment entry at the bottom of Section 05.

## Optional Email Delivery (`POST /api/inquiry`)

Configure these server-only environment variables in your host or `.env.local`:
```env
RESEND_API_KEY=
INQUIRY_TO_EMAIL=
RESEND_FROM_EMAIL=
```
When unset, the inquiry form automatically switches to a clean **clipboard fallback mode** displaying the formatted brief with one-click Copy and `mailto:` launch buttons.

## Commands

```bash
npm run dev
npm run lint
npm run build
```

See `public/media/README.md` for adding optional local video reels, project stills, and your `3:4` portrait plate.
