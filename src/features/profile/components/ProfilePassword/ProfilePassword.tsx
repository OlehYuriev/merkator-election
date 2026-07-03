import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import styles from "../../Profile.module.css";

import { profilePasswordSchema, type ProfilePasswordForm } from "./schema";

import { Form } from "@/shared/ui/form";
import { RHFInput } from "@/shared/ui/input";
import { Button } from "@/shared/ui/Button";

export function ProfilePassword() {
  const methods = useForm<ProfilePasswordForm>({
    mode: "onSubmit",
    resolver: zodResolver(profilePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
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
      <h2 className={styles.title}>Змінити пароль</h2>
      <Form methods={methods} onSubmit={onSubmit}>
        <RHFInput
          name="currentPassword"
          type="password"
          placeholder="Поточний пароль"
          size="md"
          label="Поточний пароль"
        />
        <RHFInput
          name="newPassword"
          type="password"
          placeholder="Новий пароль"
          size="md"
          label="Новий пароль"
        />
        <RHFInput
          name="confirmPassword"
          type="password"
          placeholder="Повторіть пароль"
          label="Повторіть пароль"
          size="md"
        />
        <div className={styles.actions}>
          <Button loading={isSubmitting} variant="primary" size="md">
            Змінити пароль
          </Button>
        </div>
      </Form>
    </>
  );
}
