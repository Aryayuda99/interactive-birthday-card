import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ASSETS } from '../data/assets';
import {
  REMINDER_LETTER_SIGN,
  REMINDER_LETTER_TEXT,
  REMINDER_LETTER_TITLE,
} from '../data/content';

const FRONT_POCKET_CLIP =
  'polygon(0% 41%, 13.3% 42.5%, 16.3% 43.8%, 27.9% 52.3%, 39.5% 60.4%, 57.5% 60.4%, 70.9% 50.6%, 82.6% 42.7%, 87% 41%, 100% 41%, 100% 100%, 0% 100%)';

export default function ReminderScene({ onNext }) {
  const [isLetterExpanded, setIsLetterExpanded] = useState(false);

  return (
    <motion.section
      className="scene-container bg-grid-cream"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        justifyContent: 'space-between',
        padding: 'clamp(42px, 9.5dvh, 88px) 18px clamp(18px, 3.5dvh, 32px)',
      }}
    >
      {/* Top Staggered Editorial Title: A LITTLE / Reminder / For You */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: '90%',
          maxWidth: '356px',
          color: 'var(--color-maroon)',
          flexShrink: 0,
        }}
      >
        <div
          className="font-serif-bold"
          style={{
            fontSize: 'clamp(25px, 7vw, 32px)',
            lineHeight: 1.05,
            textAlign: 'left',
            letterSpacing: '0.02em',
          }}
        >
          A LITTLE
        </div>
        <div
          className="font-script"
          style={{
            fontSize: 'clamp(68px, 18vw, 88px)',
            lineHeight: 0.78,
            textAlign: 'center',
            margin: '4px 0 6px',
          }}
        >
          Reminder
        </div>
        <div
          className="font-serif-bold"
          style={{
            fontSize: 'clamp(25px, 7vw, 32px)',
            lineHeight: 1.05,
            textAlign: 'right',
            paddingRight: '4%',
          }}
        >
          For You
        </div>
      </motion.div>

      {/* Center Red Envelope + Sliding Cream Letter */}
      <div
        style={{
          position: 'relative',
          width: 'clamp(300px, 96vw, 404px)',
          aspectRatio: '430 / 543',
          maxHeight: '56dvh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 1,
        }}
      >
        <div
          style={{
            position: 'relative',
            height: '100%',
            aspectRatio: '430 / 543',
            maxWidth: '100%',
          }}
        >
          {/* Layer 1: Envelope Back + Top Triangular Flap */}
          <img
            src={ASSETS.envelopeLetter}
            alt="Red velvet envelope"
            draggable={false}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              zIndex: 1,
              pointerEvents: 'none',
              filter: 'drop-shadow(0 12px 24px rgba(86, 0, 2, 0.22))',
            }}
          />

          {/* Layer 1.5: Inner Red Envelope Cavity (masks static paper while real letter slides up) */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '13.1%',
              top: '24%',
              width: '70.8%',
              height: '37%',
              background: 'linear-gradient(180deg, #751A1A 0%, #581010 100%)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          />

          {/* Layer 2: Clipped Pocket Slot so Cream Paper Slides Up From Inside */}
          <div
            style={{
              position: 'absolute',
              left: '13.2%',
              top: '16%',
              width: '70.6%',
              height: '45%',
              overflow: 'hidden',
              zIndex: 3,
            }}
          >
            <motion.div
              initial={{ y: '86%', opacity: 0.92 }}
              animate={{ y: '8%', opacity: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setIsLetterExpanded(true)}
              whileTap={{ scale: 0.985 }}
              role="button"
              tabIndex={0}
              aria-label="Open full reminder letter"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsLetterExpanded(true);
                }
              }}
              style={{
                width: '100%',
                height: '92%',
                background: 'linear-gradient(180deg, #EAE0CA 0%, #DFD2B6 100%)',
                border: '1px solid rgba(155, 134, 102, 0.45)',
                borderBottom: 'none',
                boxShadow: '0 -4px 14px rgba(58, 12, 12, 0.16)',
                padding: '10px 14px 10px',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '6px',
                  marginBottom: '6px',
                  flexShrink: 0,
                }}
              >
                <span
                  className="font-script"
                  style={{
                    fontSize: 'clamp(21px, 5.4vw, 25px)',
                    color: 'var(--color-maroon)',
                    lineHeight: 1,
                  }}
                >
                  {REMINDER_LETTER_TITLE}
                </span>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    color: 'var(--color-maroon)',
                    backgroundColor: 'rgba(86, 0, 2, 0.09)',
                    padding: '2px 7px',
                    borderRadius: '999px',
                    letterSpacing: '0.02em',
                    flexShrink: 0,
                  }}
                >
                  Tap to read ⤢
                </span>
              </div>

              <div
                className="custom-scroll-dark"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLetterExpanded(true);
                }}
                style={{
                  height: '44%',
                  overflowY: 'auto',
                  WebkitOverflowScrolling: 'touch',
                  touchAction: 'pan-y',
                  fontSize: 'clamp(11px, 2.85vw, 12px)',
                  lineHeight: 1.48,
                  color: '#421010',
                  whiteSpace: 'pre-line',
                  textAlign: 'left',
                  paddingRight: '4px',
                }}
              >
                {REMINDER_LETTER_TEXT}
              </div>
            </motion.div>
          </div>

          {/* Layer 3: Front Red Velvet V-Flap Overlaid On Top Of Paper */}
          <img
            src={ASSETS.envelopeLetter}
            alt=""
            aria-hidden="true"
            draggable={false}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              clipPath: FRONT_POCKET_CLIP,
              zIndex: 4,
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>

      {/* Bottom Next Button */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.4 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          flexShrink: 0,
        }}
      >
        <motion.button
          type="button"
          className="next-pill-btn"
          whileTap={{ scale: 0.92 }}
          onClick={onNext}
        >
          <span>Next</span>
          <span aria-hidden="true">→</span>
        </motion.button>
      </motion.div>

      {/* Expanded Letter Reading Modal */}
      <AnimatePresence>
        {isLetterExpanded && (
          <motion.div
            key="letter-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsLetterExpanded(false)}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 50,
              backgroundColor: 'rgba(34, 4, 6, 0.62)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px 20px',
            }}
          >
            <motion.div
              key="letter-modal-card"
              initial={{ opacity: 0, scale: 0.88, y: 26 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '372px',
                maxHeight: '84dvh',
                background: 'linear-gradient(180deg, #EFE6D3 0%, #E3D6BC 100%)',
                border: '2px solid #CBB994',
                borderRadius: '14px',
                boxShadow: '0 22px 48px rgba(0, 0, 0, 0.42)',
                padding: '20px 20px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid rgba(86, 0, 2, 0.16)',
                  paddingBottom: '8px',
                  flexShrink: 0,
                }}
              >
                <span
                  className="font-script"
                  style={{
                    fontSize: '34px',
                    color: 'var(--color-maroon)',
                    lineHeight: 1,
                  }}
                >
                  {REMINDER_LETTER_TITLE}
                </span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsLetterExpanded(false)}
                  aria-label="Close letter"
                  style={{
                    border: 'none',
                    backgroundColor: 'rgba(86, 0, 2, 0.1)',
                    color: 'var(--color-maroon)',
                    width: '30px',
                    height: '30px',
                    borderRadius: '999px',
                    fontSize: '15px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  ✕
                </motion.button>
              </div>

              <div
                className="custom-scroll-dark"
                style={{
                  flex: 1,
                  minHeight: 0,
                  overflowY: 'auto',
                  WebkitOverflowScrolling: 'touch',
                  touchAction: 'pan-y',
                  color: '#3B0C0C',
                  fontSize: '13.8px',
                  lineHeight: 1.62,
                  whiteSpace: 'pre-line',
                  textAlign: 'left',
                  userSelect: 'text',
                  WebkitUserSelect: 'text',
                  paddingRight: '4px',
                }}
              >
                {REMINDER_LETTER_TEXT}
                <div
                  className="font-script"
                  style={{
                    marginTop: '14px',
                    fontSize: '30px',
                    color: 'var(--color-maroon)',
                    textAlign: 'right',
                  }}
                >
                  {REMINDER_LETTER_SIGN}
                </div>
              </div>

              <motion.button
                type="button"
                className="next-pill-btn"
                whileTap={{ scale: 0.94 }}
                onClick={() => setIsLetterExpanded(false)}
                style={{ alignSelf: 'center', marginTop: '4px', flexShrink: 0 }}
              >
                Close Letter
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
