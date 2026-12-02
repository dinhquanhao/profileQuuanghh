import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, FileText, ShieldCheck, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { GenerativeProjectArt } from './GenerativeProjectArt';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#0B0E14] p-5 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-semibold text-[#06B6D4]">
                  {project.index} / {project.category}
                </span>
                <h3
                  id="case-study-modal-title"
                  className="font-display mt-2 text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng chi tiết dự án"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-[#050507] text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cover Screenshot or Generative Vector Art */}
            <div className="mt-5 aspect-[16/9] overflow-hidden rounded-xl border border-white/[0.08] bg-[#050507]">
              {project.image && !imgFailed ? (
                <img
                  src={project.image}
                  alt={project.imageAlt ?? project.title}
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <GenerativeProjectArt theme={project.artTheme} />
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {project.description}
            </p>

            {/* Architecture Highlights */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {project.architectureHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.08] bg-[#050507] p-4"
                >
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#06B6D4]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#3B82F6]">
                Tính năng &amp; Điểm nhấn kỹ thuật
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#F8FAFC]/90">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.techTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/[0.08] bg-[#050507] px-2.5 py-1 font-mono text-xs text-[#94A3B8]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* External & Utility Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3B82F6]"
                >
                  <span>Xem mã nguồn GitHub</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.links.cv && (
                <a
                  href={project.links.cv}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[#050507] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#3B82F6]"
                >
                  <FileText className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
                  <span>Mở Web CV</span>
                </a>
              )}
              {project.links.admin && (
                <a
                  href={project.links.admin}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[#050507] px-4 py-2.5 text-sm font-semibold text-[#94A3B8] transition-colors hover:border-[#06B6D4] hover:text-white"
                >
                  <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>Visitor Console</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
