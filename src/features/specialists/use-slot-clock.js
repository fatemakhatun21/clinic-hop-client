import { useEffect, useState } from "react";

// The listing may stay open across a start time or a suspended browser tab.
export function useSlotClock(slots) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    let timer;
    function refresh() {
      clearTimeout(timer);
      const current = Date.now();
      setNow(current);
      let delay = 60000;
      for (const slot of slots ?? []) {
        const remaining = Date.parse(slot.startsAt) - current;
        if (remaining > 0) delay = Math.min(delay, remaining);
      }
      timer = setTimeout(refresh, delay);
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, [slots]);
  return now;
}
