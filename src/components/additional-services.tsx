"use client";

import { useRef, useState } from "react";
import { ArrowRightIcon, CloseIcon, SparklesIcon } from "@/components/icons";
import { ModalDialog } from "@/components/modal-dialog";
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
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement>(null);
  const selectedService = selectedIndex === null ? null : items[selectedIndex];
  const selectedNumber = selectedIndex === null ? "" : String(selectedIndex + 1).padStart(2, "0");

  const openService = (index: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedIndex(index);
    setIsOpen(true);
  };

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

      <ModalDialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        onAfterClose={() => setSelectedIndex(null)}
        initialFocusRef={closeButtonRef}
        returnFocusRef={lastTriggerRef}
        className={styles.extraModalBackdrop}
        aria-labelledby="extra-service-dialog-title"
        aria-describedby="extra-service-dialog-description"
      >
        {selectedService && (
          <div className={styles.extraModalDialog}>
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.extraModalClose}
              onClick={() => setIsOpen(false)}
              aria-label={closeLabel}
            >
              <CloseIcon />
            </button>

            <div className={styles.extraModalCard}>
              <div className={styles.extraModalFace}>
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
        )}
      </ModalDialog>
    </>
  );
}
