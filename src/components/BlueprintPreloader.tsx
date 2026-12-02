import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BlueprintPreloaderProps {
  onComplete?: () => void;
}

const SESSION_KEY = 'quuanghh_blueprint_loaded_v2';

export function BlueprintPreloader({ onComplete }: BlueprintPreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seenBefore = (() => {
      try {
        return sessionStorage.getItem(SESSION_KEY) === '1';
      } catch {
        return false;
      }
    })();

    if (reduced) {
      setProgress(100);
      setVisible(false);
      onComplete?.();
      return;
    }

    const totalMs = seenBefore ? 280 : 1250;
    const start = performance.now();
    let rafId = 0;
    let closeTimeout = 0;

    const finish = () => {
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Storage may be restricted; ignore gracefully.
      }
      setClosing(true);
      closeTimeout = window.setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 520);
    };

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / totalMs);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(closeTimeout);
    };
  }, [onComplete]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore restricted storage.
    }
    setProgress(100);
    setClosing(true);
    window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 320);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Đang dựng bố cục kỹ thuật portfolio"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          animate={{
            clipPath: closing ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)',
          }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050507] bg-architectural-grid p-6 sm:p-10"
        >
          {/* Top CAD Telemetry Header */}
          <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4 font-mono text-xs text-[#94A3B8]">
            <div className="flex items-center gap-3">
              <span className="inline-block h-2 w-2 rounded-full bg-[#06B6D4] shadow-[0_0_10px_#06B6D4]" />
              <span className="tracking-[0.18em] text-[#F8FAFC]">QUUANGHH.STUDIO // CAD_INIT</span>
            </div>
            <button
              type="button"
              onClick={handleSkip}
              className="min-h-[44px] rounded-full border border-white/[0.08] bg-[#0B0E14] px-4 py-2 font-mono text-xs text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-white"
            >
              Bỏ qua →
            </button>
          </div>

          {/* Center Animated Wireframe Blueprint Sketching Hero Structure */}
          <div className="relative mx-auto my-auto w-full max-w-4xl py-6">
            <svg
              viewBox="0 0 960 440"
              className="h-auto w-full"
              fill="none"
              aria-hidden="true"
            >
              {/* Coordinate Axes */}
              <motion.line
                x1="0"
                y1="220"
                x2="960"
                y2="220"
                stroke="rgba(37, 99, 235, 0.25)"
                strokeDasharray="6 6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7 }}
              />
              <motion.line
                x1="480"
                y1="0"
                x2="480"
                y2="440"
                stroke="rgba(6, 182, 212, 0.25)"
                strokeDasharray="6 6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7 }}
              />

              {/* Outer Blueprint Frame */}
              <motion.rect
                x="24"
                y="24"
                width="912"
                height="392"
                rx="16"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />

              {/* Hero Left Copy Wireframe */}
              <motion.rect
                x="56"
                y="72"
                width="190"
                height="26"
                rx="13"
                stroke="#06B6D4"
                strokeWidth="1.3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, delay: 0.12 }}
              />
              <motion.rect
                x="56"
                y="122"
                width="360"
                height="56"
                rx="8"
                stroke="#3B82F6"
                strokeWidth="1.6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, delay: 0.2 }}
              />
              <motion.rect
                x="56"
                y="198"
                width="310"
                height="82"
                rx="8"
                stroke="rgba(148,163,184,0.35)"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.28 }}
              />
              <motion.rect
                x="56"
                y="306"
                width="164"
                height="46"
                rx="10"
                stroke="#2563EB"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, delay: 0.35 }}
              />

              {/* Center Portrait Wireframe */}
              <motion.rect
                x="458"
                y="72"
                width="244"
                height="294"
                rx="16"
                stroke="#3B82F6"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.85, delay: 0.18 }}
              />
              <motion.circle
                cx="580"
                cy="204"
                r="58"
                stroke="#06B6D4"
                strokeWidth="1.2"
                strokeDasharray="6 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />

              {/* Right Metrics Stack Wireframe */}
              {[72, 174, 276].map((yPos, idx) => (
                <motion.rect
                  key={yPos}
                  x="732"
                  y={yPos}
                  width="172"
                  height="88"
                  rx="12"
                  stroke="rgba(59,130,246,0.55)"
                  strokeWidth="1.2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55, delay: 0.25 + idx * 0.08 }}
                />
              ))}
            </svg>
          </div>

          {/* Bottom Live Percentage Telemetry */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.08] pt-4">
            <div className="font-mono text-xs text-[#94A3B8]">
              <p>LAYOUT_GRID: 12-COL RESPONSIVE</p>
              <p className="mt-1 text-[#06B6D4]">
                ENGINE: REACT_19 + FRAMER_MOTION + CANVAS_FLOCK
              </p>
            </div>
            <div className="flex items-baseline gap-2 font-mono">
              <span className="text-xs uppercase tracking-widest text-[#94A3B8]">BUILD</span>
              <span className="text-4xl font-bold tabular-nums text-[#3B82F6] sm:text-5xl">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
