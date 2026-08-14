"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { SiteContent } from "@/data/site-content";
import { trackContact } from "@/lib/analytics";
import { siteConfig } from "@/lib/site";
import { ArrowRightIcon, CloseIcon, FacebookIcon, InstagramIcon, PhoneIcon, TelegramIcon, TiktokIcon, YoutubeIcon } from "@/components/icons";
import styles from "@/components/landing.module.css";

type ContactContextValue = { openContact: () => void };
const ContactContext = createContext<ContactContextValue | null>(null);

export function ContactModalProvider({ children, labels }: { children: ReactNode; labels: SiteContent["common"] }) {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeContact = useCallback(() => setIsOpen(false), []);
  const openContact = useCallback(() => {
    trackContact("contact_modal");
    setIsOpen(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeContact();
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [closeContact, isOpen]);

  return (
    <ContactContext.Provider value={{ openContact }}>
      {children}
      {isOpen && <ContactModal labels={labels} closeContact={closeContact} closeButtonRef={closeButtonRef} />}
    </ContactContext.Provider>
  );
}

function ContactModal({
  labels,
  closeContact,
  closeButtonRef,
}: {
  labels: SiteContent["common"];
  closeContact: () => void;
  closeButtonRef: React.RefObject<HTMLButtonElement | null>;
}) {
  return (
    <div className={styles.modalBackdrop} onMouseDown={closeContact}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button ref={closeButtonRef} type="button" className={styles.modalClose} onClick={closeContact} aria-label={labels.close}>
          <CloseIcon />
        </button>
        <div className={styles.modalMark}><TelegramIcon /></div>
        <p className={styles.eyebrow}>SWEEPER Detail clean</p>
        <h2 id="contact-dialog-title" className={styles.modalTitle}>{labels.contact}</h2>
        <p className={styles.modalText}>{labels.call} · {labels.telegram} · {labels.email}</p>
        <div className={styles.modalActions}>
          {siteConfig.phones.map((phone) => (
            <a key={phone.href} className={styles.modalPhone} href={phone.href} onClick={() => trackContact("phone")}>
              <PhoneIcon /><span>{phone.display}</span><ArrowRightIcon />
            </a>
          ))}
          <a className={styles.modalTelegram} href={siteConfig.telegram} target="_blank" rel="noreferrer" onClick={() => trackContact("telegram")}>
            <TelegramIcon /><span>{labels.telegram}</span><ArrowRightIcon />
          </a>
          <a className={styles.modalEmail} href={`mailto:${siteConfig.email}`} onClick={() => trackContact("email")}>
            {siteConfig.email}
          </a>
        </div>
        <div className={styles.modalSocials}>
          <a href={siteConfig.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
          <a href={siteConfig.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon /></a>
          <a href={siteConfig.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><YoutubeIcon /></a>
          <a href={siteConfig.socials.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><TiktokIcon /></a>
        </div>
      </div>
    </div>
  );
}

export function ContactButton({ children, className }: { children: ReactNode; className?: string }) {
  const context = useContext(ContactContext);
  if (!context) throw new Error("ContactButton must be used inside ContactModalProvider");
  return <button type="button" className={className} onClick={context.openContact}>{children}</button>;
}
