"use client";

import { ReactNode } from "react";
import { Download, X } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Experience } from "@/components/experience";
import { profile, projects, skillCategories } from "@/lib/portfolio";

export function ResumeSheet({ children }: { children: ReactNode }) {
  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent side="bottom" showCloseButton={false} className="h-dvh! w-full gap-0 border-none bg-background p-0 text-foreground">
        <SheetHeader className="sr-only">
          <SheetTitle>{profile.name} — Résumé</SheetTitle>
          <SheetDescription>Professional experience, projects, skills, and education.</SheetDescription>
        </SheetHeader>
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-foreground/15 bg-background px-5 py-3 sm:px-8">
          <a href={profile.resume} download="Oluwadamilare_Osinaya_Resume.pdf" className="project-action text-sm"><Download size={18} aria-hidden="true" />Download PDF</a>
          <SheetClose className="inline-flex min-h-11 items-center gap-2 px-3 text-sm font-semibold hover:bg-foreground/10"><span>Close</span><X size={20} aria-hidden="true" /></SheetClose>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="mx-auto max-w-4xl px-6 py-10 font-syne sm:px-12 sm:py-16">
            <div className="border-b border-foreground/20 pb-10">
              <h2 className="font-protest-strike text-4xl leading-tight sm:text-6xl">{profile.name}</h2>
              <p className="mt-3 text-lg font-bold">{profile.role}</p>
              <p className="mt-3 text-foreground/70">{profile.location}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                <a className="break-all underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a>
                <a className="underline underline-offset-4" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub: velkang</a>
                <a className="underline underline-offset-4" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
            </div>
            <section className="resume-section"><h3>Summary</h3><p className="leading-relaxed text-foreground/80">{profile.summary}</p></section>
            <section className="resume-section"><h3>Experience</h3><Experience full /></section>
            <section className="resume-section"><h3>Projects</h3>
              <div className="space-y-10">{projects.map((project) => <article key={project.name}>
                <h4 className="text-xl font-bold">{project.name} — {project.kind}</h4>
                <p className="mt-2 text-sm text-foreground/70">{project.stack.join(" · ")}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-foreground/80">{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                <a className="project-action mt-3 text-sm" href={project.github} target="_blank" rel="noopener noreferrer">View source code</a>
              </article>)}</div>
            </section>
            <section className="resume-section"><h3>Skills</h3><div className="space-y-4">{skillCategories.map((category) => <p key={category.title} className="leading-relaxed text-foreground/80"><strong className="text-foreground">{category.title}: </strong>{category.items.join(", ")}</p>)}</div></section>
            <section className="resume-section"><h3>Education</h3><p className="font-bold">Federal University of Agriculture, Abeokuta, Nigeria</p><p className="mt-2 leading-relaxed text-foreground/80">Bachelor of Engineering (B.Eng.), Mechanical Engineering</p><p className="mt-2 text-foreground/70">2021 · Second Class Upper Division</p></section>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
