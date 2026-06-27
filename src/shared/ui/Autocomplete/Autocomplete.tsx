import { Input } from "../input";

import styles from "./Autocomplete.module.css";

import sizesStyle from "@/app/styles/sizes.module.css";
import type { InputVariant, Size } from "@/shared/types/ui";

type AutocompleteProps<T> = {
  hasQuery: boolean;
  onClose: () => void;
  onChange: (event: string) => void;
  value: string;
  onFocus: () => void;
  isOpenDropdown: boolean;
  isLoading: boolean;
  error: boolean;
  results: T[];
  onSelect: (result: T) => void;
  renderItem: (item: T, index: number) => React.ReactNode;
  placeholder?: string;
  getKey?: (item: T, index: number) => string | number;
  variant?: InputVariant;
  size?: Size;
};

export function Autocomplete<T>({
  hasQuery,
  onClose,
  onChange,
  value,
  onFocus,
  isOpenDropdown,
  isLoading,
  error,
  results,
  onSelect,
  renderItem,
  getKey,
  placeholder,
  variant = "default",
  size = "sm",
}: AutocompleteProps<T>) {
  const noResults =
    !isLoading && !error && results.length === 0 && value.trim().length > 1;
  return (
    <>
      <div className={styles.wrapper}>
        <Input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onFocus={onFocus}
          placeholder={placeholder}
          aria-label={placeholder}
          variant={variant}
          size={size}
        />
        {hasQuery && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Очистити пошук"
            title="Очистити пошук"
            className={styles.clear}
          >
            ×
          </button>
        )}
      </div>
      {isOpenDropdown && (
        <div className={`${styles.dropdown} ${sizesStyle[size]}`}>
          {isLoading && <div className={styles.loading}>Шукаю...</div>}

          {!isLoading && error && (
            <div className={styles.error}>Не вдалося виконати пошук</div>
          )}

          {!isLoading && !error && results.length > 0 && (
            <div className={styles.list}>
              {results.map((item, index) => (
                <button
                  key={getKey?.(item, index) ?? index}
                  onClick={() => onSelect(item)}
                  className={styles.itemButton}
                >
                  {renderItem(item, index)}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      {noResults && (
        <div className={`${styles.dropdown} ${sizesStyle[size]}`}>
          <div className={styles.loading}>Нічого не знайдено</div>
        </div>
      )}
    </>
  );
}
