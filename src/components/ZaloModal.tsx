import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { CONTACT_INFO, PERSONAL_INFO } from '../data/portfolioData';

interface ZaloModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ZaloModal({ open, onClose }: ZaloModalProps) {
  const [qrFailed, setQrFailed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-white/[0.1] bg-[#0B0E14] p-6 text-center shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 id="qr-title" className="font-display text-lg font-bold text-[#F8FAFC]">
                Kết nối qua Zalo
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng hộp thoại QR Zalo"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-[#050507] text-[#94A3B8] hover:border-[#3B82F6] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-white/[0.08] bg-white p-3">
              {qrFailed ? (
                <div className="flex aspect-square items-center justify-center bg-[#050507] p-6 text-sm text-[#94A3B8]">
                  Zalo: {CONTACT_INFO.phoneDisplay}
                </div>
              ) : (
                <img
                  src={PERSONAL_INFO.zaloQrPath}
                  alt="Mã QR Zalo của Đinh Quang Hào"
                  width={280}
                  height={280}
                  onError={() => setQrFailed(true)}
                  className="mx-auto aspect-square w-full max-w-[260px] object-contain"
                />
              )}
            </div>

            <div className="mt-5 flex items-center justify-center gap-3">
              <a
                href={CONTACT_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3B82F6]"
              >
                <span>Mở Zalo</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-xl border border-white/[0.08] bg-[#050507] px-4 py-2.5 text-sm font-semibold text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-white"
              >
                Đóng
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
