import type { ComponentType } from "react";
import Image from "next/image";
import handshake from "@/assets/images/steve-i-student.webp";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { CommunicationIcon, CoordinationIcon, SocialIcon, TechIcon } from "./ModuleIcons";
import styles from "./Modules.module.css";

type Point = { title: string; text: string };

const GAINS: Point[] = [
  { title: "Prawdziwy projekt", text: "który możesz pokazać" },
  { title: "Narzędzia i infrastrukturę", text: "do pracy nad pomysłem" },
  { title: "Wsparcie zespołu", text: "i miejsce na pierwsze błędy" },
];

const EXPECTATIONS: Point[] = [
  { title: "Bierzesz zadanie", text: "i je dowozisz" },
  { title: "Jesteś na czas", text: "i dajesz znać, gdy coś nie idzie" },
  { title: "Chcesz się uczyć", text: "nie musisz znać się na IT" },
];

const AREAS: { title: string; Icon: ComponentType }[] = [
  { title: "Technologia, AI i dane", Icon: TechIcon },
  { title: "Działania społeczne", Icon: SocialIcon },
  { title: "Komunikacja", Icon: CommunicationIcon },
  { title: "Koordynacja projektów", Icon: CoordinationIcon },
];

function Points({ title, items, accent }: { title: string; items: Point[]; accent?: boolean }) {
  return (
    <div className={accent ? styles.gains : undefined}>
      <h3 className={styles.listTitle}>{title}</h3>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.title} className={styles.point}>
            <strong>{item.title}</strong>
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Modules() {
  return (
    <Section id="modules" title="Zrób coś, co pokażesz na rozmowie o pracę">
      <div className={styles.panel}>
        <div className={styles.copy}>
          <p className={styles.lead}>
            Bez doświadczenia nie ma pracy, a bez pracy nie ma doświadczenia.{" "}
            <strong>U nas przerwiesz tę pętlę:</strong> przyjdź z własnym pomysłem albo dołącz do
            zespołu i weź zadanie.
          </p>
          <div className={styles.columns}>
            <Points title="Co dostajesz" items={GAINS} accent />
            <Points title="Czego oczekujemy" items={EXPECTATIONS} />
          </div>
          <ButtonLink href="#apply" className={styles.cta}>
            Wypełnij formularz <ArrowRightIcon />
          </ButtonLink>
        </div>
        <div className={styles.media}>
          <Image
            src={handshake}
            alt="Student w bluzie i Steve w garniturze podają sobie ręce nad stolikiem z laptopem"
            className={styles.image}
            sizes="(max-width: 899px) 120vw, 48rem"
          />
          <span className={styles.credit}>Ilustracja: AI</span>
        </div>
      </div>
      <ul className={styles.areas} aria-label="Obszary, w których możesz działać">
        {AREAS.map(({ title, Icon }) => (
          <li key={title}>
            <Icon />
            {title}
          </li>
        ))}
      </ul>
    </Section>
  );
}
