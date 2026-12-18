import Image from "next/image";
import logo from "@/assets/images/logo-dlnt.webp";
import { ButtonLink } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";
import { HOME_URL, NAV_LINKS, ORG_NAME } from "./navigation";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <a href={HOME_URL} className={styles.logoLink}>
        <Image src={logo} alt={ORG_NAME} className={styles.logo} preload />
      </a>

      <div className={styles.desktop}>
        <nav aria-label="Nawigacja strony" className={styles.nav}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>
        <ButtonLink href="#apply" size="sm">
          Zgłoś się
        </ButtonLink>
      </div>

      <MobileMenu />
    </header>
  );
}
