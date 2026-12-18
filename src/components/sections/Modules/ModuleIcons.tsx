import type { ReactNode } from "react";
import styles from "./Modules.module.css";

const REGION =
  "M32.8 17.7 L36.9 20.5 L41.0 19.8 L43.1 24.7 L41.2 25.2 L39.0 31.5 L36.3 33.6 L37.3 36.2 L34.4 37.5 L31.2 33.6 L33.0 32.0 L32.3 31.0 L29.9 31.7 L28.3 29.9 L25.1 29.6 L23.5 26.8 L20.9 28.3 L22.4 22.3 L24.8 22.1 L25.2 20.7 L26.7 21.7 L29.6 17.5 L31.7 19.1Z";

function IconFrame({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width="64"
      height="64"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={styles.icon}
    >
      {children}
    </svg>
  );
}

export function TechIcon() {
  return (
    <IconFrame>
      <rect x="10" y="13" width="44" height="30" rx="4" strokeWidth="2.2" />
      <path
        d="M5 47h54a1.5 1.5 0 0 1 1.5 1.5v0a3.5 3.5 0 0 1-3.5 3.5H7a3.5 3.5 0 0 1-3.5-3.5v0A1.5 1.5 0 0 1 5 47zM27 47l1.5 2h7l1.5-2"
        strokeWidth="2.2"
      />
      <path
        d={REGION}
        strokeWidth="1.6"
        vectorEffect="non-scaling-stroke"
        transform="translate(32 28) scale(1.2) translate(-32 -27.5)"
      />
    </IconFrame>
  );
}

export function SocialIcon() {
  return (
    <IconFrame>
      <path
        d="M35 35c-7.5-4.8-13-9.4-13-15.2a6.5 6.5 0 0 1 13-2.4a6.5 6.5 0 0 1 13 2.4c0 5.8-5.5 10.4-13 15.2z"
        strokeWidth="2.2"
      />
      <path
        d={REGION}
        strokeWidth="1.3"
        vectorEffect="non-scaling-stroke"
        transform="translate(35 23.5) scale(0.62) translate(-32 -27.5)"
      />
      <path d="M6 40v16" strokeWidth="2.2" />
      <path d="M6 43h6l8-2.5h10a3 3 0 0 1 0 6h-8" strokeWidth="2.2" />
      <path d="M6 54h22l16-8a3 3 0 0 0-3.5-5l-11 5" strokeWidth="2.2" />
    </IconFrame>
  );
}

export function CommunicationIcon() {
  return (
    <IconFrame>
      <path
        d="M16 10h32a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H26l-8 7v-7h-2a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z"
        strokeWidth="2.2"
      />
      <path d="M13 40l10-11l4 3l6-9l18 17" strokeWidth="2" />
      <path d="M33 23v-2.5" strokeWidth="1.6" />
      <ellipse cx="33" cy="19.6" rx="4.6" ry="1.4" strokeWidth="1.6" />
      <ellipse cx="33" cy="16.8" rx="3.4" ry="1.1" strokeWidth="1.6" />
      <ellipse cx="33" cy="14.4" rx="2.2" ry=".8" strokeWidth="1.6" />
    </IconFrame>
  );
}

const NETWORK =
  "M52.4 22.5Q38.1 23.3 25.0 17.6M25.0 17.6Q26.8 12.9 26.2 8.0M52.4 22.5Q37.6 18.4 26.2 8.0M25.0 17.6Q16.5 23.5 11.6 32.7M11.6 32.7Q21.0 33.9 28.8 39.3M52.4 22.5Q38.6 28.1 28.8 39.3M52.4 22.5Q50.4 40.7 40.4 56.0M28.8 39.3Q32.6 49.0 40.4 56.0";

const NETWORK_NODES = [
  [25.0, 17.6],
  [26.2, 8.0],
  [11.6, 32.7],
  [28.8, 39.3],
  [40.4, 56.0],
] as const;

export function CoordinationIcon() {
  return (
    <IconFrame>
      <path d={NETWORK} strokeWidth="4.5" className={styles.iconBed} />
      <path d={NETWORK} strokeWidth="1.8" />
      {NETWORK_NODES.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.5" strokeWidth="1.5" className={styles.iconNode} />
      ))}
      <circle cx="52.4" cy="22.5" r="3.6" strokeWidth="1.4" className={styles.iconHub} />
    </IconFrame>
  );
}
