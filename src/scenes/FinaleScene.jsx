import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Heart } from 'lucide-react';
import SceneOverlay from '../components/SceneOverlay';
import RevealText from '../components/RevealText';
import GlowButton from '../components/GlowButton';
import GiftBox from '../components/GiftBox';
import StarConfetti from '../components/StarConfetti';
import Footer from '../components/Footer';
import MoonVisual from '../components/MoonVisual';
import StarVisual from '../components/StarVisual';
import useViewport from '../hooks/useViewport';

const ORBIT_SECONDS = 26;

/**
 * Final scene — the star reaches the moon and, instead of crashing,
 * begins to orbit her. Forever. The camera drifts back until the
 * night is enormous, and one last gift waits below.
 */
export default function FinaleScene({ setStarPose, setMoonPose, setSkyIntensity }) {
  const { w, h } = useViewport();
  const reduceMotion = useReducedMotion();
  const [giftOpen, setGiftOpen] = useState(false);

  const moonSize = Math.min(w * 0.5, h * 0.38, 240);
  const orbitD = moonSize * 2.2;

  useEffect(() => {
    // the global star and moon bow out; the finale has its own little cosmos
    setStarPose((p) => ({ ...p, visible: false }));
    setMoonPose((p) => ({ ...p, visible: false }));
    setSkyIntensity(1);
  }, [setStarPose, setMoonPose, setSkyIntensity]);

  return (
    <SceneOverlay>
      {/* ---- the cosmos: moon + orbiting star, zooming slowly out ---- */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ transformOrigin: '50% 42%' }}
          initial={false}
          animate={
            reduceMotion
              ? { scale: 0.62, y: -h * 0.14 }
              : { scale: [1, 1, 0.62], y: [0, 0, -h * 0.14] }
          }
          transition={{ duration: 6, times: [0, 0.42, 1], ease: 'easeInOut' }}
        >
          {/* the moon, at the center of everything */}
          <div
            className="absolute"
            style={{
              left: w / 2 - moonSize / 2,
              top: h * 0.42 - moonSize / 2,
            }}
          >
            <MoonVisual size={moonSize} glow={0.95} />
          </div>

          {/* orbit path — barely visible, like a promise */}
          <motion.div
            className="absolute rounded-full border border-white/[0.07]"
            style={{
              width: orbitD,
              height: orbitD,
              left: w / 2 - orbitD / 2,
              top: h * 0.42 - orbitD / 2,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 2 }}
          />

          {/* the star, orbiting forever */}
          <motion.div
            className="absolute"
            style={{
              width: orbitD,
              height: orbitD,
              left: w / 2 - orbitD / 2,
              top: h * 0.42 - orbitD / 2,
            }}
            initial={{ rotate: -70 }}
            animate={{ rotate: reduceMotion ? 20 : 290 }}
            transition={
              reduceMotion
                ? { duration: 2 }
                : { duration: ORBIT_SECONDS, repeat: Infinity, ease: 'linear' }
            }
          >
            <motion.div
              className="absolute left-1/2 top-0"
              initial={{ y: -80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 3, ease: 'easeInOut' }}
              style={{ x: '-50%', translateY: '-50%' }}
            >
              {/* counter-rotate so his flare stays upright while he circles her */}
              <motion.div
                initial={{ rotate: 70 }}
                animate={{ rotate: reduceMotion ? -20 : -290 }}
                transition={
                  reduceMotion
                    ? { duration: 2 }
                    : { duration: ORBIT_SECONDS, repeat: Infinity, ease: 'linear' }
                }
              >
                <StarVisual size={64} glow={0.9} />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ---- words above the gift ---- */}
      <AnimatePresence mode="wait">
        {!giftOpen ? (
          <motion.div
            key="quote"
            className="absolute inset-x-0 top-[46%] flex flex-col items-center gap-2.5 px-9 text-center"
            exit={{ opacity: 0, transition: { duration: 0.7 } }}
          >
            <RevealText
              delay={6}
              className="font-display text-lg leading-relaxed text-white/95 text-glow"
            >
              In a sky filled with billions of stars...
            </RevealText>
            <RevealText
              delay={8}
              className="font-display text-lg italic leading-relaxed text-moonglow/90 text-glow"
            >
              I'd still spend every night
              <br />
              looking for my moon.
            </RevealText>
            <RevealText
              delay={10.4}
              className="mt-1 font-display text-[34px] italic text-starglow text-glow-gold"
            >
              You.
            </RevealText>
          </motion.div>
        ) : (
          <motion.div
            key="final"
            className="absolute inset-x-0 top-[50%] flex flex-col items-center gap-6 px-9 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <RevealText
              delay={1.6}
              className="font-display text-[22px] italic leading-relaxed text-moonglow/95 text-glow"
            >
              Thank you for waiting
              <br />
              for your star.
            </RevealText>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: [1, 1.18, 1] }}
              transition={{
                opacity: { delay: 2.8, duration: 0.8 },
                scale: { delay: 2.8, duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
              }}
              aria-hidden="true"
            >
              <Heart
                size={26}
                fill="#FF8FB8"
                color="#FF8FB8"
                style={{ filter: 'drop-shadow(0 0 12px rgba(255,143,184,0.8))' }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---- the gift: opens in place, spills its light, then bows out ---- */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={
          giftOpen
            ? { opacity: 0, y: 10, transition: { delay: 2.6, duration: 1.4, ease: 'easeInOut' } }
            : { opacity: 1, y: 0, transition: { delay: 12, type: 'spring', stiffness: 50, damping: 14 } }
        }
        className={`absolute inset-x-0 bottom-[max(2.5rem,env(safe-area-inset-bottom))] flex flex-col items-center gap-5 ${
          giftOpen ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        <GiftBox open={giftOpen} onTap={() => setGiftOpen(true)} />
        <AnimatePresence>
          {!giftOpen && (
            <motion.div key="gift-btn" exit={{ opacity: 0, y: 8, transition: { duration: 0.5 } }}>
              <GlowButton onClick={() => setGiftOpen(true)}>Open Your Gift 🎁</GlowButton>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {giftOpen && (
        <>
          <StarConfetti xf={0.5} yf={0.84} />
          <div className="absolute inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] flex justify-center px-6">
            <Footer delay={3.6} />
          </div>
        </>
      )}
    </SceneOverlay>
  );
}
