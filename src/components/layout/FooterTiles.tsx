"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import about from "@/assets/images/footer/about.webp";
import contact from "@/assets/images/footer/contact.webp";
import join from "@/assets/images/footer/join.webp";
import partnership from "@/assets/images/footer/partnership.webp";
import people from "@/assets/images/footer/people.webp";
import steve from "@/assets/images/footer/steve.webp";
import { HOME_URL } from "./navigation";
import styles from "./FooterTiles.module.css";

const TILES: { path: string; label: string; text: string; image: StaticImageData }[] = [
  { path: "/o-nas", label: "O nas", text: "Misja i filary działania", image: about },
  { path: "/projekty", label: "Nasze projekty", text: "Narzędzia i infrastruktura danych", image: people },
  { path: "/steve", label: "Steve", text: "Zapytaj naszego przewodnika AI", image: steve },
  { path: "/dolacz", label: "Dołącz", text: "Zostań częścią DoLab", image: join },
  { path: "/partnerstwo", label: "Partnerstwo", text: "Współpraca z instytucjami i firmami", image: partnership },
  { path: "/kontakt", label: "Kontakt", text: "Napisz do nas", image: contact },
];

type RevealState = "static" | "hidden" | "in";

export function FooterTiles() {
  const navRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const [reveal, setReveal] = useState<RevealState>("static");

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.35) setReveal("in");
        else if (!entry.isIntersecting) setReveal("hidden");
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(nav);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    let pointerX: number | null = null;

    const apply = () => {
      frame = 0;
      const items = Array.from(grid.children) as HTMLElement[];
      const rows = new Set(items.map((item) => item.offsetTop)).size;
      const spread = grid.clientWidth / (items.length / rows);
      for (const item of items) {
        if (pointerX === null) {
          item.style.removeProperty("--lift");
          continue;
        }
        const rect = item.getBoundingClientRect();
        const distance = (pointerX - (rect.left + rect.width / 2)) / spread;
        item.style.setProperty("--lift", Math.exp(-distance * distance * 0.9).toFixed(3));
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      schedule();
    };
    const onLeave = () => {
      pointerX = null;
      schedule();
    };

    grid.addEventListener("pointermove", onMove);
    grid.addEventListener("pointerleave", onLeave);
    return () => {
      grid.removeEventListener("pointermove", onMove);
      grid.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Strony Dolnośląskiego Laboratorium Nowych Technologii"
      className={styles.nav}
      data-reveal={reveal}
    >
      <ul ref={gridRef} className={styles.grid}>
        {TILES.map((tile, i) => (
          <li key={tile.path} style={{ "--i": i } as CSSProperties}>
            <a href={`${HOME_URL}${tile.path}`} className={styles.tile}>
              <span className={styles.steve} aria-hidden="true">
                <Image src={tile.image} alt="" sizes="(max-width: 600px) 50vw, 240px" />
              </span>
              <span className={styles.label}>{tile.label}</span>
              <span className={styles.desc}>{tile.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
