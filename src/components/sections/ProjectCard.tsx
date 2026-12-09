import {
  ArrowUpRight, ChevronDown, Github, Landmark, ReceiptText, ShoppingBag, UsersRound,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import GlassCard from '@/components/ui/GlassCard';
import TechBadge from '@/components/ui/TechBadge';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const visualMap = {
  banking: { Icon: Landmark, treatment: 'from-emerald-400/20 to-sky-400/5' },
  commerce: { Icon: ShoppingBag, treatment: 'from-violet-400/20 to-rose-400/5' },
  hrms: { Icon: UsersRound, treatment: 'from-blue-400/20 to-cyan-400/5' },
  erp: { Icon: ReceiptText, treatment: 'from-amber-400/20 to-orange-400/5' },
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { Icon, treatment } = visualMap[project.visual];

  return (
    <GlassCard className="group flex h-full flex-col overflow-hidden rounded-2xl hover:border-electric-300/25 hover:shadow-[0_16px_48px_rgba(0,0,0,0.28)]">
      <div className={`relative flex h-36 items-center justify-between overflow-hidden border-b border-white/[0.07] bg-gradient-to-br ${treatment} px-6`}>
        <span className="absolute right-8 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border border-white/[0.07]" aria-hidden="true" />
        <span className="absolute right-16 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full border border-white/[0.08]" aria-hidden="true" />
        <div className="relative z-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">QA initiative / {String(index + 1).padStart(2, '0')}</p>
          <p className="mt-3 max-w-[15rem] text-sm font-medium text-slate-200">{project.application}</p>
        </div>
        <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-navy-950/40 text-electric-300 backdrop-blur-sm">
          <Icon className="h-7 w-7" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300">{project.domain}</span>
          <span className="rounded-full border border-amber-300/20 bg-amber-300/[0.08] px-3 py-1 text-xs font-medium text-amber-200">{project.status}</span>
        </div>

        <h3 className="mt-4 text-xl font-semibold leading-snug text-slate-100">{project.title}</h3>
        <p className="mt-1 text-sm font-medium text-electric-300">{project.subtitle}</p>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.description}</p>

        <div className="mt-5">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">Planned testing focus</p>
          <ul className="flex flex-wrap gap-2">
            {project.testingScope.map((item) => (
              <li key={item} className="rounded-md border border-white/[0.08] bg-navy-900/70 px-2.5 py-1.5 text-xs text-slate-300">{item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">Proposed technology stack</p>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => <TechBadge key={tech} label={tech} />)}
          </div>
        </div>

        <details className="project-details mt-5 border-t border-white/[0.08] pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-slate-200 focus-visible:outline-none">
            <span>View planned capabilities & architecture</span>
            <ChevronDown className="h-4 w-4 shrink-0 text-electric-300 transition-transform" aria-hidden="true" />
          </summary>
          <div className="mt-4 space-y-5">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Planned capabilities</h4>
              <ul className="mt-3 space-y-2">
                {project.capabilities.map((feature) => (
                  <li key={feature} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-300" aria-hidden="true" />{feature}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Proposed architecture</h4>
              <ul className="mt-3 space-y-2">
                {project.architectureHighlights.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-300" aria-hidden="true" />{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </details>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {project.github ? (
            <Button href={project.github} variant="secondary" icon={Github} ariaLabel={`${project.title} on GitHub`} className="px-4 py-2.5">
              View Repository
            </Button>
          ) : (
            <Button disabled variant="secondary" icon={Github} ariaLabel={`${project.title} repository coming soon`} className="px-4 py-2.5">
              Repository Coming Soon
            </Button>
          )}
          {project.demo && (
            <Button href={project.demo} icon={ArrowUpRight} ariaLabel={`${project.title} live demo`} className="px-4 py-2.5">
              Live Demo
            </Button>
          )}
        </div>
        <p className="mt-3 break-all font-mono text-[10px] text-slate-500">Planned repository: {project.repository}</p>
      </div>
    </GlassCard>
  );
}
