import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCard from '@/components/sections/ProjectCard';
import { projects } from '@/data/portfolio';

export default function Projects() {
  const completedProjects = projects.filter((project) => project.status === 'Complete');
  const upcomingProjects = projects.filter((project) => project.status === 'Coming Soon');

  const renderProjects = (items: typeof projects) => items.map((project) => {
    const index = projects.indexOf(project);
    return (
      <Reveal key={project.title} delay={(index % 2) * 0.08} className="h-full">
        <ProjectCard project={project} index={index} />
      </Reveal>
    );
  });

  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Automation Projects"
            title="Quality engineering in practice"
            description="Completed automation platforms alongside the next projects in the portfolio roadmap."
          />
        </Reveal>
        <section aria-labelledby="completed-projects-heading" className="mt-12">
          <h3 id="completed-projects-heading" className="mb-6 text-2xl font-semibold text-slate-100">Completed Automation Projects</h3>
          <div className="grid gap-6 lg:grid-cols-2">{renderProjects(completedProjects)}</div>
        </section>
        <section aria-labelledby="upcoming-projects-heading" className="mt-14">
          <h3 id="upcoming-projects-heading" className="mb-6 text-2xl font-semibold text-slate-100">Upcoming Automation Projects</h3>
          <div className="grid gap-6 lg:grid-cols-2">{renderProjects(upcomingProjects)}</div>
        </section>
      </div>
    </section>
  );
}
