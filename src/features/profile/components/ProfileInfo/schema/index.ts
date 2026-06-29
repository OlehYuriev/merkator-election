import z from "zod";

export const profileSchema = z.object({
  name: z.string().trim(),
  surname: z.string().trim(),
  login: z.string().min(3, "Логін мінімум 3 символи"),
  email: z.email({ message: "Електронна адреса має бути дійсною!" }).trim(),
  avatar: z.union([z.instanceof(File), z.string(), z.null()]),
  role: z.string().min(3, "Роль мінімум 3 символи").trim(),
});

export type ProfileFormData = z.infer<typeof profileSchema>;
