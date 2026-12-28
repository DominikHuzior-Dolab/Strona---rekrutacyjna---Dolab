import Image, { type StaticImageData } from "next/image";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import cardStyles from "@/components/ui/Card.module.css";
import { INSTAGRAM_URL } from "@/components/layout/navigation";
import madeInWroclaw from "@/assets/images/projects/made-in-wroclaw.webp";
import howWroclaw from "@/assets/images/projects/ig-how-wroclaw.webp";
import ktoRobiRolki from "@/assets/images/projects/ig-kto-robi-rolki.webp";
import wroclawCore from "@/assets/images/projects/ig-wroclaw-core.webp";
import styles from "./LifeFeed.module.css";

type Post = {
  caption: string;
  image: StaticImageData;
  alt: string;
  href?: string;
  video?: boolean;
};

const POSTS: Post[] = [
  {
    caption: "Made in Wrocław 2026",
    image: madeInWroclaw,
    alt: "Zespół z flagą stowarzyszenia przed wejściem na konferencję Made in Wrocław 2026",
  },
  {
    caption: "Rolka: how Wrocław must feel like",
    image: howWroclaw,
    alt: "Kadr z rolki: turyści fotografują wrocławskiego krasnala na tle ratusza",
    href: "https://www.instagram.com/p/Dgxd4YlIf4S/",
    video: true,
  },
  {
    caption: "Rolka: kto ci robi rolki?",
    image: ktoRobiRolki,
    alt: "Kadr z rolki: rozmowa na czacie „Kto ci zrobił tę rolkę?”, odpowiedź „Ja.”",
    href: "https://www.instagram.com/p/Dg5uOxDIi_e/",
    video: true,
  },
  {
    caption: "Karuzela: Wrocław core",
    image: wroclawCore,
    alt: "Pierwszy slajd karuzeli „Rondo o 16:30.”: mężczyzna na tle korka we Wrocławiu",
    href: "https://www.instagram.com/p/DhWHv3oCMDT/",
  },
];

function TileContent({ post }: { post: Post }) {
  return (
    <>
      <Image
        src={post.image}
        alt={post.alt}
        className={styles.image}
        sizes="(max-width: 599px) 80vw, (max-width: 1023px) 40vw, 18rem"
      />
      {post.video && (
        <span className={styles.play} aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 4.5v15l13-7.5z" />
          </svg>
        </span>
      )}
      <span className={styles.caption}>{post.caption}</span>
    </>
  );
}

export function LifeFeed() {
  return (
    <div className={styles.feed}>
      <div className={styles.head}>
        <h3 className={styles.title}>Z życia DoLabu</h3>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.more}
          aria-label="Zobacz nas na Instagramie (otwiera się w nowej karcie)"
        >
          Zobacz nas na Instagramie
          <ArrowUpRightIcon size={18} />
        </a>
      </div>

      <ul className={styles.grid}>
        {POSTS.map((post) => (
          <li key={post.caption}>
            {post.href ? (
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cardStyles.card} ${styles.tile}`}
              >
                <TileContent post={post} />
                <span className="visually-hidden"> (Instagram, otwiera się w nowej karcie)</span>
              </a>
            ) : (
              <figure className={`${styles.tile} ${styles.still}`}>
                <TileContent post={post} />
              </figure>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
