import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import styles from "../../Profile.module.css";

import { profileSchema, type ProfileFormData } from "./schema";

import { Form } from "@/shared/ui/form";
import { RHFAvatarUploader } from "@/shared/ui/AvatarUploader";
import { RHFInput } from "@/shared/ui/input";
import { Button } from "@/shared/ui/Button";

export function ProfileInfo() {
  const methods = useForm<ProfileFormData>({
    mode: "onSubmit",
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      surname: "",
      login: "",
      email: "",
      avatar: null,
      role: "Адмін",
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    console.log(data);
  });
  return (
    <>
      <h2 className={styles.title}>Основна інформація</h2>

      <Form methods={methods} onSubmit={onSubmit}>
        <RHFAvatarUploader
          name={"avatar"}
          onRemove={async () => {
            console.log("sd");
          }}
          className={styles.avatar}
        />
        <RHFInput
          name="role"
          placeholder="Роль"
          size="md"
          label="Роль"
          disabled
        />
        <RHFInput name="name" placeholder="Ім'я" size="md" label="Ім'я" />
        <RHFInput
          name="surname"
          placeholder="Прізвище"
          size="md"
          label="Прізвище"
        />
        <RHFInput name="login" placeholder="Логін" size="md" label="Логін" />
        <RHFInput name="email" placeholder="Email" size="md" label="Email" />
        <div className={styles.actions}>
          <Button loading={isSubmitting} variant="primary" size="md">
            Зберегти
          </Button>
        </div>
      </Form>
    </>
  );
}
