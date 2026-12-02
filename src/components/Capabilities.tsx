import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { CAPABILITIES } from '../data/portfolioData';

export function Capabilities() {
  const [expandedId, setExpandedId] = useState<string>(CAPABILITIES[0].id);
  const activeItem = CAPABILITIES.find((c) => c.id === expandedId) ?? CAPABILITIES[0];

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="relative border-b border-white/[0.08] bg-[#050507] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6]">
                03 / NĂNG LỰC &amp; ĐỊNH HƯỚNG
              </p>
              <h2
                id="capabilities-title"
                className="font-display text-fluid-section mt-3 font-bold tracking-tight text-[#F8FAFC]"
              >
                Học để hiểu. Làm để kiểm chứng.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Phân tách rõ giữa phần đã thực hành qua sản phẩm thực tế và các lĩnh vực C/C++, phần cứng, hệ thống đang tiếp tục đào sâu.
              </p>

              <div className="mt-10 flex items-baseline gap-4">
                <span className="font-display text-7xl font-black tracking-tighter text-[#2563EB] sm:text-8xl">
                  06
                </span>
                <div>
                  <span className="block font-mono text-xs uppercase tracking-[0.16em] text-[#F8FAFC]">
                    Trụ cột kỹ thuật
                  </span>
                  <span className="mt-1 block font-mono text-[11px] text-[#06B6D4]">
                    Đang mở: {activeItem.index} — {activeItem.title}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive List */}
          <div className="lg:col-span-7">
            <div className="border-t border-white/[0.08]">
              {CAPABILITIES.map((cap) => {
                const isOpen = expandedId === cap.id;
                return (
                  <div
                    key={cap.id}
                    className={`border-b border-white/[0.08] transition-colors ${
                      isOpen ? 'bg-[#0B0E14]/90' : 'hover:bg-[#0B0E14]/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? '' : cap.id)}
                      aria-expanded={isOpen}
                      className="flex min-h-[48px] w-full items-start justify-between gap-4 px-3 py-6 text-left sm:px-5"
                    >
                      <div className="flex items-start gap-4 sm:gap-6">
                        <span className="mt-1 font-mono text-xs font-semibold text-[#3B82F6]">
                          {cap.index}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                              {cap.title}
                            </h3>
                            <span className="rounded-full border border-white/[0.08] bg-[#050507] px-2.5 py-0.5 font-mono text-[11px] text-[#06B6D4]">
                              {cap.status}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                            {cap.summary}
                          </p>
                        </div>
                      </div>

                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-[#94A3B8] transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#3B82F6]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 pl-10 pr-4 sm:pl-16">
                            <ul className="space-y-2 text-sm text-[#F8FAFC]/90">
                              {cap.details.map((line) => (
                                <li key={line} className="flex items-start gap-2.5">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]" />
                                  <span>{line}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-4 flex flex-wrap gap-2">
                              {cap.subSkills.map((sub) => (
                                <span
                                  key={sub}
                                  className="rounded-md border border-[#2563EB]/30 bg-[#2563EB]/10 px-2.5 py-1 font-mono text-[11px] text-[#3B82F6]"
                                >
                                  {sub}
                                </span>
                              ))}
                              {cap.tools.map((tool) => (
                                <span
                                  key={tool}
                                  className="rounded-md border border-white/[0.08] bg-[#050507] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
