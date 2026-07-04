import { motion } from 'framer-motion';
import useViewport from '../hooks/useViewport';

/**
 * Constellations that slowly connect themselves while the star travels.
 * One of them is a heart. Obviously.
 *
 * Points are fractions of the viewport; lines draw in with pathLength.
 */

// unit heart outline (x right, y up), traced clockwise from the bottom tip
const HEART_UNIT = [
  [0, -1],
  [-0.72, -0.22],
  [-0.92, 0.35],
  [-0.72, 0.78],
  [-0.35, 0.85],
  [0, 0.5],
  [0.35, 0.85],
  [0.72, 0.78],
  [0.92, 0.35],
  [0.72, -0.22],
  [0, -1],
];

const SEEKER = [
  [0.08, 0.44],
  [0.15, 0.34],
  [0.13, 0.25],
  [0.22, 0.18],
  [0.31, 0.22],
];

const LITTLE_TRIANGLE = [
  [0.38, 0.09],
  [0.46, 0.07],
  [0.43, 0.15],
  [0.38, 0.09],
];

function toPath(points) {
  return points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' ');
}

export default function Constellations({ visible }) {
  const { w, h } = useViewport();

  const heartScale = Math.min(w, h) * 0.055;
  const heart = HEART_UNIT.map(([ux, uy]) => [
    w * 0.75 + ux * heartScale,
    h * 0.16 - uy * heartScale,
  ]);
  const seeker = SEEKER.map(([xf, yf]) => [xf * w, yf * h]);
  const triangle = LITTLE_TRIANGLE.map(([xf, yf]) => [xf * w, yf * h]);

  const groups = [
    { points: seeker, stroke: 'rgba(255,255,255,0.3)', dot: 'rgba(255,255,255,0.85)', delay: 0.4 },
    { points: triangle, stroke: 'rgba(255,255,255,0.25)', dot: 'rgba(192,132,252,0.9)', delay: 1.6 },
    { points: heart, stroke: 'rgba(255,143,184,0.4)', dot: 'rgba(255,143,184,0.9)', delay: 2.6 },
  ];

  return (
    <svg
      className="pointer-events-none fixed inset-0 z-[5]"
      width={w}
      height={h}
      aria-hidden="true"
    >
      {groups.map((g, gi) => (
        <g key={gi}>
          <motion.path
            d={toPath(g.points)}
            fill="none"
            stroke={g.stroke}
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={visible ? { pathLength: 1, opacity: 1 } : { opacity: 0 }}
            transition={
              visible
                ? { duration: 2.6, delay: g.delay, ease: 'easeInOut' }
                : { duration: 1.2 }
            }
          />
          {g.points.map(([x, y], pi) => (
            <motion.circle
              key={pi}
              cx={x}
              cy={y}
              r="1.7"
              fill={g.dot}
              initial={{ opacity: 0, scale: 0 }}
              animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
              transition={
                visible
                  ? {
                      delay: g.delay + (pi / g.points.length) * 2.2,
                      type: 'spring',
                      stiffness: 200,
                      damping: 14,
                    }
                  : { duration: 1.2 }
              }
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
