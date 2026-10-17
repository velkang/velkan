import Image from 'next/image'
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react'
import { Projects, Skills } from '@/components'
import { Experience } from '@/components/experience'
import { ResumeSheet } from '@/components/resume-sheet'
import { profile } from '@/lib/portfolio'

const socials = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: <Mail size={24} /> },
  { label: 'GitHub', href: profile.github, icon: <Github size={24} /> },
  { label: 'LinkedIn', href: profile.linkedin, icon: <Linkedin size={24} /> },
  {
    label: 'X',
    href: 'https://x.com/velkan_gst',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        height="24"
        width="24"
        viewBox="0 0 640 640"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M453.2 112L523.8 112L369.6 288.2L551 528L409 528L297.7 382.6L170.5 528L99.8 528L264.7 339.5L90.8 112L236.4 112L336.9 244.9L453.2 112zM428.4 485.8L467.5 485.8L215.1 152L173.1 152L428.4 485.8z" />
      </svg>
    ),
  },
  {
    label: 'Telegram',
    href: 'https://t.me/velkan_gst',
    icon: <Send size={24} />,
  },
  {
    label: 'Farcaster',
    href: 'https://farcaster.xyz/velikanghost',
    icon: <Image src="/icons/farcaster.svg" alt="" width={24} height={24} />,
  },
]

function SocialLink({ social }: { social: (typeof socials)[number] }) {
  return (
    <a
      href={social.href}
      target={social.label === 'Email' ? undefined : '_blank'}
      rel="noopener noreferrer"
      aria-label={social.label}
      title={social.label}
      className="social-tile"
    >
      {social.icon}
    </a>
  )
}

function ThankYou() {
  return (
    <section className="scroll-section flex min-h-[90svh] flex-col items-center justify-center pb-32 pt-10 md:pb-10">
      <div className="flex flex-col items-center -space-y-2 md:-space-y-6 font-protest-strike text-[42px] leading-none md:text-[96px]">
        <p
          aria-hidden="true"
          style={{ WebkitTextStroke: '1px rgba(0,0,0,0.1)' }}
        >
          THANK YOU
        </p>
        <p
          aria-hidden="true"
          style={{ WebkitTextStroke: '1px rgba(0,0,0,0.2)' }}
        >
          THANK YOU
        </p>
        <h2>THANK YOU</h2>
        <p
          aria-hidden="true"
          style={{ WebkitTextStroke: '1px rgba(0,0,0,0.2)' }}
        >
          THANK YOU
        </p>
        <p
          aria-hidden="true"
          style={{ WebkitTextStroke: '1px rgba(0,0,0,0.1)' }}
        >
          THANK YOU
        </p>
      </div>
      <div className="portfolio-container mt-8 flex w-full justify-end">
        <p className="font-syne text-lg font-bold uppercase tracking-wider md:text-2xl">
          Have a nice day
        </p>
      </div>
    </section>
  )
}

function PageContent() {
  return (
    <div className="content flex flex-col">
      <section
        id="about"
        className="scroll-section portfolio-container hero-section"
      >
        <div className="hero-copy">
          <p className="mb-4 font-syne text-base font-semibold text-foreground/75 md:text-lg">
            Oluwadamilare Osinaya · Velkan
          </p>
          <h1 className="max-w-4xl font-protest-strike text-[clamp(3rem,6.8vw,6rem)] leading-none text-balance">
            Full-Stack
            <br />
            Software Engineer
          </h1>
          <p className="mt-7 max-w-2xl font-syne text-lg leading-relaxed text-foreground/80 md:text-xl">
            I’m a full-stack software engineer working with TypeScript, React,
            Next.js, and Node.js. I build web applications, backend services, and
            payment-integrated products across fintech, healthcare, and e-commerce.
            My work includes merchant tools, healthcare dashboards, and independent
            products. I enjoy turning complex workflows into clear interfaces and
            well-structured backend services.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 font-syne">
            <a href="#projects" className="primary-action">
              View projects <ArrowDown size={18} aria-hidden="true" />
            </a>
            <ResumeSheet>
              <button type="button" className="project-action cursor-pointer">
                <FileText size={18} aria-hidden="true" /> View résumé
              </button>
            </ResumeSheet>
          </div>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          {[socials.slice(0, 1), socials.slice(1, 3), socials.slice(3, 6)].map(
            (row, index) => (
              <div className="flex" key={index}>
                {row.map((social) => (
                  <SocialLink social={social} key={social.label} />
                ))}
              </div>
            ),
          )}
        </div>
      </section>
      <section
        id="experience"
        className="scroll-section portfolio-container portfolio-section"
      >
        <h2 className="section-heading">Experience</h2>
        <p className="section-intro">
          Complete products, from the interface to the systems behind it.
        </p>
        <Experience />
      </section>
      <section
        id="projects"
        className="scroll-section portfolio-container portfolio-section"
      >
        <h2 className="section-heading">Projects</h2>
        <p className="section-intro">
          Independently built applications exploring product workflows,
          financial systems, and full-stack architecture.
        </p>
        <Projects />
      </section>
      <section
        id="skills"
        className="scroll-section portfolio-container portfolio-section"
      >
        <h2 className="section-heading">Skills</h2>
        <p className="section-intro">The tools behind the work.</p>
        <Skills />
      </section>
      <section
        id="contact"
        className="scroll-section portfolio-container portfolio-section border-t border-foreground/15"
      >
        <h2 className="section-heading">LET’S CONNECT.</h2>
        <p className="mt-5 max-w-xl font-syne text-lg leading-relaxed text-foreground/75">
          Open to full-stack engineering opportunities and thoughtful
          collaborations. Tell me what you’re building.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="contact-email mt-7 inline-flex max-w-full items-center gap-3 font-syne text-lg font-semibold underline underline-offset-8 sm:text-2xl"
        >
          {profile.email}
          <ArrowUpRight size={22} className="shrink-0" aria-hidden="true" />
        </a>
        <div className="mt-10 flex flex-wrap gap-3">
          {socials.map((social) => (
            <SocialLink key={social.label} social={social} />
          ))}
        </div>
        <p className="mt-7 text-sm text-foreground/65">{profile.location}</p>
      </section>
      <ThankYou />
    </div>
  )
}

export default function Home() {
  return (
    <main id="main-content" className="relative" tabIndex={-1}>
      <PageContent />
      <div className="scroll-fade hidden md:block" />
    </main>
  )
}
