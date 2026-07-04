import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { rand } from '../utils/random';

const STAR_COUNT = 170;
const PARTICLE_COUNT = 26;
const CLOUD_COUNT = 4;

/**
 * The living night sky.
 *
 * One <canvas> painted with requestAnimationFrame: twinkling stars,
 * drifting clouds, floating dust, occasional shooting stars and a
 * glacially slow gradient. Canvas keeps hundreds of tiny lights at
 * 60fps on a phone — Framer Motion handles everything narrative above it.
 *
 * `intensity` (0..1) is how awake the sky is; the story slowly turns it up.
 */
export default function AnimatedSky({ intensity = 0.15 }) {
  const canvasRef = useRef(null);
  const targetIntensity = useRef(intensity);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    targetIntensity.current = intensity;
  }, [intensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let running = true;
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // --- the cast -----------------------------------------------------
    const stars = Array.from({ length: STAR_COUNT }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: rand(0.4, 1.7),
      phase: rand(0, Math.PI * 2),
      speed: rand(0.4, 1.3),
      threshold: i / STAR_COUNT, // when the sky is "awake" enough to show it
      alpha: 0, // eases in as the sky wakes up
      tint:
        Math.random() < 0.08
          ? '255, 209, 102' // a few golden ones, like him
          : Math.random() < 0.06
            ? '192, 132, 252' // a few lilac ones
            : '255, 255, 255',
    }));

    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      vy: rand(3, 9), // px/s upward
      sway: rand(0.2, 0.7),
      phase: rand(0, Math.PI * 2),
      r: rand(0.5, 1.2),
      alpha: rand(0.06, 0.22),
    }));

    const clouds = Array.from({ length: CLOUD_COUNT }, (_, i) => ({
      x: Math.random(),
      y: 0.12 + (i / CLOUD_COUNT) * 0.6 + rand(-0.05, 0.05),
      rx: rand(0.45, 0.75), // fraction of width
      ry: rand(0.09, 0.16), // fraction of height
      vx: rand(2.5, 6), // px/s — barely moving
      alpha: rand(0.022, 0.045),
    }));

    let meteor = null;
    let nextMeteorAt = performance.now() + rand(6000, 12000);
    let current = targetIntensity.current;
    let last = performance.now();

    // --- painting -----------------------------------------------------
    const paintGradient = (t) => {
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, w, h);

      const drift = reduceMotion ? 0 : Math.sin(t * 0.00004);

      // deep indigo bloom, wandering imperceptibly
      let g = ctx.createRadialGradient(
        w * (0.5 + drift * 0.22),
        h * 0.12,
        0,
        w * (0.5 + drift * 0.22),
        h * 0.12,
        Math.max(w, h) * 0.95
      );
      g.addColorStop(0, `rgba(49, 46, 129, ${0.28 + current * 0.14})`);
      g.addColorStop(1, 'rgba(49, 46, 129, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // violet haze near the horizon
      g = ctx.createRadialGradient(
        w * (0.5 - drift * 0.18),
        h * 1.05,
        0,
        w * (0.5 - drift * 0.18),
        h * 1.05,
        Math.max(w, h) * 0.8
      );
      g.addColorStop(0, `rgba(76, 29, 149, ${0.18 + current * 0.12})`);
      g.addColorStop(1, 'rgba(76, 29, 149, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // the faintest blush — the sky warming up to her
      g = ctx.createRadialGradient(w * 0.5, h * 0.92, 0, w * 0.5, h * 0.92, Math.max(w, h) * 0.6);
      g.addColorStop(0, `rgba(255, 143, 184, ${0.05 * current})`);
      g.addColorStop(1, 'rgba(255, 143, 184, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    };

    const paintClouds = (dt) => {
      for (const c of clouds) {
        if (!reduceMotion) {
          c.x += (c.vx * dt) / w;
          if (c.x > 1.6) c.x = -0.6;
        }
        const cx = c.x * w;
        const cy = c.y * h;
        const rx = c.rx * w;
        const ry = c.ry * h;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ry / rx);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
        g.addColorStop(0, `rgba(148, 163, 184, ${c.alpha * (0.7 + current * 0.6)})`);
        g.addColorStop(1, 'rgba(148, 163, 184, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const paintStars = (t) => {
      const visibleFrac = 0.04 + 0.96 * current;
      for (const s of stars) {
        const shouldShow = s.threshold < visibleFrac ? 1 : 0;
        s.alpha += (shouldShow - s.alpha) * 0.012; // gentle wake-up
        if (s.alpha < 0.01) continue;

        const twinkle = reduceMotion
          ? 0.75
          : 0.5 + 0.5 * Math.sin(t * 0.001 * s.speed + s.phase);
        const a = s.alpha * (0.25 + 0.75 * twinkle) * (0.55 + current * 0.45);
        const x = s.x * w;
        const y = s.y * h;

        // halo for the bigger ones
        if (s.r > 1.1) {
          ctx.fillStyle = `rgba(${s.tint}, ${a * 0.16})`;
          ctx.beginPath();
          ctx.arc(x, y, s.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${s.tint}, ${a})`;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const paintParticles = (t, dt) => {
      for (const p of particles) {
        if (!reduceMotion) {
          p.y -= (p.vy * dt) / h;
          if (p.y < -0.02) {
            p.y = 1.02;
            p.x = Math.random();
          }
        }
        const x = (p.x + Math.sin(t * 0.0004 + p.phase) * 0.01 * p.sway) * w;
        ctx.fillStyle = `rgba(255, 247, 214, ${p.alpha * (0.5 + current * 0.8)})`;
        ctx.beginPath();
        ctx.arc(x, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const paintMeteor = (t) => {
      if (reduceMotion) return;
      if (!meteor && t > nextMeteorAt && current > 0.15) {
        const fromLeft = Math.random() < 0.5;
        meteor = {
          x0: w * (fromLeft ? rand(0.05, 0.35) : rand(0.65, 0.95)),
          y0: h * rand(0.06, 0.3),
          dx: (fromLeft ? 1 : -1) * rand(0.55, 0.8),
          dy: rand(0.45, 0.6),
          len: rand(90, 150),
          start: t,
          duration: rand(800, 1100),
        };
      }
      if (!meteor) return;

      const p = (t - meteor.start) / meteor.duration;
      if (p >= 1) {
        meteor = null;
        nextMeteorAt = t + rand(7000, 15000);
        return;
      }
      const fade = Math.sin(Math.PI * p); // in and out
      const travel = 260 * p;
      const hx = meteor.x0 + meteor.dx * travel;
      const hy = meteor.y0 + meteor.dy * travel;
      const tx = hx - meteor.dx * meteor.len;
      const ty = hy - meteor.dy * meteor.len;

      const g = ctx.createLinearGradient(tx, ty, hx, hy);
      g.addColorStop(0, 'rgba(255, 255, 255, 0)');
      g.addColorStop(1, `rgba(255, 255, 255, ${0.85 * fade})`);
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      ctx.fillStyle = `rgba(255, 247, 214, ${0.9 * fade})`;
      ctx.beginPath();
      ctx.arc(hx, hy, 1.6, 0, Math.PI * 2);
      ctx.fill();
    };

    // --- the loop -----------------------------------------------------
    const frame = (t) => {
      if (!running) return;
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;

      current += (targetIntensity.current - current) * 0.015;

      paintGradient(t);
      paintClouds(dt);
      paintStars(t);
      paintParticles(t, dt);
      paintMeteor(t);

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const onVisibility = () => {
      running = !document.hidden;
      if (running) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else {
        cancelAnimationFrame(raf);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
