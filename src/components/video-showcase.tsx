"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SiteContent } from "@/data/site-content";
import { SectionHeading } from "@/components/section-heading";
import { VolumeIcon, VolumeOffIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";
import styles from "@/components/landing.module.css";

const VIDEO_ID = "MYrlWs5SAGQ";

export function VideoShowcase({ content }: { content: SiteContent }) {
  const sectionRef = useRef<HTMLElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const hasStartedRef = useRef(false);
  const isInViewRef = useRef(false);
  const isMutedRef = useRef(true);
  const controlsTimerRef = useRef<number | null>(null);
  const hasFocusWithinRef = useRef(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [areControlsVisible, setAreControlsVisible] = useState(true);

  const clearControlsTimer = useCallback(() => {
    if (controlsTimerRef.current === null) return;
    window.clearTimeout(controlsTimerRef.current);
    controlsTimerRef.current = null;
  }, []);

  const scheduleControlsHide = useCallback(() => {
    clearControlsTimer();
    controlsTimerRef.current = window.setTimeout(() => {
      if (!hasFocusWithinRef.current) setAreControlsVisible(false);
      controlsTimerRef.current = null;
    }, 1000);
  }, [clearControlsTimer]);

  const revealControls = useCallback(() => {
    setAreControlsVisible(true);
    scheduleControlsHide();
  }, [scheduleControlsHide]);

  const sendCommand = (command: "playVideo" | "pauseVideo" | "mute" | "unMute") => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func: command, args: [] }),
      "*",
    );
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const updatePlayback = (isInView: boolean) => {
      if (isInViewRef.current === isInView) return;
      isInViewRef.current = isInView;

      if (isInView) {
        revealControls();
        if (!hasStartedRef.current) {
          hasStartedRef.current = true;
          setHasStarted(true);
        } else {
          sendCommand("playVideo");
        }
      } else if (hasStartedRef.current) {
        sendCommand("pauseVideo");
      }
    };

    const checkViewport = () => {
      const rect = section.getBoundingClientRect();
      const visibleHeight = Math.max(
        0,
        Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0),
      );
      const visibilityTarget = Math.min(rect.height, window.innerHeight) * 0.25;
      updatePlayback(visibleHeight >= visibilityTarget);
    };

    const observer = new IntersectionObserver(([entry]) => {
      updatePlayback(entry.isIntersecting && entry.intersectionRatio >= 0.25);
    }, { threshold: [0, 0.25] });

    observer.observe(section);
    window.addEventListener("scroll", checkViewport, { passive: true });
    window.addEventListener("resize", checkViewport);
    const animationFrame = window.requestAnimationFrame(checkViewport);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", checkViewport);
      window.removeEventListener("resize", checkViewport);
      window.cancelAnimationFrame(animationFrame);
      clearControlsTimer();
    };
  }, [clearControlsTimer, revealControls]);

  const iframeSrc = `${siteConfig.video}&enablejsapi=1&playlist=${VIDEO_ID}&autoplay=1`;

  const toggleSound = () => {
    const nextMuted = !isMuted;
    isMutedRef.current = nextMuted;
    sendCommand(nextMuted ? "mute" : "unMute");
    if (!nextMuted) sendCommand("playVideo");
    setIsMuted(nextMuted);
  };

  return (
    <section
      ref={sectionRef}
      className={`${styles.videoSection} ${areControlsVisible ? "" : styles.videoControlsHidden}`}
      onMouseEnter={revealControls}
      onMouseMove={revealControls}
      onMouseLeave={() => {
        clearControlsTimer();
        if (!hasFocusWithinRef.current) setAreControlsVisible(false);
      }}
      onFocusCapture={() => {
        hasFocusWithinRef.current = true;
        clearControlsTimer();
        setAreControlsVisible(true);
      }}
      onBlurCapture={(event) => {
        if (sectionRef.current?.contains(event.relatedTarget as Node | null)) return;
        hasFocusWithinRef.current = false;
        scheduleControlsHide();
      }}
    >
      <div className={styles.videoFrame}>
        {hasStarted ? (
          <iframe
            ref={iframeRef}
            src={iframeSrc}
            title={content.video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onLoad={() => {
              if (!hasStartedRef.current || !isInViewRef.current) return;
              window.setTimeout(() => {
                sendCommand(isMutedRef.current ? "mute" : "unMute");
                sendCommand("playVideo");
              }, 250);
            }}
          />
        ) : null}
      </div>
      <div className={styles.videoShade} />

      <div className={`${styles.container} ${styles.videoContent}`}>
        <button
          type="button"
          className={styles.videoSoundButton}
          onMouseDown={(event) => event.preventDefault()}
          onClick={toggleSound}
        >
          {isMuted ? <VolumeOffIcon /> : <VolumeIcon />}
          <span>{isMuted ? content.video.soundOn : content.video.soundOff}</span>
        </button>

        <div className={styles.videoCopy}>
          <SectionHeading
            kicker={content.video.kicker}
            title={content.video.title}
            description={content.video.description}
          />
          <div className={styles.videoLine}><span />SWEEPER Detail clean</div>
        </div>
      </div>
    </section>
  );
}
