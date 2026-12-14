import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/assets';
import { fireTopConfettiBursts } from '../utils/confetti';

function GiftBoxLidSvg() {
  return (
    <svg
      viewBox="0 0 220 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lidRed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B82524" />
          <stop offset="55%" stopColor="#851314" />
          <stop offset="100%" stopColor="#58090A" />
        </linearGradient>
        <linearGradient id="ribbonGreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B7CE63" />
          <stop offset="50%" stopColor="#8BA63F" />
          <stop offset="100%" stopColor="#5B7221" />
        </linearGradient>
        <linearGradient id="ribbonGreenLight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CCE07C" />
          <stop offset="100%" stopColor="#779130" />
        </linearGradient>
      </defs>

      {/* Bow Back Loops */}
      <path
        d="M108 50 C78 12, 42 18, 56 48 C62 60, 88 58, 108 54 Z"
        fill="url(#ribbonGreen)"
        stroke="#4D611B"
        strokeWidth="1.2"
      />
      <path
        d="M112 50 C142 12, 178 18, 164 48 C158 60, 132 58, 112 54 Z"
        fill="url(#ribbonGreen)"
        stroke="#4D611B"
        strokeWidth="1.2"
      />

      {/* Bow Front Loops */}
      <path
        d="M108 50 C82 22, 62 34, 72 52 C78 60, 96 57, 108 54 Z"
        fill="url(#ribbonGreenLight)"
      />
      <path
        d="M112 50 C138 22, 158 34, 148 52 C142 60, 124 57, 112 54 Z"
        fill="url(#ribbonGreenLight)"
      />
      {/* Bow Center Knot */}
      <rect x="97" y="42" width="26" height="17" rx="6" fill="url(#ribbonGreenLight)" stroke="#5A7221" strokeWidth="1" />

      {/* Lid Top Rim */}
      <path d="M18 56 L202 56 L210 66 L10 66 Z" fill="#C4302E" />
      <rect x="93" y="56" width="34" height="10" fill="#9BB64A" />

      {/* Lid Front Face */}
      <rect x="10" y="65" width="200" height="26" rx="4" fill="url(#lidRed)" />
      {/* Vertical Green Ribbon on Lid */}
      <rect x="92" y="65" width="36" height="26" fill="url(#ribbonGreen)" />
      {/* Subtle glossy bevel */}
      <rect x="10" y="65" width="200" height="3" rx="1.5" fill="rgba(255,255,255,0.16)" />
    </svg>
  );
}

function GiftBoxBodySvg() {
  return (
    <svg
      viewBox="0 0 200 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bodyRed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#941717" />
          <stop offset="55%" stopColor="#720D0E" />
          <stop offset="100%" stopColor="#520809" />
        </linearGradient>
        <linearGradient id="bodyGreen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#748D2F" />
          <stop offset="45%" stopColor="#A0BA50" />
          <stop offset="100%" stopColor="#667D27" />
        </linearGradient>
        <pattern id="diamondPattern" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M13 0 L26 13 L13 26 L0 13 Z" stroke="rgba(255,205,180,0.08)" strokeWidth="1" fill="none" />
        </pattern>
      </defs>

      {/* Main Box Front */}
      <rect x="4" y="4" width="192" height="124" rx="5" fill="url(#bodyRed)" />
      <rect x="4" y="4" width="192" height="124" rx="5" fill="url(#diamondPattern)" />

      {/* Top lip shadow highlight */}
      <rect x="4" y="4" width="192" height="6" rx="2" fill="rgba(255,170,150,0.14)" />
      {/* Vertical Green Satin Ribbon */}
      <rect x="82" y="4" width="36" height="124" fill="url(#bodyGreen)" />
      <rect x="85" y="4" width="4" height="124" fill="rgba(255,255,255,0.16)" />

      {/* Inner side depth shadows */}
      <rect x="4" y="4" width="14" height="124" rx="4" fill="rgba(0,0,0,0.16)" />
      <rect x="182" y="4" width="14" height="124" rx="4" fill="rgba(0,0,0,0.18)" />
    </svg>
  );
}

