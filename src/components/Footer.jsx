import { profile } from "../data/profile";
import { socials } from "../data/socials";

const YEAR = new Date().getFullYear();

const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line/60 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-lg font-semibold text-ink">
            Gliffits<span className="text-accent">.</span>
          </p>
          <p className="mt-1 text-xs text-muted">{profile.brand} · {profile.location}</p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-6">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => document.getElementById(l.id)?.scrollIntoView({ behavior: "smooth" })}
                className="text-sm text-muted hover:text-accent"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {socials.map(({ id, icon: Icon, label, href }) => (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="glass flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:text-accent"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-muted">
        © {YEAR} {profile.name}. Built with React, Tailwind CSS &amp; Framer Motion.
      </p>
    </footer>
  );
}
