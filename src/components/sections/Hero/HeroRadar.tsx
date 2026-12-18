"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import styles from "./HeroRadar.module.css";

type Ripple = { id: number; x: number; y: number; pulse: number | null };

const RIPPLE_LIFETIME_MS = 3800;
const MAX_RIPPLES = 3;
const CITY_DOT_RADIUS = 9;

type HeroRadarProps = { className?: string; children: ReactNode };

export function HeroRadar({ className, children }: HeroRadarProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const timers = useRef<number[]>([]);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const bounds = root.getBoundingClientRect();
    const target = event.target instanceof Element ? event.target : null;
    const mapButton = target?.closest<HTMLElement>("[data-radar-origin-x]");

    let x = event.clientX - bounds.left;
    let y = event.clientY - bounds.top;
    let pulse: number | null = null;

    if (mapButton) {
      const map = mapButton.getBoundingClientRect();
      const ox = Number(mapButton.dataset.radarOriginX);
      const oy = Number(mapButton.dataset.radarOriginY);
      const scale = Number(mapButton.dataset.radarScale) * map.width;
      x = map.left - bounds.left + map.width * ox;
      y = map.top - bounds.top + map.height * oy;
      pulse = CITY_DOT_RADIUS * 2 * scale;
    } else if (event.detail === 0) {
      return;
    }

    const id = ++nextId.current;
    setRipples((current) => [...current.slice(-(MAX_RIPPLES - 1)), { id, x, y, pulse }]);
    const timer = window.setTimeout(() => {
      setRipples((current) => current.filter((r) => r.id !== id));
      timers.current = timers.current.filter((t) => t !== timer);
    }, RIPPLE_LIFETIME_MS);
    timers.current.push(timer);
  };

  return (
    <div ref={rootRef} className={[styles.area, className].filter(Boolean).join(" ")} onClick={handleClick}>
      <div className={styles.layer} aria-hidden="true">
        {ripples.map((r) => {
          const position = { "--rx": `${r.x}px`, "--ry": `${r.y}px` } as CSSProperties;
          return (
            <Fragment key={r.id}>
              <div className={styles.ripple} style={position} />
              {r.pulse !== null && (
                <span
                  className={styles.pulse}
                  style={{ ...position, "--pulse-size": `${r.pulse}px` } as CSSProperties}
                />
              )}
            </Fragment>
          );
        })}
      </div>
      {children}
    </div>
  );
}
