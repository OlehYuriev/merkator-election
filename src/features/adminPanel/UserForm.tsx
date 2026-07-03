import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect } from "react";

import type { User } from "./types/user";
import { userSchema, type UserFormData } from "./schema";

import { RHFInput } from "@/shared/ui/input";
import { Form } from "@/shared/ui/form";
import { Button } from "@/shared/ui/Button";
import { RHFSelectField } from "@/shared/ui/Select/RHFSelectField";
import { RHFCheckboxGroup } from "@/shared/ui/CheckboxField";
type Props = {
  user: User | null;
  onBack: () => void;
};
const roleOptions = [
  { value: "admin", label: "Адмін" },
  { value: "user", label: "Користувач" },
  { value: "user2", label: "Користувач2" },
];

const layerOptions = [
  { value: "roads", label: "Дороги" },
  { value: "buildings", label: "Дома" },
  { value: "lights", label: "Ліхтарі" },
  { value: "towers", label: "Вишки" },
];

const additionalPermissionsOptions = [
  { value: "read", label: "Читання" },
  { value: "edit", label: "Редагування" },
];

export function UserForm({ user, onBack }: Props) {
  const isEdit = !!user;

  const methods = useForm<UserFormData>({
    mode: "onSubmit",
    resolver: zodResolver(userSchema),
    defaultValues: {
      login: "",
      email: "",
      role: "admin",
      layers: [],
      additionalPermissions: [],
    },
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (user) {
      reset({
        login: user.login,
        email: user.email,
        role: user.role,
        layers: user.layers ?? [],
        additionalPermissions: user.additionalPermissions ?? [],
      });
    } else {
      reset({
        login: "",
        email: "",
        role: "admin",
        layers: [],
        additionalPermissions: [],
      });
    }
  }, [user, reset]);

  const submit = handleSubmit(async (data) => {
    console.log(data);
  });

  return (
    <>
      <h3 style={{ marginBottom: 16 }}>
        {isEdit ? "Редагування користувача" : "Створення користувача"}
      </h3>

      <Form methods={methods} onSubmit={submit}>
        <RHFSelectField name="role" options={roleOptions} label="Групи" />

        <RHFInput name="login" placeholder="Логін" size="md" label="Логін" />

        <RHFInput name="email" placeholder="Email" size="md" label="Email" />
        <h4
          style={{
            marginBottom: 8,
          }}
        >
          Шари
        </h4>
        <RHFCheckboxGroup name="layers" options={layerOptions} />
        <h4
          style={{
            marginBottom: 8,
            marginTop: 16,
          }}
        >
          Додаткові права
        </h4>
        <RHFCheckboxGroup
          name="additionalPermissions"
          options={additionalPermissionsOptions}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginTop: 16,
          }}
        >
          <Button
            loading={isSubmitting}
            variant="primary"
            size="md"
            style={{ width: "auto" }}
          >
            {isEdit ? "Оновити" : "Створити"}
          </Button>
          <Button
            type="button"
            size="md"
            onClick={onBack}
            style={{ width: "auto" }}
          >
            Відмінити
          </Button>
        </div>
      </Form>
    </>
  );
}
