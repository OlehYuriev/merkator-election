import z from "zod";

export const userSchema = z.object({
  login: z.string().min(1, "Логін обов'язковий!"),
  email: z.email("Email обов'язковий!"),
  role: z.string().min(1, "Роль обов'язкова!"),
  layers: z.array(z.string()),
  additionalPermissions: z.array(z.string()),
});

export type UserFormData = z.infer<typeof userSchema>;
