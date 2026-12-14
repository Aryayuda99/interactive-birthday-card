import { motion } from 'framer-motion';
import { ASSETS } from '../data/assets';
import { SENDER_NAME } from '../data/content';

export default function FromScene({ onReplay }) {
  return (
    <motion.section
      className="scene-container bg-grid-cream"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        justifyContent: 'space-between',
        padding: 'clamp(28px, 6dvh, 56px) 18px clamp(20px, 4dvh, 36px)',
      }}
    >
      {/* Top Header: From Arya Yuda (Left) + !!! (Right) */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '390px',
          minHeight: 'clamp(155px, 24dvh, 215px)',
          flexShrink: 0,
        }}
      >
        {/* Top-Right Three Exclamation Marks (Pop-in then playful wiggle) */}
        <motion.div
          initial={{ scale: 0, rotate: -16, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 14, delay: 0.14 }}
          style={{
            position: 'absolute',
            top: '-24px',
            right: '2%',
            width: 'clamp(124px, 34vw, 154px)',
            zIndex: 3,
            pointerEvents: 'none',
          }}
        >
          <motion.img
            src={ASSETS.exclamations}
            alt="Three exclamation marks"
            draggable={false}
            animate={{
              rotate: [0, 3.5, -3.5, 2, -2, 0],
              y: [0, -4, 0],
            }}
            transition={{
              delay: 0.7,
              duration: 2.6,
              repeat: Infinity,
              repeatDelay: 0.7,
              ease: 'easeInOut',
            }}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
            }}
          />
        </motion.div>

        {/* Left-Aligned From + Arya Yuda */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'relative',
            zIndex: 4,
            paddingTop: 'clamp(62px, 10.5dvh, 96px)',
            paddingLeft: '4%',
            color: 'var(--color-maroon)',
            textAlign: 'left',
          }}
        >
          <div
            className="font-serif-bold"
            style={{
              fontSize: 'clamp(28px, 7.8vw, 36px)',
              lineHeight: 1.05,
              paddingLeft: '6%',
            }}
          >
            From
          </div>
          <div
            className="font-script"
            style={{
              fontSize: 'clamp(64px, 17.5vw, 84px)',
              lineHeight: 0.85,
              marginTop: '4px',
            }}
          >
            {SENDER_NAME}
          </div>
        </motion.div>
      </div>

      {/* Center Starburst Explode + Slow Spin Behind Creator Photo */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 0,
        }}
      >
        {/* Starburst Maroon Explosion + Continuous Slow Spin */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: 'spring',
            stiffness: 190,
            damping: 14,
            delay: 0.22,
          }}
          style={{
            position: 'absolute',
            width: 'clamp(310px, 98vw, 424px)',
            aspectRatio: '430 / 492',
            maxHeight: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          <img
            src={ASSETS.starburstWow}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="starburst-spin"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </motion.div>

        {/* Creator Photo Pop-Up in Front */}
        <motion.div
          initial={{ scale: 0.35, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 230,
            damping: 15,
            delay: 0.4,
          }}
          style={{
            position: 'relative',
            zIndex: 3,
            width: 'clamp(178px, 50vw, 226px)',
            boxShadow: '0 16px 34px rgba(42, 0, 2, 0.34)',
            lineHeight: 0,
          }}
        >
          <img
            src={ASSETS.senderPhoto}
            alt={SENDER_NAME}
            draggable={false}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
            }}
          />
        </motion.div>
      </div>

      {/* Bottom Replay Button */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.4 }}
        style={{ flexShrink: 0, paddingTop: '6px' }}
      >
        <motion.button
          type="button"
          className="next-pill-btn"
          whileTap={{ scale: 0.92 }}
          onClick={onReplay}
        >
          <span aria-hidden="true">↻</span>
          <span>Replay</span>
        </motion.button>
      </motion.div>
    </motion.section>
  );
}
