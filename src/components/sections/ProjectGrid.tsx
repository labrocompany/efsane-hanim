import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

type ProjectCardProps = {
  image: string;
  location: string;
  name: string;
  description: string;
  price: string;
};

export function ProjectCard({ image, location, name, description, price }: ProjectCardProps) {
  return (
    <div className="group bg-navy-dark border border-white/10 overflow-hidden transition-all hover:border-gold/30">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 bg-gold/90 text-navy text-xs font-semibold px-3 py-1">
          {location}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-white font-serif text-lg font-bold mb-2">{name}</h3>
        <p className="text-white/60 text-sm mb-3 leading-relaxed">{description}</p>
        <p className="text-gold text-sm font-semibold">{price}</p>
      </div>
    </div>
  );
}

type ProjectGridProps = {
  title: string;
  description?: string;
  viewAllLabel: string;
  viewAllHref?: string;
  projects: ProjectCardProps[];
};

export function ProjectGrid({
  title,
  description,
  viewAllLabel,
  viewAllHref = "/projeler",
  projects,
}: ProjectGridProps) {
  return (
    <section className="bg-navy py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-gold mb-3">{title}</h2>
            {description && (
              <p className="text-white/60 max-w-xl">{description}</p>
            )}
          </div>
          {viewAllLabel && (
            <Link
              href={viewAllHref}
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-gold text-sm font-semibold tracking-wider hover:gap-3 transition-all"
            >
              {viewAllLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
