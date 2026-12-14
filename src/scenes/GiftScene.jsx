import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/assets';
import { RECIPIENT_NAME } from '../data/content';

export default function GiftScene({ onNext }) {
  const [isOpening, setIsOpening] = useState(false);
  const triggeredRef = useRef(false);

  const handleOpen = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setIsOpening(true);
    window.setTimeout(() => {
      onNext();
    }, 340);
  };

  return (
    <motion.section
      className="scene-container bg-grid-maroon"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      style={{
        justifyContent: 'space-between',
        padding: 'clamp(52px, 11dvh, 108px) 24px clamp(38px, 8dvh, 76px)',
      }}
    >
      {/* Top Greeting Text */}
      <motion.div
        initial={{ y: -22, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ textAlign: 'center', color: 'var(--color-cream)' }}
      >
        <h1
          className="font-serif-bold"
          style={{
            margin: 0,
            fontSize: 'clamp(34px, 10vw, 44px)',
            lineHeight: 1.15,
            color: 'var(--color-cream)',
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.28)',
          }}
        >
          Hi, {RECIPIENT_NAME}
        </h1>
        <p
          className="font-serif-bold"
          style={{
            margin: '10px 0 0',
            fontSize: 'clamp(16px, 4.7vw, 21px)',
            fontWeight: 700,
            lineHeight: 1.3,
            color: 'var(--color-cream)',
            opacity: 0.96,
          }}
        >
          I have Special Gift For You
        </p>
      </motion.div>

      {/* Center Closed Gift Box */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        <motion.button
          type="button"
          aria-label="Open birthday gift"
          onClick={handleOpen}
          whileTap={{ scale: 0.92 }}
          animate={
            isOpening
              ? {
                  scale: [1, 1.18, 1.24],
                  rotate: [0, -6, 6, 0],
                  y: [0, -14, -8],
                }
              : {
                  rotate: [0, -2.5, 2.5, -1.8, 1.8, 0],
                  y: [0, -7, 0, -4, 0],
                }
          }
          transition={
            isOpening
              ? { duration: 0.34, ease: [0.34, 1.56, 0.64, 1] }
              : {
                  duration: 2.8,
                  repeat: Infinity,
                  repeatDelay: 0.6,
                  ease: 'easeInOut',
                }
          }
          style={{
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src={ASSETS.giftClosed}
            alt="Special red gift box with gold ribbon"
            draggable={false}
            style={{
              width: 'clamp(190px, 56vw, 242px)',
              height: 'auto',
              display: 'block',
              filter: 'drop-shadow(0 18px 26px rgba(0, 0, 0, 0.42))',
            }}
          />
        </motion.button>
      </div>

      {/* Bottom White Tap To Open Button */}
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.45 }}
      >
        <motion.button
          type="button"
          onClick={handleOpen}
          whileTap={{ scale: 0.92 }}
          animate={isOpening ? { scale: 0.94, opacity: 0.7 } : { scale: 1, opacity: 1 }}
          style={{
            backgroundColor: '#FFFFFF',
            color: '#1A1A1A',
            border: 'none',
            borderRadius: '2px',
            width: 'clamp(174px, 46vw, 196px)',
            height: '46px',
            fontFamily: 'var(--font-sans)',
            fontSize: '16px',
            fontWeight: 500,
            letterSpacing: '0.01em',
            cursor: 'pointer',
            boxShadow: '0 8px 22px rgba(0, 0, 0, 0.32)',
          }}
        >
          Tap To Open
        </motion.button>
      </motion.div>
    </motion.section>
  );
}
