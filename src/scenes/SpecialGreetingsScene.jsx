import { motion } from 'framer-motion';
import { ASSETS } from '../data/assets';
import { BIRTHDAY_AGE, SPECIAL_GREETING_TEXT } from '../data/content';

export default function SpecialGreetingsScene({ onNext }) {
  return (
    <motion.section
      className="scene-container bg-grid-cream"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      style={{
        justifyContent: 'space-between',
        padding: 'clamp(16px, 3dvh, 30px) 22px clamp(18px, 3.2dvh, 28px)',
        gap: 'clamp(6px, 1.4dvh, 14px)',
      }}
    >
      {/* Top Collage: Gus Rama Face + Party Hat + Independent Floating Ornaments */}
      <motion.div
        initial={{ scale: 0.86, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.08 }}
        style={{
          position: 'relative',
          height: 'clamp(225px, 39dvh, 345px)',
          aspectRatio: '288 / 452',
          flexShrink: 0,
        }}
      >
        {/* Gentle Swaying Head + Birthday Hat Group */}
        <motion.div
          animate={{ rotate: [-3.2, 3.2, -3.2] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: '46% 58%',
          }}
        >
          {/* Gus Rama Face — fitted directly under the yellow party hat */}
          <img
            src={ASSETS.faceGr}
            alt="Gus Rama wearing birthday hat"
            draggable={false}
            style={{
              position: 'absolute',
              left: '-1%',
              top: '18.5%',
              width: '94%',
              height: 'auto',
              transform: 'rotate(-8deg)',
              zIndex: 2,
              filter: 'drop-shadow(0 6px 10px rgba(86, 0, 2, 0.14))',
            }}
          />

          {/* Party Hat Clipped from ornamen di gr.png */}
          <img
            src={ASSETS.ornamentsGr}
            alt=""
            aria-hidden="true"
            draggable={false}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              clipPath: 'inset(10% 47% 55% 8%)',
              zIndex: 3,
              pointerEvents: 'none',
            }}
          />
        </motion.div>

        {/* Ornament 1: Red Lightning Bolts (Top Right) */}
        <motion.img
          src={ASSETS.ornamentsGr}
          alt=""
          aria-hidden="true"
          draggable={false}
          animate={{ y: [0, -6, 0], scale: [1, 1.07, 1], rotate: [0, 3, 0] }}
          transition={{ duration: 2.4, delay: 0, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            clipPath: 'inset(24% 0% 50% 68%)',
            transformOrigin: '85% 37%',
            zIndex: 4,
            pointerEvents: 'none',
          }}
        />

        {/* Ornament 2: Cupcake, Blue Stars & Starburst (Bottom Left) */}
        <motion.img
          src={ASSETS.ornamentsGr}
          alt=""
          aria-hidden="true"
          draggable={false}
          animate={{ y: [0, -5, 0], rotate: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 3.1, delay: 0.55, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            clipPath: 'inset(48% 54% 4% 0%)',
            transformOrigin: '22% 76%',
            zIndex: 4,
            pointerEvents: 'none',
          }}
        />

        {/* Ornament 3: Right Blue Star */}
        <motion.img
          src={ASSETS.ornamentsGr}
          alt=""
          aria-hidden="true"
          draggable={false}
          animate={{ scale: [0.9, 1.18, 0.9], opacity: [0.82, 1, 0.82], rotate: [0, 12, 0] }}
          transition={{ duration: 2.3, delay: 1.05, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            clipPath: 'inset(56% 5% 28% 72%)',
            transformOrigin: '83% 64%',
            zIndex: 4,
            pointerEvents: 'none',
          }}
        />
      </motion.div>

      {/* Center Heading: Happy 21 Birthday */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.45 }}
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'center',
          gap: 'clamp(10px, 3.2vw, 16px)',
          color: 'var(--color-maroon)',
          flexShrink: 0,
          lineHeight: 1,
        }}
      >
        <span
          className="font-script"
          style={{ fontSize: 'clamp(42px, 11.5vw, 54px)' }}
        >
          Happy
        </span>
        <span
          className="font-serif-bold"
          style={{
            fontSize: 'clamp(36px, 10.5vw, 46px)',
            color: 'var(--color-maroon)',
            letterSpacing: '-0.02em',
          }}
        >
          {BIRTHDAY_AGE}
        </span>
        <span
          className="font-script"
          style={{ fontSize: 'clamp(42px, 11.5vw, 54px)' }}
        >
          Birthday
        </span>
      </motion.div>

      {/* Maroon Rounded Greeting Message Box */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        className="custom-scroll-light"
        style={{
          width: '100%',
          maxWidth: '356px',
          flex: 1,
          minHeight: '130px',
          maxHeight: 'clamp(185px, 31dvh, 265px)',
          backgroundColor: 'var(--color-maroon)',
          border: '3px solid var(--color-stroke)',
          borderRadius: '16px',
          padding: '20px 22px',
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
          touchAction: 'pan-y',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 10px 24px rgba(86, 0, 2, 0.2)',
        }}
      >
        <p
          style={{
            margin: 'auto 0',
            color: 'var(--color-cream)',
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(14.5px, 4.1vw, 16.5px)',
            lineHeight: 1.72,
            whiteSpace: 'pre-line',
            textAlign: 'center',
            userSelect: 'text',
            WebkitUserSelect: 'text',
          }}
        >
          {SPECIAL_GREETING_TEXT}
        </p>
      </motion.div>

      {/* Bottom Next Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.4 }}
        style={{ flexShrink: 0, paddingTop: '2px' }}
      >
        <motion.button
          type="button"
          className="next-pill-btn"
          whileTap={{ scale: 0.92 }}
          onClick={onNext}
        >
          <span>Continue</span>
          <span aria-hidden="true">→</span>
        </motion.button>
      </motion.div>
    </motion.section>
  );
}
