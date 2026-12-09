interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  const titleWords = title.split(' ');
  const accentWord = titleWords.pop();

  return (
    <div className="mx-auto mb-16 max-w-2xl text-center">
      <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-electric-300">{eyebrow}</p>
      <h2 className="text-3xl font-semibold leading-[1.2] text-slate-100 sm:text-4xl">
        {titleWords.join(' ')} <span className="text-gradient">{accentWord}</span>
      </h2>
      {description && <p className="mt-4 leading-relaxed text-slate-400">{description}</p>}
    </div>
  );
}
