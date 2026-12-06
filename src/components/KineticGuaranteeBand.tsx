import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { AiplicityScaleEmblemIcon } from './Brand3DIcons';

export const KineticGuaranteeBand: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Count smoothly from 0 -> 100 over the first half of scroll travel
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const normalized = Math.max(0, Math.min(1, (latest - 0.04) / 0.46));
    const nextVal = Math.round(normalized * 100);
    setCount((prev) => (prev === nextVal ? prev : nextVal));
  });

  // Explicit [0, ..., 1] endpoints so Chrome WAAPI ScrollTimeline clamps cleanly without resetting
  const pctScale = useTransform(scrollYProgress, [0, 0.48, 0.56, 1], [0.95, 1, 1.04, 1]);
  const builtOpacity = useTransform(scrollYProgress, [0, 0.46, 0.68, 1], [0.22, 0.22, 1, 1]);
  const scaleOpacity = useTransform(scrollYProgress, [0, 0.58, 0.8, 1], [0.18, 0.18, 1, 1]);
  const subtitleOpacity = useTransform(scrollYProgress, [0, 0.66, 0.88, 1], [0.2, 0.2, 1, 1]);
  const subtitleY = useTransform(scrollYProgress, [0, 0.66, 0.88, 1], [16, 16, 0, 0]);
  const progressBarScaleX = useTransform(scrollYProgress, [0, 0.88, 1], [0.02, 1, 1]);

  const isComplete = count >= 100;

  return (
    <section
      ref={trackRef}
      className="relative bg-[#070B24] text-white min-h-[185vh] overflow-x-clip"
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-4 sm:px-6 text-center">
        {/* Centered brand halo behind monumental lockup */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[320px] rounded-full bg-gradient-to-r from-[#0066FF]/18 via-[#6D28D9]/20 to-[#FF6B2C]/14 blur-3xl"
        />

        <div className="relative max-w-[1320px] mx-auto w-full">
          <h2
            aria-label="100% Built to Scale"
            className="flex flex-wrap items-center justify-center gap-x-3.5 sm:gap-x-5 gap-y-2 font-display font-extrabold tracking-tight text-[clamp(2.45rem,5.9vw,5.45rem)] leading-[1.04]"
          >
            <motion.span
              style={{ scale: pctScale }}
              className="inline-flex items-center justify-center whitespace-nowrap font-mono-nums min-w-[3.4ch]"
            >
              {isComplete ? (
                <span className="inline-flex items-center">
                  <span>10</span>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.72, rotate: -18, opacity: 0.6 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className="inline-flex items-center justify-center mx-0.5 sm:mx-1 align-middle"
                  >
                    <AiplicityScaleEmblemIcon className="w-[0.94em] h-[0.94em] drop-shadow-[0_14px_38px_rgba(0,102,255,0.55)]" />
                  </motion.span>
                  <span>%</span>
                </span>
              ) : (
                <span className="inline-flex items-baseline">
                  <span className="bg-gradient-to-r from-white via-[#BAE6FD] to-white bg-clip-text text-transparent">
                    {count}
                  </span>
                  <span className="text-slate-300">%</span>
                </span>
              )}
            </motion.span>

            <motion.span style={{ opacity: builtOpacity }} className="whitespace-nowrap">
              Built to
            </motion.span>
            <motion.span
              style={{ opacity: scaleOpacity }}
              className="whitespace-nowrap bg-gradient-to-r from-white via-[#BAE6FD] to-[#C4B5FD] bg-clip-text text-transparent"
            >
              Scale
            </motion.span>
          </h2>

          {/* Ultra-clean kinetic scroll progress rail */}
          <div className="mt-7 mx-auto max-w-[220px] h-[3px] rounded-full bg-white/10 overflow-hidden">
            <motion.div
              style={{ scaleX: progressBarScaleX, transformOrigin: '0% 50%' }}
              className="h-full w-full bg-gradient-to-r from-[#007BFF] via-[#7C3AED] to-[#FF6B2C]"
            />
          </div>

          <motion.div
            style={{ opacity: subtitleOpacity, y: subtitleY }}
            className="mt-6 space-y-3"
          >
            <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Custom code, AI automation, and digital marketing—engineered in-house.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-slate-400">
              <span>100% Source Code &amp; IP Ownership</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>Flexible Onboarding</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>Dedicated In-House Engineering Team</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
