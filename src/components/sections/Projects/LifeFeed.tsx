import Image, { type StaticImageData } from "next/image";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import cardStyles from "@/components/ui/Card.module.css";
import { INSTAGRAM_URL } from "@/components/layout/navigation";
import madeInWroclaw from "@/assets/images/projects/made-in-wroclaw.webp";
import howWroclaw from "@/assets/images/projects/ig-how-wroclaw.webp";
import agenciAi from "@/assets/images/projects/ig-agenci-ai.webp";
import googleWylacznik from "@/assets/images/projects/ig-google-wylacznik-ai.webp";
import styles from "./LifeFeed.module.css";

type Post = {
  caption: string;
  image: StaticImageData;
  alt: string;
  href?: string;
  video?: boolean;
  /** Kadr dla zdjęć wyższych niż 4:5 (object-position). */
  position?: string;
};

const POSTS: Post[] = [
  {
    caption: "Made in Wrocław 2026",
    image: madeInWroclaw,
    alt: "Zespół z flagą stowarzyszenia przed wejściem na konferencję Made in Wrocław 2026",
    href: "https://www.instagram.com/p/Dfxq_3uI9KA/",
    position: "50% 67%",
  },
  {
    caption: "Rolka: how Wrocław must feel like",
    image: howWroclaw,
    alt: "Kadr z rolki: turyści fotografują wrocławskiego krasnala na tle ratusza",
    href: "https://www.instagram.com/p/Dgxd4YlIf4S/",
    position: "50% 38%",
    video: true,
  },
  {
    caption: "Karuzela: agenci AI mają mówić jednym językiem",
    image: agenciAi,
    alt: "Pierwszy slajd karuzeli „Agenci AI mają mówić jednym językiem.”: schemat wspólnego kontekstu OpenAI, Microsoft, Nvidia i Notion",
    href: "https://www.instagram.com/p/DhTlri4CCXq/?img_index=1",
  },
  {
    caption: "Karuzela: Google i wyłącznik AI w szkołach",
    image: googleWylacznik,
    alt: "Pierwszy slajd karuzeli „Google płaci 1 mld $ i daje szkołom wyłącznik AI.”",
    href: "https://www.instagram.com/p/Dhd_DgziBga/?img_index=1",
  },
];

function TileContent({ post }: { post: Post }) {
  return (
    <>
      <Image
        src={post.image}
        alt={post.alt}
        className={styles.image}
        style={{ objectPosition: post.position }}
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
        <h3 className={styles.title}>Co tam u nas?</h3>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.more}
          aria-label="Zobacz nas na Instagramie (otwiera się w nowej karcie)"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <path d="M17.5 6.5h.01" />
          </svg>
          <ArrowUpRightIcon size={20} />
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
