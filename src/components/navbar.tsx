import Link from "next/link";
import { User, LayoutGrid, MessageSquare, FileText, Cpu, BriefcaseBusiness } from "lucide-react";
import { ResumeSheet } from "@/components/resume-sheet";

const navItems = [
  { icon: User, label: "About", href: "#about" },
  { icon: BriefcaseBusiness, label: "Work", accessibleLabel: "Experience", href: "#experience" },
  { icon: LayoutGrid, label: "Projects", href: "#projects" },
  { icon: Cpu, label: "Skills", href: "#skills" },
  { icon: MessageSquare, label: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <header className="portfolio-nav">
      <nav aria-label="Main navigation" className="flex items-center gap-0 rounded-full border border-foreground/15 bg-background/90 p-2 shadow-xl backdrop-blur-xl md:flex-col md:gap-2 md:p-3">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} aria-label={item.accessibleLabel ?? item.label} className="dock-link group">
            <item.icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            <span className="dock-label">{item.label}</span>
          </Link>
        ))}
        <ResumeSheet>
          <button aria-label="Open résumé" className="dock-link group bg-foreground text-background hover:bg-foreground/90">
            <FileText className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            <span className="dock-label">Résumé</span>
          </button>
        </ResumeSheet>
      </nav>
    </header>
  );
}
