"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale, SiteContent } from "@/data/site-content";
import { ContactButton } from "@/components/contact-modal";
import { CloseIcon, GlobeIcon, MenuIcon, PhoneIcon, TelegramIcon } from "@/components/icons";
import { trackContact } from "@/lib/analytics";
import { siteConfig } from "@/lib/site";
import styles from "@/components/landing.module.css";

function CleanBubble({ className }: { className?: string }) {
  return (
    <div className={`${styles.cleanBubbleScene} ${className ?? ""}`} aria-hidden="true">
      <span className={styles.cleanBubbleRing} />
      <span className={styles.cleanBubbleOrb}>
        <i /><i /><i />
      </span>
      <span className={styles.cleanBubbleSpark} />
    </div>
  );
}

function NavBubbleTrail() {
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    const motionQuery = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const bubbles = Array.from(field.querySelectorAll<HTMLElement>("[data-nav-bubble]"));
    const positions = bubbles.map(() => ({ x: 0, y: 0 }));
    const target = { x: 0, y: 0 };
    let active = false;
    let initialized = false;
    let frame = 0;

    const render = (time: number) => {
      frame = 0;
      if (!active) return;

      bubbles.forEach((bubble, index) => {
        const ease = Math.max(.055, .22 - index * .018);
        positions[index].x += (target.x - positions[index].x) * ease;
        positions[index].y += (target.y - positions[index].y) * ease;

        const phase = index * 1.47;
        const orbitX = Math.cos(time * (.00075 + index * .000035) + phase) * (4 + index * .85);
        const orbitY = Math.sin(time * (.00092 + index * .00003) + phase) * (3.5 + index * .55);
        bubble.style.transform = `translate3d(${positions[index].x + orbitX}px, ${positions[index].y + orbitY}px, 0)`;
      });

      frame = window.requestAnimationFrame(render);
    };

    const stop = () => {
      active = false;
      field.dataset.active = "false";
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!motionQuery.matches || event.pointerType === "touch") {
        stop();
        return;
      }

      const bounds = field.getBoundingClientRect();
      const inside = event.clientX >= bounds.left
        && event.clientX <= bounds.right
        && event.clientY >= bounds.top
        && event.clientY <= bounds.bottom;

      if (!inside) {
        stop();
        return;
      }

      target.x = event.clientX - bounds.left;
      target.y = event.clientY - bounds.top;

      if (!initialized) {
        positions.forEach((position) => {
          position.x = target.x;
          position.y = target.y;
        });
        initialized = true;
      }

      active = true;
      field.dataset.active = "true";
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) stop();
    };

    const handleMotionChange = () => {
      if (!motionQuery.matches) stop();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerout", handlePointerOut);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      stop();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerout", handlePointerOut);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div ref={fieldRef} className={styles.navBubbleField} data-active="false" aria-hidden="true">
      {Array.from({ length: 10 }, (_, index) => (
        <span key={index} className={styles.navBubble} data-nav-bubble><i /></span>
      ))}
    </div>
  );
}

export function Header({ content, locale }: { content: SiteContent; locale: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <NavBubbleTrail />
      <div className={`${styles.container} ${styles.headerInner}`}>
        <Link href={locale === "uk" ? "/" : "/en"} className={styles.logoLink} aria-label="SWEEPER Detail clean">
          <Image src="/brand/logo.svg" alt="" width={46} height={54} priority />
          <span className={styles.logoType}><strong>SWEEPER</strong><small>Detail clean</small></span>
        </Link>

        <nav className={styles.desktopNav} aria-label={content.footer.navigation}>
          <a href="#about">{content.navigation.about}</a>
          <a href="#services">{content.navigation.services}</a>
          <a href="#prices">{content.navigation.prices}</a>
          <a href="#results">{content.navigation.results}</a>
        </nav>

        <div className={styles.headerActions}>
          <a className={styles.headerTelegram} href={siteConfig.telegram} target="_blank" rel="noreferrer" aria-label={content.common.telegram} onClick={() => trackContact("telegram")}>
            <TelegramIcon />
          </a>
          <Link className={styles.languageLink} href={content.otherLocaleHref} hrefLang={locale === "uk" ? "en" : "uk"} scroll={false}>
            <GlobeIcon /><span>{content.otherLocaleLabel}</span>
          </Link>
          <ContactButton className={styles.headerCta}>{content.common.contact}<PhoneIcon /></ContactButton>
          <button type="button" className={styles.menuButton} onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-label={content.common.menu}>
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""}`}>
        <CleanBubble className={styles.mobileMenuCleanBubble} />
        <nav aria-label={content.footer.navigation}>
          <a href="#about" onClick={closeMenu}>{content.navigation.about}</a>
          <a href="#services" onClick={closeMenu}>{content.navigation.services}</a>
          <a href="#prices" onClick={closeMenu}>{content.navigation.prices}</a>
          <a href="#results" onClick={closeMenu}>{content.navigation.results}</a>
          <a href="#footer" onClick={closeMenu}>{content.navigation.contacts}</a>
        </nav>
        <div className={styles.mobilePhones}>
          {siteConfig.phones.map((phone) => (
            <a key={phone.href} href={phone.href} onClick={() => trackContact("phone")}><PhoneIcon /> {phone.display}</a>
          ))}
        </div>
        <Link className={styles.mobileLanguage} href={content.otherLocaleHref} scroll={false} onClick={closeMenu}><GlobeIcon /> {content.otherLocaleLabel}</Link>
      </div>
    </header>
  );
}
