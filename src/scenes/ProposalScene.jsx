import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import SceneOverlay from '../components/SceneOverlay';
import RevealText from '../components/RevealText';
import GlowButton from '../components/GlowButton';
import FloatingHearts from '../components/FloatingHearts';
import StarConfetti from '../components/StarConfetti';

/**
 * Scene 6 — the question.
 *
 * The star holds out a torn little note (her photo) and asks the only
 * thing that ever mattered. Saying "no" is, gently, impossible: every
 * time she tries, "Yes" grows, "No" shrinks and drifts, and a softer
 * plea appears — until she says yes.
 */

// each refusal is met with a gentler plea
const PLEAS = [
  'Take a moment... think about it again. 🥺',
  'Are you sure? Look at me one more time.',
  'My whole sky is waiting for one little yes.',
  'I already picked you. Every single time.',
  "I'm not giving up. Not on you. Never.",
  "It's okay... I'll keep asking forever.",
];

export default function ProposalScene({
  setStarPose,
  setMoonPose,
  setSkyIntensity,
  advance,
}) {
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    // the two of them, together now, holding the whole sky bright
    setMoonPose({ xf: 0.5, yf: 0.16, scale: 0.62, glow: 1, visible: true });
    setStarPose({ xf: 0.32, yf: 0.16, scale: 0.62, glow: 1, visible: true });
    setSkyIntensity(0.85);
  }, [setStarPose, setMoonPose, setSkyIntensity]);

  useEffect(() => {
    if (accepted) setSkyIntensity(1);
  }, [accepted, setSkyIntensity]);

  // Yes grows a little with every "no"; No gets shy and shrinks away.
  const yesScale = Math.min(1 + noCount * 0.16, 2.2);
  const noScale = Math.max(1 - noCount * 0.14, 0.32);
  const plea = noCount > 0 ? PLEAS[Math.min(noCount - 1, PLEAS.length - 1)] : null;

  return (
    <SceneOverlay>
      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="asking"
            className="absolute inset-0 flex flex-col items-center px-6 pt-[env(safe-area-inset-top)]"
            exit={{ opacity: 0, transition: { duration: 0.6 } }}
          >
            {/* the note she's being handed */}
            <motion.figure
              initial={{ opacity: 0, y: 30, rotate: -4, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, rotate: -2, scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 50, damping: 14 }}
              className="pointer-events-none relative mt-[14vh] w-[min(80vw,340px)]"
            >
              {/* soft glow behind the paper */}
              <div
                className="absolute -inset-6 rounded-[28px]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,247,214,0.28), rgba(255,143,184,0.12) 55%, transparent 75%)',
                  filter: 'blur(14px)',
                }}
                aria-hidden="true"
              />
              <motion.img
                src="/img1.png"
                alt="A handwritten note being held out to you"
                className="relative w-full rounded-2xl border border-white/15 shadow-[0_18px_60px_rgba(2,6,23,0.7)]"
                animate={{ y: [0, -6, 0], rotate: [-2, -1, -2] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                draggable={false}
              />
            </motion.figure>

            {/* the question, in words too */}
            <RevealText
              delay={1.3}
              className="mt-7 text-center font-display text-[22px] italic leading-snug text-white/95 text-glow"
            >
              Will you accept
              <br />
              to be my wife... again?
            </RevealText>

            {/* the gentle plea after each "no" */}
            <div className="mt-3 flex min-h-[2.5rem] items-center px-4 text-center">
              <AnimatePresence mode="wait">
                {plea && (
                  <motion.p
                    key={noCount}
                    initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -6, filter: 'blur(6px)' }}
                    transition={{ duration: 0.5 }}
                    className="font-sans text-sm text-blush/90"
                  >
                    {plea}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Yes / No — the row fades in once; the buttons react on their own */}
            <motion.div
              className="pointer-events-auto mt-4 flex items-center justify-center gap-5"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, type: 'spring', stiffness: 120, damping: 15 }}
            >
              <motion.button
                type="button"
                onClick={() => setAccepted(true)}
                animate={{ scale: yesScale }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                whileTap={{ scale: yesScale * 0.94 }}
                className="inline-flex min-h-[48px] origin-center items-center gap-2 rounded-full border border-blush/40 bg-blush/20 px-8 py-3 font-sans text-sm font-semibold tracking-wide text-white shadow-[0_0_36px_rgba(255,143,184,0.4)] backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blush/70"
              >
                <Heart size={16} fill="#FF8FB8" color="#FF8FB8" />
                Yes
              </motion.button>

              <motion.button
                type="button"
                onClick={() => setNoCount((c) => c + 1)}
                animate={{
                  scale: noScale,
                  // gets shy and drifts a little each time
                  x: noCount % 2 === 0 ? noCount * 6 : -noCount * 6,
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                whileTap={{ scale: noScale * 0.9 }}
                className="min-h-[40px] origin-center rounded-full border border-white/15 bg-white/[0.05] px-6 py-2.5 font-sans text-sm text-white/70 backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              >
                No
              </motion.button>
            </motion.div>

            {noCount >= 4 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                className="mt-6 text-center font-sans text-xs tracking-wide text-white/50"
              >
                (the “no” button is getting scared — you can stop chasing it 💛)
              </motion.p>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="accepted"
            className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <FloatingHearts xf={0.5} yf={0.5} count={18} />
            <StarConfetti xf={0.5} yf={0.5} count={46} />

            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.25, 1], opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.9, ease: 'easeOut' }}
              aria-hidden="true"
            >
              <Heart
                size={54}
                fill="#FF8FB8"
                color="#FF8FB8"
                style={{ filter: 'drop-shadow(0 0 20px rgba(255,143,184,0.9))' }}
              />
            </motion.div>

            <RevealText
              delay={0.7}
              className="mt-7 font-display text-[26px] italic leading-snug text-white text-glow"
            >
              She said yes.
            </RevealText>
            <RevealText
              delay={1.8}
              className="mt-3 font-display text-lg leading-relaxed text-moonglow/90 text-glow"
            >
              You just made this lonely star
              <br />
              the luckiest one in the sky.
            </RevealText>

            <GlowButton delay={3.2} onClick={advance} className="mt-9">
              Forever starts here ✨
            </GlowButton>
          </motion.div>
        )}
      </AnimatePresence>
    </SceneOverlay>
  );
}
