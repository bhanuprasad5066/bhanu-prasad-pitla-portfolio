import { Building2, CalendarDays, MapPin } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { experience } from '@/data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Quality work, grounded in practice"
            description="Manual QA and application validation across a production contract and a focused testing internship."
          />
        </Reveal>
        <ol className="relative mx-auto max-w-4xl border-l border-[#E5DED6] pl-6 sm:pl-10">
          {experience.map((item, index) => (
            <li key={item.company} className="relative pb-8 last:pb-0">
              <Reveal delay={index * 0.08}>
                <span className="absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 border-navy-950 bg-electric-300 ring-4 ring-electric-300/10 sm:-left-[45px]" aria-hidden="true" />
                <GlassCard className="p-6 sm:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-100">{item.role}</h3>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-electric-300">
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                        {item.company}
                      </p>
                      {item.program && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">{item.program}</p>}
                    </div>
                    <div className="flex shrink-0 flex-col gap-2 text-sm text-slate-400 sm:items-end">
                      <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-slate-500" aria-hidden="true" />{item.period}</p>
                      {item.location && <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-slate-500" aria-hidden="true" />{item.location}</p>}
                    </div>
                  </div>
                  {item.focusAreas && (
                    <ul aria-label={`${item.company} testing areas`} className="mt-5 flex flex-wrap gap-2">
                      {item.focusAreas.map((area) => (
                        <li key={area} className="rounded-md border border-[#E5DED6] bg-navy-900 px-2.5 py-1.5 text-xs text-slate-300">{area}</li>
                      ))}
                    </ul>
                  )}
                  <ul className="mt-6 space-y-3">
                    {item.responsibilities.map((task) => (
                      <li key={task} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-300" aria-hidden="true" />
                        {task}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
