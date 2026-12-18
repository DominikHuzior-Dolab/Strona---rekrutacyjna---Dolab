"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import logo from "@/assets/images/logo-dlnt.webp";
import { buttonClassName } from "@/components/ui/Button";
import { ArrowRightIcon, ArrowUpRightIcon, CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { HOME_URL, NAV_LINKS, ORG_NAME } from "./navigation";
import styles from "./MobileMenu.module.css";

const DIALOG_ID = "mobile-menu";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia("(min-width: 56.25rem)");
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) close(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-label="Otwórz menu"
        aria-expanded={open}
        aria-controls={DIALOG_ID}
        onClick={() => setOpen(true)}
      >
        <MenuIcon />
      </button>

      {open &&
        createPortal(
          <div
            ref={dialogRef}
            id={DIALOG_ID}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className={styles.dialog}
          >
            <div className={styles.top}>
              <a href={HOME_URL} className={styles.logoLink}>
                <Image src={logo} alt={ORG_NAME} className={styles.logo} />
              </a>
            </div>

            <div className={styles.closeRow}>
              <button
                ref={closeRef}
                type="button"
                className={styles.close}
                aria-label="Zamknij menu"
                onClick={() => close()}
              >
                <CloseIcon />
              </button>
            </div>

            <nav aria-label="Nawigacja strony" className={styles.nav}>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={styles.link}
                  onClick={() => close(false)}
                >
                  <span>{link.label}</span>
                  <span className={styles.linkIcon}>
                    <ArrowUpRightIcon />
                  </span>
                </a>
              ))}
            </nav>

            <a
              href="#apply"
              className={buttonClassName("primary", "menu", styles.cta)}
              onClick={() => close(false)}
            >
              Zgłoś się <ArrowRightIcon />
            </a>

            <div className={styles.backRow}>
              <button
                type="button"
                className={buttonClassName("secondary", "menu")}
                onClick={() => close()}
              >
                Wróć
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
