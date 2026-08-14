"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { SiteContent } from "@/data/site-content";
import { ChevronIcon, CloseIcon } from "@/components/icons";
import styles from "@/components/landing.module.css";

const images = [
  "/images/work/work-1.jpg",
  "/images/work/work-2.jpg",
  "/images/work/work-3.jpg",
  "/images/work/work-4.jpg",
  "/images/work/work-5.jpg",
  "/images/work/work-6.jpg",
];

const AUTOPLAY_DELAY = 6000;

type SlidePosition = "active" | "previous" | "next" | "previousFar" | "nextFar" | "hidden";

function getRelativePosition(index: number, activeIndex: number): SlidePosition {
  const length = images.length;
  const offset = ((index - activeIndex + length + Math.floor(length / 2)) % length) - Math.floor(length / 2);

  if (offset === 0) return "active";
  if (offset === -1) return "previous";
  if (offset === 1) return "next";
  if (offset === -2) return "previousFar";
  if (offset === 2) return "nextFar";
  return "hidden";
}

function getPositionClass(position: SlidePosition) {
  const classes = {
    active: styles.gallerySlideActive,
    previous: styles.gallerySlidePrevious,
    next: styles.gallerySlideNext,
    previousFar: styles.gallerySlidePreviousFar,
    nextFar: styles.gallerySlideNextFar,
    hidden: styles.gallerySlideHidden,
  };

  return classes[position];
}

export function ResultsGallery({ content }: { content: SiteContent }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const pointerStart = useRef<number | null>(null);
  const lightboxPointerStart = useRef<number | null>(null);
  const didSwipe = useRef(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (paused || isLightboxOpen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % images.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isLightboxOpen, paused]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    const handleLightboxKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsLightboxOpen(false);
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((index) => (index - 1 + images.length) % images.length);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((index) => (index + 1) % images.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleLightboxKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", handleLightboxKeyDown);
      document.body.style.overflow = previousOverflow;
      lightboxTriggerRef.current?.focus();
    };
  }, [isLightboxOpen]);

  const showPrevious = () => setActiveIndex((index) => (index - 1 + images.length) % images.length);
  const showNext = () => setActiveIndex((index) => (index + 1) % images.length);
  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    setActiveIndex(index);
    lightboxTriggerRef.current = trigger;
    setIsLightboxOpen(true);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    didSwipe.current = false;
    if (event.pointerType === "mouse") return;
    pointerStart.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    pointerStart.current = null;

    if (Math.abs(distance) < 42) return;
    didSwipe.current = true;
    if (distance > 0) showPrevious();
    else showNext();
  };

  const handleLightboxPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") return;
    lightboxPointerStart.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleLightboxPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (lightboxPointerStart.current === null) return;
    const distance = event.clientX - lightboxPointerStart.current;
    lightboxPointerStart.current = null;

    if (Math.abs(distance) < 42) return;
    if (distance > 0) showPrevious();
    else showNext();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  };

  return (
    <div
      className={styles.gallery}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div
        className={styles.galleryStage}
        role="region"
        aria-roledescription="carousel"
        aria-label={content.gallery.title}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { pointerStart.current = null; }}
      >
        <div className={styles.galleryOrbit} aria-hidden="true"><span /><span /><span /></div>

        {images.map((src, index) => {
          const position = getRelativePosition(index, activeIndex);
          const isActive = position === "active";
          const shouldLoadNow = isActive || position === "previous" || position === "next";

          return (
            <button
              type="button"
              key={src}
              className={`${styles.gallerySlide} ${getPositionClass(position)}`}
              onClick={(event) => {
                if (didSwipe.current) {
                  didSwipe.current = false;
                  return;
                }

                openLightbox(index, event.currentTarget);
              }}
              aria-label={content.gallery.imageAlts[index]}
              aria-current={isActive ? "true" : undefined}
              aria-hidden={position === "hidden" ? "true" : undefined}
              tabIndex={isActive ? 0 : -1}
            >
              <Image
                src={src}
                alt={isActive ? content.gallery.imageAlts[index] : ""}
                fill
                loading={shouldLoadNow ? "eager" : "lazy"}
                sizes="(max-width: 600px) 92vw, (max-width: 1000px) 78vw, 900px"
                className={styles.galleryImage}
              />
              <span className={styles.galleryShine} />
              <span className={styles.galleryCaption}>{content.gallery.imageAlts[index]}</span>
            </button>
          );
        })}

        <div className={styles.galleryControls}>
          <button type="button" onClick={showPrevious} aria-label={content.common.previous}><ChevronIcon /></button>
          <div className={styles.galleryStatus} aria-live="polite">
            <span>{String(activeIndex + 1).padStart(2, "0")}</span>
            <div className={styles.galleryProgress}>
              <i key={`${activeIndex}-${paused}`} className={paused ? styles.galleryProgressPaused : ""} />
            </div>
            <span>{String(images.length).padStart(2, "0")}</span>
          </div>
          <button type="button" onClick={showNext} aria-label={content.common.next}><ChevronIcon /></button>
        </div>
      </div>

      <div className={styles.galleryThumbs}>
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            className={index === activeIndex ? styles.galleryThumbActive : ""}
            onClick={() => setActiveIndex(index)}
            aria-label={content.gallery.imageAlts[index]}
            aria-current={index === activeIndex ? "true" : undefined}
          >
            <Image src={src} alt="" fill sizes="160px" />
          </button>
        ))}
      </div>

      {isLightboxOpen && createPortal(
        <div className={styles.lightboxBackdrop} onMouseDown={() => setIsLightboxOpen(false)}>
          <div
            className={styles.lightboxDialog}
            role="dialog"
            aria-modal="true"
            aria-label={content.gallery.title}
            onMouseDown={(event) => event.stopPropagation()}
            onPointerDown={handleLightboxPointerDown}
            onPointerUp={handleLightboxPointerUp}
            onPointerCancel={() => { lightboxPointerStart.current = null; }}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.lightboxClose}
              onClick={() => setIsLightboxOpen(false)}
              aria-label={content.common.close}
            >
              <CloseIcon />
            </button>

            <div className={styles.lightboxFrame}>
              <Image
                key={images[activeIndex]}
                src={images[activeIndex]}
                alt={content.gallery.imageAlts[activeIndex]}
                fill
                loading="eager"
                sizes="100vw"
                className={styles.lightboxImage}
              />
            </div>

            <button type="button" className={`${styles.lightboxArrow} ${styles.lightboxPrevious}`} onClick={showPrevious} aria-label={content.common.previous}>
              <ChevronIcon />
            </button>
            <button type="button" className={`${styles.lightboxArrow} ${styles.lightboxNext}`} onClick={showNext} aria-label={content.common.next}>
              <ChevronIcon />
            </button>

            <div className={styles.lightboxMeta} aria-live="polite">
              <span>{content.gallery.imageAlts[activeIndex]}</span>
              <strong>{String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</strong>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
