import { forwardRef, useState } from "react";
import type { InputHTMLAttributes } from "react";

import { Field } from "../Field";

import styles from "./Input.module.css";

import { EyeICon, EyeOff } from "@/components/icons/eye";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string | null;
  leftIcon?: React.ReactNode;
};

export const Input = forwardRef<HTMLInputElement, Props>(
  (
    { label, error, leftIcon, type = "text", className = "", ...props },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";
    const inputType = isPassword ? (showPassword ? "text" : "password") : type;

    return (
      <Field label={label}>
        <div className={styles.wrapper}>
          {leftIcon && <div className={styles.leftIcon}>{leftIcon}</div>}

          <input
            ref={ref}
            type={inputType}
            className={[
              styles.input,
              error ? styles.error : "",
              leftIcon ? styles.withIcon : "",
              className,
            ].join(" ")}
            {...props}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className={styles.eyeButton}
            >
              {showPassword ? (
                <EyeOff className={styles.eyeIcon} />
              ) : (
                <EyeICon className={styles.eyeIcon} />
              )}
            </button>
          )}
        </div>
      </Field>
    );
  },
);

Input.displayName = "Input";
