import { Link } from "react-router-dom";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon, XIcon } from "./icons";

const socialLinks = [
  { label: "GitHub", href: profile.socials.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: LinkedInIcon },
  { label: "X (Twitter)", href: profile.socials.x, Icon: XIcon },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-ink-900/40">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="font-display text-xl font-bold">
            {profile.name}
            <span className="text-gradient">.</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist-500">
            Deep learning researcher and full-stack engineer building agentic
            systems that remember, reason and act. GG WP — thanks for visiting
            the lobby.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-mist-500">
            <MapPin className="h-3.5 w-3.5 text-flare-cyan" aria-hidden="true" />
            {profile.location} · {profile.availability}
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-mist-500">
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {["work", "about", "skills", "contact"].map((id) => (
              <li key={id}>
                <Link
                  to={`/#${id}`}
                  className="inline-flex min-h-11 items-center capitalize text-mist-300 transition-colors hover:text-mist-100"
                >
                  {id}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-mist-500">
            Connect
          </h3>
          <div className="mt-4 flex items-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-mist-300 transition-all duration-300 hover:-translate-y-1 hover:border-flare-violet/60 hover:text-mist-100"
              >
                <Icon className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 inline-flex max-w-full items-center gap-2 break-all text-sm text-mist-300 transition-colors hover:text-flare-cyan"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {profile.email}
          </a>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="section-shell flex flex-col items-center justify-between gap-4 py-6 text-xs text-mist-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. Designed &amp; built
            with React, TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-mist-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-flare-cyan/60 hover:text-mist-100"
          >
            Return to lobby
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
