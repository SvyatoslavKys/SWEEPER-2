"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRightIcon, CloseIcon, SparklesIcon } from "@/components/icons";
import type { SiteContent } from "@/data/site-content";
import styles from "@/components/landing.module.css";

type AdditionalServicesProps = {
  items: SiteContent["pricing"]["extras"];
  hint: string;
  openLabel: string;
  closeLabel: string;
};

export function AdditionalServices({ items, hint, openLabel, closeLabel }: AdditionalServicesProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement>(null);
  const selectedService = selectedIndex === null ? null : items[selectedIndex];
  const selectedNumber = selectedIndex === null ? "" : String(selectedIndex + 1).padStart(2, "0");

  const closeService = useCallback(() => setSelectedIndex(null), []);

  const openService = (index: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedIndex(index);
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 120);
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeService();
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [closeService, selectedIndex]);

  return (
    <>
      <p className={styles.extrasHint}>{hint}</p>
      <div className={styles.extrasGrid}>
        {items.map((service, index) => (
          <button
            type="button"
            className={styles.extraServiceButton}
            key={service.title}
            aria-haspopup="dialog"
            aria-label={`${openLabel}: ${service.title}`}
            onClick={(event) => openService(index, event.currentTarget)}
          >
            <span className={styles.extraServiceIcon}><SparklesIcon /></span>
            <span className={styles.extraServiceCopy}>
              <strong>{service.title}</strong>
              <small>{openLabel}</small>
            </span>
            <ArrowRightIcon className={styles.extraServiceArrow} />
          </button>
        ))}
      </div>

      {selectedService && typeof document !== "undefined" && createPortal(
        <div className={styles.extraModalBackdrop} onPointerDown={closeService}>
          <div
            className={styles.extraModalDialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="extra-service-dialog-title"
            aria-describedby="extra-service-dialog-description"
            onPointerDown={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.extraModalClose}
              onClick={closeService}
              aria-label={closeLabel}
            >
              <CloseIcon />
            </button>

            <div className={styles.extraModalCard}>
              <div className={styles.extraModalFace} aria-hidden="true">
                <span className={styles.extraModalIndex}>{selectedNumber}</span>
                <div className={styles.extraModalMark}><SparklesIcon /></div>
                <p>{openLabel}</p>
                <h4>{selectedService.title}</h4>
              </div>

              <div className={`${styles.extraModalFace} ${styles.extraModalBack}`}>
                <span className={styles.extraModalIndex}>{selectedNumber}</span>
                <div className={styles.extraModalBackHeading}>
                  <div className={styles.extraModalMark}><SparklesIcon /></div>
                  <p>SWEEPER Detail clean</p>
                </div>
                <h4 id="extra-service-dialog-title">{selectedService.title}</h4>
                <p id="extra-service-dialog-description" className={styles.extraModalDescription}>
                  {selectedService.description}
                </p>
              </div>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
