import z from "zod";

import { schemaHelper } from "@/shared/utils/validation/schemaHelper";

export const loginSchema = z.object({
  password: schemaHelper.password(),
  /*   email: z.email({ message: "Електронна адреса має бути дійсною!" }).trim(), */
  login: z.string().trim().min(1, { message: "Логін є обов'язковим!" }),
});
export type LoginFormData = z.infer<typeof loginSchema>;
