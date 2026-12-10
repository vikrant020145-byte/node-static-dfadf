export interface PolaroidMemory {
  id: string;
  /** Add a photo path (e.g. "./assets/aistudio/photo.jpg") or Google Drive link */
  imageUrl: string;
  /** Optional video URL (e.g. Google Drive link, embedded via responsive iframe) */
  videoUrl?: string;
  /** Handwritten-style date shown beneath the photo (e.g. "October 14, 2025") */
  date: string;
  /** Handwritten-style memory caption shown beneath the date */
  caption: string;
  /** Pastel washi tape color on top of the Polaroid */
  tapeTone: 'blush' | 'lavender' | 'gold' | 'rose';
  /** Subtle rotation in degrees for an authentic scrapbook feel */
  tiltDeg: number;
  /** Optional crop focus for portrait vs. letterboxed photos */
  objectPosition?: 'top' | 'center';
}

export interface GiftAudioConfig {
  title: string;
  subtitle: string;
  /** Local path inside public/ (e.g. "./song.mp3") for reliable mobile & desktop playback */
  audioUrl: string;
}

export interface BirthdayContentConfig {
  recipientName: string;
  letterSalutation: string;
  /**
   * Add your birthday letter paragraphs here when ready.
   * Example:
   *   "Every moment with you feels like my favorite memory...",
   *   "Happy 18th birthday to the brightest part of my life."
   */
  letterParagraphs: string[];
  /** Add your closing sign-off line (e.g. "Forever yours,") */
  letterSignOff: string;
  /** Add your name or nickname below the sign-off */
  senderName: string;
  /** Replace imageUrl, date, and caption in each slot with your memories */
  memories: PolaroidMemory[];
  /** Final gift page audio roll settings */
  giftAudio: GiftAudioConfig;
}

export const birthdayContent: BirthdayContentConfig = {
  recipientName: 'Shalini',
  letterSalutation: 'Dear Madam ji,',
  letterParagraphs: [
    'I was just thinking about you and honestly couldn’t stop smiling 🥺💖 You’re literally the best thing that has ever happened to me, and being with you makes every single day feel so much brighter ☀️✨ I love how easy it is to talk to you, how much you make me laugh, and how you always know how to make me feel better even on my worst days 🦋💓 You’re not just my girlfriend, you’re my best friend and my favourite person in the entire world 🌍.',
    'I also wanted to take a second to say I’m really sorry for the mistakes I’ve made lately 😔💔 I know I mess up sometimes, and the last thing I ever want to do is hurt you or make you feel upset 🙏🥺 You deserve someone who treats you right every single day, and I promise I’m trying my best to learn, grow, and be better for you 🤞💫.',
    'Even when I make dumb mistakes, please never doubt how much I care about you 💖 At the end of the day, you’re my safe space and the person I want to share everything with. No matter what happens or what silly stuff we go through, I love you the most out of anyone in this whole universe 🪐❤️ Thank you for being patient with me, for sticking by me, and for just being the amazing, gorgeous person you are 😍🔥 I’m so lucky you’re mine, and I never want to lose you 💌🧸',
  ],
  letterSignOff: '',
  senderName: 'Abhinav',
  memories: [
    {
      id: 'memory-1',
      imageUrl: './assets/aistudio/IMG_20261012_093141_459_d8d71947.jpg',
      date: '',
      caption: 'Still crushing on you. 🦋✨',
      tapeTone: 'blush',
      tiltDeg: -2.2,
    },
    {
      id: 'memory-2',
      imageUrl: './assets/aistudio/763353934_1853169006092389_4910190470075282997_n_de3fc38c.jpg',
      date: '',
      caption: 'Home is you. 🏡❤️',
      tapeTone: 'lavender',
      tiltDeg: 1.8,
    },
    {
      id: 'memory-3',
      imageUrl: './assets/aistudio/790930373_820400477798000_5476137847900235975_n_42e35f43.jpg',
      date: '',
      caption: 'My happy place. ☀️💛',
      tapeTone: 'gold',
      tiltDeg: -1.4,
    },
    {
      id: 'memory-4',
      imageUrl: './assets/aistudio/Copy_of_IMG_20261007_222709_615_ba340f25.jpg',
      date: '',
      caption: 'You’re my favourite distraction. 🙈💫',
      tapeTone: 'rose',
      tiltDeg: 2.4,
    },
    {
      id: 'memory-5',
      imageUrl: './assets/aistudio/IMG_20261127_140009_674_3_79be66be.jpg',
      date: '',
      caption: 'Together is my favourite place to be. 👩‍❤️‍👨✨',
      tapeTone: 'lavender',
      tiltDeg: -1.8,
    },
    {
      id: 'memory-6',
      imageUrl: './assets/aistudio/IMG_20261127_054802_303_4_0d27d199.jpg',
      date: '',
      caption: 'You’re my safe place in a chaotic world. 🪐🤍',
      tapeTone: 'blush',
      tiltDeg: 1.5,
    },
    {
      id: 'memory-7',
      imageUrl: './assets/aistudio/IMG_20260927_224857_790_be34f5ea.jpg',
      date: '',
      caption: 'Every moment with you feels like magic. ✨💓',
      tapeTone: 'gold',
      tiltDeg: -1.9,
      objectPosition: 'center',
    },
    {
      id: 'memory-8',
      imageUrl: './assets/aistudio/IMG_20261019_070217_663_ad96e676.jpg',
      date: '',
      caption: 'My heart does a little dance when I see you. 💃🕺',
      tapeTone: 'rose',
      tiltDeg: 2.0,
    },
  ],
  giftAudio: {
    title: 'A Song for Shalini',
    subtitle: 'Press play on the tape roll to listen',
    audioUrl: './assets/aistudio/20261210-135252_x7jHRXZx_5e2419ce.mp3',
  },
};
