import { skillCategories } from "@/lib/portfolio";

export function Skills() {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
      {skillCategories.map((category) => (
        <div key={category.title} className="border-t border-foreground/20 pt-6">
          <h3 className="mb-5 font-syne text-base font-bold text-foreground">{category.title}</h3>
          <ul className="space-y-3 text-base text-foreground/75">
            {category.items.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
