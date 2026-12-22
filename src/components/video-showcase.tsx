"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SiteContent } from "@/data/site-content";
import { SectionHeading } from "@/components/section-heading";
import { VolumeIcon, VolumeOffIcon, YoutubeIcon } from "@/components/icons";
import { loadYouTubeAPI } from "@/lib/youtube-player";
import type { YouTubePlayer } from "@/lib/youtube-player";
import styles from "@/components/landing.module.css";
import playerStyles from "@/components/video-player.module.css";

const VIDEO_ID = "MYrlWs5SAGQ";
type PlaybackStatus = "idle" | "loading" | "ready" | "playing" | "paused" | "blocked" | "error";

export function VideoShowcase({ content }: { content: SiteContent }) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const readyRef = useRef(false);
  const isInViewRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const userStartedRef = useRef(false);
  const needsGestureRef = useRef(false);
  const hasErrorRef = useRef(false);
  const statusRef = useRef<PlaybackStatus>("idle");
  const controlsTimerRef = useRef<number | null>(null);
  const playbackTimerRef = useRef<number | null>(null);
  const soundTimerRef = useRef<number | null>(null);
  const hasFocusWithinRef = useRef(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<PlaybackStatus>("idle");
  const [isReady, setIsReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [areControlsVisible, setAreControlsVisible] = useState(true);

  const updateStatus = useCallback((nextStatus: PlaybackStatus) => {
    statusRef.current = nextStatus;
    setStatus(nextStatus);
  }, []);

  const clearControlsTimer = useCallback(() => {
    if (controlsTimerRef.current !== null) window.clearTimeout(controlsTimerRef.current);
    controlsTimerRef.current = null;
  }, []);

  const clearPlaybackTimer = useCallback(() => {
    if (playbackTimerRef.current !== null) window.clearTimeout(playbackTimerRef.current);
    playbackTimerRef.current = null;
  }, []);

  const clearSoundTimer = useCallback(() => {
    if (soundTimerRef.current !== null) window.clearInterval(soundTimerRef.current);
    soundTimerRef.current = null;
  }, []);

  const scheduleControlsHide = useCallback(() => {
    clearControlsTimer();
    if (statusRef.current !== "playing") return;
    controlsTimerRef.current = window.setTimeout(() => {
      if (!hasFocusWithinRef.current && statusRef.current === "playing") setAreControlsVisible(false);
      controlsTimerRef.current = null;
    }, 1400);
  }, [clearControlsTimer]);

  const revealControls = useCallback(() => {
    setAreControlsVisible(true);
    scheduleControlsHide();
  }, [scheduleControlsHide]);

  const shouldPlay = useCallback(() => isInViewRef.current
    && document.visibilityState === "visible"
    && (!reducedMotionRef.current || userStartedRef.current)
    && !needsGestureRef.current
    && !hasErrorRef.current, []);

  const syncPlayback = useCallback(() => {
    const player = playerRef.current;
    if (!player || !readyRef.current) return;

    if (!shouldPlay()) {
      clearPlaybackTimer();
      clearSoundTimer();
      player.pauseVideo();
      return;
    }

    if (soundTimerRef.current === null) {
      soundTimerRef.current = window.setInterval(() => {
        if (readyRef.current && playerRef.current === player) setIsMuted(player.isMuted());
      }, 500);
    }

    if (player.getPlayerState() === 1) {
      if (statusRef.current !== "playing") updateStatus("playing");
      return;
    }
    if (playbackTimerRef.current !== null) return;
    playbackTimerRef.current = window.setTimeout(() => {
      playbackTimerRef.current = null;
      if (!shouldPlay() || playerRef.current !== player || player.getPlayerState() === 1) return;
      needsGestureRef.current = true;
      clearSoundTimer();
      updateStatus("blocked");
      revealControls();
    }, 8000);
    player.playVideo();
  }, [clearPlaybackTimer, clearSoundTimer, revealControls, shouldPlay, updateStatus]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = motionQuery.matches;
    let frame = 0;

    const checkViewport = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const visibleHeight = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
      isInViewRef.current = visibleHeight >= Math.min(rect.height, window.innerHeight) * .25;
      if (isInViewRef.current && !reducedMotionRef.current && document.visibilityState === "visible") setShouldLoad(true);
      syncPlayback();
    };

    const scheduleCheck = () => {
      if (!frame) frame = window.requestAnimationFrame(checkViewport);
    };

    const handleMotionChange = () => {
      reducedMotionRef.current = motionQuery.matches;
      if (motionQuery.matches) userStartedRef.current = false;
      scheduleCheck();
    };

    const observer = new IntersectionObserver(scheduleCheck, { threshold: [0, .1, .25, .5, 1] });
    observer.observe(section);
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck);
    document.addEventListener("visibilitychange", checkViewport);
    motionQuery.addEventListener("change", handleMotionChange);
    scheduleCheck();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      document.removeEventListener("visibilitychange", checkViewport);
      motionQuery.removeEventListener("change", handleMotionChange);
      if (frame) window.cancelAnimationFrame(frame);
      clearControlsTimer();
      clearPlaybackTimer();
      clearSoundTimer();
    };
  }, [clearControlsTimer, clearPlaybackTimer, clearSoundTimer, syncPlayback]);

  useEffect(() => {
    if (!shouldLoad || !frameRef.current) return;
    const container = frameRef.current;
    let disposed = false;
    let player: YouTubePlayer | null = null;
    let readyTimer: number | null = null;

    const fail = () => {
      if (disposed) return;
      if (readyTimer !== null) window.clearTimeout(readyTimer);
      hasErrorRef.current = true;
      readyRef.current = false;
      setIsReady(false);
      clearPlaybackTimer();
      clearSoundTimer();
      updateStatus("error");
      revealControls();
    };

    Promise.resolve().then(() => {
      if (disposed) return null;
      updateStatus("loading");
      return loadYouTubeAPI();
    }).then((api) => {
      if (disposed || !api) return;
      const host = document.createElement("div");
      container.replaceChildren(host);
      readyTimer = window.setTimeout(fail, 12000);
      player = new api.Player(host, {
        videoId: VIDEO_ID,
        playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: VIDEO_ID, playsinline: 1, rel: 0, origin: window.location.origin },
        events: {
          onReady: ({ target }) => {
            if (disposed || hasErrorRef.current) return;
            if (readyTimer !== null) window.clearTimeout(readyTimer);
            playerRef.current = target;
            readyRef.current = true;
            setIsReady(true);
            target.mute();
            setIsMuted(target.isMuted());
            updateStatus("ready");
            syncPlayback();
          },
          onStateChange: ({ target, data }) => {
            if (disposed) return;
            if (hasErrorRef.current) {
              if (data === 1) target.pauseVideo();
              return;
            }
            setIsMuted(target.isMuted());
            if (data === 1) {
              clearPlaybackTimer();
              if (!shouldPlay()) {
                target.pauseVideo();
                return;
              }
              updateStatus("playing");
              revealControls();
            } else if (data === 2 || data === 0) {
              clearPlaybackTimer();
              clearSoundTimer();
              if (!hasErrorRef.current && !needsGestureRef.current) updateStatus("paused");
              revealControls();
            }
          },
          onAutoplayBlocked: () => {
            if (disposed || hasErrorRef.current) return;
            needsGestureRef.current = true;
            clearPlaybackTimer();
            clearSoundTimer();
            updateStatus("blocked");
            revealControls();
          },
          onError: fail,
        },
      });
      playerRef.current = player;
      const iframe = player.getIframe();
      iframe.title = content.video.title;
      iframe.tabIndex = -1;
      iframe.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
    }).catch(fail);

    return () => {
      disposed = true;
      if (readyTimer !== null) window.clearTimeout(readyTimer);
      clearPlaybackTimer();
      clearSoundTimer();
      readyRef.current = false;
      if (playerRef.current === player) playerRef.current = null;
      player?.destroy();
      container.replaceChildren();
    };
  }, [attempt, clearPlaybackTimer, clearSoundTimer, content.video.title, revealControls, shouldLoad, shouldPlay, syncPlayback, updateStatus]);

  const requestPlayback = () => {
    userStartedRef.current = true;
    needsGestureRef.current = false;
    if (statusRef.current === "error") {
      hasErrorRef.current = false;
      readyRef.current = false;
      setIsReady(false);
      updateStatus("loading");
      setAttempt((value) => value + 1);
    } else if (!shouldLoad) {
      updateStatus("loading");
      setShouldLoad(true);
    } else {
      syncPlayback();
    }
  };

  const toggleSound = () => {
    const player = playerRef.current;
    if (!player || !readyRef.current) return;
    if (player.isMuted()) player.unMute();
    else player.mute();
    setIsMuted(player.isMuted());
    requestPlayback();
    revealControls();
  };

  const showPlaybackControl = status !== "playing";

  return (
    <section
      ref={sectionRef}
      className={`${styles.videoSection} ${status === "playing" && !areControlsVisible ? styles.videoControlsHidden : ""}`}
      onMouseEnter={revealControls}
      onMouseMove={revealControls}
      onMouseLeave={() => {
        clearControlsTimer();
        if (!hasFocusWithinRef.current && statusRef.current === "playing") setAreControlsVisible(false);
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
      <div ref={frameRef} className={styles.videoFrame} />
      <div className={styles.videoShade} />

      <div className={`${styles.container} ${styles.videoContent}`}>
        <button
          type="button"
          className={`${styles.videoSoundButton} ${playerStyles.soundButton}`}
          disabled={!isReady || status === "error"}
          aria-pressed={!isMuted}
          onClick={toggleSound}
        >
          {isMuted ? <VolumeOffIcon /> : <VolumeIcon />}
          <span>{isMuted ? content.video.soundOn : content.video.soundOff}</span>
        </button>

        {showPlaybackControl && <div className={playerStyles.playbackControls}>
          {status === "error" && <p className={playerStyles.message} role="status">{content.video.unavailable}</p>}
          <button type="button" className={playerStyles.playButton} onClick={requestPlayback} disabled={status === "loading"} aria-busy={status === "loading"}>
            <YoutubeIcon />
            <span>{status === "error" ? content.video.retry : content.video.play}</span>
          </button>
          <a className={playerStyles.externalLink} href={`https://www.youtube.com/watch?v=${VIDEO_ID}`} target="_blank" rel="noreferrer">{content.video.openOnYoutube}</a>
        </div>}

        <div className={styles.videoCopy}>
          <SectionHeading kicker={content.video.kicker} title={content.video.title} description={content.video.description} />
          <div className={styles.videoLine}><span />SWEEPER Detail clean</div>
        </div>
      </div>
    </section>
  );
}
