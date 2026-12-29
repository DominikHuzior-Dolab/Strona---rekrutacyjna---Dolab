"use client";

import { useEffect, useMemo, useRef, useSyncExternalStore, type FormEvent } from "react";
import { PRIVACY_URL } from "@/components/layout/navigation";
import {
  OPEN_SETTINGS_EVENT,
  applyConsent,
  parseConsent,
  readRawConsent,
  saveConsent,
  subscribeConsent,
} from "./consent";
import styles from "./CookieConsent.module.css";

const OPTIONS = [
  {
    name: "analytics",
    title: "Analityczne",
    description: "Pozwalają nam sprawdzić, ile osób odwiedza stronę i skąd przychodzą.",
  },
  {
    name: "ads",
    title: "Reklamowe i pomiar konwersji",
    description: "Pozwalają sprawdzić, czy kliknięcie w reklamę zakończyło się wysłaniem zgłoszenia.",
  },
] as const;

export function CookieConsent() {
  // undefined = serwer i hydratacja: nie wiemy jeszcze, czy wybór już zapadł.
  const raw = useSyncExternalStore<string | null | undefined>(
    subscribeConsent,
    readRawConsent,
    () => undefined,
  );
  const consent = useMemo(() => parseConsent(raw ?? null), [raw]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (consent) applyConsent(consent);
  }, [consent]);

  useEffect(() => {
    const open = () => {
      if (dialogRef.current?.open) return;
      const current = parseConsent(readRawConsent());
      for (const { name } of OPTIONS) {
        const input = formRef.current?.elements.namedItem(name);
        if (input instanceof HTMLInputElement) input.checked = current?.[name] ?? false;
      }
      dialogRef.current?.showModal();
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    saveConsent({ analytics: data.has("analytics"), ads: data.has("ads") });
    dialogRef.current?.close();
  };

  return (
    <>
      {raw !== undefined && !consent && (
        <section className={styles.banner} aria-labelledby="cookie-title">
          <h2 id="cookie-title" className={styles.title}>
            Szanujemy Twoją prywatność
          </h2>
          <p className={styles.text}>
            Używamy plików cookie, żeby mierzyć ruch na stronie i skuteczność naszych reklam. Robimy
            to tylko za Twoją zgodą. Szczegóły w <a href={PRIVACY_URL}>polityce prywatności</a>.
          </p>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.button}
              onClick={() => saveConsent({ analytics: true, ads: true })}
            >
              Akceptuję wszystkie
            </button>
            <button
              type="button"
              className={styles.button}
              onClick={() => saveConsent({ analytics: false, ads: false })}
            >
              Odrzucam wszystkie
            </button>
            <button
              type="button"
              className={styles.button}
              onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
            >
              Ustawienia
            </button>
          </div>
        </section>
      )}

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="cookie-settings-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <form ref={formRef} className={styles.settings} onSubmit={handleSave}>
          <h2 id="cookie-settings-title" className={styles.title}>
            Ustawienia prywatności i plików cookie
          </h2>
          <p className={styles.text}>
            Wybierz, na jakie rodzaje plików cookie wyrażasz zgodę. Wybór możesz zmienić w dowolnym
            momencie.
          </p>

          <div className={styles.options}>
            <label className={styles.option}>
              <input type="checkbox" className={styles.checkbox} checked disabled readOnly />
              <span>
                <span className={styles.optionTitle}>Niezbędne (zawsze aktywne)</span>
                <span className={styles.optionText}>
                  Potrzebne do działania strony i zapamiętania Twojego wyboru.
                </span>
              </span>
            </label>
            {OPTIONS.map(({ name, title, description }) => (
              <label key={name} className={styles.option}>
                <input type="checkbox" name={name} className={styles.checkbox} />
                <span>
                  <span className={styles.optionTitle}>{title}</span>
                  <span className={styles.optionText}>{description}</span>
                </span>
              </label>
            ))}
          </div>

          <div className={styles.actions}>
            <button type="submit" className={styles.button}>
              Zapisz wybór
            </button>
            <button
              type="button"
              className={styles.button}
              onClick={() => dialogRef.current?.close()}
            >
              Anuluj
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