export default function GiftOpenScene({ onNext }) {
  const [canContinue, setCanContinue] = useState(false);

  useEffect(() => {
    const cancelConfetti = fireTopConfettiBursts();
    const readyTimer = window.setTimeout(() => {
      setCanContinue(true);
    }, 1500);

    return () => {
      cancelConfetti();
      window.clearTimeout(readyTimer);
    };
  }, []);

  const handleTapScreen = () => {
    if (!canContinue) return;
    onNext();
  };

  return (
    <motion.section
      className="scene-container"
      onClick={handleTapScreen}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        cursor: canContinue ? 'pointer' : 'default',
        justifyContent: 'space-between',
      }}
    >
      {/* Sunburst Background */}
      <motion.img
        src={ASSETS.giftOpenBg}
        alt=""
        aria-hidden="true"
        draggable={false}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Decorative Streamers Overlay — drifts down & fades out after a moment */}
      <motion.img
        src={ASSETS.confettiStreamers}
        alt=""
        aria-hidden="true"
        draggable={false}
        initial={{ y: -55, opacity: 0, scale: 0.94 }}
        animate={{
          y: [-55, 0, 35, 120],
          opacity: [0, 0.95, 0.92, 0],
          scale: [0.94, 1, 1.01, 1.04],
        }}
        transition={{
          duration: 2.8,
          delay: 0.08,
          times: [0, 0.2, 0.62, 1],
          ease: 'easeOut',
        }}
        style={{
          position: 'absolute',
          top: '18px',
          left: 0,
          width: '100%',
          height: 'auto',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Top Bunting Flags (Triangle Pennants — stay visible) */}
      <motion.img
        src={ASSETS.buntingFlags}
        alt="Birthday bunting flags"
        draggable={false}
        initial={{ y: -120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 210, damping: 16, delay: 0.05 }}
        style={{
          position: 'relative',
          width: '100%',
          height: 'auto',
          zIndex: 3,
          pointerEvents: 'none',
          filter: 'drop-shadow(0 6px 10px rgba(0, 0, 0, 0.22))',
        }}
      />

      {/* Center Open Gift Box + Gus Rama Face Popping From INSIDE the Box (continuous playful motion) */}
      <motion.div
        animate={{
          y: [0, -9, 0, -5, 0],
          rotate: [-2.4, 2.4, -1.8, 1.8, -2.4],
        }}
        transition={{
          duration: 1.8,
          delay: 0.55,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          position: 'relative',
          zIndex: 4,
          width: 'clamp(176px, 47vw, 204px)',
          marginTop: 'clamp(4px, 2dvh, 22px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transformOrigin: '50% 78%',
          pointerEvents: 'none',
        }}
      >
        {/* Springing Gift Box Lid */}
        <motion.div
          initial={{ y: 112, rotate: 0, scale: 0.92 }}
          animate={{ y: -10, rotate: -2.5, scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 220,
            damping: 12,
            delay: 0.08,
          }}
          style={{
            width: '106%',
            position: 'relative',
            zIndex: 6,
            marginBottom: '-10px',
            filter: 'drop-shadow(0 8px 14px rgba(0, 0, 0, 0.32))',
          }}
        >
          <motion.div
            animate={{ y: [0, -5, 0], rotate: [0, -2, 1.5, 0] }}
            transition={{
              duration: 1.8,
              delay: 0.55,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <GiftBoxLidSvg />
          </motion.div>
        </motion.div>

        {/* Box Interior + Head Inside Box + Box Front Wall */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            paddingTop: '58%',
          }}
        >
          {/* Warm Inner Box Back Wall (behind head) */}
          <div
            style={{
              position: 'absolute',
              top: '42%',
              left: '4.5%',
              width: '91%',
              height: '26%',
              borderRadius: '6px 6px 0 0',
              background: 'linear-gradient(180deg, #C7402A 0%, #6D100E 100%)',
              boxShadow: 'inset 0 8px 14px rgba(0, 0, 0, 0.42)',
              zIndex: 2,
            }}
          />

          {/* Clipped Inside-Box Slot for Head (zIndex 3: strictly BEHIND front box wall zIndex 4) */}
          <div
            style={{
              position: 'absolute',
              top: '-11%',
              left: '2%',
              width: '96%',
              bottom: '12%',
              overflow: 'hidden',
              zIndex: 3,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
            }}
          >
            <motion.div
              initial={{ y: 135, scale: 0.7, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 14,
                delay: 0.18,
              }}
              style={{
                width: '74%',
                marginTop: '1%',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <motion.img
                src={ASSETS.faceGr}
                alt="Gus Rama popping out from inside the gift box"
                draggable={false}
                animate={{
                  y: [0, -4, 0],
                  rotate: [-3.5, 3.5, -3.5],
                }}
                transition={{
                  duration: 1.8,
                  delay: 0.55,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  transformOrigin: '50% 85%',
                  filter: 'drop-shadow(0 6px 10px rgba(0, 0, 0, 0.3))',
                }}
              />
            </motion.div>
          </div>

          {/* Box Front Wall (zIndex 4: sits IN FRONT of neck/lower chin so head is inside box) */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            style={{
              position: 'relative',
              zIndex: 4,
              width: '100%',
              filter: 'drop-shadow(0 16px 22px rgba(0, 0, 0, 0.4))',
            }}
          >
            <GiftBoxBodySvg />
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Monkeys + HAPPY Birthday Sticker (entrance slide-up only, stays still after) */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingBottom: 'clamp(14px, 3dvh, 24px)',
        }}
      >
        <motion.img
          src={ASSETS.monkeysHbd}
          alt="Party monkeys celebrating Happy Birthday"
          draggable={false}
          initial={{ y: 150, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 180,
            damping: 16,
            delay: 0.28,
          }}
          style={{
            width: '96%',
            maxWidth: '412px',
            height: 'auto',
            display: 'block',
            pointerEvents: 'none',
            filter: 'drop-shadow(0 8px 18px rgba(0, 0, 0, 0.34))',
          }}
        />

        {/* Subtle Tap Anywhere Hint after 1.5s */}
        <div style={{ height: '28px', marginTop: '6px', display: 'flex', alignItems: 'center' }}>
          {canContinue && (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="tap-hint"
              style={{
                color: '#FFF2F3',
                backgroundColor: 'rgba(86, 0, 2, 0.72)',
                padding: '4px 14px',
                borderRadius: '999px',
                border: '1px solid rgba(255, 242, 243, 0.35)',
                backdropFilter: 'blur(4px)',
              }}
            >
              Tap anywhere to continue
            </motion.span>
          )}
        </div>
      </div>
    </motion.section>
  );
}
