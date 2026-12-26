import type { ExpeditionColor } from '../game/types';
import styles from './ExpeditionScene.module.css';

interface Scene {
  /** Centre and radius of the sun or moon. */
  readonly sun: readonly [x: number, y: number, radius: number];
  readonly far: string;
  readonly near: string;
  /** Small highlights such as snow, foam or lava. */
  readonly detail?: string;
}

// Drawn on a 400 × 76 canvas. Each `near` layer runs into the panel below it.
const SCENES: Record<ExpeditionColor, Scene> = {
  // Dunes and pyramids
  yellow: {
    sun: [176, 40, 17],
    far: 'M0 60 70 52 108 58 156 58 206 26 250 56 268 56 298 36 330 58 400 50V76H0Z',
    near: 'M0 68C60 52 110 60 160 68S270 78 320 62 380 56 400 60V76H0Z',
    detail: 'M206 26 250 56 268 76 222 76Z',
  },
  // Open sea with a sailing boat
  blue: {
    sun: [158, 44, 14],
    far: 'M0 58q25-9 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0V76H0Z',
    near: 'M0 68q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V76H0Z',
    detail: 'M224 54h44l-8 11h-29ZM244 51V22l-18 29ZM248 51V28l16 23Z',
  },
  // High snowy peaks
  white: {
    sun: [146, 36, 11],
    far: 'M0 62 48 46 84 60 128 44 160 58 214 20 258 52 292 34 340 60 372 48 400 56V76H0Z',
    near: 'M0 70 40 62 90 71 150 60 200 70 262 58 320 70 364 61 400 68V76H0Z',
    detail:
      'M214 20 234 35 224 40 215 34 206 41 197 32ZM292 34 307 43 297 45 290 42 282 45 280 41Z',
  },
  // Stepped temple above the jungle canopy
  green: {
    sun: [160, 38, 13],
    far: 'M0 62q20-14 44-4 24-10 46 2 24-8 44 2h42V52h12V42h12V32h10V22h32v10h10v10h12v10h12v10q24-14 48-4 30-12 76 2V76H0Z',
    near: 'M0 68q12-10 26-2 12-10 28 0 14-9 30 1 14-10 30-1 16-9 30 1 14-9 28 0 16-10 32 1 14-10 30-1 14-9 30 1 14-10 30-1 16-9 30 1 14-9 28 0 16-10 30 0 12-7 18-1V76H0Z',
    detail: 'M220 34h12v-7h-12ZM222 62h8V36h-8Z',
  },
  // Erupting volcano
  red: {
    sun: [152, 42, 14],
    far: 'M0 64 60 56 110 62 150 58C186 50 198 36 208 24L216 28 226 25 234 28 240 24C250 38 266 50 300 58L350 54 400 62V76H0Z',
    near: 'M0 70 50 62 100 70 170 64 230 71 290 62 350 70 400 64V76H0Z',
    detail:
      'M208 24 216 28 226 25 234 28 240 24 246 32 240 46 234 34 228 60 220 36 214 48 210 34 203 32Z',
  },
  // Ruined columns under a night sky
  purple: {
    sun: [160, 38, 14],
    far: 'M0 62 80 56 150 62H190V32h-4v-6h72v6h-4v30h20V44l8-6 6 8v16h20V52l10 4v6l82-6V76H0ZM198 62h8V34h-8ZM214 62h16V34h-16ZM238 62h8V34h-8Z',
    near: 'M0 69 70 63 140 70 210 65 280 71 340 64 400 69V76H0Z',
    detail: 'M184 24 222 12 260 24Z',
  },
};

/** Decorative landscape behind an expedition's heading. */
export function ExpeditionScene({ color }: { color: ExpeditionColor }) {
  const { sun, far, near, detail } = SCENES[color];
  const [cx, cy, r] = sun;

  return (
    <svg
      className={styles.scene}
      viewBox="0 0 400 76"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <circle className={styles.sun} cx={cx} cy={cy} r={r} />
      <path className={styles.far} d={far} fillRule="evenodd" />
      {detail && <path className={styles.detail} d={detail} />}
      <path className={styles.near} d={near} />
    </svg>
  );
}
