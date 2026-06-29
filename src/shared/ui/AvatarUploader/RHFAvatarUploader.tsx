import { useFormContext, useWatch } from "react-hook-form";

import { AvatarUploader } from "./AvatarUploader";

type Props = {
  name: string;
  onRemove?: () => Promise<void> | void;
  className?: string | undefined;
};

export function RHFAvatarUploader({ name, onRemove, className = "" }: Props) {
  const {
    setValue,
    formState: { errors },
  } = useFormContext();

  const value = useWatch({ name });

  const error = errors[name]?.message as string | undefined;

  return (
    <AvatarUploader
      value={value}
      error={error}
      onChange={(file) =>
        setValue(name, file, {
          shouldValidate: true,
          shouldDirty: true,
        })
      }
      onRemove={onRemove ? () => void onRemove() : undefined}
      className={className}
    />
  );
}
