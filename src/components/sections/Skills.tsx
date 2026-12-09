import { Cloud, Code2, Database, FlaskConical, LayoutTemplate, Server, Wrench } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { skillGroups } from '@/data/portfolio';
import type { SkillGroup } from '@/types';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<SkillGroup['icon'], LucideIcon> = {
  code: Code2,
  ui: LayoutTemplate,
  api: Server,
  database: Database,
  tools: Wrench,
  cicd: Cloud,
  testing: FlaskConical,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="A focused QA toolkit"
            description="Skills are grouped by how they support test design, automation, delivery, and data validation."
          />
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.icon];
            return (
              <Reveal key={group.title} delay={(index % 3) * 0.06} className="h-full">
                <GlassCard className="h-full p-6 transition-colors hover:border-electric-300/25 sm:p-7">
                  <div className="mb-5 flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-electric-300/15 bg-electric-300/[0.08] text-electric-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-slate-100">{group.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">{group.maturity}</p>
                    </div>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li key={skill} className="rounded-md border border-white/[0.08] bg-navy-900 px-2.5 py-1.5 text-xs leading-snug text-slate-300">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
