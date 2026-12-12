import z from "zod";
import { petugas_role } from "../../prisma/generated/enums";

export const RegisterSchema = z.object({
  username: z.string().min(4),
  password: z.string().min(8),
  nama_lengkap: z.string().min(4),
  role: z.enum(petugas_role),
});

export type RegisterRequest = z.infer<typeof RegisterSchema>;
