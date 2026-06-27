import { forwardRef, useState } from "react";
import type { InputHTMLAttributes } from "react";

import { Field } from "../Field";

import styles from "./Input.module.css";

import sizesStyle from "@/app/styles/sizes.module.css";
import { EyeICon, EyeOff } from "@/shared/icons/eye";
import type { InputVariant, Size } from "@/shared/types/ui";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label?: string;
  error?: string | undefined;
  leftIcon?: React.ReactNode;
  variant?: InputVariant;
  size?: Size;
};

export const Input = forwardRef<HTMLInputElement, Props>(
  (
    {
      label,
      error,
      leftIcon,
      type = "text",
      variant = "default",
      size = "sm",
      className = "",
      ...props
    },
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
              styles[variant],
              sizesStyle[size],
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
