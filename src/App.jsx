import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRELOAD_ASSET_LIST } from './data/assets';
import GiftScene from './scenes/GiftScene';
import GiftOpenScene from './scenes/GiftOpenScene';
import SpecialGreetingsScene from './scenes/SpecialGreetingsScene';
import MakeAWishScene from './scenes/MakeAWishScene';
import PhotographerScene from './scenes/PhotographerScene';
import PhotoFrameScene from './scenes/PhotoFrameScene';
import ReminderScene from './scenes/ReminderScene';
import FromScene from './scenes/FromScene';

const SCENES = {
  GIFT: 'gift',
  GIFT_OPEN: 'gift-open',
  SPECIAL_GREETINGS: 'special-greetings',
  MAKE_A_WISH: 'make-a-wish',
  PHOTOGRAPHER: 'photographer',
  PHOTO_FRAME: 'photo-frame',
  REMINDER: 'reminder',
  FROM: 'from',
};

export default function App() {
  const [scene, setScene] = useState(SCENES.GIFT);
  const [flashPhase, setFlashPhase] = useState('idle'); // 'idle' | 'in' | 'out'
  const flashTimersRef = useRef([]);

  // Preload all scene assets quietly in the background so transitions stay snappy
  useEffect(() => {
    PRELOAD_ASSET_LIST.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const clearFlashTimers = useCallback(() => {
    flashTimersRef.current.forEach((id) => window.clearTimeout(id));
    flashTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearFlashTimers();
    };
  }, [clearFlashTimers]);

  const handleTriggerFlashToPhotoFrame = useCallback(() => {
    clearFlashTimers();

    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(50);
    }

    // 1. Rapid flash-in (opacity 0 -> 1 in ~0.1s)
    setFlashPhase('in');

    // 2. Swap scene underneath full white screen
    const swapTimer = window.setTimeout(() => {
      setScene(SCENES.PHOTO_FRAME);
    }, 115);

    // 3. Fade flash out (opacity 1 -> 0 over ~0.45s)
    const fadeTimer = window.setTimeout(() => {
      setFlashPhase('out');
    }, 190);

    // 4. Clean unmount of overlay after fade completes
    const doneTimer = window.setTimeout(() => {
      setFlashPhase('idle');
    }, 670);

    flashTimersRef.current = [swapTimer, fadeTimer, doneTimer];
  }, [clearFlashTimers]);

  const handleReplay = useCallback(() => {
    clearFlashTimers();
    setFlashPhase('idle');
    setScene(SCENES.GIFT);
  }, [clearFlashTimers]);

  return (
    <main className="app-outer">
      <div className="mobile-stage">
        <AnimatePresence initial={false}>
          {scene === SCENES.GIFT && (
            <GiftScene
              key={SCENES.GIFT}
              onNext={() => setScene(SCENES.GIFT_OPEN)}
            />
          )}

          {scene === SCENES.GIFT_OPEN && (
            <GiftOpenScene
              key={SCENES.GIFT_OPEN}
              onNext={() => setScene(SCENES.SPECIAL_GREETINGS)}
            />
          )}

          {scene === SCENES.SPECIAL_GREETINGS && (
            <SpecialGreetingsScene
              key={SCENES.SPECIAL_GREETINGS}
              onNext={() => setScene(SCENES.MAKE_A_WISH)}
            />
          )}

          {scene === SCENES.MAKE_A_WISH && (
            <MakeAWishScene
              key={SCENES.MAKE_A_WISH}
              onNext={() => setScene(SCENES.PHOTOGRAPHER)}
            />
          )}

          {scene === SCENES.PHOTOGRAPHER && (
            <PhotographerScene
              key={SCENES.PHOTOGRAPHER}
              onTriggerFlash={handleTriggerFlashToPhotoFrame}
            />
          )}

          {scene === SCENES.PHOTO_FRAME && (
            <PhotoFrameScene
              key={SCENES.PHOTO_FRAME}
              onNext={() => setScene(SCENES.REMINDER)}
            />
          )}

          {scene === SCENES.REMINDER && (
            <ReminderScene
              key={SCENES.REMINDER}
              onNext={() => setScene(SCENES.FROM)}
            />
          )}

          {scene === SCENES.FROM && (
            <FromScene
              key={SCENES.FROM}
              onReplay={handleReplay}
            />
          )}
        </AnimatePresence>

        {/* Fullscreen Camera Flash Overlay (Scene 5 -> Scene 6) */}
        {flashPhase !== 'idle' && (
          <motion.div
            aria-hidden="true"
            className="camera-flash-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: flashPhase === 'in' ? 1 : 0 }}
            transition={
              flashPhase === 'in'
                ? { duration: 0.1, ease: 'easeOut' }
                : { duration: 0.45, ease: 'easeOut' }
            }
          />
        )}
      </div>
    </main>
  );
}
