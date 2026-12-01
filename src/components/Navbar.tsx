import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FileText, Menu, X } from "lucide-react";
import EvidenceFinder from "./EvidenceFinder";
import { navigation, profile } from "../data/profile";

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
    if (location.pathname !== "/") {
      setActive("");
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-12% 0px -58% 0px" });
    for (const id of ["intro-title", ...navigation.map((item) => item.id)]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [location.pathname, location.key]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const closeOutside = (event: PointerEvent | FocusEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 55rem)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="shell header-bar">
        <Link className="brand" to="/" aria-label="Preet Chauhan home"><span className="monogram" aria-hidden="true">pc.</span><span className="brand-name">{profile.name}</span></Link>
        <button type="button" ref={toggle} className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="primary-navigation" className={"primary-nav" + (open ? " is-open" : "")} aria-label="Primary">
          {navigation.map(({ id, label }) => (
            <Link key={id} to={"/#" + id} onClick={() => setOpen(false)}
              aria-current={active === id ? "location" : undefined}>{label}</Link>
          ))}
        </nav>
        <EvidenceFinder />
        <a className="resume-link" href={profile.resume} target="_blank" rel="noopener noreferrer"><FileText size={16} aria-hidden="true" />Résumé</a>
      </div>
    </header>
  );
}
