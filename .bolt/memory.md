# Project memory

## Product intent & audience

- "TO MY FOREVER" — a Next.js romantic, multi-stage interactive birthday gift website for the user's girlfriend.
- Tagline: "A Letter Written With Love. A Memory Made Forever."
- Intended journey (gated, sequential stages): title splash → white rose bouquet → sealed envelope → password unlock → envelope opening → animated handwritten letter → reading confirmation → eye-icon video reveal → polaroid memories gallery → love-story timeline → birthday cake/candles finale → "Forever Yours" closing screen.
- Single primary audience; mobile-first usage expected. Built for Vercel deployment.

## Brand personality & voice

- Deeply romantic, intimate, cinematic; playful tender touches (e.g., 🥺❤️, "try again, my love!" on wrong password).
- Second-person love-letter voice throughout; emotional copywriter tone, not corporate.

## Visual design & UX direction

- Aesthetic: cinematic, warm, champagne-gold + soft rose/heart motifs; white roses as signature visual; floating rose petals, glowing effects, soft shadows.
- Polaroid-style gallery cards with click-to-expand lightbox; alternating timeline entries; animated cake with tappable candles.
- Interactions: smooth stage-to-stage transitions, entrance/reveal animations, heart bursts, cinematic eye-opening transition, candle-extinguish + confetti celebration.
- UX rules: gated progression (no skipping stages), subtle progress indicator (heart at top), replay options for key animations, loading states for media, no page reloads (single-page staged experience), touch-friendly targets, letter readable on small screens, respect `prefers-reduced-motion`, performant animations.
- Fully responsive; custom video player (poster, play/pause, fullscreen, volume, no autoplay audio).

## Decisions, constraints & rationale

- Stack per template: Next.js App Router, Tailwind, shadcn/ui, lucide-react icons; avoid extra UI/icon packages.
- All personalizable content centralized in `data/birthday-content.ts` (texts, captions, photos, timeline, video/audio refs, name) so the user replaces assets/text in one place; assets under `public/images/{bouquet,memories,gallery,video-thumbnail}`, `public/videos/`, `public/audio/`.
- Password validated server-side via `app/api/unlock/route.ts` + `lib/password-validation.ts`; secret stored in env var, never in client code; secure session handling for unlocked experience.
- Components split: `components/stages/` (one per stage: WhiteRoseBouquet, SecretEnvelope, PasswordScreen, EnvelopeOpening, HandwrittenLetter, ReadingConfirmation, EyeReveal, VideoReveal, MemoriesGallery, LoveTimeline, BirthdayCelebration) and `components/shared/` (MusicPlayer, FloatingPetals, TransitionWrapper, ProgressIndicator).
- Background music: local MP3, starts only after user interaction, floating toggle with volume, persists across stages; music button hidden until a track exists.
- Placeholder media used where personal assets unavailable (Pexels stock photos; video stage shows elegant placeholder until user supplies MP4). Build passes; README covers setup, env vars, deployment, asset replacement, testing checklist.

## Open questions & assumptions

- User must supply real personal assets: personal video (`public/videos/our-video.mp4`), song (`public/audio/our-song.mp3`), own photos, and set their own password env value before the big day.
- Assume Vercel deployment; user must mirror env vars in Vercel settings.
- Placeholder images need replacement; captions/timeline entries in config are editable drafts awaiting user personalization.