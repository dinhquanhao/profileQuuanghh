import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorVariant = 'default' | 'pointer' | 'view' | 'magnetic';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.5 });

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || reduced) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setVariant('default');
        return;
      }

      if (target.closest('[data-cursor="view"]')) {
        setVariant('view');
      } else if (target.closest('[data-magnetic]')) {
        setVariant('magnetic');
      } else if (target.closest('a, button, summary, [role="button"]')) {
        setVariant('pointer');
      } else {
        setVariant('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const sizeMap: Record<CursorVariant, number> = {
    default: 26,
    pointer: 42,
    magnetic: 52,
    view: 66,
  };
  const size = sizeMap[variant];

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        borderColor:
          variant === 'view'
            ? '#06B6D4'
            : variant === 'magnetic'
              ? '#3B82F6'
              : 'rgba(59, 130, 246, 0.55)',
        backgroundColor:
          variant === 'view'
            ? 'rgba(6, 182, 212, 0.14)'
            : variant === 'pointer' || variant === 'magnetic'
              ? 'rgba(37, 99, 235, 0.1)'
              : 'transparent',
      }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="pointer-events-none fixed left-0 top-0 z-50 flex items-center justify-center rounded-full border backdrop-blur-[1px]"
    >
      {variant === 'view' && (
        <span className="font-mono text-[10px] font-bold tracking-widest text-[#F8FAFC]">
          XEM
        </span>
      )}
    </motion.div>
  );
}
