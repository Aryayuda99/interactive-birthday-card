import confetti from 'canvas-confetti';

const CONFETTI_COLORS = ['#E63946', '#FFB703', '#2A9D8F', '#3A86FF', '#FF006E', '#FB8500', '#FFF2F3'];

/**
 * Triggers 2 crisp celebratory confetti bursts from the upper area of the screen
 * and lets particles naturally fall and clear on their own.
 */
export function fireTopConfettiBursts() {
  confetti({
    particleCount: 55,
    spread: 75,
    startVelocity: 36,
    gravity: 0.95,
    scalar: 0.85,
    ticks: 190,
    origin: { x: 0.5, y: 0.12 },
    colors: CONFETTI_COLORS,
    disableForReducedMotion: true,
  });

  const timerId = window.setTimeout(() => {
    confetti({
      particleCount: 32,
      angle: 60,
      spread: 55,
      startVelocity: 34,
      gravity: 1,
      scalar: 0.8,
      ticks: 180,
      origin: { x: 0.15, y: 0.2 },
      colors: CONFETTI_COLORS,
      disableForReducedMotion: true,
    });
    confetti({
      particleCount: 32,
      angle: 120,
      spread: 55,
      startVelocity: 34,
      gravity: 1,
      scalar: 0.8,
      ticks: 180,
      origin: { x: 0.85, y: 0.2 },
      colors: CONFETTI_COLORS,
      disableForReducedMotion: true,
    });
  }, 360);

  return () => window.clearTimeout(timerId);
}

/**
 * Short celebratory burst when candles are blown out in Scene 4.
 */
export function fireCandleCelebrateConfetti() {
  confetti({
    particleCount: 65,
    spread: 80,
    startVelocity: 38,
    gravity: 0.9,
    scalar: 0.85,
    ticks: 190,
    origin: { x: 0.5, y: 0.42 },
    colors: CONFETTI_COLORS,
    disableForReducedMotion: true,
  });
}
