import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { bootLines, profile } from "../data/profile";

const SESSION_KEY = "lobby-entered";

/**
 * BGMI-style matchmaking splash. Runs once per session, auto-enters after
 * ~2.4s, and any click / key press skips it immediately — the lobby never
 * blocks a hirer in a hurry.
 */
export default function BootIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [show, setShow] = useState<boolean>(
    () => !sessionStorage.getItem(SESSION_KEY)
  );
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (!show) return;

    const dismiss = () => {
      sessionStorage.setItem(SESSION_KEY, "1");
      setShow(false);
    };

    if (prefersReducedMotion) {
      dismiss();
      return;
    }

    const lineTimers = bootLines.map((_, i) =>
      window.setTimeout(() => setLineIndex(i + 1), 350 + i * 480)
    );
    const autoEnter = window.setTimeout(dismiss, 2400);
    const onKey = () => dismiss();
    window.addEventListener("keydown", onKey);

    return () => {
      lineTimers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(autoEnter);
      window.removeEventListener("keydown", onKey);
    };
  }, [show, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
          onClick={() => {
            sessionStorage.setItem(SESSION_KEY, "1");
            setShow(false);
          }}
          className="fixed inset-0 z-[95] grid cursor-pointer place-items-center bg-ink-950"
          role="status"
          aria-label="Entering lobby as guest"
        >
          <div className="flex flex-col items-center px-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-4xl font-semibold tracking-tight text-mist-100 md:text-5xl"
            >
              {profile.firstName.toLowerCase()}
              <span className="text-flare-violet">.</span>
            </motion.p>

            <div className="mt-10 h-[2px] w-64 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.9, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-flare-violet to-flare-cyan"
              />
            </div>

            <div className="mt-8 min-h-[72px] space-y-2" aria-live="polite">
              {bootLines.slice(0, lineIndex).map((line) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="hud"
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <p className="hud mt-10 animate-pulse text-mist-300">
              TAP ANYWHERE TO ENTER THE LOBBY
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
