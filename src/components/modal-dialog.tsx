"use client";

import { useEffect, useRef } from "react";
import type { DialogHTMLAttributes, ReactNode, RefObject } from "react";
import { lockBodyScroll } from "@/lib/scroll-lock";
import styles from "@/components/modal-dialog.module.css";

type ModalDialogProps = Omit<DialogHTMLAttributes<HTMLDialogElement>, "open" | "onClose" | "children" | "className"> & {
  open: boolean;
  onClose: () => void;
  onAfterClose?: () => void;
  children: ReactNode;
  className?: string;
  initialFocusRef?: RefObject<HTMLElement | null>;
  returnFocusRef?: RefObject<HTMLElement | null>;
  getReturnFocus?: () => HTMLElement | null;
};

function canFocus(element: HTMLElement | null): element is HTMLElement {
  return !!element?.isConnected
    && element.getClientRects().length > 0
    && window.getComputedStyle(element).visibility !== "hidden"
    && !element.matches(":disabled")
    && !element.closest("[inert], [hidden], [aria-hidden=true]");
}

/** Native modality supplies an inert background; the shell keeps it until exit completes. */
export function ModalDialog({
  open,
  onClose,
  onAfterClose,
  children,
  className,
  initialFocusRef,
  returnFocusRef,
  getReturnFocus,
  onKeyDown,
  ...props
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const releaseScrollRef = useRef<(() => void) | null>(null);
  const backdropPointerRef = useRef(false);
  const callbacksRef = useRef({ onAfterClose, getReturnFocus });

  useEffect(() => {
    callbacksRef.current = { onAfterClose, getReturnFocus };
  }, [getReturnFocus, onAfterClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let frame = 0;
    let closeTimer = 0;

    const restoreFocus = () => {
      const target = callbacksRef.current.getReturnFocus?.()
        ?? returnFocusRef?.current
        ?? previousFocusRef.current;
      if (canFocus(target)) target.focus({ preventScroll: true });
    };

    if (open) {
      if (!dialog.open) {
        previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        releaseScrollRef.current = lockBodyScroll();
        dialog.dataset.state = "opening";
        dialog.showModal();
        dialog.querySelectorAll<HTMLElement>("[data-modal-backdrop], [data-modal-scroll]").forEach((element) => { element.scrollTop = 0; });
        // Establish the opening frame before transitioning the newly opened dialog.
        dialog.getBoundingClientRect();
      }

      frame = window.requestAnimationFrame(() => {
        dialog.dataset.state = "open";
        const target = initialFocusRef?.current ?? dialog;
        target.focus({ preventScroll: true });
      });
    } else if (dialog.open) {
      dialog.dataset.state = "closing";
      const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 200;
      closeTimer = window.setTimeout(() => {
        dialog.close();
        releaseScrollRef.current?.();
        releaseScrollRef.current = null;
        restoreFocus();
        callbacksRef.current.onAfterClose?.();
      }, duration);
    }

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(closeTimer);
    };
  }, [initialFocusRef, open, returnFocusRef]);

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) dialog.close();
      releaseScrollRef.current?.();
      releaseScrollRef.current = null;
    };
  }, []);

  return (
    <dialog
      {...props}
      ref={dialogRef}
      className={styles.dialog}
      aria-modal="true"
      tabIndex={-1}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
          return;
        }
        if (event.key !== "Tab") return;

        const focusable = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
        )).filter(canFocus);
        const first = focusable[0];
        const last = focusable.at(-1);
        if (!first || !last) {
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
        } else if (event.shiftKey && (document.activeElement === first || document.activeElement === event.currentTarget)) {
          event.preventDefault();
          last.focus({ preventScroll: true });
        } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === event.currentTarget)) {
          event.preventDefault();
          first.focus({ preventScroll: true });
        }
      }}
    >
      <div
        className={`${styles.backdrop} ${className ?? ""}`}
        data-modal-backdrop
        onPointerDown={(event) => { backdropPointerRef.current = event.target === event.currentTarget; }}
        onClick={(event) => {
          if (backdropPointerRef.current && event.target === event.currentTarget) onClose();
          backdropPointerRef.current = false;
        }}
      >
        {children}
      </div>
    </dialog>
  );
}
