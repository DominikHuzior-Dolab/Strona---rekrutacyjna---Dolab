import type { ComponentPropsWithoutRef } from "react";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "sm" | "md" | "lg" | "menu" | "submit" | "card";

export function buttonClassName(
  variant: ButtonVariant,
  size: ButtonSize,
  extra?: string,
): string {
  return [styles.base, styles[variant], styles[size], extra].filter(Boolean).join(" ");
}

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return <a className={buttonClassName(variant, size, className)} {...props} />;
}
