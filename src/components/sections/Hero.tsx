import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import Button from '@/components/ui/Button';
import TechBadge from '@/components/ui/TechBadge';
import { profile } from '@/data/portfolio';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay, ease: 'easeOut' },
  }),
};

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[92vh] items-center overflow-hidden pb-16 pt-32 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_34%,rgba(62,213,183,0.11),transparent_35%),radial-gradient(ellipse_at_20%_82%,rgba(55,112,198,0.1),transparent_38%)]" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.35fr_0.65fr]">
        <div>
          <motion.p
            custom={0.08}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-electric-400/20 bg-electric-400/[0.08] px-3.5 py-2 font-mono text-xs font-medium tracking-wide text-electric-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-electric-300" aria-hidden="true" />
            {profile.headline}
          </motion.p>

          <motion.h1
            custom={0.15}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-100 sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m <span className="text-gradient">Bhanu Prasad Pitla</span>
          </motion.h1>

          <motion.p
            custom={0.22}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-5 text-xl font-medium leading-snug text-slate-200 sm:text-2xl"
          >
            {profile.role}
          </motion.p>
          <motion.p
            custom={0.28}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-3 max-w-2xl text-lg leading-relaxed text-electric-300 sm:text-xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            custom={0.34}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-5 max-w-2xl leading-relaxed text-slate-300"
          >
            {profile.intro[0]}
          </motion.p>

          <motion.div
            custom={0.42}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button href="#projects" icon={ArrowRight}>
              Explore Automation Projects
            </Button>
            <Button href={profile.resumePath} download variant="secondary" icon={Download} external={false}>
              Download Resume
            </Button>
            <Button href="#contact" variant="secondary" icon={Mail}>
              Contact Me
            </Button>
          </motion.div>

          <motion.ul
            custom={0.5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-wrap gap-2"
            aria-label="Core technology stack"
          >
            {profile.technologyBadges.map((technology) => (
              <li key={technology}>
                <TechBadge label={technology} />
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          custom={0.3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mx-auto w-full max-w-[360px]"
        >
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-electric-400/20 via-transparent to-blue-500/10 blur-2xl" />
            <div className="glass relative overflow-hidden rounded-2xl p-2 shadow-2xl shadow-black/30">
              <div className="flex aspect-[4/4.5] items-center justify-center overflow-hidden rounded-xl bg-navy-900">
                {profile.photo ? (
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    className="h-full w-full object-cover"
                    width={480}
                    height={540}
                  />
                ) : (
                  <span className="text-gradient text-7xl font-semibold tracking-tight" aria-label={profile.name} role="img">
                    {profile.initials}
                  </span>
                )}
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-white/10 bg-navy-950/85 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-sm font-semibold text-slate-100">Quality in every release</p>
                  <p className="mt-0.5 text-xs text-slate-400">Manual QA · Automation · API validation</p>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-electric-300 shadow-[0_0_14px_rgba(62,213,183,0.65)]" aria-hidden="true" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
