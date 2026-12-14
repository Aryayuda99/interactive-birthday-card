import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ASSETS } from '../data/assets';
import { fireCandleCelebrateConfetti } from '../utils/confetti';

export default function MakeAWishScene({ onNext }) {
  // 'wish' -> 'countdown' -> 'celebrate'
  const [phase, setPhase] = useState('wish');
  const [countdown, setCountdown] = useState(3);
  const [canContinue, setCanContinue] = useState(false);

  useEffect(() => {
    const timers = [];

    // Phase 1: wish for 8s, then countdown 3 -> 2 -> 1 (1s each), then celebrate
    timers.push(
      window.setTimeout(() => {
        setPhase('countdown');
        setCountdown(3);
      }, 8000)
    );

    timers.push(
      window.setTimeout(() => {
        setCountdown(2);
      }, 9000)
    );

    timers.push(
      window.setTimeout(() => {
        setCountdown(1);
      }, 10000)
    );

    timers.push(
      window.setTimeout(() => {
        setPhase('celebrate');
        fireCandleCelebrateConfetti();
      }, 11000)
    );

    timers.push(
      window.setTimeout(() => {
        setCanContinue(true);
      }, 12500)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleScreenTap = () => {
    if (!canContinue) return;
    onNext();
  };

  const flamesLit = phase !== 'celebrate';

  return (
    <motion.section
      className="scene-container bg-grid-cream"
      onClick={handleScreenTap}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        cursor: canContinue ? 'pointer' : 'default',
        justifyContent: 'space-between',
        padding: 'clamp(34px, 7.5dvh, 72px) 20px clamp(16px, 3dvh, 26px)',
      }}
    >
      {/* Top Text Area (fixed height so middle cake never shifts) */}
      <div
        style={{
          height: 'clamp(124px, 21dvh, 178px)',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          flexShrink: 0,
        }}
      >
        <AnimatePresence mode="wait">
          {phase === 'wish' && (
            <motion.div
              key="wish-text"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              style={{ color: 'var(--color-maroon)' }}
            >
              <p
                className="font-script"
                style={{
                  margin: 0,
                  fontSize: 'clamp(36px, 9.8vw, 46px)',
                  lineHeight: 1.25,
                }}
              >
                Before blowing out the candles,
              </p>
              <p
                className="font-script"
                style={{
                  margin: '4px 0 0',
                  fontSize: 'clamp(36px, 9.8vw, 46px)',
                  lineHeight: 1.2,
                }}
              >
                make a wish
              </p>
            </motion.div>
          )}

          {phase === 'countdown' && (
            <motion.div
              key="countdown-text"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 'clamp(8px, 2dvh, 18px)',
                color: 'var(--color-maroon)',
              }}
            >
              <p
                className="font-script"
                style={{
                  margin: 0,
                  fontSize: 'clamp(38px, 10.5vw, 48px)',
                  lineHeight: 1.1,
                }}
              >
                Are You Ready?
              </p>

              <div
                style={{
                  height: 'clamp(56px, 9dvh, 76px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={countdown}
                    className="font-serif-bold"
                    initial={{ scale: 0.35, opacity: 0, y: 8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 1.45, opacity: 0, y: -8 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                    style={{
                      fontSize: 'clamp(52px, 14vw, 68px)',
                      lineHeight: 1,
                      color: 'var(--color-maroon)',
                      display: 'inline-block',
                    }}
                  >
                    {countdown}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {phase === 'celebrate' && (
            <motion.div
              key="celebrate-text"
              initial={{ scale: 0.5, opacity: 0, y: 14 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 14 }}
              style={{ color: 'var(--color-maroon)' }}
            >
              <p
                className="font-script"
                style={{
                  margin: 0,
                  fontSize: 'clamp(64px, 17vw, 82px)',
                  lineHeight: 1,
                }}
              >
                Yeayyy
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Middle Cake Container (rock-solid centered across all 3 phases) */}
      <div
        style={{
          position: 'relative',
          width: 'clamp(200px, 56vw, 242px)',
          aspectRatio: '235 / 253',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {/* Base Cake Without Flames (never moves) */}
        <img
          src={ASSETS.cakeBlown}
          alt="Birthday cake with colorful candles"
          draggable={false}
          style={{
            position: 'absolute',
            bottom: '3.2%',
            left: 0,
            width: '100%',
            height: 'auto',
            zIndex: 2,
            filter: 'drop-shadow(0 8px 14px rgba(86, 0, 2, 0.14))',
          }}
        />

        {/* Animated Pixel Flames Layer (clipped cleanly from cake n candles.png) */}
        <AnimatePresence>
          {flamesLit && (
            <motion.div
              key="pixel-flames"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -22, scale: 0.25 }}
              transition={{ duration: 0.36, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 3,
                pointerEvents: 'none',
              }}
            >
              {/* Left Pixel Flame */}
              <img
                src={ASSETS.cakeLit}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="flame-left"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  clipPath: 'polygon(14% 5%, 41% 5%, 41% 34.5%, 14% 34.5%)',
                }}
              />
              {/* Center Pixel Flame */}
              <img
                src={ASSETS.cakeLit}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="flame-center"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  clipPath: 'polygon(37% 0%, 59% 0%, 59% 29.5%, 37% 29.5%)',
                }}
              />
              {/* Right Pixel Flame */}
              <img
                src={ASSETS.cakeLit}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="flame-right"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  clipPath: 'polygon(56% 3%, 83% 3%, 83% 31.5%, 56% 31.5%)',
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle Smoke Wisps Right After Blowing Out Candles */}
        {!flamesLit && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '14%',
              left: '24%',
              width: '52%',
              height: '24%',
              zIndex: 4,
              display: 'flex',
              justifyContent: 'space-around',
              pointerEvents: 'none',
            }}
          >
            {[0, 0.12, 0.06].map((delay, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0.7, y: 12, scale: 0.6 }}
                animate={{ opacity: 0, y: -26, scale: 1.7 }}
                transition={{ duration: 1.05, delay, ease: 'easeOut' }}
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '999px',
                  background: 'radial-gradient(circle, rgba(160,150,150,0.55) 0%, rgba(160,150,150,0) 75%)',
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bottom Dogs Area */}
      <div
        style={{
          width: '100%',
          flex: 1,
          minHeight: '190px',
          maxHeight: 'clamp(220px, 36dvh, 330px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          position: 'relative',
        }}
      >
        <div
          style={{
            flex: 1,
            width: '100%',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            minHeight: 0,
          }}
        >
          <AnimatePresence mode="wait">
            {phase !== 'celebrate' ? (
              <motion.div
                key="dog-waiting-wrap"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                }}
              >
                <motion.img
                  src={ASSETS.dogWaiting}
                  alt="Birthday dogs sitting and waiting"
                  draggable={false}
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    maxHeight: '100%',
                    maxWidth: '78%',
                    width: 'auto',
                    objectFit: 'contain',
                    display: 'block',
                    pointerEvents: 'none',
                  }}
                />
              </motion.div>
            ) : (
              <motion.div
                key="dog-party-wrap"
                initial={{ opacity: 0, scale: 0.72, y: 34 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 0.22 },
                  scale: { type: 'spring', stiffness: 260, damping: 14 },
                  y: { type: 'spring', stiffness: 260, damping: 15 },
                }}
                style={{
                  height: '100%',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                }}
              >
                <motion.img
                  src={ASSETS.dogParty}
                  alt="Birthday dogs jumping and celebrating with balloons"
                  draggable={false}
                  animate={{ y: [0, -12, 0, -6, 0] }}
                  transition={{ duration: 1.35, delay: 0.2, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    maxHeight: '100%',
                    maxWidth: '84%',
                    width: 'auto',
                    objectFit: 'contain',
                    display: 'block',
                    pointerEvents: 'none',
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Continue Prompt after 1.5s in celebrate phase */}
        <div style={{ height: '26px', marginTop: '6px', display: 'flex', alignItems: 'center' }}>
          {canContinue && (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="tap-hint"
              style={{ color: 'var(--color-maroon)' }}
            >
              Tap anywhere to continue
            </motion.span>
          )}
        </div>
      </div>
    </motion.section>
  );
}
