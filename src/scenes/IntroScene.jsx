import { useEffect } from 'react';
import SceneOverlay from '../components/SceneOverlay';
import RevealText from '../components/RevealText';
import GlowButton from '../components/GlowButton';

/**
 * Scene 1 — an almost-black sky. One tiny star. That's him.
 */
export default function IntroScene({ setStarPose, setSkyIntensity, advance }) {
  useEffect(() => {
    setSkyIntensity(0.03);
    setStarPose({ xf: 0.5, yf: 0.4, scale: 0.8, glow: 0.4, visible: true });
  }, [setStarPose, setSkyIntensity]);

  return (
    <SceneOverlay>
      <div className="absolute inset-x-0 top-[54%] flex flex-col items-center gap-4 px-10 text-center">
        <RevealText
          delay={2}
          className="font-display text-[22px] font-medium leading-snug text-white/95 text-glow"
        >
          There was once a lonely star...
        </RevealText>
        <RevealText
          delay={4.2}
          className="font-display text-[22px] italic leading-snug text-moonglow/90 text-glow"
        >
          ...looking for its moon.
        </RevealText>
      </div>

      <div className="absolute inset-x-0 bottom-[max(4rem,env(safe-area-inset-bottom))] flex justify-center">
        <GlowButton delay={6.6} onClick={advance}>
          Continue ✨
        </GlowButton>
      </div>
    </SceneOverlay>
  );
}
