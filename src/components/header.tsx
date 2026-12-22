"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import type { Locale, SiteContent } from "@/data/site-content";
import { ContactButton } from "@/components/contact-modal";
import { GlobeIcon, PhoneIcon, TelegramIcon } from "@/components/icons";
import { trackContact } from "@/lib/analytics";
import { lockBodyScroll } from "@/lib/scroll-lock";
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
  const [menuState, setMenuState] = useState<"closed" | "open" | "closing">("closed");
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pendingHashRef = useRef<string | null>(null);
  const menuOpen = menuState === "open";
  const menuActive = menuState !== "closed";

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 821px)");
    const handleBreakpoint = () => {
      if (desktop.matches) setMenuState("closed");
    };
    desktop.addEventListener("change", handleBreakpoint);
    return () => desktop.removeEventListener("change", handleBreakpoint);
  }, []);

  useEffect(() => {
    if (menuState !== "closing") return;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 240;
    const timer = window.setTimeout(() => setMenuState("closed"), duration);
    return () => window.clearTimeout(timer);
  }, [menuState]);

  useEffect(() => {
    const menu = menuRef.current;
    const button = menuButtonRef.current;
    if (!menuActive || !menu || !button) return;

    const releaseScroll = lockBodyScroll();
    const background = [...document.querySelectorAll<HTMLElement>("main, footer, header a, header button")]
      .filter((element) => element !== button && !menu.contains(element));
    const previousInert = background.map((element) => element.inert);
    background.forEach((element) => { element.inert = true; });

    const getFocusable = () => [button, ...menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")]
      .filter((element) => element.getClientRects().length > 0);
    const focusMenu = () => (getFocusable()[1] ?? button).focus({ preventScroll: true });
    focusMenu();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuState("closing");
      }
      if (event.key !== "Tab") return;
      const focusable = getFocusable();
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    const handleFocus = (event: FocusEvent) => {
      if (event.target instanceof Node && event.target !== button && !menu.contains(event.target)) focusMenu();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("focusin", handleFocus);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("focusin", handleFocus);
      background.forEach((element, index) => { element.inert = previousInert[index]; });
      releaseScroll();
      if (button.isConnected && button.getClientRects().length) button.focus({ preventScroll: true });

      const hash = pendingHashRef.current;
      pendingHashRef.current = null;
      if (hash) {
        if (window.location.hash !== hash) window.history.pushState(null, "", hash);
        document.getElementById(hash.slice(1))?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
          block: "start",
        });
      }
    };
  }, [menuActive]);

  const closeMenu = () => setMenuState("closing");
  const navigateToSection = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    pendingHashRef.current = event.currentTarget.hash;
    closeMenu();
  };

  return (
    <header className={styles.header} role={menuActive ? "dialog" : undefined} aria-modal={menuActive || undefined} aria-label={menuActive ? content.footer.navigation : undefined}>
      <NavBubbleTrail />
      <div className={`${styles.container} ${styles.headerInner}`}>
        <Link href={locale === "uk" ? "/" : "/en"} className={styles.logoLink} aria-label="SWEEPER Detail clean">
          <Image src="/brand/logo.svg" alt="" width={46} height={54} loading="eager" />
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
          <button ref={menuButtonRef} type="button" className={styles.menuButton} onClick={() => {
            pendingHashRef.current = null;
            setMenuState(menuOpen ? "closing" : "open");
          }} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? content.common.close : content.common.menu}>
            <span className={styles.menuIcon} aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </div>

      <div ref={menuRef} id="mobile-navigation" className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""}`} inert={!menuActive} aria-hidden={!menuActive}>
        <CleanBubble className={styles.mobileMenuCleanBubble} />
        <nav aria-label={content.footer.navigation}>
          <a href="#about" onClick={navigateToSection}>{content.navigation.about}</a>
          <a href="#services" onClick={navigateToSection}>{content.navigation.services}</a>
          <a href="#prices" onClick={navigateToSection}>{content.navigation.prices}</a>
          <a href="#results" onClick={navigateToSection}>{content.navigation.results}</a>
          <a href="#footer" onClick={navigateToSection}>{content.navigation.contacts}</a>
        </nav>
        <div className={styles.mobilePhones}>
          {siteConfig.phones.map((phone) => (
            <a key={phone.href} href={phone.href} onClick={() => trackContact("phone")}><PhoneIcon /> {phone.display}</a>
          ))}
        </div>
        <Link className={styles.mobileLanguage} href={content.otherLocaleHref} scroll={false} onClick={() => setMenuState("closed")}><GlobeIcon /> {content.otherLocaleLabel}</Link>
      </div>
    </header>
  );
}
