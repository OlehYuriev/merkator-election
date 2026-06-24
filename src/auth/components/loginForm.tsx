import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

import { loginSchema, type LoginFormData } from "../schemas";
import { useAuth } from "../hooks/useAuth";

import styles from "./auth.module.css";

import { Form } from "@/components/ui/form";
import { RHFInput } from "@/components/ui/input";
import { Button } from "@/components/ui/Button";
import { notify } from "@/utils";

export function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const methods = useForm<LoginFormData>({
    mode: "onSubmit",
    resolver: zodResolver(loginSchema),
    defaultValues: {
      login: "",
      password: "",
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    notify.success("Вхід успішний!");
    login();
    navigate("/");
    console.log(data);
  });

  return (
    <section>
      <h1 className={styles.title}>Увійти у систему</h1>
      <Form methods={methods} onSubmit={onSubmit}>
        <div className={styles.form}>
          <RHFInput name="login" placeholder="Логін" label="Логін" size="md" />
          <RHFInput
            type="password"
            name="password"
            placeholder="Пароль"
            label="Пароль"
            size="md"
          />

          <div className={styles.actions}>
            <Button
              type="submit"
              variant="primary"
              loading={isSubmitting}
              size="md"
            >
              Увійти
            </Button>
          </div>
        </div>
      </Form>
    </section>
  );
}
