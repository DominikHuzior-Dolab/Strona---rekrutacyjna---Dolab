import { Section } from "@/components/ui/Section";
import cardStyles from "@/components/ui/Card.module.css";
import styles from "./Projects.module.css";

const PROJECTS = [
  { title: "DOLAB-INFRA", text: "Mapa infrastruktury Dolnego Śląska na otwartych danych." },
  { title: "DOLAB-GUS", text: "Wskaźniki z danych GUS dla gmin." },
  { title: "Warsztaty z AI", text: "Budowanie aplikacji z AI. Pierwsza edycja: 03.11.2026." },
  { title: "Made in Wrocław 2026", text: "Udział w wydarzeniach technologicznych we Wrocławiu." },
];

export function Projects() {
  return (
    <Section id="projects" title="Realny wpływ na Dolny Śląsk">
      <ul className={styles.grid}>
        {PROJECTS.map((project) => (
          <li key={project.title} className={`${cardStyles.card} ${styles.card}`}>
            <div className={styles.photo} aria-hidden="true">
              Zdjęcie do podmiany
            </div>
            <div className={styles.body}>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.text}>{project.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
