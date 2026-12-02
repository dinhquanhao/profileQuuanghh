import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import { ArrowRight, Download, Github, MapPin, Maximize2, X } from 'lucide-react';
import { HERO_METRICS, PERSONAL_INFO } from '../data/portfolioData';
import { Magnetic } from './Magnetic';
import { GenerativeProjectArt } from './GenerativeProjectArt';

interface HeroProps {
  onExploreProjects: () => void;
}

function AnimatedCounter({
  target,
  padZero,
  suffix = '',
}: {
  target: number;
  padZero?: boolean;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVal(target);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(eased * target));
      if (t < 1) rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  const formatted = padZero && val < 10 ? `0${val}` : String(val);

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function Hero({ onExploreProjects }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [avatarExpanded, setAvatarExpanded] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgWordmarkX = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const bgSubWordX = useTransform(scrollYProgress, [0, 1], ['-4%', '8%']);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0px', '48px']);

  useEffect(() => {
    if (!avatarExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAvatarExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [avatarExpanded]);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="home-title"
      className="relative flex min-h-[calc(100vh-76px)] items-center overflow-hidden border-b border-white/[0.08] bg-[#050507] bg-architectural-grid py-14 lg:py-22"
    >
      {/* Ambient Obsidian-Blue Radial Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full bg-[#2563EB]/14 blur-[150px]"
      />

      {/* Multi-Layer Oversized Kinetic Background Wordmarks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-4 overflow-hidden select-none"
      >
        <motion.p
          style={{ x: bgWordmarkX }}
          className="font-display whitespace-nowrap text-center text-[20vw] font-black leading-none tracking-tighter text-[#1D4ED8]/16 lg:text-[15.5vw]"
        >
          PORTFOLIO
        </motion.p>
        <motion.p
          style={{ x: bgSubWordX }}
          className="font-display whitespace-nowrap text-center text-[11vw] font-bold leading-none tracking-widest text-[#06B6D4]/[0.07] lg:text-[8vw]"
        >
          C/C++ · SYSTEMS · WEB
        </motion.p>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Availability, Name, Role & Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {PERSONAL_INFO.availability}
              </span>
            </div>

            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#06B6D4]">
              {PERSONAL_INFO.greeting}
            </p>

            <h1
              id="home-title"
              tabIndex={-1}
              className="font-display text-fluid-hero mt-3 font-bold tracking-tight text-[#F8FAFC]"
            >
              {PERSONAL_INFO.fullName}
              <span className="mt-3 block text-xl font-semibold tracking-tight text-[#94A3B8] sm:text-2xl">
                {PERSONAL_INFO.tagline}
              </span>
            </h1>

            <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-[#3B82F6] sm:text-sm">
              {PERSONAL_INFO.roleSubtitle}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {PERSONAL_INFO.bio}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 text-sm text-[#94A3B8]">
              <MapPin className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
              <span>{PERSONAL_INFO.location}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Magnetic>
                <button
                  type="button"
                  onClick={onExploreProjects}
                  className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(37,99,235,0.45)] transition-all hover:bg-[#3B82F6] hover:shadow-[0_0_40px_rgba(59,130,246,0.65)]"
                >
                  <span>Khám phá dự án</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </Magnetic>

              <Magnetic>
                <a
                  href={PERSONAL_INFO.cvPdfPath}
                  download
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[#0B0E14] px-5 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#3B82F6]/70 hover:bg-[#10141D]"
                >
                  <Download className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
                  <span>Tải CV (PDF)</span>
                </a>
              </Magnetic>

              <a
                href="https://github.com/dinhquanhao"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0B0E14]/70 px-4 py-3.5 font-mono text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#06B6D4]/60 hover:text-white"
              >
                <Github className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* Center Column: Parallax Layered Portrait Monolith */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.78, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-4"
          >
            <div className="group relative w-full max-w-[336px] rounded-2xl border border-white/[0.09] bg-[#0B0E14]/90 p-3 shadow-[0_28px_84px_rgba(0,0,0,0.75)] transition-colors hover:border-[#3B82F6]/60">
              <button
                type="button"
                data-cursor="view"
                onClick={() => setAvatarExpanded(true)}
                aria-label="Phóng to ảnh đại diện"
                className="relative block w-full overflow-hidden rounded-xl border border-white/[0.08] text-left"
              >
                {avatarError ? (
                  <div className="aspect-[4/4.4] w-full">
                    <GenerativeProjectArt theme="portfolio-grid" />
                  </div>
                ) : (
                  <img
                    src={PERSONAL_INFO.avatarPath}
                    alt={PERSONAL_INFO.avatarAlt}
                    width={320}
                    height={360}
                    onError={() => setAvatarError(true)}
                    className="aspect-[4/4.4] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#050507]/75 text-white/90 backdrop-blur-md transition-colors group-hover:border-[#3B82F6] group-hover:bg-[#2563EB]">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>

              <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] tracking-[0.14em] text-[#94A3B8]">
                <span>QUUANGHH // 2007</span>
                <span className="text-[#06B6D4]">● ACTIVE</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Animated Count-Up Metrics Stack */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.72, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-2 lg:grid-cols-1"
          >
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={metric.id}
                className="rounded-2xl border border-white/[0.08] bg-[#0B0E14]/85 p-4 backdrop-blur-sm transition-colors hover:border-[#3B82F6]/60"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[11px] text-[#94A3B8]">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-3xl font-bold tracking-tight text-[#3B82F6] sm:text-4xl">
                    <AnimatedCounter
                      target={metric.target}
                      padZero={metric.padZero}
                      suffix={metric.suffix}
                    />
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold text-[#F8FAFC]">
                  {metric.label}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[#94A3B8]">
                  {metric.sublabel}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Avatar Lightbox Modal */}
      <AnimatePresence>
        {avatarExpanded && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Ảnh đại diện Đinh Quang Hào"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAvatarExpanded(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md rounded-2xl border border-white/[0.1] bg-[#0B0E14] p-3"
            >
              <button
                type="button"
                onClick={() => setAvatarExpanded(false)}
                aria-label="Đóng ảnh phóng to"
                className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#050507]/85 text-white hover:border-[#3B82F6]"
              >
                <X className="h-4 w-4" />
              </button>
              {avatarError ? (
                <div className="aspect-square w-80">
                  <GenerativeProjectArt theme="portfolio-grid" />
                </div>
              ) : (
                <img
                  src={PERSONAL_INFO.avatarPath}
                  alt={PERSONAL_INFO.avatarAlt}
                  onError={() => setAvatarError(true)}
                  className="max-h-[78vh] w-full rounded-xl object-cover"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
