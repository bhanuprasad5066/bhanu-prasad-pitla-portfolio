import {
  CheckCircle2, Cloud, Code2, Database, Eye, Gauge, Globe2, MonitorCheck, Network, RotateCcw,
} from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { testingExpertise } from '@/data/portfolio';
import type { TestingArea } from '@/types';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<TestingArea['icon'], LucideIcon> = {
  manual: CheckCircle2,
  ui: MonitorCheck,
  api: Network,
  database: Database,
  bdd: Code2,
  browser: Globe2,
  regression: RotateCcw,
  cicd: Cloud,
  performance: Gauge,
  accessibility: Eye,
};

export default function TestingExpertise() {
  return (
    <section id="testing" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Testing Expertise"
            title="Quality practices, clearly scoped"
            description="Production and internship experience is separated from the automation areas I am actively developing."
          />
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {testingExpertise.map((area, index) => {
            const Icon = iconMap[area.icon];
            const handsOn = area.status === 'Hands-on experience';
            return (
              <Reveal key={area.title} delay={(index % 5) * 0.05} className="h-full">
                <GlassCard className="h-full p-5 transition-all duration-200 hover:-translate-y-1 hover:border-electric-300/25">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-electric-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className={handsOn
                      ? 'rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-2.5 py-1 text-[10px] font-medium text-emerald-200'
                      : 'rounded-full border border-blue-300/20 bg-blue-300/[0.08] px-2.5 py-1 text-[10px] font-medium text-blue-200'}>
                      {handsOn ? 'Hands-on' : 'Developing'}
                    </span>
                  </div>
                  <h3 className="mt-5 text-sm font-semibold text-slate-100">{area.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{area.context}</p>
                  <p className="sr-only">{area.status}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500" aria-label="Expertise legend">
          <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />Hands-on experience</span>
          <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-blue-300" aria-hidden="true" />Currently developing</span>
        </div>
      </div>
    </section>
  );
}
