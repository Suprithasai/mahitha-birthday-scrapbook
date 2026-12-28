export type TapeStyle =
  | 'gingham-pink'
  | 'lavender-stripe'
  | 'cream-lace'
  | 'cherry-dots'
  | 'peach-check'
  | 'mint-butter';

export type StickerType =
  | 'heart'
  | 'daisy'
  | 'bow'
  | 'butterfly'
  | 'cherry'
  | 'sparkle';

export interface MemoryPhoto {
  id: string;
  src: string;
  caption: string;
  dateLabel: string;
  rotation: number;
  tapeStyle: TapeStyle;
  sticker: StickerType;
  isUserUploaded?: boolean;
}

export interface ReminderNote {
  id: string;
  title: string;
  sweetNote: string;
  paperVariant:
    | 'lined-cream'
    | 'baby-pink'
    | 'pastel-lavender'
    | 'soft-peach'
    | 'grid-cream'
    | 'scalloped-rose';
  sticker: StickerType;
  rotation: number;
  tag: string;
}

export interface OpenWhenEnvelope {
  id: string;
  prompt: string;
  tint: 'pink' | 'lavender' | 'cream' | 'peach';
  stampText: string;
  salutation: string;
  message: string[];
  signOff: string;
  sticker: StickerType;
}

export interface LockConfig {
  enabled: boolean;
  stampLabel: string;
  title: string;
  subtitle: string;
  clueLabel: string;
  clueHint: string;
  acceptedPasscodes: string[];
  placeholder: string;
  buttonText: string;
  errorText: string;
}

export interface BirthdayConfig {
  person: {
    formalName: string;
    playfulNickname: string;
    emotionalNickname: string;
    birthdayDisplay: string;
    birthdayISO: string;
  };
  lock: LockConfig;
  intro: {
    teaser: string;
    subtitle: string;
    buttonText: string;
    stampLabel: string;
  };
  hero: {
    issueTag: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    dedicationBadge: string;
    magazineNote: string;
  };
  memories: {
    title: string;
    subtitle: string;
    items: MemoryPhoto[];
  };
  letter: {
    sectionTitle: string;
    sectionSubtitle: string;
    envelopeFrontLabel: string;
    postmark: string;
    stampText: string;
    paragraphs: string[];
  };
  reminders: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: ReminderNote[];
  };
  openWhen: {
    sectionTitle: string;
    sectionSubtitle: string;
    envelopes: OpenWhenEnvelope[];
  };
  cake: {
    sectionTitle: string;
    sectionSubtitle: string;
    buttonText: string;
    relightButtonText: string;
    revealHeading: string;
    revealSubtext: string;
  };
  goodbye: {
    stampText: string;
    lines: string[];
  };
  secretSurprise: {
    envelopeTitle: string;
    envelopePrompt: string;
    letterText: string;
    oneLastThingLabel: string;
    favoritePhotoSrc: string;
    favoritePhotoCaption: string;
    voiceSrc: string;
    finalMessage: string;
    replayButtonText: string;
  };
  universeSecret: {
    title: string;
    doorMessage: string;
    stars: Array<{
      id: string;
      x: number;
      y: number;
      size: 'sm' | 'md' | 'lg';
      category: string;
      title: string;
      note: string;
    }>;
    phoneCall: {
      ringingText: string;
      answerButtonLabel: string;
      personalMessage: string;
      defaultVoiceSrc: string;
    };
    futureLetter: {
      envelopeTitle: string;
      letterText: string;
    };
    finale: {
      triggerButtonText: string;
      message: string;
      signOff: string;
    };
  };
}

/**
 * ============================================================================
 *  BIRTHDAY SCRAPBOOK CONFIGURATION
 *  Edit names, dates, messages, and placeholder photos right here!
 *  To replace placeholder photos with your own pictures:
 *    1) Replace `/public/photos/memory-1.jpg` ... `memory-6.jpg`, OR
 *    2) Update the `src` paths below, OR
 *    3) Upload photos directly on the website using the "+ Add Memory" button.
 * ============================================================================
 */
