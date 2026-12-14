# TO MY FOREVER

A cinematic, multi-stage romantic birthday surprise website. She moves through
eleven connected scenes: a white rose bouquet, a sealed envelope, a password
lock, the envelope opening, a handwritten letter that writes itself, a reading
confirmation, an eye that opens onto a secret video, a polaroid memories
gallery, a love-story timeline, and a final birthday cake with candles to blow
out.

## Customizing everything (the only file to edit)

**`data/birthday-content.ts`** holds every text, photo, caption, timeline entry
and media link. Open it and replace the sample content — each section is
labelled with the stage it belongs to.

### Replacing assets

| What            | Where to put the file                  | Where to point the config                       |
| --------------- | -------------------------------------- | ----------------------------------------------- |
| Bouquet photo   | `public/images/bouquet/`               | `bouquetStage.bouquetImage`                     |
| Your video      | `public/videos/our-video.mp4`          | `videoStage.videoSrc: "/videos/our-video.mp4"`  |
| Video poster    | `public/images/video-thumbnail/`       | `videoStage.poster`                             |
| Memory photos   | `public/images/memories/`              | `galleryStage.photos[].src`                     |
| Timeline photos | `public/images/memories/`              | `timelineStage.entries[].image`                 |
| Background song | `public/audio/our-song.mp3`            | `musicConfig.tracks: ["/audio/our-song.mp3"]`   |

Until you add your own video and song, the video screen shows an elegant
"coming soon" placeholder and the music button stays hidden — the journey still
works end to end. The photos currently shown are free stock placeholders from
Pexels; swap them with your own.

### The secret password

The password is **not** in the content file. It lives in `.env.local`:

```
LOVE_PASSWORD=foreverandalways
```

Change it to your own word before the big day. It is only checked on the server
(`/api/unlock`), so it never appears in the browser code.

## Local development

```bash
npm install
npm run dev
```

Open the printed local URL in your browser. The default password is
`foreverandalways` until you change it.

## Deploying (Vercel)

1. Push this project to a Git repository.
2. Import it on Vercel.
3. Add the `LOVE_PASSWORD` environment variable in Vercel's project settings
   (Settings → Environment Variables).
4. Deploy. After deploying, replace the placeholder assets with your real ones
   and redeploy.

## Production testing checklist

- [ ] Bouquet appears first; "Admire Your Roses" triggers the petal burst.
- [ ] Continue button leads to the envelope; tapping the seal moves on.
- [ ] Wrong password shows the "try again, my love" message; correct one opens.
- [ ] Envelope animation plays: seal breaks, flap opens, letter slides out.
- [ ] Letter writes itself line by line; replay button works.
- [ ] Reading confirmation gates the next stage; "read it again" returns.
- [ ] Eye icon opens cinematically into the video player.
- [ ] Video plays/pauses, mutes, and goes fullscreen (add your real video).
- [ ] Gallery photos expand into the lightbox and close properly.
- [ ] Timeline entries reveal on scroll.
- [ ] Candles blow out one by one; final message and confetti appear.
- [ ] Music button appears after you add your song and starts only on tap.
- [ ] Test on a phone: all stages readable and tappable.

Built with Next.js, Tailwind CSS, Framer Motion and Lucide icons.
