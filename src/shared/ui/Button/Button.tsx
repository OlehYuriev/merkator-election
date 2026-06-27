import type { ButtonHTMLAttributes } from "react";

import { Spinner } from "../Spinner";

import styles from "./Button.module.css";

import sizesStyle from "@/app/styles/sizes.module.css";
import type { Size } from "@/shared/types/ui";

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
  size?: Size;
};

export function Button({
  variant = "default",
  className = "",
  loading = false,
  disabled,
  children,
  size = "sm",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`${styles.button} ${styles[variant]} ${className} ${sizesStyle[size]}`}
    >
      {loading && <Spinner />}
      <span className={loading ? styles.hidden : ""}>{children}</span>
    </button>
  );
}