export const birthdayConfig: BirthdayConfig = {
  person: {
    formalName: 'Mahitha',
    playfulNickname: 'Sista',
    emotionalNickname: 'Madhu',
    birthdayDisplay: 'January 5, 2027',
    birthdayISO: '2027-01-05',
  },

  lock: {
    enabled: true,
    stampLabel: 'PRIVATE DIARY · JAN 05',
    title: "mahitha's secret scrapbook ♡",
    subtitle: 'psst... enter our little secret word or birthday code to unlock your surprise',
    clueLabel: "clue: only our birthday girl knows the secret code 🤫",
    clueHint:
      'nice try, detective! think: your cake-day digits (MMDD) or what i yell before stealing your snacks 😜',
    acceptedPasscodes: ['0105', 'madhu', 'sista', 'mahitha'],
    placeholder: 'type the secret clue...',
    buttonText: 'unlock my scrapbook 🎀',
    errorText: 'nope!! Peach is judging you 👀 think of your cake day or favorite nickname!',
  },

  intro: {
    teaser: 'psst... someone very special has a birthday coming up ♡',
    subtitle: 'this little corner of the internet is all yours, sista!',
    buttonText: 'open your little surprise 🎀',
    stampLabel: 'SPECIAL DELIVERY · JAN 05, 2027',
  },

  hero: {
    issueTag: 'SCRAPBOOK EDITION · JANUARY 5, 2027',
    titleLine1: 'HAPPY BIRTHDAY',
    titleLine2: 'MAHITHA ♡',
    subtitle: 'a little celebration for someone who makes life prettier.',
    dedicationBadge: 'made with endless love for our dearest Madhu',
    magazineNote: 'coquette dreams, sweet memories & birthday magic for Sista',
  },

  memories: {
    title: 'little moments, forever memories ♡',
    subtitle:
      'click any polaroid to peek closer, edit captions, swap photos, or pin your own favorite snapshots',
    items: [
      {
        id: 'memory-1',
        src: '/photos/memory-1.jpg',
        caption: 'sweet cafe dates & endless Sista giggles ♡',
        dateLabel: 'polaroid 01',
        rotation: -3.2,
        tapeStyle: 'gingham-pink',
        sticker: 'cherry',
      },
      {
        id: 'memory-2',
        src: '/photos/memory-2.jpg',
        caption: 'golden afternoon picnics & soft blooms for Madhu',
        dateLabel: 'polaroid 02',
        rotation: 2.6,
        tapeStyle: 'cream-lace',
        sticker: 'daisy',
      },
      {
        id: 'memory-3',
        src: '/photos/memory-3.jpg',
        caption: 'little diary pages & ribbons that feel like you 🎀',
        dateLabel: 'polaroid 03',
        rotation: -1.8,
        tapeStyle: 'lavender-stripe',
        sticker: 'bow',
      },
      {
        id: 'memory-4',
        src: '/photos/memory-4.jpg',
        caption: 'cotton-candy skies & wishing on every sunset',
        dateLabel: 'polaroid 04',
        rotation: 3.4,
        tapeStyle: 'peach-check',
        sticker: 'butterfly',
      },
      {
        id: 'memory-5',
        src: '/photos/memory-5.jpg',
        caption: 'roses, satin ribbons & morning sunlight energy',
        dateLabel: 'polaroid 05',
        rotation: -2.4,
        tapeStyle: 'cherry-dots',
        sticker: 'heart',
      },
      {
        id: 'memory-6',
        src: '/photos/memory-6.jpg',
        caption: 'toasting to our favorite girl on Jan 5th! ✨',
        dateLabel: 'polaroid 06',
        rotation: 1.9,
        tapeStyle: 'mint-butter',
        sticker: 'sparkle',
      },
    ],
  },

  letter: {
    sectionTitle: 'open my letter',
    sectionSubtitle: 'sealed with wax & written straight from the heart for Madhu',
    envelopeFrontLabel: 'To: Dearest Madhu ♡',
    postmark: 'JAN 05 · 2027',
    stampText: 'WITH LOVE',
    paragraphs: [
      'Dear Madhu,',
      "I don't know how to put everything into words, but I hope you always know how special you are.",
      'Thank you for all the laughter, little moments and memories.',
      'I hope your life is filled with beautiful surprises, endless happiness and dreams coming true.',
      'Never stop smiling, Sista.',
      'You deserve all the love in this world.',
      'With lots of love ♡',
    ],
  },

  reminders: {
    sectionTitle: 'things that remind me of you',
    sectionSubtitle: 'a moodboard of little scraps — hover or tap each note to read why',
    items: [
      {
        id: 'smile',
        title: 'Your beautiful smile',
        sweetNote:
          'The instant brightness you bring into any room—one laugh from you, Sista, fixes the whole mood of the day.',
        paperVariant: 'baby-pink',
        sticker: 'daisy',
        rotation: -2.5,
        tag: 'note 01',
      },
      {
        id: 'heart',
        title: 'Your caring heart',
        sweetNote:
          'How deeply and thoughtfully you look out for the people you love. Your warmth is rare and unforgettable, Madhu.',
        paperVariant: 'lined-cream',
        sticker: 'heart',
        rotation: 2.1,
        tag: 'note 02',
      },
      {
        id: 'funny',
        title: 'Your funny side',
        sweetNote:
          'The random jokes, dramatic expressions, and silly moments that turn ordinary days into inside-joke classics.',
        paperVariant: 'pastel-lavender',
        sticker: 'sparkle',
        rotation: -1.4,
        tag: 'note 03',
      },
      {
        id: 'habits',
        title: 'Your little habits',
        sweetNote:
          'Every tiny quirky ritual and expression that is unmistakably yours—the little things we would recognize anywhere.',
        paperVariant: 'soft-peach',
        sticker: 'bow',
        rotation: 2.8,
        tag: 'note 04',
      },
      {
        id: 'kindness',
        title: 'Your kindness',
        sweetNote:
          'Soft-spoken grace, gentle patience, and the way you make people feel genuinely heard and safe around you.',
        paperVariant: 'scalloped-rose',
        sticker: 'butterfly',
        rotation: -2.1,
        tag: 'note 05',
      },
      {
        id: 'personality',
        title: 'Your unique personality',
        sweetNote:
          'Sweet yet spirited, dreamy yet strong—there is truly no one else in the world quite like you, Sista.',
        paperVariant: 'grid-cream',
        sticker: 'cherry',
        rotation: 1.6,
        tag: 'note 06',
      },
      {
        id: 'memories',
        title: 'Our unforgettable memories',
        sweetNote:
          'Late-night talks, spontaneous giggles, shared playlists, and snapshots we will cherish forever, Madhu.',
        paperVariant: 'lined-cream',
        sticker: 'daisy',
        rotation: -1.8,
        tag: 'note 07',
      },
      {
        id: 'simply-you',
        title: 'Simply YOU!',
        sweetNote:
          'Everything you already are—unfiltered, radiant, lovable, and magic just by existing. Happy Birthday, Mahitha ♡',
        paperVariant: 'baby-pink',
        sticker: 'heart',
        rotation: 2.4,
        tag: 'note 08',
      },
    ],
  },

  openWhen: {
    sectionTitle: 'open when...',
    sectionSubtitle: 'tiny scrapbook envelopes tucked away for every kind of day',
    envelopes: [
      {
        id: 'sad',
        prompt: "Open when you're sad.",
        tint: 'lavender',
        stampText: 'GENTLE HUG',
        salutation: 'Sweet Madhu,',
        message: [
          'Take a deep breath and wrap yourself in the softest blanket you can find. Bad days are heavy, and you never have to pretend everything is okay.',
          'Remember how resilient, gentle, and deeply loved you are. Whatever is weighing on your heart right now will pass, and I am always right in your corner cheering for you.',
        ],
        signOff: 'sending you the biggest hug, Sista ♡',
        sticker: 'butterfly',
      },
      {
        id: 'smile',
        prompt: 'Open when you need a smile.',
        tint: 'pink',
        stampText: 'SUNSHINE',
        salutation: 'Hey there, Sista!',
        message: [
          'Friendly reminder that your laugh is literally contagious and you look effortlessly glowing when you grin from ear to ear.',
          'Go grab your favorite sweet treat, put on a cozy song, and remember all those chaotic funny moments that still make us laugh until our cheeks hurt!',
        ],
        signOff: 'keep grinning, pretty girl 🎀',
        sticker: 'cherry',
      },
      {
        id: 'miss-me',
        prompt: 'Open when you miss me.',
        tint: 'peach',
        stampText: 'AIR MAIL',
        salutation: 'Dearest Madhu,',
        message: [
          'Even on days when distance or busy schedules get in the way, you are never far from my thoughts.',
          'Look at our favorite polaroids above, read our little notes, and know that I am probably thinking of something silly to tell you right this second.',
        ],
        signOff: 'always close at heart ♡',
        sticker: 'heart',
      },
      {
        id: 'special',
        prompt: 'Open when you forget how special you are.',
        tint: 'cream',
        stampText: 'REMINDER',
        salutation: 'Dear Mahitha,',
        message: [
          'On days when self-doubt tries to whisper quietly, let this note speak louder: you make life softer, warmer, funnier, and infinitely prettier for everyone lucky enough to know you.',
          'You are one of a kind, Madhu—never shrink your sparkle for anything.',
        ],
        signOff: 'forever proud of you, Sista ✨',
        sticker: 'daisy',
      },
    ],
  },

  cake: {
    sectionTitle: 'a birthday wish for you',
    sectionSubtitle: 'strawberry cream, satin bows & flickering wishes waiting for Sista',
    buttonText: 'make a wish, sista ♡',
    relightButtonText: 'relight candles to wish again ✨',
    revealHeading: 'YOU DESERVE ALL THE MAGIC IN THE WORLD, MAHITHA!',
    revealSubtext:
      'may every sweet wish you whispered today come blooming into your life, Madhu ♡',
  },

  goodbye: {
    stampText: 'CHAPTER 2027 · MADE WITH LOVE',
    lines: [
      'Dear Sista,',
      'I hope this little corner of the internet made you smile.',
      'Stay happy, stay silly, keep shining and never stop being the beautiful Madhu that you are.',
      'You are loved more than you know.',
      'Happy Birthday, Mahitha!',
      'forever your biggest fan ♡',
    ],
  },

  secretSurprise: {
    envelopeTitle: 'Madhu, this little surprise is only for you...',
    envelopePrompt: "Open when you're ready 💗",
    letterText: `Dear Madhu,

I don't know how to explain how special you are to me. Some people enter our lives and make ordinary moments unforgettable. You are one of those people.

Every laugh, every silly conversation, every little memory means more than you know.

I hope this birthday brings you endless happiness, beautiful surprises and everything your heart wishes for.

Never forget how precious you are.

Happy Birthday, Mahitha! ❤️

With lots of love,
Your Sista`,
    oneLastThingLabel: 'One Last Thing... ✨',
    favoritePhotoSrc: '/photos/memory-2.jpg',
    favoritePhotoCaption: 'This is one of my favourite memories with you.',
    voiceSrc: '',
    finalMessage: 'Some surprises end, but my love and care for you never will.',
    replayButtonText: 'Replay My Surprise',
  },

  universeSecret: {
    title: 'THE UNIVERSE HAS A SECRET FOR YOU, MAHITHA ✨',
    doorMessage: 'Hey Sista... I kept one little corner of the universe just for you.',
    stars: [
      {
        id: 'star-light',
        x: 16,
        y: 26,
        size: 'lg',
        category: "why you're loved",
        title: 'The Light You Carry',
        note: 'You have a rare warmth that softens hard days just by being around. Thank you for always being genuinely you, Madhu ♡',
      },
      {
        id: 'star-laugh',
        x: 34,
        y: 58,
        size: 'md',
        category: 'funny soul',
        title: 'Your Contagious Laugh',
        note: 'The way one genuine laugh from you turns an ordinary afternoon into something everyone in the room remembers — keep giggling, Sista!',
      },
      {
        id: 'star-wish',
        x: 50,
        y: 22,
        size: 'lg',
        category: 'birthday wish',
        title: 'My Wish For Your Year',
        note: 'May 2027 surprise you with gentle mornings, answered prayers, safe spaces, and joy that stays long after the candles fade ✨',
      },
      {
        id: 'star-heart',
        x: 68,
        y: 52,
        size: 'md',
        category: "why you're loved",
        title: 'Your Caring Heart',
        note: 'You notice the small things other people miss and love the people around you so thoughtfully. That heart of yours is priceless.',
      },
      {
        id: 'star-dream',
        x: 84,
        y: 28,
        size: 'lg',
        category: '2027 dream',
        title: 'Every Dream Ahead',
        note: 'Every goal you quietly work toward, every dream you write down — I am always cheering loudest in your corner, Mahitha.',
      },
      {
        id: 'star-custom-1',
        x: 26,
        y: 78,
        size: 'sm',
        category: 'your real memory',
        title: 'Our Inside Joke Star',
        note: 'Tap "edit star note" below to tuck one of our real favorite inside jokes or memories right into this star ♡',
      },
      {
        id: 'star-custom-2',
        x: 74,
        y: 76,
        size: 'sm',
        category: 'your real memory',
        title: 'A Moment Just Ours',
        note: 'Tap "edit star note" below to add a favorite real moment together so it shines here forever ✨',
      },
    ],
    phoneCall: {
      ringingText: 'Someone has a very important message for you...',
      answerButtonLabel: 'Answer',
      personalMessage:
        'Happy Birthday, Madhu! Answering this call just means one thing: you are loved beyond measure today and every single day ahead. Tap play below whenever my voice recording is ready for you ♡',
      defaultVoiceSrc: '',
    },
    futureLetter: {
      envelopeTitle: 'To Mahitha, from the future...',
      letterText: `Dear Mahitha of 2027,

I am writing this from the future to remind you how beautifully your year unfolds.

In 2027, may you wake up to peaceful mornings, proud little milestones, unexpected good news, and laughter that makes your cheeks ache in the best way.

May you walk into every room knowing your worth, surrounded by people who cherish your gentle heart as deeply as I do.

Whatever 2027 holds, remember you never walk through it alone — your Sista is always right beside you, cheering for everything you become.

Here is to your brightest, softest, happiest chapter yet ✨`,
    },
    finale: {
      triggerButtonText: 'Do you really think this is the end?',
      message: `If I could give you one thing in this world,
I would give you the ability to see yourself through my eyes.
Then you would understand how special you truly are.

Happy Birthday, Madhu.
You deserve all the happiness in the universe. ❤️`,
      signOff: 'Forever your Sista. 💗',
    },
  },
};
