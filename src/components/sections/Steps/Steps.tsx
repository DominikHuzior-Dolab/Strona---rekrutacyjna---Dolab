import Image from "next/image";
import step01 from "@/assets/images/steps/01.webp";
import step02 from "@/assets/images/steps/02.webp";
import step03 from "@/assets/images/steps/03.webp";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import cardStyles from "@/components/ui/Card.module.css";
import styles from "./Steps.module.css";

const STEPS = [
  {
    number: step01,
    title: "Napisz, co Cię kręci",
    text: "Kilka pól w formularzu, bez CV i listu motywacyjnego. Nie wiesz jeszcze, co wybrać? Zaznacz kilka.",
  },
  {
    number: step02,
    title: "Pogadajmy",
    text: "Krótka rozmowa na luzie. Ty mówisz, co chcesz robić, my pokazujemy, nad czym pracujemy.",
  },
  {
    number: step03,
    title: "Zrób coś swojego",
    text: "Dołączasz do zespołu albo ruszasz z własnym pomysłem. Od tej chwili budujesz coś, co możesz pokazać.",
  },
];

export function Steps() {
  return (
    <Section id="steps" title="Trzy kroki i robisz swój pierwszy projekt" bordered>
      <ol className={styles.list}>
        {STEPS.map((step) => (
          <li key={step.title} className={`${cardStyles.card} ${styles.card}`}>
            <Image src={step.number} alt="" className={styles.number} sizes="14rem" />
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
