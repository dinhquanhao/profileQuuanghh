import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Magnetic } from './Magnetic';

interface NavbarProps {
  onNavigate: (href: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Hồ sơ', href: '#home' },
  { id: 'projects', label: 'Dự án', href: '#projects' },
  { id: 'capabilities', label: 'Năng lực', href: '#capabilities' },
  { id: 'journey', label: 'Hành trình', href: '#journey' },
  { id: 'contact', label: 'Liên hệ', href: '#contact' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [activeId, setActiveId] = useState('home');
  const [timeText, setTimeText] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateClock = () => {
      setTimeText(
        new Date().toLocaleTimeString('vi-VN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
      );
    };
    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.55] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string,
    id: string,
  ) => {
    e.preventDefault();
    setActiveId(id);
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#050507]/82 backdrop-blur-xl">
      {/* Hairline Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#06B6D4]"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home', 'home')}
          className="font-display inline-flex min-h-[44px] items-center text-xl font-bold tracking-tight text-[#F8FAFC] transition-colors hover:text-white"
          aria-label="Quuanghh — về đầu trang"
        >
          {PERSONAL_INFO.brand}
          <span className="text-[#2563EB]">.</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#3B82F6]/40 bg-[#2563EB]/15"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <time
            dateTime={timeText}
            aria-label="Giờ hiện tại"
            className="hidden font-mono text-xs tabular-nums text-[#94A3B8] sm:block"
          >
            {timeText}
          </time>

          <a
            href={PERSONAL_INFO.cvHtmlPath}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0B0E14] px-3.5 py-2 font-mono text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#3B82F6] hover:text-[#06B6D4]"
          >
            <FileText className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
            <span>CV</span>
          </a>

          <Magnetic className="hidden sm:inline-block">
            <button
              type="button"
              onClick={(e) => handleLinkClick(e, '#contact', 'contact')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.4)] transition-colors hover:bg-[#3B82F6]"
            >
              <span>Liên hệ</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-[#0B0E14] text-[#F8FAFC] transition-colors hover:border-[#3B82F6] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Menu di động"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#050507] lg:hidden"
          >
            <div className="flex flex-col gap-1.5 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-[#3B82F6]/35 bg-[#2563EB]/15 text-white'
                        : 'text-[#94A3B8] hover:bg-[#0B0E14] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
