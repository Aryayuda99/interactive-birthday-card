import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/assets';

const PHOTO_ITEMS = [
  {
    id: 'top',
    src: ASSETS.photoTop,
    alt: 'Gus Rama photo 1',
    tilt: 1.6,
    offsetX: '0%',
  },
  {
    id: 'middle',
    src: ASSETS.photoMiddle,
    alt: 'Gus Rama photo 2',
    tilt: -1.4,
    offsetX: '-1.5%',
  },
  {
    id: 'bottom',
    src: ASSETS.photoBottom,
    alt: 'Gus Rama photo 3',
    tilt: 1.3,
    offsetX: '1%',
  },
];

const GOLD_STARS = [
  { top: '7%', right: '18%', size: 32, dur: '3.1s', delay: '0s' },
  { top: '24%', left: '7%', size: 24, dur: '3.6s', delay: '0.45s' },
  { top: '37%', left: '19%', size: 32, dur: '2.9s', delay: '0.9s' },
  { top: '46%', right: '7%', size: 24, dur: '3.4s', delay: '0.25s' },
  { top: '66%', right: '18%', size: 32, dur: '3.0s', delay: '0.7s' },
  { top: '72%', left: '5%', size: 24, dur: '3.8s', delay: '1.15s' },
  { top: '84%', right: '11%', size: 24, dur: '3.3s', delay: '0.55s' },
];

