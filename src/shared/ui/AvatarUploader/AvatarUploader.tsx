import { useEffect, useId, useMemo, useRef } from "react";

import { Button } from "../Button";
import { ErrorMessage } from "../ErrorMessage";

import styles from "./AvatarUploader.module.css";

type Props = {
  value: string | File | null;
  error: string | undefined;
  onChange: (file: File | null) => void;
  onRemove: (() => undefined) | undefined;
  className?: string;
};

export function AvatarUploader({
  value,
  error,
  onChange,
  onRemove,
  className,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  const preview = useMemo(() => {
    if (!value) return null;
    if (typeof value === "string") return value;
    if (value instanceof File) return URL.createObjectURL(value);
    return null;
  }, [value]);

  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    onChange(file);
  };

  const handleRemove = () => {
    onChange(null);
    onRemove?.();
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <label htmlFor={inputId} className={styles.avatar}>
        {preview ? (
          <img src={preview} className={styles.image} />
        ) : (
          <div className={styles.placeholder}>Завантажити фото</div>
        )}

        <div className={styles.overlay}>
          <span>Змінити фото</span>
        </div>
      </label>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept="image/*"
        className={styles.input}
        onChange={handleChange}
      />
      <ErrorMessage message={error} />

      {onRemove && (
        <Button type="button" variant="primary" onClick={handleRemove}>
          Видалити фото
        </Button>
      )}
    </div>
  );
}
