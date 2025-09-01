interface ProjectCardProps {
  title: string;
  description: string;
}

export function ProjectCard({ title, description }: ProjectCardProps) {
  return (
    <a href="#" className="bg-charcoal p-6 border border-white/10 group hover:border-bronze transition-colors duration-300 block">
      <h3 className="text-xl font-bold text-offWhite">{title}</h3>
      <p className="mt-2 text-offWhite/70 text-sm">{description}</p>
      <div className="text-bronze font-bold mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        View Project &rarr;
      </div>
    </a>
  );
}