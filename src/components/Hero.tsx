import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { MotionValue, Variants } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { player, profile } from "../data/profile";

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const heroLinks = [
  { label: "Match history", id: "work" },
  { label: "Loadout", id: "skills" },
  { label: "Seasons", id: "about" },
  { label: "Squad up", id: "contact" },
];

/** Dusk-mountain backdrop in pure CSS/SVG — no image assets to load. */
function MountainScape({
  farY,
  nearY,
}: {
  farY: MotionValue<number>;
  nearY: MotionValue<number>;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Dusk sky */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #14161e 0%, #262b38 30%, #4b4c55 55%, #8a7360 72%, #6e553f 82%, #241d16 100%)",
        }}
      />
      {/* Sun haze at the horizon */}
      <div
        className="absolute left-1/2 top-[58%] h-72 w-[42rem] max-w-[100vw] -translate-x-1/2 rounded-full opacity-30 blur-[90px]"
        style={{ background: "#d9a05e" }}
      />
      {/* Far ridge */}
      <motion.svg
        style={{ y: farY }}
        className="absolute bottom-0 left-0 h-[42%] w-full"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
      >
        <path
          d="M0 235 L130 160 L255 220 L420 95 L560 190 L730 125 L900 205 L1065 145 L1230 215 L1440 165 L1440 400 L0 400 Z"
          fill="#2b2119"
          opacity="0.9"
        />
      </motion.svg>
      {/* Near ridge */}
      <motion.svg
        style={{ y: nearY }}
        className="absolute bottom-0 left-0 h-[34%] w-full"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
      >
        <path
          d="M0 290 L175 205 L340 280 L525 165 L700 265 L885 200 L1095 285 L1275 230 L1440 275 L1440 400 L0 400 Z"
          fill="#120d09"
        />
      </motion.svg>
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_35%,transparent_55%,rgba(6,6,5,0.55))]" />
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(
      () => setRoleIndex((i) => (i + 1) % profile.roles.length),
      2600
    );
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yEnd = prefersReducedMotion ? 0 : 120;
  const fadeEnd = prefersReducedMotion ? 1 : 0;
  const farEnd = prefersReducedMotion ? 0 : 70;
  const nearEnd = prefersReducedMotion ? 0 : 130;
  const contentY = useTransform(scrollYProgress, [0, 1], [0, yEnd]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, fadeEnd]);
  const farY = useTransform(scrollYProgress, [0, 1], [0, farEnd]);
  const nearY = useTransform(scrollYProgress, [0, 1], [0, nearEnd]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex min-h-dvh flex-col overflow-x-clip"
    >
      <MountainScape farY={farY} nearY={nearY} />

      {/* Corner navigation — micro1 hero layout (desktop) */}
      <div className="section-shell relative z-10 hidden items-start justify-between pt-8 md:flex">
        <nav aria-label="Lobby">
          <ul className="space-y-2.5">
            {heroLinks.map((link) => (
              <li key={link.id}>
                <Link
                  to={`/#${link.id}`}
                  className="text-sm text-mist-300 transition-colors duration-300 hover:text-mist-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          to="/"
          className="absolute left-1/2 -translate-x-1/2 font-display text-xl font-semibold tracking-tight text-mist-100"
        >
          {profile.firstName.toLowerCase()}
          <span className="text-flare-violet">.</span>
        </Link>

        <Link to="/#contact" className="btn-light py-2.5 pl-5 pr-2 text-sm">
          Get in touch
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink-950 text-mist-100">
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </Link>
      </div>

      {/* Centered lobby content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="section-shell relative z-10 flex flex-1 flex-col items-center justify-center py-20 text-center md:py-28"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center"
        >
          {/* HUD chips — guest vs player */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            <span className="chip border-white/15 bg-black/25 backdrop-blur">
              <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              LOBBY CONNECTED · YOU JOINED AS GUEST
            </span>
            <span className="chip border-white/15 bg-black/25 backdrop-blur">
              PLAYER: {profile.name.toUpperCase()}
            </span>
            <span className="chip border-flare-violet/40 bg-black/25 text-flare-cyan backdrop-blur">
              TIER: {player.tier}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-10 max-w-4xl font-display text-4xl font-medium leading-[1.12] tracking-tight text-[#f4f2ec] [text-shadow:0_2px_30px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-7xl"
          >
            Dropping into agentic AI
            <br />
            &amp; full-stack engineering
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-base leading-relaxed text-mist-300 [text-shadow:0_1px_16px_rgba(0,0,0,0.5)] md:text-lg"
          >
            {profile.intro}
          </motion.p>

          {/* Rotating role ticker */}
          <motion.div
            variants={itemVariants}
            className="mt-6 flex h-7 items-center gap-2 font-mono text-xs text-mist-300 md:text-sm"
          >
            <span className="text-flare-violet">{"~$"}</span>
            <span className="sr-only">Roles:</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={profile.roles[roleIndex]}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                {profile.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
            <span className="h-3.5 w-[2px] animate-pulse bg-flare-cyan" aria-hidden="true" />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/#work" className="btn-light">
              View match history
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/20 px-6 py-3 text-sm font-semibold text-mist-100 backdrop-blur transition-colors duration-300 hover:border-white/50"
            >
              Squad up
            </Link>
          </motion.div>

          <motion.p variants={itemVariants} className="hud mt-12">
            SERVER: {player.server} · {player.seasonRange} · {profile.availability.toUpperCase()}
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-[max(1.75rem,env(safe-area-inset-bottom))] left-1/2 z-10 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="text-mist-300"
        >
          <ArrowDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
