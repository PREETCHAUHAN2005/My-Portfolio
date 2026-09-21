import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { profile } from "../data/profile";

const navLinks = [
  { label: "Matches", id: "work" },
  { label: "Loadout", id: "skills" },
  { label: "Seasons", id: "about" },
  { label: "Squad up", id: "contact" },
];

function useGuestId(): string {
  const [id] = useState(() => {
    const existing = sessionStorage.getItem("guest-id");
    if (existing) return existing;
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    const fresh = String(1000 + (buf[0] % 9000));
    sessionStorage.setItem("guest-id", fresh);
    return fresh;
  });
  return id;
}

/**
 * micro1-style floating pill navigation. On the home page it stays hidden
 * (desktop) until the visitor scrolls past the hero's corner nav; on inner
 * pages and mobile it is always present.
 */
export default function Navbar() {
  const { pathname } = useLocation();
  const guestId = useGuestId();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view (home page only)
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const menu = menuRef.current;
    const toggle = toggleRef.current;
    if (!menu || !toggle) return;

    const getItems = () => {
      const inMenu = Array.from(
        menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
      );
      return [toggle, ...inMenu];
    };

    getItems()[1]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        toggle.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const list = getItems();
      if (list.length === 0) return;
      const active = document.activeElement as HTMLElement | null;
      const idx = active ? list.indexOf(active) : -1;
      if (e.shiftKey) {
        if (idx <= 0) {
          e.preventDefault();
          list[list.length - 1].focus();
        }
      } else if (idx === list.length - 1 || idx === -1) {
        e.preventDefault();
        list[0].focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Desktop: hero shows its own corner nav at the top of home
  const hiddenOnDesktop = pathname === "/" && !scrolled && !open;

  return (
    <header
      className={`fixed left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 transition-all duration-500 top-[max(1rem,env(safe-area-inset-top))] ${
        hiddenOnDesktop
          ? "md:pointer-events-none md:-translate-y-3 md:opacity-0"
          : ""
      }`}
    >
      <nav
        className="flex items-center justify-between gap-2 rounded-full border border-white/10 bg-ink-950/85 py-2 pl-5 pr-2 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl"
        aria-label="Primary"
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-display text-lg font-semibold tracking-tight text-mist-100"
        >
          {profile.firstName.toLowerCase().charAt(0)}
          <span className="text-flare-violet">.</span>
        </Link>

        <ul className="hidden items-center md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={`/#${link.id}`}
                className={`rounded-full px-3.5 py-2 text-sm transition-colors duration-300 ${
                  activeSection === link.id
                    ? "text-mist-100"
                    : "text-mist-300 hover:text-mist-100"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hud hidden rounded-full border border-white/10 px-3 py-2 lg:block">
            GUEST-{guestId}
          </span>
          <Link
            to="/#contact"
            className="btn-light hidden py-2 pl-4 pr-1.5 text-xs md:inline-flex"
          >
            Get in touch
            <span className="grid h-6 w-6 place-items-center rounded-full bg-ink-950 text-mist-100">
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-mist-100 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            ref={menuRef}
            id="mobile-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 overflow-hidden rounded-3xl border border-white/10 bg-ink-950/95 p-3 backdrop-blur-xl md:hidden"
            aria-label="Mobile"
          >
            <p className="hud px-4 pb-2 pt-1">CONNECTED AS GUEST-{guestId}</p>
            <ul>
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                >
                  <Link
                    to={`/#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 font-display text-xl font-medium text-mist-100 transition-colors hover:bg-white/[0.05]"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link
              to="/#contact"
              onClick={() => setOpen(false)}
              className="btn-light mt-2 w-full justify-center"
            >
              Get in touch
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
