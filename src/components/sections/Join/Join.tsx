import { RecruitmentForm } from "@/components/form/RecruitmentForm";
import styles from "./Join.module.css";

export function Join() {
  return (
    <section id="apply" className={styles.section} aria-labelledby="apply-title">
      <div className={styles.container}>
        <div className={styles.intro}>
          <h2 id="apply-title" className={styles.title}>
            Zgłoś się do zespołu
          </h2>
          <p className={styles.text}>
            Po wysłaniu odezwiemy się, żeby umówić krótką rozmowę. Zgłoszenie do niczego nie
            zobowiązuje.
          </p>
        </div>
        <div className={styles.formWrap}>
          <RecruitmentForm />
        </div>
      </div>
    </section>
  );
}
