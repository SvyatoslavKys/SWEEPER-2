"use client";

import { useEffect, useRef } from "react";
import type { ComponentPropsWithoutRef } from "react";

/** Decorative animation only needs to run while its section can be seen. */
export function AmbientMotion(props: ComponentPropsWithoutRef<"div">) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const update = () => {
      element.dataset.motionActive = String(inView && !document.hidden && !motion.matches);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    }, { rootMargin: "80px" });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  return <div {...props} ref={ref} data-motion-active="false" />;
}
