import Image, { type StaticImageData } from "next/image";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import cardStyles from "@/components/ui/Card.module.css";
import dolabInfra from "@/assets/images/projects/dolab-infra.webp";
import dolabGus from "@/assets/images/projects/dolab-gus.webp";
import { LifeFeed } from "./LifeFeed";
import styles from "./Projects.module.css";

const DOLAB_INFRA_URL = "https://mapa.dolnyslask.tech/";
const DOLAB_GUS_URL = "https://dolab-gus.ai.studio/";

type Project = {
  title: string;
  text: string;
  image: StaticImageData;
  imageAlt: string;
  cta: string;
  href: string;
};

const PROJECTS: Project[] = [
  {
    title: "DOLAB-INFRA",
    text: "Regionalna mapa Dolnego Śląska w fazie beta, która agreguje i wizualizuje wieloźródłowe dane o infrastrukturze, środowisku i potencjale gospodarczym.",
    image: dolabInfra,
    imageAlt: "Zrzut ekranu DOLAB-INFRA: nocna mapa satelitarna Dolnego Śląska z nałożoną siecią dróg i warstwami danych",
    cta: "Przejdź do wersji Beta",
    href: DOLAB_INFRA_URL,
  },
  {
    title: "DOLAB-GUS",
    text: "Prosty dostęp do danych statystycznych gmin i powiatów Dolnego Śląska. Interaktywne porównania wskaźników społeczno-gospodarczych i demograficznych.",
    image: dolabGus,
    imageAlt: "Zrzut ekranu DOLAB-GUS: kartogram gmin Dolnego Śląska i panel wskaźników dla Wrocławia",
    cta: "Przejdź do aplikacji",
    href: DOLAB_GUS_URL,
  },
];

export function Projects() {
  return (
    <Section id="projects" title="Przykładowe projekty:" centered>
      <ul className={styles.grid}>
        {PROJECTS.map((project) => (
          <li key={project.title} className={`${cardStyles.card} ${styles.card}`}>
            <Image
              src={project.image}
              alt={project.imageAlt}
              className={styles.shot}
              sizes="(max-width: 1023px) calc(100vw - 7rem), 33rem"
            />
            <div className={styles.head}>
              <h3 className={styles.title}>{project.title}</h3>
              <span className={styles.badge}>
                <span className={styles.badgeDot} aria-hidden="true" />
                Wersja beta
              </span>
            </div>
            <p className={styles.text}>{project.text}</p>
            <div className={styles.footer}>
              <ButtonLink
                href={project.href}
                size="card"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.cta}: ${project.title} (otwiera się w nowej karcie)`}
              >
                {project.cta}
                <ArrowUpRightIcon size={18} />
              </ButtonLink>
            </div>
          </li>
        ))}
      </ul>

      <LifeFeed />
    </Section>
  );
}
