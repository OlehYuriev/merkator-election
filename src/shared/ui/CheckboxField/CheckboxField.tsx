type Props = {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
};

export function CheckboxField({ label, checked, onChange }: Props) {
  return (
    <label
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        cursor: "pointer",
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      {label}
    </label>
  );
}
