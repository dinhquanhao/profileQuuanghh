import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilterGroup,
  type ProjectItem,
} from '../data/portfolioData';
import { GenerativeProjectArt } from './GenerativeProjectArt';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (p: ProjectItem) => void;
}) {
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.24) }}
      onMouseMove={handleMouseMove}
      className="spotlight-card group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0E14] transition-colors hover:border-[#3B82F6]/60"
    >
      <button
        type="button"
        data-cursor="view"
        onClick={() => onSelect(project)}
        aria-label={`Xem chi tiết dự án ${project.title}`}
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] text-left"
      >
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
            <GenerativeProjectArt theme={project.artTheme} />
          </div>
        )}
      </button>

      <div className="relative z-10 flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-[#3B82F6]">
            {project.index}
          </span>
          <span className="rounded-full border border-white/[0.08] bg-[#050507] px-3 py-1 font-mono text-[11px] text-[#94A3B8]">
            {project.category}
          </span>
        </div>

        <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-white">
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#94A3B8]">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.techTags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/[0.08] bg-[#050507] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#06B6D4] transition-colors hover:text-white"
          >
            <span>Chi tiết</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            {project.links.cv && (
              <a
                href={project.links.cv}
                aria-label={`Xem Web CV cho ${project.title}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#050507] text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-white"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.links.admin && (
              <a
                href={project.links.admin}
                aria-label={`Mở bảng điều khiển ${project.title}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#050507] text-[#94A3B8] transition-colors hover:border-[#06B6D4] hover:text-white"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Mã nguồn GitHub của ${project.title}`}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#050507] px-3 font-mono text-xs text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]"
              >
                <span>Code</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterGroup>('Tất cả');

  const filteredProjects =
    activeFilter === 'Tất cả'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative border-b border-white/[0.08] bg-[#050507] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6]">
              02 / DỰ ÁN NỔI BẬT
            </p>
            <h2
              id="projects-title"
              tabIndex={-1}
              className="font-display text-fluid-section mt-3 font-bold tracking-tight text-[#F8FAFC]"
            >
              Từ mã nguồn đến trải nghiệm.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Tổng hợp các sản phẩm web, 3D WebGL, công cụ tự động hóa và kho bài tập thuật toán công khai trên GitHub.
          </p>
        </motion.div>

        {/* Interactive Filter Tabs with layoutId Pill */}
        <div
          role="tablist"
          aria-label="Lọc dự án theo lĩnh vực"
          className="mb-10 flex flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative min-h-[44px] rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-[#3B82F6]/60 text-white'
                    : 'border-white/[0.08] bg-[#0B0E14] text-[#94A3B8] hover:border-white/20 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#2563EB]/25"
                  />
                )}
                {filter}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={onSelectProject}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
