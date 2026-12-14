import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/assets';

export default function PhotographerScene({ onTriggerFlash }) {
  const firedRef = useRef(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (firedRef.current) return;
      firedRef.current = true;
      onTriggerFlash();
    }, 2200);

    return () => {
      window.clearTimeout(timer);
    };
  }, [onTriggerFlash]);

  return (
    <motion.section
      className="scene-container bg-grid-cream"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      style={{
        justifyContent: 'center',
        gap: 'clamp(16px, 4dvh, 36px)',
        padding: '24px 0',
      }}
    >
      {/* Top Script Heading */}
      <motion.h2
        className="font-script"
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          margin: 0,
          fontSize: 'clamp(48px, 13.5vw, 64px)',
          lineHeight: 1.05,
          color: 'var(--color-maroon)',
          textAlign: 'center',
          paddingInline: '16px',
          zIndex: 3,
        }}
      >
        Take some photos
      </motion.h2>

      {/* Center Maroon Circle + CJ Photographer */}
      <motion.div
        initial={{ scale: 0.72, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 210, damping: 18, delay: 0.08 }}
        style={{
          position: 'relative',
          width: 'clamp(350px, 108%, 468px)',
          aspectRatio: '1 / 1',
          borderRadius: '50%',
          backgroundColor: 'var(--color-maroon)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          flexShrink: 0,
          boxShadow: '0 16px 36px rgba(86, 0, 2, 0.24)',
        }}
      >
        <motion.img
          src={ASSETS.cjPhotographer}
          alt="CJ holding a camera and giving a thumbs up"
          draggable={false}
          initial={{ scale: 0.84, y: 30, opacity: 0 }}
          animate={{ scale: [0.84, 1.0, 1.05], y: [30, 0, -4], opacity: 1 }}
          transition={{
            opacity: { duration: 0.26, ease: 'easeOut' },
            scale: { duration: 1.9, times: [0, 0.3, 1], ease: [0.22, 1, 0.36, 1] },
            y: { duration: 1.9, times: [0, 0.3, 1], ease: [0.22, 1, 0.36, 1] },
          }}
          style={{
            width: '78%',
            height: 'auto',
            marginTop: '-14%',
            display: 'block',
            pointerEvents: 'none',
            filter: 'drop-shadow(0 12px 20px rgba(0, 0, 0, 0.35))',
          }}
        />
      </motion.div>
    </motion.section>
  );
}
