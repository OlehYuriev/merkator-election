import { Controller, useFormContext } from "react-hook-form";

import { ErrorMessage } from "../ErrorMessage";

import { Input } from "./input";

type Props = {
  name: string;
} & Omit<React.ComponentProps<typeof Input>, "name">;

export function RHFInput({ name, ...props }: Props) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div>
          <Input error={error?.message} {...field} {...props} />

          <ErrorMessage message={error?.message} />
        </div>
      )}
    />
  );
}
