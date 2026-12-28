import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

describe('Mahitha Birthday Scrapbook End-to-End Flow', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  async function completePreLockTeaser() {
    await waitFor(() => {
      expect(screen.getByText('I made a little something for you.')).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
    await waitFor(() => {
      expect(screen.getByText('Are you really excited?')).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
    await waitFor(() => {
      expect(screen.getByLabelText(/secret diary passcode/i)).toBeInTheDocument();
    });
  }

  async function unlockDiary(passcode = '0105') {
    await completePreLockTeaser();
    const input = screen.getByLabelText(/secret diary passcode/i);
    fireEvent.change(input, { target: { value: passcode } });
    fireEvent.click(screen.getByRole('button', { name: /unlock my scrapbook/i }));
    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /open your little surprise/i })
      ).toBeInTheDocument();
    });
  }

  async function enterMainScrapbook() {
    render(<App />);
    await unlockDiary('0105');

    vi.useFakeTimers();
    const openBtn = screen.getByRole('button', { name: /open your little surprise/i });
    fireEvent.click(openBtn);
    await act(async () => {
      vi.advanceTimersByTime(750);
    });
    vi.useRealTimers();
    await waitFor(() => {
      expect(screen.getByText('HAPPY BIRTHDAY')).toBeInTheDocument();
    });
  }

  async function goToFinalSlide() {
    for (let i = 0; i < 6; i++) {
      fireEvent.click(screen.getByRole('button', { name: /next page/i }));
    }
    await waitFor(() => {
      expect(screen.getByText('Dear Sista,')).toBeInTheDocument();
    });
  }

  it('renders Pre-Lock red-gingham teaser, matching Lock Screen, and unlocks into pastel Birthday Wonderland', async () => {
    render(<App />);
    expect(screen.queryByTestId('pixel-night-background')).not.toBeInTheDocument();
    expect(screen.getByTestId('red-gingham-background')).toBeInTheDocument();
    expect(document.querySelector('[data-shinchan-pose]')).not.toBeInTheDocument();

    // Pre-Lock Step 1: "I made a little something for you." + playful Peach Cat
    expect(screen.getByText('I made a little something for you.')).toBeInTheDocument();
    expect(screen.getByText('Do you wanna see it?')).toBeInTheDocument();
    expect(
      screen.getByAltText(/cute white peach cat begging playfully with hearts/i)
    ).toHaveAttribute('src', '/stickers/kitty-playful.webp');

    // Clicking No reveals authentic Peach biting Goma fight reaction on "How dare you?" -> TRY AGAIN
    fireEvent.click(screen.getByRole('button', { name: 'No' }));
    await waitFor(() => {
      expect(screen.getByText('How dare you?')).toBeInTheDocument();
    });
    expect(
      screen.getByAltText(/play-fighting peach biting goma arm cartoon reaction/i)
    ).toHaveAttribute('src', '/stickers/kitty-grumpy.webp');

    fireEvent.click(screen.getByRole('button', { name: /try again/i }));
    await waitFor(() => {
      expect(screen.getByText('I made a little something for you.')).toBeInTheDocument();
    });

    // Clicking Yes opens "Are you really excited?" -> Yes proceeds to matching Lock Screen
    fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
    await waitFor(() => {
      expect(screen.getByText('Are you really excited?')).toBeInTheDocument();
    });
    expect(
      screen.getByAltText(/excited peach cat clapping paws and laughing with floating hearts/i)
    ).toHaveAttribute('src', '/stickers/kitty-excited.webp');

    fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
    await waitFor(() => {
      expect(screen.getByText(/MAHITHA’S SECRET SCRAPBOOK/i)).toBeInTheDocument();
    });

    // Lock Screen uses same red-gingham theme + curious peeking Peach cat
    expect(screen.getByTestId('red-gingham-background')).toBeInTheDocument();
    expect(screen.getByText(/mahitha's secret scrapbook ♡/i)).toBeInTheDocument();
    expect(
      screen.getByAltText(/curious white peach cat peeking while waiting for secret clue/i)
    ).toHaveAttribute('src', '/stickers/kitty-lock.webp');
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();

    // Lock Screen shows teaser clue without revealing secret passcodes
    expect(screen.getByText(/only our birthday girl knows the secret code/i)).toBeInTheDocument();
    expect(screen.queryByText(/0105/)).not.toBeInTheDocument();

    // Typing switches Lock cat to hopeful cheering pose before submitting
    const input = screen.getByLabelText(/secret diary passcode/i);
    fireEvent.change(input, { target: { value: 'wrong' } });
    expect(
      screen.getByAltText(/hopeful peach cat cheering excitedly as you type/i)
    ).toHaveAttribute('src', '/stickers/kitty-playful.webp');
    fireEvent.click(screen.getByRole('button', { name: /unlock my scrapbook/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/nope!! peach is judging you/i);
    expect(
      screen.getByAltText(/play-fighting peach and goma reacting to wrong secret clue/i)
    ).toHaveAttribute('src', '/stickers/kitty-grumpy.webp');

    // Optional funny hint never spoils passcodes and switches cat to excited cheering
    fireEvent.click(screen.getByRole('button', { name: /need a tiny hint\?/i }));
    const hintEl = screen.getByText(/nice try, detective!/i);
    expect(hintEl).toBeInTheDocument();
    expect(hintEl.textContent?.toLowerCase()).not.toContain('0105');
    expect(hintEl.textContent?.toLowerCase()).not.toContain('madhu');
    expect(hintEl.textContent?.toLowerCase()).not.toContain('sista');
    expect(
      screen.getByAltText(/excited peach cat cheering with floating hearts/i)
    ).toHaveAttribute('src', '/stickers/kitty-excited.webp');

    // Correct clue unlocks into IntroScreen with Birthday Wonderland background
    fireEvent.change(screen.getByLabelText(/secret diary passcode/i), {
      target: { value: 'madhu' },
    });
    fireEvent.click(screen.getByRole('button', { name: /unlock my scrapbook/i }));
    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /open your little surprise/i })
      ).toBeInTheDocument();
    });
    expect(screen.getByTestId('pastel-birthday-background')).toBeInTheDocument();
    expect(document.querySelector('[data-shinchan-pose]')).not.toBeInTheDocument();
    expect(screen.getByText(/UNLATCHED · READY TO OPEN/i)).toBeInTheDocument();
    expect(
      screen.getByText(/psst\.\.\. someone very special has a birthday coming up ♡/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/this little corner of the internet is all yours, sista!/i)
    ).toBeInTheDocument();
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });

  it('flips page by page through all 7 scrapbook surprise pages and verifies every interaction', async () => {
    await enterMainScrapbook();

    const assertNoForbiddenWord = () => {
      expect(document.body.textContent?.toLowerCase()).not.toContain('akka');
    };

    // Page 1: Pink Gingham Collage + 10 4K WebP stickers + Live Countdown
    await waitFor(() => {
      expect(screen.getByText('HAPPY BIRTHDAY')).toBeInTheDocument();
    });
    expect(document.querySelector('[data-shinchan-pose]')).not.toBeInTheDocument();
    expect(screen.getByTestId('hero-gingham-background')).toBeInTheDocument();
    expect(screen.getByAltText(/sister dictionary definition sticker/i)).toHaveAttribute(
      'src',
      '/stickers/sister-definition.webp'
    );
    expect(screen.getByAltText(/cute white bear hugging pink heart sticker/i)).toHaveAttribute(
      'src',
      '/stickers/bear-heart.webp'
    );
    expect(screen.getByText('MAHITHA ♡')).toBeInTheDocument();
    expect(screen.queryByText(/page \d+ of 7/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/CHAPTER 01/i)).not.toBeInTheDocument();
    expect(
      screen.getByText(/a little celebration for someone who makes life prettier\./i)
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/live countdown to mahitha's birthday/i)).toBeInTheDocument();

    // Only Page 1 is visible at a time and no top tabs, bottom pill bars, dots, or early spoiler buttons exist
    expect(screen.queryByRole('navigation', { name: /scrapbook pages/i })).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/slide indicators/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/first page/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /previous page/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /psst\.\.\./i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /the universe has a secret for you/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/little moments, forever memories ♡/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/polaroids/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/love letter/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/birthday cake/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/sista coupons/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Page 1' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Page 8' })).not.toBeInTheDocument();
    assertNoForbiddenWord();

    // Flip to Page 2: Burgundy Nikon Camera Memory Collage
    fireEvent.click(screen.getByRole('button', { name: /next page/i }));
    await waitFor(() => {
      expect(screen.getByText(/little moments, forever memories ♡/i)).toBeInTheDocument();
    });
    expect(screen.queryByText(/page \d+ of 7/i)).not.toBeInTheDocument();
    expect(screen.queryByText('HAPPY BIRTHDAY')).not.toBeInTheDocument();
    expect(screen.getByTestId('memories-burgundy-background')).toBeInTheDocument();
    expect(
      screen.getByAltText(/vintage maroon nikon digital camera displaying mahitha's memories/i)
    ).toHaveAttribute('src', '/stickers/nikon-camera.webp');

    // Camera LCD shows one photo at a time and cycles cleanly to the next memory
    expect(screen.getByText(/sweet cafe dates & endless sista giggles/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next memory' }));
    await waitFor(() => {
      expect(
        screen.getByText(/golden afternoon picnics & soft blooms for madhu/i)
      ).toBeInTheDocument();
    });

    const editButtons = screen.getAllByRole('button', { name: /edit/i });
    expect(editButtons.length).toBeGreaterThanOrEqual(6);

    // Edit first memory caption
    fireEvent.click(editButtons[0]);
    const captionInput = screen.getByDisplayValue(/sweet cafe dates/i);
    fireEvent.change(captionInput, { target: { value: 'coffee dates with sista forever ♡' } });
    fireEvent.click(screen.getByRole('button', { name: /save caption/i }));
    expect(screen.getByText('coffee dates with sista forever ♡')).toBeInTheDocument();

    // Open Upload modal, upload a photo file, and pin it to the scrapbook
    fireEvent.click(screen.getByRole('button', { name: /upload your own photo/i }));
    expect(screen.getByText(/pin a new memory ♡/i)).toBeInTheDocument();
    const fileInput = document.querySelector(
      'input[type="file"][accept="image/*"]:not([aria-label])'
    ) as HTMLInputElement;
    expect(fileInput).toBeTruthy();

    const OriginalImage = window.Image;
    class MockImage {
      width = 400;
      height = 400;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(_val: string) {
        setTimeout(() => this.onload?.(), 0);
      }
    }
    // @ts-expect-error test mock
    window.Image = MockImage;

    const testFile = new File(['fake-image-bytes'], 'sister-pic.jpg', { type: 'image/jpeg' });
    fireEvent.change(fileInput, { target: { files: [testFile] } });

    await waitFor(() => {
      expect(screen.getByAltText(/uploaded memory preview/i)).toBeInTheDocument();
    });

    const newCaptionInput = screen.getByPlaceholderText(/laughing until we cried/i);
    fireEvent.change(newCaptionInput, { target: { value: 'brand new memory with Madhu ♡' } });
    fireEvent.click(screen.getByRole('button', { name: /pin to scrapbook/i }));

    await waitFor(() => {
      expect(screen.getByText('brand new memory with Madhu ♡')).toBeInTheDocument();
    });
    window.Image = OriginalImage;
    assertNoForbiddenWord();

    // Flip to Page 3: Wax-Seal Love Letter
    fireEvent.click(screen.getByRole('button', { name: /next page/i }));
    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /open vintage pink envelope to read letter/i })
      ).toBeInTheDocument();
    });
    expect(screen.queryByText(/page \d+ of 7/i)).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /open vintage pink envelope to read letter/i })
    );
    await waitFor(() => {
      expect(screen.getByText('Dear Madhu,')).toBeInTheDocument();
    });
    expect(screen.getByText('Never stop smiling, Sista.')).toBeInTheDocument();
    expect(screen.getByText('With lots of love ♡')).toBeInTheDocument();
    assertNoForbiddenWord();

    // Flip to Page 4: 8 Things That Remind Me of You
    fireEvent.click(screen.getByRole('button', { name: /next page/i }));
    await waitFor(() => {
      expect(screen.getByText('Your beautiful smile')).toBeInTheDocument();
    });
    expect(screen.queryByText(/page \d+ of 7/i)).not.toBeInTheDocument();

    const reminderTitles = [
      'Your beautiful smile',
      'Your caring heart',
      'Your funny side',
      'Your little habits',
      'Your kindness',
      'Your unique personality',
      'Our unforgettable memories',
      'Simply YOU!',
    ];
    for (const title of reminderTitles) {
      expect(screen.getByText(title)).toBeInTheDocument();
    }
    fireEvent.click(screen.getByText('Your beautiful smile'));
    expect(screen.getByText(/♡ opened/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /close reminder note/i }));
    assertNoForbiddenWord();

    // Flip to Page 5: 4 Open When Envelopes
    fireEvent.click(screen.getByRole('button', { name: /next page/i }));
    await waitFor(() => {
      expect(screen.getByText("Open when you're sad.")).toBeInTheDocument();
    });
    expect(screen.queryByText(/page \d+ of 7/i)).not.toBeInTheDocument();

    const envelopePrompts = [
      "Open when you're sad.",
      'Open when you need a smile.',
      'Open when you miss me.',
      'Open when you forget how special you are.',
    ];
    for (const prompt of envelopePrompts) {
      expect(screen.getByText(prompt)).toBeInTheDocument();
    }
    fireEvent.click(screen.getByText("Open when you're sad."));
    await waitFor(() => {
      expect(screen.getByText('Sweet Madhu,')).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: /tuck back into envelope/i }));
    assertNoForbiddenWord();

    // Flip to Page 6: Birthday Cake Wish Interaction
    fireEvent.click(screen.getByRole('button', { name: /next page/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /make a wish, sista ♡/i })).toBeInTheDocument();
    });
    expect(document.querySelector('[data-shinchan-pose]')).not.toBeInTheDocument();
    expect(screen.queryByText(/page \d+ of 7/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /make a wish, sista ♡/i }));
    await waitFor(() => {
      expect(
        screen.getByText('YOU DESERVE ALL THE MAGIC IN THE WORLD, MAHITHA!')
      ).toBeInTheDocument();
    });
    assertNoForbiddenWord();

    // Flip to Page 7: Final Goodbye (Scratch cards & vouchers page removed)
    fireEvent.click(screen.getByRole('button', { name: /next page/i }));
    await waitFor(() => {
      expect(screen.getByText('Dear Sista,')).toBeInTheDocument();
    });
    expect(screen.queryByText(/page \d+ of 7/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/sista coupons & scratch-off reveal/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/scratch-off foil card/i)).not.toBeInTheDocument();
    expect(screen.getByText('Happy Birthday, Mahitha!')).toBeInTheDocument();
    expect(screen.getByText('forever your biggest fan ♡')).toBeInTheDocument();

    // Previous button navigates back to Page 6
    fireEvent.click(screen.getByRole('button', { name: /previous page/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /make a wish, sista ♡/i })).toBeInTheDocument();
    });

    // Floating music box is removed
    expect(screen.queryByRole('complementary', { name: /birthday music player/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/birthday music box/i)).not.toBeInTheDocument();

    assertNoForbiddenWord();
  }, 15000);

  it('opens the Secret Birthday Surprise from the final slide and runs Envelope, Typewriter Letter, 5s Countdown, Photo Replace, Voice Message, and Final Replay', async () => {
    await enterMainScrapbook();
    await goToFinalSlide();

    // Open the hidden Secret Birthday Surprise on the final screen
    fireEvent.click(
      screen.getByRole('button', { name: /psst\.\.\. secret birthday surprise/i })
    );

    // 1. Secret Envelope
    await waitFor(() => {
      expect(
        screen.getByText('Madhu, this little surprise is only for you...')
      ).toBeInTheDocument();
    });
    expect(screen.getByText("Open when you're ready 💗")).toBeInTheDocument();

    vi.useFakeTimers();
    fireEvent.click(screen.getByRole('button', { name: /open secret birthday envelope/i }));
    await act(async () => {
      vi.advanceTimersByTime(1000);
    });
    vi.useRealTimers();

    // 2. Heartfelt Letter (Typewriter -> reveal full letter -> One Last Thing)
    await waitFor(
      () => {
        expect(screen.getByRole('button', { name: /reveal full letter/i })).toBeInTheDocument();
      },
      { timeout: 3000 }
    );
    fireEvent.click(screen.getByRole('button', { name: /reveal full letter/i }));

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /one last thing\.\.\. ✨/i })
      ).toBeInTheDocument();
    });
    expect(screen.getByText(/Dear Madhu,/)).toBeInTheDocument();
    expect(screen.getByText(/Happy Birthday, Mahitha! ❤️/)).toBeInTheDocument();
    expect(screen.getByText(/Your Sista/)).toBeInTheDocument();

    // 3. 5-Second Magical Countdown -> Favourite Photo Reveal
    fireEvent.click(screen.getByRole('button', { name: /one last thing\.\.\. ✨/i }));
    await waitFor(
      () => {
        expect(screen.getByText('5')).toBeInTheDocument();
      },
      { timeout: 2500 }
    );

    await waitFor(
      () => {
        expect(
          screen.getByText('This is one of my favourite memories with you.')
        ).toBeInTheDocument();
      },
      { timeout: 8500 }
    );

    // Replace sample photo with uploaded image
    const OriginalImage = window.Image;
    class MockImage {
      width = 400;
      height = 400;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(_val: string) {
        setTimeout(() => this.onload?.(), 0);
      }
    }
    // @ts-expect-error test mock
    window.Image = MockImage;

    const secretPhotoInput = screen.getByLabelText(
      /replace favourite surprise photo/i
    ) as HTMLInputElement;
    const customPic = new File(['custom-photo'], 'our-pic.jpg', { type: 'image/jpeg' });
    fireEvent.change(secretPhotoInput, { target: { files: [customPic] } });
    await waitFor(() => {
      expect(
        screen.getByAltText('This is one of my favourite memories with you.')
      ).toHaveAttribute('src', 'data:image/jpeg;base64,test-photo');
    });
    window.Image = OriginalImage;

    // 4. Voice Message Cassette Player (no autoplay; upload + play on click)
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    const voiceInput = screen.getByLabelText(
      /upload birthday voice recording/i
    ) as HTMLInputElement;
    const voiceFile = new File(['fake-audio'], 'wish-for-madhu.mp3', { type: 'audio/mpeg' });
    fireEvent.change(voiceInput, { target: { files: [voiceFile] } });

    await waitFor(() => {
      expect(screen.getByText(/wish-for-madhu ♡/i)).toBeInTheDocument();
    });
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /play voice message/i }));
    await waitFor(() => {
      expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    });

    // 5. Final Secret Reveal & Replay My Surprise
    fireEvent.click(screen.getByRole('button', { name: /open final surprise 🌷/i }));
    await waitFor(() => {
      expect(
        screen.getByText('Some surprises end, but my love and care for you never will.')
      ).toBeInTheDocument();
    });
    expect(screen.getByAltText('Mahitha keepsake frame')).toHaveAttribute(
      'src',
      'data:image/jpeg;base64,test-photo'
    );

    fireEvent.click(screen.getByRole('button', { name: /replay my surprise/i }));
    await waitFor(() => {
      expect(
        screen.getByText('Madhu, this little surprise is only for you...')
      ).toBeInTheDocument();
    });

    expect(document.body.textContent?.toLowerCase()).not.toContain('akka');
  }, 20000);

  it('opens "THE UNIVERSE HAS A SECRET FOR YOU, MAHITHA" from the final slide and completes Door, Sky Stars, Phone Call, Future Letter, Infinity Room, and Star Constellation Finale', async () => {
    await enterMainScrapbook();
    await goToFinalSlide();

    fireEvent.click(
      screen.getByRole('button', { name: /the universe has a secret for you\.\.\./i })
    );

    // 1. The Mystery Door
    await waitFor(() => {
      expect(
        screen.getByText('THE UNIVERSE HAS A SECRET FOR YOU, MAHITHA ✨')
      ).toBeInTheDocument();
    });
    expect(
      screen.getByText('Hey Sista... I kept one little corner of the universe just for you.')
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /open the mystery door/i }));

    // 2. A Sky Full of Memories
    await waitFor(
      () => {
        expect(screen.getByText(/Tap Any Glowing Star, Madhu/i)).toBeInTheDocument();
      },
      { timeout: 3000 }
    );

    fireEvent.click(screen.getByRole('button', { name: /open star: your contagious laugh/i }));
    await waitFor(() => {
      expect(screen.getByText(/turns an ordinary afternoon/i)).toBeInTheDocument();
    });

    // Edit star note with custom memory
    fireEvent.click(screen.getByRole('button', { name: /edit star note/i }));
    const noteBox = screen.getByLabelText(/star handwritten note/i);
    fireEvent.change(noteBox, { target: { value: 'Our real sunset tea laugh ♡' } });
    fireEvent.click(screen.getByRole('button', { name: /save note/i }));
    expect(screen.getByText('Our real sunset tea laugh ♡')).toBeInTheDocument();

    // Add a custom star
    fireEvent.click(screen.getByRole('button', { name: /add your own memory star/i }));
    fireEvent.change(screen.getByPlaceholderText(/late night laughs/i), {
      target: { value: 'Birthday Eve Walk' },
    });
    fireEvent.change(screen.getByPlaceholderText(/write your real memory/i), {
      target: { value: 'Walking under fairy lights together ✨' },
    });
    fireEvent.click(screen.getByRole('button', { name: /pin star to sky/i }));
    expect(screen.getByText('Walking under fairy lights together ✨')).toBeInTheDocument();

    // 3. The Unexpected Phone Call
    fireEvent.click(screen.getByRole('button', { name: /continue through the universe/i }));
    await waitFor(() => {
      expect(
        screen.getByText('Someone has a very important message for you...')
      ).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: /^Answer$/i }));

    await waitFor(() => {
      expect(screen.getByText(/call connected ♡/i)).toBeInTheDocument();
    });

    // Upload voice recording & verify no autoplay
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    const callVoiceInput = screen.getByLabelText(
      /upload unexpected call voice recording/i
    ) as HTMLInputElement;
    const callAudio = new File(['call-audio'], 'sista-call.mp3', { type: 'audio/mpeg' });
    fireEvent.change(callVoiceInput, { target: { files: [callAudio] } });
    await waitFor(() => {
      expect(screen.getByText(/sista-call ♡/i)).toBeInTheDocument();
    });
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /play call voice message/i }));
    await waitFor(() => {
      expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    });

    // 4. The Future Letter (sealed -> editable 2027 letter)
    fireEvent.click(screen.getByRole('button', { name: /open next surprise/i }));
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'To Mahitha, from the future...' })
      ).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: /open sealed future letter/i }));

    await waitFor(() => {
      expect(screen.getByText(/Dear Mahitha of 2027,/i)).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: /edit letter/i }));
    const futureLetterBox = screen.getByLabelText(/edit future letter to mahitha/i);
    fireEvent.change(futureLetterBox, {
      target: { value: 'Dear Mahitha, 2027 is going to shine brighter than ever ♡' },
    });
    fireEvent.click(screen.getByRole('button', { name: /save future letter/i }));
    expect(
      screen.getByText('Dear Mahitha, 2027 is going to shine brighter than ever ♡')
    ).toBeInTheDocument();

    // 5. The Infinity Room (honest empty state -> upload real photo -> open like scrapbook page)
    fireEvent.click(screen.getByRole('button', { name: /enter the infinity room/i }));
    await waitFor(() => {
      expect(
        screen.getByText(/your infinity room is waiting for your real photos ♡/i)
      ).toBeInTheDocument();
    });

    const OriginalImage = window.Image;
    class MockImage {
      width = 400;
      height = 400;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(_val: string) {
        setTimeout(() => this.onload?.(), 0);
      }
    }
    // @ts-expect-error test mock
    window.Image = MockImage;

    fireEvent.click(screen.getByRole('button', { name: /add your own photo & caption/i }));
    const infInput = screen.getByLabelText(/upload infinity room photo/i) as HTMLInputElement;
    const realPhoto = new File(['real-pic'], 'real-memory.jpg', { type: 'image/jpeg' });
    fireEvent.change(infInput, { target: { files: [realPhoto] } });

    await waitFor(() => {
      expect(screen.getByAltText(/infinity room photo preview/i)).toBeInTheDocument();
    });
    fireEvent.change(screen.getByLabelText(/infinity photo caption/i), {
      target: { value: 'Our real coffee snapshot ♡' },
    });
    fireEvent.click(screen.getByRole('button', { name: /pin photo to infinity room/i }));

    await waitFor(() => {
      expect(screen.getByText('Our real coffee snapshot ♡')).toBeInTheDocument();
    });
    window.Image = OriginalImage;

    // Open photo like a scrapbook page
    fireEvent.click(screen.getByText('Our real coffee snapshot ♡'));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /close scrapbook photo page/i })).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: /close scrapbook photo page/i }));

    // 6. Final Unexpected Surprise (Pink & Gold sky + MAHITHA star constellation + exact message)
    fireEvent.click(
      screen.getByRole('button', { name: /do you really think this is the end\?/i })
    );
    await waitFor(
      () => {
        expect(
          screen.getByRole('img', {
            name: /stars forming the name mahitha in the pink and golden sky/i,
          })
        ).toBeInTheDocument();
      },
      { timeout: 2500 }
    );
    expect(
      screen.getByText(/I would give you the ability to see yourself through my eyes\./i)
    ).toBeInTheDocument();
    expect(screen.getByText(/You deserve all the happiness in the universe\. ❤️/i)).toBeInTheDocument();
    expect(screen.getByText('Forever your Sista. 💗')).toBeInTheDocument();

    // Replay returns to Mystery Door
    fireEvent.click(screen.getByRole('button', { name: /replay universe surprise/i }));
    await waitFor(() => {
      expect(
        screen.getByText('Hey Sista... I kept one little corner of the universe just for you.')
      ).toBeInTheDocument();
    });

    expect(document.body.textContent?.toLowerCase()).not.toContain('akka');
  }, 20000);
});
