import Image from "next/image";
import crest from "@/assets/images/crest-dlnt.webp";
import { FooterTiles } from "./FooterTiles";
import { HOME_URL, ORG_NAME } from "./navigation";
import styles from "./Footer.module.css";

const EMAIL = "kontakt@dolnyslask.tech";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.bgGrid} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.lead}>
          <div className={styles.brand}>
            <a href={`${HOME_URL}/`} className={styles.logoLink}>
              <Image src={crest} alt={`${ORG_NAME}, strona główna`} className={styles.logo} />
            </a>
            <p className={styles.description}>
              <span className={styles.orgName}>{ORG_NAME}</span> Wspieramy innowacje i rozwój
              technologiczny w regionie.
            </p>
          </div>

          <a href={`mailto:${EMAIL}`} className={styles.mailCta}>
            <span className={styles.label}>Napisz do nas</span>
            <span className={styles.mailText}>{EMAIL}</span>
          </a>
        </div>

        <div className={styles.tilesRow}>
          <FooterTiles />
          <div className={styles.side}>
            <div>
              <h2 className={styles.label}>Media społecznościowe</h2>
              <div className={styles.socialLinks}>
                <a
                  href="https://www.linkedin.com/company/dolabwroclaw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="LinkedIn (otwiera się w nowej karcie)"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/dolnyslask.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Instagram (otwiera się w nowej karcie)"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h2 className={styles.label}>Kontakt</h2>
              <div className={styles.contactInfo}>
                <a href={`mailto:${EMAIL}`} className={styles.plainLink}>
                  {EMAIL}
                </a>
                <p>Wrocław, Dolny Śląsk</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.partners}>
          <p className={styles.partnersLabel}>Wspierają nas:</p>
          <a
            href="https://elevenlabs.io"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.partner}
            aria-label="ElevenLabs (otwiera się w nowej karcie)"
          >
            ElevenLabs
          </a>
        </div>

        <div className={styles.bottomBar}>
          <p>© 2026 {ORG_NAME}</p>
          <div className={styles.legal}>
            <a href={`${HOME_URL}/polityka-prywatnosci`} className={styles.legalLink}>
              Polityka prywatności
            </a>
            <span>KRS: 0001265266 · NIP: 8993064416 · REGON: 545266523</span>
            <span className={styles.source}>Granice na mapie: PRG, GUGiK</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