function GoldStarSvg({ size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldFoil" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF099" />
          <stop offset="45%" stopColor="#DFB43E" />
          <stop offset="100%" stopColor="#9C7116" />
        </linearGradient>
      </defs>
      <path
        d="M20 2.5 L24.8 13.6 L36.8 14.9 L27.8 22.9 L30.3 34.8 L20 28.7 L9.7 34.8 L12.2 22.9 L3.2 14.9 L15.2 13.6 Z"
        fill="url(#goldFoil)"
        stroke="#FBE78B"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FrameSparkleStars() {
  // Small maroon 4-point & 8-point stars patterned around the cream photobooth frame border
  const stars = [
    // Top border
    { x: 14, y: 12, t: 4 }, { x: 46, y: 11, t: 8 }, { x: 82, y: 13, t: 4 },
    { x: 118, y: 11, t: 8 }, { x: 154, y: 13, t: 4 }, { x: 188, y: 11, t: 8 },
    // Bottom border
    { x: 16, y: 248, t: 8 }, { x: 52, y: 249, t: 4 }, { x: 86, y: 247, t: 8 },
    { x: 122, y: 249, t: 4 }, { x: 156, y: 247, t: 8 }, { x: 186, y: 249, t: 4 },
    // Left border
    { x: 11, y: 46, t: 8 }, { x: 12, y: 84, t: 4 }, { x: 11, y: 124, t: 8 },
    { x: 12, y: 166, t: 4 }, { x: 11, y: 208, t: 8 },
    // Right border
    { x: 189, y: 48, t: 4 }, { x: 188, y: 88, t: 8 }, { x: 189, y: 128, t: 4 },
    { x: 188, y: 168, t: 8 }, { x: 189, y: 208, t: 4 },
  ];

  return (
    <svg
      viewBox="0 0 200 260"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    >
      {stars.map((s, i) =>
        s.t === 4 ? (
          <path
            key={i}
            d={`M${s.x} ${s.y - 7} L${s.x + 2} ${s.y - 2} L${s.x + 7} ${s.y} L${s.x + 2} ${s.y + 2} L${s.x} ${s.y + 7} L${s.x - 2} ${s.y + 2} L${s.x - 7} ${s.y} L${s.x - 2} ${s.y - 2} Z`}
            fill="#3B110D"
          />
        ) : (
          <g key={i} transform={`translate(${s.x}, ${s.y})`}>
            <path d="M0 -6.5 L1.5 -1.5 L6.5 0 L1.5 1.5 L0 6.5 L-1.5 1.5 L-6.5 0 L-1.5 -1.5 Z" fill="#3B110D" />
            <path
              d="M0 -5.2 L1.2 -1.2 L5.2 0 L1.2 1.2 L0 5.2 L-1.2 1.2 L-5.2 0 L-1.2 -1.2 Z"
              fill="#3B110D"
              transform="rotate(45)"
            />
          </g>
        )
      )}
    </svg>
  );
}

export default function PhotoFrameScene({ onNext }) {
  const [canContinue, setCanContinue] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCanContinue(true);
    }, 1250);
    return () => window.clearTimeout(timer);
  }, []);

  const handleScreenTap = () => {
    if (!canContinue) return;
    onNext();
  };

  return (
    <motion.section
      className="scene-container bg-corduroy-maroon"
      onClick={handleScreenTap}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        cursor: canContinue ? 'pointer' : 'default',
        justifyContent: 'space-between',
        padding: 'clamp(16px, 3dvh, 28px) 16px clamp(12px, 2.2dvh, 22px)',
      }}
    >
      {/* Subtle Authentic Corduroy Texture Overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("${ASSETS.photoFrameBg}")`,
          backgroundSize: '1200% 100%',
          backgroundPosition: '0% 0%',
          opacity: 0.25,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Three Staggered Photobooth Frames */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          flex: 1,
          minHeight: 0,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'clamp(8px, 1.4dvh, 14px)',
        }}
      >
        {PHOTO_ITEMS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{
              opacity: 0,
              y: -36,
              scale: 0.88,
              rotate: item.tilt * 2.4,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              rotate: item.tilt,
            }}
            whileTap={{ scale: 1.04 }}
            transition={{
              opacity: { duration: 0.35, delay: 0.14 + idx * 0.24 },
              y: { type: 'spring', stiffness: 220, damping: 18, delay: 0.14 + idx * 0.24 },
              scale: { type: 'spring', stiffness: 280, damping: 18, delay: 0.14 + idx * 0.24 },
              rotate: { type: 'spring', stiffness: 200, damping: 18, delay: 0.14 + idx * 0.24 },
            }}
            style={{
              position: 'relative',
              height: 'clamp(172px, 27.6dvh, 256px)',
              aspectRatio: '200 / 260',
              marginLeft: item.offsetX,
              backgroundColor: '#F3EBDA',
              padding: 'clamp(14px, 2.2dvh, 20px)',
              boxShadow: '0 10px 24px rgba(0, 0, 0, 0.5), 0 1px 2px rgba(255, 250, 235, 0.35) inset',
              flexShrink: 0,
              cursor: 'pointer',
            }}
          >
            {/* Star Patterned Cream Border */}
            <FrameSparkleStars />

            {/* Recessed Photo Opening */}
            <div
              style={{
                position: 'relative',
                zIndex: 3,
                width: '100%',
                height: '100%',
                overflow: 'hidden',
                backgroundColor: '#9E856B',
                boxShadow: 'inset 0 2px 7px rgba(32, 12, 8, 0.45)',
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                draggable={false}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  transform: 'scale(1.08)',
                  display: 'block',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Scattered Twinkling Gold Stars */}
      {GOLD_STARS.map((star, idx) => (
        <div
          key={idx}
          className="gold-star-anim"
          style={{
            position: 'absolute',
            top: star.top,
            left: star.left,
            right: star.right,
            zIndex: 4,
            pointerEvents: 'none',
            '--dur': star.dur,
            '--delay': star.delay,
          }}
        >
          <GoldStarSvg size={star.size} />
        </div>
      ))}

      {/* Subtle Continue Hint */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          height: '24px',
          marginTop: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {canContinue && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="tap-hint"
            style={{
              color: 'var(--color-cream)',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.65)',
            }}
          >
            Tap anywhere to continue
          </motion.span>
        )}
      </div>
    </motion.section>
  );
}
