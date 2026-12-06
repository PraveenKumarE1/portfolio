import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const FAN_CARDS = [-48, -32, -16, 0, 16, 32, 48];

/**
 * Editorial Split-Curtain Landing & Preloader Sequence inspired by ONTO (pin.it/1P9YgRTh1).
 * Stage 1: Expanding hairline progress -> Stage 2: Bold EP Monogram Zoom ->
 * Stage 3: Split Editorial Banner with fanning card cascade & "Work ↓" entry trigger.
 */
export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<"line" | "mark" | "studio">("line");

  const dismiss = useCallback(() => {
    setVisible(false);
    setTimeout(onComplete, 550);
  }, [onComplete]);

  useEffect(() => {
    if (window.location.hash) {
      setVisible(false);
      onComplete();
      return;
    }

    const tick = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(tick);
          return 100;
        }
        return Math.min(100, prev + 2);
      });
    }, 28);

    const markTimer = setTimeout(() => setStage("mark"), 520);
    const studioTimer = setTimeout(() => setStage("studio"), 1250);
    const exitTimer = setTimeout(() => setVisible(false), 3100);
    const doneTimer = setTimeout(() => onComplete(), 3700);

    return () => {
      clearInterval(tick);
      clearTimeout(markTimer);
      clearTimeout(studioTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="onto-landing-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col select-none overflow-hidden bg-[#F5F6F8] text-[#08090C]"
        >
          {/* STAGE 1 & 2: Hairline Load -> Bold Geometric EP Emblem */}
          {stage !== "studio" ? (
            <div className="flex-1 flex flex-col items-center justify-center px-6 relative bg-[#F5F6F8]">
              {stage === "line" ? (
                <div className="w-full max-w-md flex flex-col items-start gap-3">
                  <div className="w-full h-[2px] bg-black/10 overflow-hidden">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full bg-[#08090C]"
                    />
                  </div>
                  <div className="flex justify-between w-full text-[10px] font-mono uppercase tracking-[0.25em] text-slate-500">
                    <span>EP · PORTFOLIO</span>
                    <span>{progress}%</span>
                  </div>
                </div>
              ) : (
                <motion.div
                  initial={{ scale: 0.72, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 1.8, opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center justify-center"
                >
                  <div className="font-unbounded font-black text-6xl sm:text-8xl md:text-9xl tracking-[-0.06em] text-[#08090C] leading-none">
                    EP<span className="text-[#0891B2]">.</span>
                  </div>
                  <span className="mt-4 text-[11px] font-mono uppercase tracking-[0.3em] text-slate-500">
                    PRAVEEN KUMAR E · {progress}%
                  </span>
                </motion.div>
              )}
            </div>
          ) : (
            /* STAGE 3: ONTO-Style Split Upper Editorial Header + Lower Fanning Kinetic Stage */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="flex-1 flex flex-col justify-between h-full"
            >
              {/* Top Minimal Micro-Bar */}
              <div className="w-full px-6 sm:px-10 pt-5 pb-2 flex items-center justify-between text-[11px] font-mono text-slate-600">
                <span className="font-semibold text-[#08090C] tracking-wider">EP.</span>
                <span className="hidden sm:inline tracking-[0.18em] uppercase text-slate-500">
                  Engineered for Intelligence
                </span>
                <button
                  onClick={dismiss}
                  className="font-semibold text-[#08090C] hover:text-[#0891B2] transition-colors cursor-pointer"
                >
                  Work ↓
                </button>
              </div>

              {/* Centered Editorial Studio Title */}
              <div className="px-6 py-4 text-center flex flex-col items-center">
                <span className="font-unbounded font-extrabold text-[11px] uppercase tracking-[0.28em] text-[#0891B2] mb-2">
                  EP PORTFOLIO
                </span>
                <h2 className="font-unbounded text-2xl sm:text-4xl font-semibold text-[#08090C] tracking-tight">
                  Praveen Kumar E Studio
                </h2>
                <div className="w-full max-w-6xl flex items-center justify-between text-[10px] font-mono text-slate-400 mt-4 px-2">
                  <span>Fullscreen Experience</span>
                  <span>+</span>
                </div>
              </div>

              {/* Lower Dark Fanning Cascade Canvas (pin.it/1P9YgRTh1 Signature) */}
              <div className="relative flex-1 min-h-[46vh] bg-[#06070B] overflow-hidden flex items-end justify-center border-t border-black/10">
                {/* Ambient cyan & silver spotlight */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-65"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 15%, rgba(226, 232, 240, 0.22) 0%, rgba(56, 189, 248, 0.12) 40%, rgba(6, 7, 11, 0.96) 80%)",
                  }}
                />

                {/* Kinetic Fanning Cards Arc */}
                <div className="relative w-full h-full flex items-center justify-center">
                  {FAN_CARDS.map((deg, idx) => (
                    <motion.div
                      key={deg}
                      initial={{ opacity: 0, rotate: -65, y: 120 }}
                      animate={{ opacity: 1, rotate: deg, y: 35 }}
                      transition={{
                        duration: 0.7,
                        delay: idx * 0.045,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ transformOrigin: "50% 115%" }}
                      className="absolute w-44 sm:w-56 h-60 sm:h-72 rounded-2xl bg-gradient-to-b from-[#131823] to-[#06070B] border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex flex-col justify-between p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[10px] font-mono text-[#38BDF8]">
                          0{idx + 1}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]/70" />
                      </div>
                      <div className="text-left">
                        <span className="block text-[9px] font-mono uppercase tracking-widest text-slate-500">
                          AI · DS
                        </span>
                        <span className="text-xs font-unbounded font-semibold text-white/85">
                          Portfolio
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Centered "Work ↓" Entry Trigger Pill */}
                <motion.button
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  onClick={dismiss}
                  className="relative z-20 mb-7 px-6 py-2.5 rounded-full bg-[#0B0D14]/95 border border-white/20 text-white text-xs font-mono tracking-wider hover:border-[#38BDF8] hover:shadow-[0_0_24px_rgba(56,189,248,0.45)] transition-all cursor-pointer"
                >
                  Work ↓
                </motion.button>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
