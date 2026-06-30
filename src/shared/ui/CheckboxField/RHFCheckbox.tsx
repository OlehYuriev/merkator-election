import { Controller, useFormContext } from "react-hook-form";

import { CheckboxField } from "./CheckboxField";

type Props = {
  name: string;
  label: string;
};

export function RHFCheckbox({ name, label }: Props) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <CheckboxField
          label={label}
          checked={!!field.value}
          onChange={field.onChange}
        />
      )}
    />
  );
}
