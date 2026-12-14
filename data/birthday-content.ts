/**
 * ============================================================
 *  TO MY FOREVER — CENTRAL CUSTOMIZATION FILE
 * ============================================================
 *  This is the ONLY content file you need to edit to
 *  personalize the entire experience. Replace texts, image
 *  URLs and the video / audio paths below.
 *
 *  HOW TO REPLACE ASSETS:
 *  1. Photos: put your files in /public/images/... and set
 *     the "src" to "/images/memories/my-photo.jpg" etc.
 *  2. Video: put your file in /public/videos/ and set
 *     videoSrc to "/videos/our-video.mp4".
 *  3. Music: put your file in /public/audio/ and set
 *     musicUrl to "/audio/our-song.mp3".
 *  4. The secret password is NOT here — it lives in the
 *     server environment variable LOVE_PASSWORD (see .env).
 * ============================================================
 */

export const couple = {
  herName: 'My Love',
  yourSignature: 'Forever Yours',
  websiteTitle: 'TO MY FOREVER',
  tagline: 'A Letter Written With Love. A Memory Made Forever.',
};

/* ---------- STAGE 01 · WHITE ROSE BOUQUET ---------- */
export const bouquetStage = {
  mainMessage: 'Something beautiful for someone beautiful...',
  subMessage:
    "I know how much you love white roses. So before anything else, here's a little bouquet just for you.",
  footnote: 'These roses may be virtual, but the love behind them is real.',
  admireButton: 'Admire Your Roses',
  admireReveal: 'Every rose reminds me of how special you are.',
  continueButton: "There's Something More For You",
  // Replace with your own bouquet photo (portrait works best):
  // e.g. "/images/bouquet/our-bouquet.jpg"
  bouquetImage:
    'https://images.pexels.com/photos/36230878/pexels-photo-36230878.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

/* ---------- STAGE 02 · SECRET ENVELOPE ---------- */
export const envelopeStage = {
  message: 'You have received a special delivery...',
  subMessage: 'A little surprise is waiting for you.',
  instruction: 'Tap the red seal to open.',
};

/* ---------- STAGE 03 · PASSWORD ---------- */
export const passwordStage = {
  title: "Before opening this letter, prove that you're the only person who should read it.",
  placeholder: 'Our little secret...',
  unlockButton: 'Unlock the Letter',
  wrongMessage: "Oops! That's not our little secret. Try again, my love!",
  hint: "Hint: it's the word only we know.",
};

/* ---------- STAGE 05 · HANDWRITTEN LETTER ---------- */
export const letterStage = {
  paperTitle: 'A Letter From My Heart',
  // REPLACE with your own personal message. Each string is one
  // "line" revealed by the pen animation. Blank string = spacing.
  lines: [
    'My Dearest Love,',
    '',
    'Happy Birthday to the most beautiful person in my world.',
    '',
    'Today is not just another day. It is the day someone incredibly special came into this world, and I am so grateful that our paths crossed.',
    '',
    'Every smile, every conversation, and every little moment with you means more to me than words can explain.',
    '',
    'I may not always be perfect, but one thing I want you to know is that you are someone I genuinely cherish.',
    '',
    'I hope this new chapter of your life brings endless happiness, beautiful memories, success, and everything your heart wishes for.',
    '',
    'Thank you for being part of my life.',
    '',
     'Wish you a happy birthday Ammachi , chlamani, ne enda life la vanthu ithoda 3 years akuthu , life la vanthu 4 years achu but this birthday 3rd birthday with me ',
    '',
     'Sari evelo struggle ah thandi inga vanthu irukai, nan una kekirthu epavum , engajum , nala padi amma please, nan ithaje kenchidu irukan padi padi endu',
    '',
     'Family la evalo prb iruku ,elam enagu therium ana unagu irukira palam unda padipu vidirtha , sari elam pathukalam. ',
    '',
    'adutha adutha step ku step by step ah 2 perum sernthu povam , vadiva plan panuvam , year end la read panirai, next year la iruntu fresh ah start panuvam, niraja seiyanum endu asapdan but amma nikira endu ondum seija elama poidu, but ok enala mudinchathu ithelam, accept panu ammachi',
    '',
    'itha readpani mudi unagu life la expect panatha gift ondu iruku, i do not know , value ah ila ah endu theriyala unagu ipidi tharanum endu asapadan , so i gifted. to you ',
    '',
     'thirupavum many more happy returns of the day dangamani , unda kanavukal elam nanavu akanum , nalatha elam nadakum , sari niraja adikalam but kuda kathaikala',
    '',
     'mudichu koliran ammachi , love you so much amma , awwwwwwwaaaaaahhhhhh.',
    '',

    'With all my love,',
    'KajiSK',
  ],
  replayLabel: 'Watch it be written again',
  // Signature appears at the bottom right of the paper.
  signature: 'Forever Yours',
};

/* ---------- STAGE 06 · READING CONFIRMATION ---------- */
export const confirmationStage = {
  question: 'Did you read my little heart completely?',
  yesButton: "Yes, I've read every word",
  rereadButton: 'I want to read it again',
  thanksMessage:
    "Thank you for reading my heart. But wait... there's one more surprise for you!",
};

/* ---------- STAGE 07 · EYE REVEAL + VIDEO ---------- */
export const eyeStage = {
  message: "There's something special I saved just for you...",
  buttonLabel: 'Open Your Final Surprise',
};

export const videoStage = {
  // REPLACE: upload your video to /public/videos/ and set this
  // to "/videos/our-video.mp4" (or a full https:// URL).
  videoSrc: '/videos/BDAY_FINAL.mp4',
  // REPLACE: your own poster image at /public/images/video-thumbnail/
  poster:
    'https://images.pexels.com/photos/12655276/pexels-photo-12655276.jpeg?auto=compress&cs=tinysrgb&w=1600',
  caption: 'A little piece of us, made to make you smile.',
};

/* ---------- STAGE 08 · MEMORIES GALLERY ---------- */
export const galleryStage = {
  title: 'A Thousand Memories, One Beautiful Story.',
  subtitle: 'Click any memory to hold it a little closer.',
  // REPLACE with your own photos + captions.
  photos: [
    {
      src: 'https://images.pexels.com/photos/7312107/pexels-photo-7312107.jpeg?auto=compress&cs=tinysrgb&w=900',
      caption: 'The day everything felt right.',
    },
    {
      src: 'https://images.pexels.com/photos/21606905/pexels-photo-21606905.jpeg?auto=compress&cs=tinysrgb&w=900',
      caption: 'Your laugh is my favourite sound.',
    },
    {
      src: 'https://images.pexels.com/photos/6343599/pexels-photo-6343599.jpeg?auto=compress&cs=tinysrgb&w=900',
      caption: 'Every sunset is better with you.',
    },
    {
      src: 'https://images.pexels.com/photos/4629925/pexels-photo-4629925.jpeg?auto=compress&cs=tinysrgb&w=900',
      caption: 'Us, being absolutely ridiculous.',
    },
    {
      src: 'https://images.pexels.com/photos/10099212/pexels-photo-10099212.jpeg?auto=compress&cs=tinysrgb&w=900',
      caption: 'Hand in hand, always.',
    },
    {
      src: 'https://images.pexels.com/photos/4746224/pexels-photo-4746224.jpeg?auto=compress&cs=tinysrgb&w=900',
      caption: 'My happiest place is next to you.',
    },
  ],
};

/* ---------- STAGE 09 · LOVE STORY TIMELINE ---------- */
export const timelineStage = {
  title: 'Every Little Moment Matters.',
  subtitle: 'Scroll through our story.',
  // REPLACE with your real dates, moments and photos.
  entries: [
    {
      date: 'The Beginning',
      title: 'The day we first met',
      description:
        'The world quietly changed its axis, and I had no idea my favourite chapter had just begun.',
      image:
        'https://images.pexels.com/photos/38606526/pexels-photo-38606526.jpeg?auto=compress&cs=tinysrgb&w=1000',
    },
    {
      date: 'First Words',
      title: 'Our first conversation',
      description:
        'Hours felt like minutes. I remember not wanting that conversation to ever end.',
      image: '',
    },
    {
      date: 'Captured',
      title: 'Our first photograph together',
      description:
        'One frame, one heartbeat, one moment I now keep forever.',
      image:
        'https://images.pexels.com/photos/15986554/pexels-photo-15986554.jpeg?auto=compress&cs=tinysrgb&w=1000',
    },
    {
      date: 'Unforgettable',
      title: 'Our most memorable day',
      description:
        'A day so perfect that even time seemed to slow down just to watch us smile.',
      image: '',
    },
    {
      date: 'Always',
      title: 'Our happiest moments',
      description:
        'Not the big things — the little things. The inside jokes, the quiet mornings, the "look at this" texts.',
      image:
        'https://images.pexels.com/photos/19132647/pexels-photo-19132647.jpeg?auto=compress&cs=tinysrgb&w=1000',
    },
    {
      date: 'Today',
      title: 'Another beautiful chapter',
      description:
        'And the story is only getting started. Happy birthday, my love.',
      image: '',
    },
  ],
};

/* ---------- STAGE 10 · BIRTHDAY CELEBRATION ---------- */
export const celebrationStage = {
  title: 'Happy Birthday, My Love!',
  cakeInstruction: 'Tap each candle to blow it out...',
  wishMessage: 'Your wish has been sent to the stars.',
  finalMessage: [
    "Distance, time, and everything in between... nothing changes how special you are to me.",
    "Here's to more memories, more laughter, more happiness, and more beautiful moments together.",
    'I love you!',
  ],
  closing: 'Forever Yours.',
};

/* ---------- BACKGROUND MUSIC ---------- */
export const musicConfig = {
  // REPLACE: put your song at /public/audio/our-song.mp3 and set
  // this to "/audio/our-song.mp3". Leave empty to hide the player.
  tracks: ['/audio/our-song.mp3'],
  label: 'Our song',
};
