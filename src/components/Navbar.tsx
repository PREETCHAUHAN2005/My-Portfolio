import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FileText, Menu, X } from "lucide-react";
import EvidenceFinder from "./EvidenceFinder";
import { navigation, profile } from "../data/profile";

const sectionSelector = navigation.map(({ id }) => "#" + id).join(", ");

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
    // The menu puts Projects first. Resolve the anchors in actual document order.
    const sections = Array.from(document.querySelectorAll<HTMLElement>(sectionSelector)).reverse();
    if (!sections.length) {
      setActive("");
      return;
    }
    const landingY = window.scrollY;
    let linkedSection = sections.find((section) => "#" + section.id === location.hash);
    let frame = 0;

    function updateCurrent() {
      frame = 0;
      const root = document.documentElement;
      const y = window.scrollY;
      const readingLine = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 1;

      // Short sections can share a landing position near the footer. Honor the
      // requested link there until the reader scrolls away.
      if (Math.abs(y - landingY) > 1) linkedSection = undefined;
      if (linkedSection) {
        const rect = linkedSection.getBoundingClientRect();
        if (rect.top < root.clientHeight && rect.bottom > readingLine) {
          setActive(linkedSection.id);
          return;
        }
      }

      if (y > 0 && y + root.clientHeight >= root.scrollHeight - 1) {
        setActive(sections[0].id);
        return;
      }
      const current = sections.find((section) => section.getBoundingClientRect().top <= readingLine);
      setActive(current?.id ?? "");
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateCurrent);
    }
    updateCurrent();
    const resize = new ResizeObserver(scheduleUpdate);
    resize.observe(document.body);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [location.pathname, location.hash, location.key]);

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
