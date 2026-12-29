import type { ReactNode } from "react";
import styles from "./Section.module.css";

type SectionProps = {
  id: string;
  title: string;
  bordered?: boolean;
  centered?: boolean;
  children: ReactNode;
};

export function Section({ id, title, bordered = false, centered = false, children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={[styles.section, bordered && styles.bordered].filter(Boolean).join(" ")}
    >
      <div className={styles.container}>
        <h2 id={headingId} className={[styles.title, centered && styles.centered].filter(Boolean).join(" ")}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
