import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import cardStyles from "@/components/ui/Card.module.css";
import styles from "./Steps.module.css";

const STEPS = [
  { title: "Wypełnij formularz", text: "Kilka pól. Napisz, co Cię interesuje." },
  { title: "Rozmowa wprowadzająca", text: "Odezwiemy się i umówimy krótkie spotkanie." },
  { title: "Start w projekcie", text: "Dołączasz do zespołu i zaczynasz eksperymentować." },
];

export function Steps() {
  return (
    <Section id="steps" title="Trzy kroki od formularza do projektu" bordered>
      <ol className={styles.list}>
        {STEPS.map((step, i) => (
          <li key={step.title} className={`${cardStyles.card} ${styles.card}`}>
            <p className={styles.number} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.text}>{step.text}</p>
          </li>
        ))}
      </ol>
      <div className={styles.cta}>
        <ButtonLink href="#apply" size="lg">
          Zgłoś się teraz <ArrowRightIcon size={28} strokeWidth={2.8} />
        </ButtonLink>
      </div>
    </Section>
  );
}
