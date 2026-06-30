import { Controller, useFormContext } from "react-hook-form";

import { CheckboxField } from "./CheckboxField";

type Option = {
  value: string;
  label: string;
};

type Props = {
  name: string;
  options: Option[];
};

export function RHFCheckboxGroup({ name, options }: Props) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const value: string[] = field.value || [];

        const toggle = (v: string) => {
          const exists = value.includes(v);

          field.onChange(exists ? value.filter((i) => i !== v) : [...value, v]);
        };

        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {options.map((opt) => (
              <CheckboxField
                key={opt.value}
                label={opt.label}
                checked={value.includes(opt.value)}
                onChange={() => toggle(opt.value)}
              />
            ))}
          </div>
        );
      }}
    />
  );
}
