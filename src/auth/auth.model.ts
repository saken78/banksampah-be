import z from "zod";
import { petugas_role, petugas_status } from "../../prisma/generated/enums";

export const RegisterSchema = z.object({
  username: z.string().min(4),
  password: z.string().min(8),
  nama_lengkap: z.string().min(4),
  role: z.enum(petugas_role),
});

export const LoginSchema = z.object({
  username: z.string().min(4),
  password: z.string().min(8),
});

export type RegisterRequest = z.infer<typeof RegisterSchema>;
export type LoginRequest = z.infer<typeof LoginSchema>;

export type JWT_PAYLOAD = {
  sub?: string;
  username?: string;
  role?: string;
  nama_lengkap?: string;
  exp?: number;
  iat?: number;
};

export type AuthResponse = {
  id: string;
  username: string;
  password: string;
  nama_lengkap: string;
  role: petugas_role;
  status: petugas_status;
  id_bsu: string;
};

export type UserForToken = {
  id: string;
  username: string;
  password: string;
  nama_lengkap: string;
  role: petugas_role;
};
