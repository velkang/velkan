import { experience } from '@/lib/portfolio'

export function Experience({ full = false }: { full?: boolean }) {
  return (
    <div className="experience-list">
      {experience.map((job, index) => (
        <article key={job.employer} className="experience-entry">
          <div className="experience-heading">
            <h3 className="font-syne text-xl font-bold md:text-2xl">
              {job.employer}
            </h3>
            <p className="text-sm text-foreground/70">{job.dates}</p>
          </div>
          <p className="mt-2 font-syne font-semibold text-foreground/80">
            {job.role}
          </p>
          <ul className="mt-5 max-w-3xl list-disc space-y-3 pl-5 text-base leading-relaxed text-foreground/75">
            {job.bullets
              .slice(
                0,
                full ? undefined : index === 0 ? 3 : index === 1 ? 2 : 1,
              )
              .map((bullet) => (
                <li key={bullet}>{full ? bullet : bullet.replace(' as its sole developer', '')}</li>
              ))}
          </ul>
        </article>
      ))}
    </div>
  )
}
