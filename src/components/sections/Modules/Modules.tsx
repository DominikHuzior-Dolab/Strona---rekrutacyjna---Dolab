import type { ComponentType } from "react";
import { Section } from "@/components/ui/Section";
import cardStyles from "@/components/ui/Card.module.css";
import { CommunicationIcon, CoordinationIcon, SocialIcon, TechIcon } from "./ModuleIcons";
import styles from "./Modules.module.css";

type Module = { title: string; text: string; Icon: ComponentType };

const MODULES: Module[] = [
  {
    title: "Technologia, AI i dane",
    text: "Prototypy, aplikacje z AI, analiza i wizualizacja otwartych danych.",
    Icon: TechIcon,
  },
  {
    title: "Działania społeczne",
    text: "Warsztaty, wydarzenia i wsparcie organizacji pozarządowych.",
    Icon: SocialIcon,
  },
  {
    title: "Komunikacja",
    text: "Treści, media społecznościowe, opowiadanie o projektach.",
    Icon: CommunicationIcon,
  },
  {
    title: "Koordynacja projektów",
    text: "Planowanie, partnerzy, wnioski grantowe.",
    Icon: CoordinationIcon,
  },
];

export function Modules() {
  return (
    <Section id="modules" title="Wybierz swój moduł">
      <ul className={styles.grid}>
        {MODULES.map(({ title, text, Icon }) => (
          <li key={title} className={`${cardStyles.card} ${styles.card}`}>
            <Icon />
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.text}>{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
