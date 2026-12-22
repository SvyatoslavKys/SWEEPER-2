"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SiteContent } from "@/data/site-content";
import { ChevronIcon, CloseIcon } from "@/components/icons";
import { ModalDialog } from "@/components/modal-dialog";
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
type SwipeStart = { x: number; y: number; pointerId: number };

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
  const [hasLightboxContent, setHasLightboxContent] = useState(false);
  const pointerStart = useRef<SwipeStart | null>(null);
  const lightboxPointerStart = useRef<SwipeStart | null>(null);
  const didSwipe = useRef(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxTriggerRef = useRef<HTMLButtonElement>(null);
  const slideRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (paused || isLightboxOpen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % images.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isLightboxOpen, paused]);

  const showPrevious = () => setActiveIndex((index) => (index - 1 + images.length) % images.length);
  const showNext = () => setActiveIndex((index) => (index + 1) % images.length);
  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    setActiveIndex(index);
    lightboxTriggerRef.current = trigger;
    setHasLightboxContent(true);
    setIsLightboxOpen(true);
  };
  const getReturnFocus = useCallback(() => {
    const original = lightboxTriggerRef.current;
    return original?.getAttribute("aria-current") === "true" ? original : slideRefs.current[activeIndex] ?? null;
  }, [activeIndex]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    didSwipe.current = false;
    pointerStart.current = null;
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    const button = (event.target as Element).closest("button");
    if (button && !button.classList.contains(styles.gallerySlide)) return;
    pointerStart.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    if (!start || event.pointerId !== start.pointerId) return;
    const distance = event.clientX - start.x;
    const verticalDistance = event.clientY - start.y;
    pointerStart.current = null;

    if (Math.abs(distance) < 42 || Math.abs(distance) <= Math.abs(verticalDistance)) return;
    didSwipe.current = true;
    if (distance > 0) showPrevious();
    else showNext();
  };

  const handleLightboxPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    lightboxPointerStart.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleLightboxPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = lightboxPointerStart.current;
    if (!start || event.pointerId !== start.pointerId) return;
    const distance = event.clientX - start.x;
    const verticalDistance = event.clientY - start.y;
    lightboxPointerStart.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);

    if (Math.abs(distance) < 42 || Math.abs(distance) <= Math.abs(verticalDistance)) return;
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
              ref={(element) => { slideRefs.current[index] = element; }}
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

      <ModalDialog
        open={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        onAfterClose={() => setHasLightboxContent(false)}
        className={styles.lightboxBackdrop}
        aria-label={content.gallery.title}
        initialFocusRef={closeButtonRef}
        getReturnFocus={getReturnFocus}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            showPrevious();
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            showNext();
          }
        }}
      >
        {hasLightboxContent && <div className={styles.lightboxDialog}>
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.lightboxClose}
            onClick={() => setIsLightboxOpen(false)}
            aria-label={content.common.close}
          >
            <CloseIcon />
          </button>

          <div
            className={styles.lightboxFrame}
            onPointerDown={handleLightboxPointerDown}
            onPointerUp={handleLightboxPointerUp}
            onPointerCancel={() => { lightboxPointerStart.current = null; }}
          >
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
        </div>}
      </ModalDialog>
    </div>
  );
}
