import { ArrowUpRight, ChevronDown, Github, Landmark, ReceiptText, ShoppingBag, UsersRound } from 'lucide-react';
import Button from '@/components/ui/Button';
import GlassCard from '@/components/ui/GlassCard';
import TechBadge from '@/components/ui/TechBadge';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const visualMap = {
  banking: { Icon: Landmark, treatment: 'from-electric-300/25 to-cyan-300/5' },
  commerce: { Icon: ShoppingBag, treatment: 'from-[#A69B91]/25 to-electric-300/10' },
  hrms: { Icon: UsersRound, treatment: 'from-electric-500/10 to-electric-300/20' },
  erp: { Icon: ReceiptText, treatment: 'from-electric-300/25 to-electric-500/10' },
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { Icon, treatment } = visualMap[project.visual];
  const isComplete = project.status === 'Complete';

  return (
    <GlassCard className="group flex h-full flex-col overflow-hidden rounded-2xl hover:border-[#D2BBA9] hover:shadow-[0_16px_40px_rgba(44,36,32,0.12)]">
      <div className={`relative flex h-36 items-center justify-between overflow-hidden border-b border-[#E5DED6] bg-gradient-to-br ${treatment} px-6`}>
        <span className="absolute right-8 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border border-[#D2BBA9]/50" aria-hidden="true" />
        <span className="absolute right-16 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full border border-[#D2BBA9]/60" aria-hidden="true" />
        <div className="relative z-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">Automation project / {String(index + 1).padStart(2, '0')}</p>
          <p className="mt-3 max-w-[15rem] text-sm font-medium text-slate-200">{project.application}</p>
        </div>
        <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D2BBA9] bg-[#FFFEFC]/75 text-electric-500 backdrop-blur-sm">
          <Icon className="h-7 w-7" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#E5DED6] bg-navy-800 px-3 py-1 text-xs font-medium text-slate-300">{project.domain}</span>
          {isComplete ? (
            <span className="rounded-full border border-[#BDD3C3] bg-[#EDF4EF] px-3 py-1 text-xs font-medium text-[#476352]">Completed</span>
          ) : (
            <span className="rounded-full border border-electric-400/30 bg-electric-300/15 px-3 py-1 text-xs font-medium text-electric-600">Coming Soon</span>
          )}
        </div>

        <h4 className="mt-4 text-xl font-semibold leading-snug text-slate-100">{project.title}</h4>
        <p className="mt-1 text-sm font-medium text-electric-500">{project.subtitle}</p>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.description}</p>

        {project.metrics && project.metrics.length > 0 && (
          <section aria-label={`${project.title} results`} className="mt-5">
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">Verified project results</p>
            <dl className="grid grid-cols-2 gap-2">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border border-[#E5DED6] bg-[#FFFEFC]/70 p-3">
                  <dt className="text-xs leading-snug text-slate-500">{metric.label}</dt>
                  <dd className="mt-1 text-lg font-semibold text-slate-100">{metric.value}</dd>
                  {metric.note && <p className="mt-1 text-[11px] leading-snug text-slate-500">{metric.note}</p>}
                </div>
              ))}
            </dl>
          </section>
        )}

        <div className="mt-5">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">{isComplete ? 'Key automation capabilities' : 'Planned capabilities'}</p>
          <ul className="space-y-2">
            {project.capabilities.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-300" aria-hidden="true" />{feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">{isComplete ? 'Technology stack' : 'Proposed technology stack'}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => <TechBadge key={tech} label={tech} />)}
          </div>
        </div>

        <details className="project-details mt-5 border-t border-[#E5DED6] pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-slate-200 focus-visible:outline-none">
            <span>{isComplete ? 'View architecture highlights' : 'View proposed architecture'}</span>
            <ChevronDown className="h-4 w-4 shrink-0 text-electric-300 transition-transform" aria-hidden="true" />
          </summary>
          <div className="mt-4">
            <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-400">{isComplete ? 'Architecture highlights' : 'Proposed architecture'}</h5>
            <ul className="mt-3 space-y-2">
              {project.architectureHighlights.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" aria-hidden="true" />{item}
                </li>
              ))}
            </ul>
          </div>
        </details>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {project.github && (
            <Button href={project.github} variant="secondary" icon={Github} ariaLabel={`${project.title} on GitHub`} className="px-4 py-2.5">
              View Repository
            </Button>
          )}
          {project.demo && (
            <Button href={project.demo} icon={ArrowUpRight} ariaLabel={`${project.title} live demo`} className="px-4 py-2.5">
              Live Demo
            </Button>
          )}
        </div>
        <p className="mt-3 break-all font-mono text-[10px] text-slate-500">Repository: {project.repository}</p>
      </div>
    </GlassCard>
  );
}
