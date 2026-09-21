import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Settings } from "lucide-react";

const STORAGE_KEY = "roe-accepted";

/** micro1's cookie pill, reimagined as the lobby's rules of engagement. */
export default function RulesToast() {
  const [visible, setVisible] = useState<boolean>(
    () => !localStorage.getItem(STORAGE_KEY)
  );

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 3, duration: 0.5 } }}
          exit={{ opacity: 0, y: 24, transition: { duration: 0.3 } }}
          className="fixed left-1/2 z-[70] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 bottom-[max(1.25rem,env(safe-area-inset-bottom))]"
          role="region"
          aria-label="Rules of engagement"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/10 bg-ink-900/90 py-2 pl-5 pr-2 backdrop-blur-xl sm:flex-nowrap sm:rounded-full">
            <p className="min-w-0 flex-1 text-xs text-mist-300 sm:text-sm">
              By exploring this lobby, you accept my{" "}
              <span className="underline decoration-mist-500 underline-offset-2">
                rules of engagement
              </span>
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <Settings className="h-4 w-4 text-mist-500" aria-hidden="true" />
              <button
                type="button"
                onClick={accept}
                className="btn-light min-h-11 px-4 py-2 text-xs"
              >
                Accept
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
