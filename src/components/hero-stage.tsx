"use client";

import Image from "next/image";
import type { PointerEvent, ReactNode } from "react";
import { useRef } from "react";
import { siteConfig } from "@/lib/site";
import styles from "@/components/landing.module.css";

type HeroStageProps = {
  children: ReactNode;
  scrollLabel: string;
};

export function HeroStage({ children, scrollLabel }: HeroStageProps) {
  const stageRef = useRef<HTMLElement>(null);

  const updateDepth = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stage = stageRef.current;
    if (!stage) return;

    const bounds = stage.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    stage.style.setProperty("--hero-x", `${horizontal * -14}px`);
    stage.style.setProperty("--hero-y", `${vertical * -10}px`);
    stage.style.setProperty("--detail-x", `${horizontal * 18}px`);
    stage.style.setProperty("--detail-y", `${vertical * 12}px`);
  };

  const resetDepth = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty("--hero-x", "0px");
    stage.style.setProperty("--hero-y", "0px");
    stage.style.setProperty("--detail-x", "0px");
    stage.style.setProperty("--detail-y", "0px");
  };

  return (
    <section
      ref={stageRef}
      className={styles.hero}
      onPointerMove={updateDepth}
      onPointerLeave={resetDepth}
    >
      <div className={styles.heroBackdrop} aria-hidden="true">
        <div className={styles.heroBrandArtwork}>
          <Image
            src={siteConfig.logo}
            alt=""
            fill
            preload
            sizes="(max-width: 820px) 78vw, 46vw"
            className={styles.heroBackground}
          />
        </div>
      </div>
      <div className={styles.heroGlow} />
      <div className={styles.bubbles} aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>
      {children}
      <div className={styles.heroSignature} aria-hidden="true">
        <Image src={siteConfig.logo} alt="" width={58} height={58} loading="eager" />
        <span><strong>SWEEPER</strong><small>Since 2024</small></span>
      </div>
      <a className={styles.scrollCue} href="#about" aria-label={scrollLabel}><span /></a>
    </section>
  );
}
