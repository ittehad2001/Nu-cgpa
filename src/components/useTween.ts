import { useEffect, useRef, useState } from "react";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Eases a displayed number toward its target (expo-out, ~320ms). */
export function useTween(target: number | null, duration = 320): number | null {
  const [value, setValue] = useState(target);
  const from = useRef(target ?? 0);
  const current = useRef(target);

  useEffect(() => {
    if (target === null || current.current === null || reduced()) {
      current.current = target;
      setValue(target);
      return;
    }
    from.current = current.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const v = from.current + (target - from.current) * e;
      current.current = v;
      setValue(v);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}
