import { Controller, useFormContext } from "react-hook-form";

import { ErrorMessage } from "../ErrorMessage";

import { SelectField } from "./SelectField";

import type { Size } from "@/shared/types/ui";

type Option = {
  value: string;
  label: string;
};

type Props = {
  name: string;
  options: Option[];
  label?: string;
  size?: Size;
};

export function RHFSelectField({ name, options, label, size = "sm" }: Props) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div>
          <SelectField {...field} label={label} size={size} options={options} />

          <ErrorMessage message={error?.message} />
        </div>
      )}
    />
  );
}
