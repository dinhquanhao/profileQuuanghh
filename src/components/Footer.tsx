import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  Github,
  Mail,
  Phone,
  QrCode,
} from 'lucide-react';
import { CONTACT_INFO, PERSONAL_INFO } from '../data/portfolioData';
import { Magnetic } from './Magnetic';

interface FooterProps {
  onOpenZaloModal: () => void;
  onScrollTop: () => void;
}

export function Footer({ onOpenZaloModal, onScrollTop }: FooterProps) {
  const [copied, setCopied] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-[#050507] pt-20 pb-12 lg:pt-28"
    >
      {/* Subtle Electric-Blue/Cyan Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[360px] w-[760px] -translate-x-1/2 rounded-full bg-[#2563EB]/14 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Oversized Display Headline */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6]">
              06 / CÙNG KẾT NỐI
            </p>
            <h2
              id="contact-title"
              className="font-display text-fluid-footer mt-4 font-bold tracking-tight text-[#F8FAFC]"
            >
              {CONTACT_INFO.headline}
            </h2>
            <p className="mt-4 text-lg font-semibold text-[#06B6D4]">
              {CONTACT_INFO.subheadline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {CONTACT_INFO.description}
            </p>
          </div>

          {/* Right: Interactive Contact Stack */}
          <div className="space-y-3 lg:col-span-6">
            {/* One-Click Copy Email */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0B0E14]/90 p-4 transition-colors hover:border-[#3B82F6]/60">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex min-h-[44px] items-center gap-3 text-sm font-semibold text-[#F8FAFC] hover:text-[#06B6D4] sm:text-base"
              >
                <Mail className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Sao chép địa chỉ email"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#050507] px-3.5 py-2 font-mono text-xs text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-400">Đã sao chép!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sao chép</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[56px] items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0B0E14]/90 p-4 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#3B82F6]/60 hover:text-[#06B6D4] sm:text-base"
            >
              <span className="inline-flex items-center gap-3">
                <Github className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                <span>{CONTACT_INFO.githubLabel}</span>
              </span>
              <ExternalLink className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
            </a>

            <a
              href={CONTACT_INFO.phoneHref}
              className="flex min-h-[56px] items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0B0E14]/90 p-4 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#3B82F6]/60 hover:text-[#06B6D4] sm:text-base"
            >
              <span className="inline-flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </span>
              <span className="font-mono text-xs text-[#94A3B8]">Gọi trực tiếp</span>
            </a>

            <button
              type="button"
              onClick={onOpenZaloModal}
              className="flex min-h-[56px] w-full items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0B0E14]/90 p-4 text-left text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#3B82F6]/60 hover:text-[#06B6D4] sm:text-base"
            >
              <span className="inline-flex items-center gap-3">
                <QrCode className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                <span>Xem mã QR Zalo</span>
              </span>
              <span className="font-mono text-xs text-[#06B6D4]">Mở QR →</span>
            </button>

            {/* Magnetic Social Row */}
            <div className="flex flex-wrap gap-2.5 pt-2" aria-label="Mạng xã hội">
              {CONTACT_INFO.socials.map((soc) => (
                <Magnetic key={soc.name}>
                  <a
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0B0E14] px-4 py-2 text-xs font-semibold text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-white"
                  >
                    <span>{soc.name}</span>
                    <ExternalLink className="h-3 w-3 text-[#3B82F6]" aria-hidden="true" />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Magnetic Back-to-Top */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#94A3B8]">
          <div className="flex flex-wrap items-center gap-4">
            <p>© {currentYear} {PERSONAL_INFO.fullName}</p>
            <a
              href={PERSONAL_INFO.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[#94A3B8] transition-colors hover:text-[#06B6D4]"
            >
              github.com/dinhquanhao/profileQuuanghh →
            </a>
          </div>

          <Magnetic>
            <button
              type="button"
              onClick={onScrollTop}
              aria-label="Về đầu trang"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.08] bg-[#0B0E14] px-4 py-2 font-mono text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#3B82F6] hover:text-[#06B6D4]"
            >
              <span>Lên đầu trang</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Animated Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#3B82F6]/60 bg-[#0B0E14]/95 px-5 py-2.5 font-mono text-xs font-medium text-[#F8FAFC] shadow-2xl backdrop-blur-md"
          >
            Đã sao chép! {CONTACT_INFO.email}
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
