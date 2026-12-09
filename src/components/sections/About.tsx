import { ArrowUpRight, Target } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { aboutFacts, aboutParagraphs, profile } from '@/data/portfolio';

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="Quality-minded engineering"
            description="Software engineering fundamentals paired with a practical focus on product quality."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal>
            <GlassCard className="h-full p-7 sm:p-9">
              <div className="space-y-4 leading-relaxed text-slate-300">
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 rounded-xl border border-electric-300/15 bg-electric-300/[0.06] p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-electric-300">
                  <Target className="h-4 w-4" aria-hidden="true" />
                  Career objective
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{profile.careerObjective}</p>
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.08}>
            <GlassCard className="h-full p-7 sm:p-8">
              <h3 className="text-lg font-semibold text-slate-100">At a glance</h3>
              <dl className="mt-6 space-y-5">
                {aboutFacts.map((fact) => (
                  <div key={fact.label} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-300" aria-hidden="true" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-500">{fact.label}</dt>
                      <dd className="mt-1 text-sm font-medium leading-relaxed text-slate-200">{fact.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <a href="#experience" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-electric-300 hover:text-electric-200">
                View experience <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
