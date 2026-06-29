import z from "zod";

import { schemaHelper } from "@/shared/utils/validation/schemaHelper";

export const profilePasswordSchema = z
  .object({
    currentPassword: schemaHelper.password(),
    newPassword: schemaHelper.password(),
    confirmPassword: schemaHelper.password(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Пароли не співпадають",
    path: ["confirmPassword"],
  });

export type ProfilePasswordForm = z.infer<typeof profilePasswordSchema>;
