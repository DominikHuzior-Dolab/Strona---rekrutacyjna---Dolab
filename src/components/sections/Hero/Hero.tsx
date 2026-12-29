import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { HeroMap } from "./HeroMap";
import { HeroRadar } from "./HeroRadar";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <HeroRadar className={styles.inner}>
        <div className={styles.container}>
          <div className={styles.copy}>
            <p className={styles.badge}>Stowarzyszenie non-profit</p>
            <h1 id="hero-title" className={styles.title}>
              Dołącz do laboratorium.
              <br />
              <span className={styles.accent}>Eksperymentuj z AI i danymi</span> dla Dolnego
              Śląska.
            </h1>
            <p className={styles.lead}>
              Dolnośląskie Laboratorium Nowych Technologii to stowarzyszenie z Wrocławia.
              Zamieniamy pomysły w prototypy i wdrożenia: projekty IT, AI, otwarte dane i
              działania społeczne w regionie.
            </p>
            <div className={styles.actions}>
              <ButtonLink href="#apply">
                Wypełnij formularz <ArrowRightIcon />
              </ButtonLink>
              <ButtonLink href="#steps" variant="secondary">
                Zobacz procedurę
              </ButtonLink>
            </div>
          </div>
          <div className={styles.mapWrap}>
            <HeroMap />
          </div>
        </div>
      </HeroRadar>
    </section>
  );
}
