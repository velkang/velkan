import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/lib/portfolio";

const moreProjects = [
  { name: "Chog Rumble", description: "Deterministic combat simulation, seeded AI, and browser graphics.", github: "https://github.com/velkang/chogrumble" },
  { name: "Tideweave", description: "Monad liquidity integrations and transaction orchestration, extending patterns explored in Fenno.", github: "https://github.com/velkang/tideweave" },
  { name: "MonVoyage", description: "An interactive 3D explorer with camera controls and animated hotspots.", github: "https://github.com/velkang/monvoyage" },
];

export function Projects() {
  return (
    <>
      <div className="grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-2">
        {projects.map((project, index) => (
          <article key={project.name} className={projects.length % 2 === 1 && index === projects.length - 1 ? "lg:col-span-2" : ""}>
            {project.image && (
              <div className={`project-media mb-7 ${project.name === "Verity" ? "bg-black" : "bg-[#182134]"}`}>
                <Image src={project.image} alt={project.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className={project.name === "Ordiva" ? "object-cover" : "object-contain"} />
              </div>
            )}
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-foreground/20 pt-5">
              <h3 className="font-syne text-2xl font-bold md:text-3xl">{project.name}</h3>
              {project.status && <span className="text-sm text-foreground/65">{project.status}</span>}
            </div>
            <p className="mt-2 text-sm font-semibold text-foreground/70">{project.focus}</p>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/85">{project.description}</p>
            <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-base leading-relaxed text-foreground/70">
              {project.bullets.slice(0, 2).map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-foreground/65">{project.stack.join(" / ")}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-action" aria-label={`View ${project.name} source code`}><Github size={17} aria-hidden="true" /> Source code <ArrowUpRight size={16} aria-hidden="true" /></a>
              {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="project-action" aria-label={`View ${project.name} live app`}>View app <ArrowUpRight size={16} aria-hidden="true" /></a>}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-20 border-t border-foreground/20 pt-8">
        <h3 className="font-syne text-xl font-bold">More projects</h3>
        <div className="mt-6 grid gap-8 lg:grid-cols-3">
          {moreProjects.map((project) => (
            <article key={project.name}>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-action text-lg font-bold">{project.name}<ArrowUpRight size={18} aria-hidden="true" /></a>
              <p className="mt-2 text-base leading-relaxed text-foreground/70">{project.description}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
