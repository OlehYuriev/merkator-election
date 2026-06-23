import type { ButtonHTMLAttributes } from "react";

import { Spinner } from "../Spinner";

import styles from "./Button.module.css";

type ButtonVariant =
  | "default"
  | "primary"
  | "icon"
  | "dark"
  | "confirm"
  | "cancel"
  | "text";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  loading?: boolean;
};

export function Button({
  variant = "default",
  className = "",
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`${styles.button} ${styles[variant]} ${className}`}
    >
      {loading && <Spinner />}
      <span className={loading ? styles.hidden : ""}>{children}</span>
    </button>
  );
}
