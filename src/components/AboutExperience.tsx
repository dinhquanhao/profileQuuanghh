import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownToLine,
  ArrowUpRight,
  Box,
  Code2,
  Cpu,
  FileText,
  GitBranch,
  GraduationCap,
  Headphones,
  Layers,
  Shield,
  Terminal,
} from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  JOURNEY_TIMELINE,
  NEXT_DIRECTION,
  PERSONAL_INFO,
  PERSONAL_NOTES,
  TECH_MATRIX,
  type TechMatrixItem,
} from '../data/portfolioData';

function TechIcon({ iconKey }: { iconKey: TechMatrixItem['iconKey'] }) {
  const cls = 'h-4 w-4 text-[#06B6D4]';
  switch (iconKey) {
    case 'cpp':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'react':
      return <Layers className={cls} aria-hidden="true" />;
    case 'typescript':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'webgl':
      return <Box className={cls} aria-hidden="true" />;
    case 'python':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={cls} aria-hidden="true" />;
    case 'linux':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'firebase':
      return <Shield className={cls} aria-hidden="true" />;
  }
}

export function AboutExperience() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="relative border-b border-white/[0.08] bg-[#050507] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6]">
              05 / HÀNH TRÌNH &amp; CÔNG CỤ
            </p>
            <h2
              id="journey-title"
              tabIndex={-1}
              className="font-display text-fluid-section mt-3 font-bold tracking-tight text-[#F8FAFC]"
            >
              Từng bước xây nền tảng.
            </h2>
          </div>
          <p className="max-w-lg text-sm text-[#94A3B8] sm:text-base">
            Bối cảnh học tập, ma trận công nghệ thực hành hàng ngày và các cột mốc từ năm 2022 đến nay.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Bento Column: Education Timeline + Tech Matrix */}
          <div className="space-y-6 lg:col-span-5">
            {/* Education & Academic Timeline Card */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0E14] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#2563EB]/15 text-[#06B6D4]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#06B6D4]">
                    HỌC TẬP &amp; ĐỊNH HƯỚNG
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                    {PERSONAL_INFO.location}
                  </h3>
                </div>
              </div>

              <ol className="relative mt-6 space-y-5 border-l border-white/[0.1] pl-5">
                {EDUCATION_TIMELINE.map((node) => (
                  <li key={node.title} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#3B82F6] shadow-[0_0_12px_#3B82F6]"
                    />
                    <span className="font-mono text-[11px] font-semibold text-[#06B6D4]">
                      {node.period}
                    </span>
                    <h4 className="mt-0.5 text-sm font-bold text-[#F8FAFC]">{node.title}</h4>
                    <p className="mt-0.5 font-mono text-[11px] text-[#94A3B8]">{node.place}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">{node.detail}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
                <a
                  href={PERSONAL_INFO.cvHtmlPath}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#050507] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#3B82F6]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                  <span>Xem CV dạng web</span>
                </a>
                <a
                  href={PERSONAL_INFO.cvPdfPath}
                  download
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#050507] px-4 py-2 text-xs font-semibold text-[#06B6D4] transition-colors hover:border-[#3B82F6]"
                >
                  <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tải CV (PDF)</span>
                </a>
              </div>
            </div>

            {/* Interactive Tech Stack Matrix */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0E14] p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                  Tech Stack Matrix
                </h3>
                <span className="font-mono text-[11px] text-[#06B6D4]">Di chuột để xem</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {TECH_MATRIX.map((tech, idx) => {
                  const showTooltip = hoveredTech === tech.name;
                  const alignClass =
                    idx % 2 === 0
                      ? 'left-0 translate-x-0 sm:left-1/2 sm:-translate-x-1/2'
                      : 'right-0 left-auto translate-x-0 sm:left-1/2 sm:right-auto sm:-translate-x-1/2';
                  return (
                    <div
                      key={tech.name}
                      tabIndex={0}
                      onMouseEnter={() => setHoveredTech(tech.name)}
                      onMouseLeave={() => setHoveredTech(null)}
                      onFocus={() => setHoveredTech(tech.name)}
                      onBlur={() => setHoveredTech(null)}
                      className="group relative rounded-xl border border-white/[0.08] bg-[#050507] p-3.5 transition-colors hover:border-[#3B82F6]/60 focus:border-[#3B82F6]"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <TechIcon iconKey={tech.iconKey} />
                        <span className="rounded bg-[#0B0E14] px-1.5 py-0.5 font-mono text-[10px] text-[#94A3B8]">
                          {tech.proficiency}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm font-bold text-[#F8FAFC]">{tech.name}</p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                        {tech.category}
                      </p>

                      {showTooltip && (
                        <div
                          role="tooltip"
                          className={`pointer-events-none absolute -top-2 z-20 w-48 rounded-xl border border-[#3B82F6]/45 bg-[#10141D] p-2.5 text-[11px] leading-snug text-[#F8FAFC] shadow-2xl sm:w-52 ${alignClass} -translate-y-full`}
                        >
                          {tech.tooltip}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Bento Column: Numbered Milestones + Featured Card + Personal Notes */}
          <div className="space-y-4 lg:col-span-7">
            {JOURNEY_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group rounded-2xl border border-white/[0.08] bg-[#0B0E14] p-6 transition-all hover:-translate-y-0.5 hover:border-[#3B82F6]/60 hover:bg-[#10141D]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#3B82F6]">
                      {item.index}
                    </span>
                    <span className="rounded-full border border-[#3B82F6]/35 bg-[#2563EB]/15 px-3 py-0.5 font-mono text-xs font-semibold text-[#06B6D4]">
                      {item.year}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#94A3B8]">{item.focus}</span>
                </div>

                <h3 className="font-display mt-3 text-xl font-bold text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
              </motion.div>
            ))}

            {/* Featured Electric-Blue Highlight Card */}
            <motion.aside
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-[#3B82F6]/45 bg-gradient-to-br from-[#0F172A] via-[#0B0E14] to-[#050507] p-7 shadow-[0_0_54px_rgba(37,99,235,0.16)]"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#06B6D4]">
                {NEXT_DIRECTION.eyebrow}
              </p>
              <h3 className="font-display mt-2.5 text-2xl font-bold text-[#F8FAFC]">
                {NEXT_DIRECTION.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {NEXT_DIRECTION.description}
              </p>
            </motion.aside>

            {/* Personal Corner & Music Links */}
            <details className="rounded-2xl border border-white/[0.08] bg-[#0B0E14] p-6">
              <summary className="flex min-h-[32px] cursor-pointer list-none items-center justify-between font-display font-bold text-[#F8FAFC]">
                <span className="inline-flex items-center gap-2.5">
                  <Headphones className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
                  <span>{PERSONAL_NOTES.title}</span>
                </span>
                <span className="font-mono text-xs text-[#3B82F6]">+ Playlist &amp; Sở thích</span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                {PERSONAL_NOTES.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {PERSONAL_NOTES.musicList.map((track) => (
                  <li key={track.title}>
                    <a
                      href={track.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#050507] px-3.5 py-1.5 text-xs text-[#F8FAFC] transition-colors hover:border-[#3B82F6] hover:text-[#06B6D4]"
                    >
                      <span>{track.title}</span>
                      <ArrowUpRight className="h-3 w-3 text-[#3B82F6]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
