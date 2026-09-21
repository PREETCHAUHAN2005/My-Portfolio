import { useEffect, useState } from "react";

const QUERY = "(hover: hover) and (pointer: fine)";

/** True only when the device can hover with a fine pointer (mouse / trackpad). */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(QUERY).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return fine;
}
