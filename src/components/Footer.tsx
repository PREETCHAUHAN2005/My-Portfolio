import { Link, useLocation } from "react-router-dom";
import { profile } from "../data/profile";

export default function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="site-footer"><div className="shell footer-bar">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <nav aria-label="Social profiles">
        <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={profile.socials.x} target="_blank" rel="noopener noreferrer">X</a>
      </nav>
      <Link className="quiet-link" to={pathname + "#main"}>Back to top</Link>
    </div></footer>
  );
}
