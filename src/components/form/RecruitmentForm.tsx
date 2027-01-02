"use client";

import { useRef, useState, type FormEvent } from "react";
import { trackApplicationSent } from "@/components/cookies/consent";
import { CONTACT_EMAIL, PRIVACY_URL } from "@/components/layout/navigation";
import { buttonClassName } from "@/components/ui/Button";
import { submitApplication } from "./submitApplication";
import styles from "./RecruitmentForm.module.css";

const AREAS = [
  { title: "AI i programowanie", text: "aplikacje, strony, boty" },
  { title: "Dane i analizy", text: "mapy, otwarte dane, raporty" },
  { title: "Druk 3D i sprzęt", text: "prototypy, elektronika" },
  { title: "Warsztaty i wydarzenia", text: "NGO, społeczność" },
  { title: "Marketing i wideo", text: "social media, rolki, grafika" },
  { title: "Projekty i granty", text: "wnioski, koordynacja, partnerzy" },
  { title: "Startupy i biznes", text: "własny pomysł, MVP, pierwsi klienci" },
  { title: "Badania i nauka", text: "testy technologii, publikacje, eksperymenty" },
] as const;

const PLACES = [
  "Wrocław",
  "Okolice Wrocławia",
  "Inny powiat/gmina na Dolnym Śląsku",
  "Spoza Dolnego Śląska",
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = "name" | "email" | "areas" | "consent";
type Errors = Partial<Record<Field, string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();

  if (!name) errors.name = "Podaj imię i nazwisko.";
  if (!EMAIL_PATTERN.test(email)) errors.email = "Podaj poprawny adres e-mail.";
  if (data.getAll("areas").length === 0) errors.areas = "Zaznacz przynajmniej jedną rzecz.";
  if (!data.get("consent")) errors.consent = "Zaznacz zgodę, żebyśmy mogli odpowiedzieć.";
  return errors;
}

const FIELD_ORDER: Field[] = ["name", "email", "areas", "consent"];

export function RecruitmentForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const revalidate = () => {
    if (submitted && formRef.current) setErrors(validate(new FormData(formRef.current)));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors = validate(data);
    setSubmitted(true);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const sent = await submitApplication(data);
    setStatus(sent ? "sent" : "failed");
    if (sent) trackApplicationSent();
  };

  if (status === "sent") {
    return (
      <div role="status" className={styles.status}>
        <h3 className={styles.statusTitle}>Zgłoszenie dotarło. Dziękujemy.</h3>
        <p className={styles.statusText}>
          Przeczytamy je i odezwiemy się, żeby umówić rozmowę wprowadzającą.
        </p>
      </div>
    );
  }

  const describedBy = (field: Field) => (errors[field] ? `f-${field}-err` : undefined);

  return (
    <form
      ref={formRef}
      className={styles.form}
      onSubmit={handleSubmit}
      onChange={revalidate}
      noValidate
      aria-label="Formularz zgłoszeniowy"
    >
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="f-name" className={styles.label}>
            Imię i nazwisko
          </label>
          <input
            id="f-name"
            name="name"
            autoComplete="name"
            className={styles.input}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
          />
          <p id="f-name-err" className={styles.error}>
            {errors.name}
          </p>
        </div>

        <div className={styles.field}>
          <label htmlFor="f-email" className={styles.label}>
            Adres e-mail
          </label>
          <input
            id="f-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            className={styles.input}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
          />
          <p id="f-email-err" className={styles.error}>
            {errors.email}
          </p>
        </div>
      </div>

      <fieldset className={styles.fieldset} aria-describedby={describedBy("areas")}>
        <legend className={styles.label}>
          Co Cię kręci? <span className={styles.optional}>Możesz zaznaczyć kilka.</span>
        </legend>
        <div className={styles.chips}>
          {AREAS.map(({ title, text }) => (
            <label key={title} className={styles.chip}>
              <input type="checkbox" name="areas" value={title} className={styles.checkbox} />
              <span>
                <span className={styles.chipTitle}>{title}</span>
                <span className={styles.chipText}>{text}</span>
              </span>
            </label>
          ))}
        </div>
        <p id="f-areas-err" className={styles.error}>
          {errors.areas}
        </p>
      </fieldset>

      <div className={styles.field}>
        <label htmlFor="f-place" className={styles.label}>
          Miejscowość lub powiat
        </label>
        <select id="f-place" name="place" className={styles.input} defaultValue={PLACES[0]}>
          {PLACES.map((place) => (
            <option key={place}>{place}</option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="f-portfolio" className={styles.label}>
          Link do portfolio <span className={styles.optional}>Opcjonalnie.</span>
        </label>
        <input
          id="f-portfolio"
          name="portfolio"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="LinkedIn, Instagram, GitHub..."
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="f-why" className={styles.label}>
          Dlaczego chcesz dołączyć? <span className={styles.optional}>Opcjonalnie.</span>
        </label>
        <textarea id="f-why" name="why" rows={3} className={`${styles.input} ${styles.textarea}`} />
      </div>

      <div className={styles.field}>
        <label className={styles.consent}>
          <input
            type="checkbox"
            name="consent"
            className={`${styles.checkbox} ${styles.consentBox}`}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describedBy("consent")}
          />
          <span>
            Wyrażam zgodę na przetwarzanie moich danych w celu rozpatrzenia zgłoszenia i kontaktu.
          </span>
        </label>
        <p id="f-consent-err" className={styles.error}>
          {errors.consent}
        </p>
      </div>

      <input type="checkbox" name="botcheck" hidden tabIndex={-1} aria-hidden="true" />

      <button
        type="submit"
        className={buttonClassName("primary", "submit")}
        aria-disabled={status === "sending"}
      >
        {status === "sending" ? "Wysyłam..." : "Wyślij zgłoszenie"}
      </button>

      <p role="alert" className={styles.error}>
        {status === "failed" && (
          <>
            Nie udało się wysłać zgłoszenia. Spróbuj ponownie albo napisz na{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </>
        )}
      </p>

      <p className={styles.note}>
        Administratorem danych jest Dolnośląskie Laboratorium Nowych Technologii.{" "}
        <a href={PRIVACY_URL}>Polityka prywatności</a>
      </p>
    </form>
  );
}
