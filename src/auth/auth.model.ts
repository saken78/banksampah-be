import z from "zod";
import type {
  petugas_role,
  petugas_status,
} from "../../prisma/generated/enums";

export const RegisterSchema = z.object({
  username: z.string().min(4).max(50),
  password: z.string().min(8),
  nama_lengkap: z.string().min(4).max(255),
  role: z.enum(["admin", "petugas_bsu", "petugas_bsi"]),
  isSuperUser: z.boolean().optional(),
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
  role?: petugas_role;
  nama_lengkap?: string;
  isSuperUser?: boolean | null | undefined;
  exp?: number;
  iat?: number;
};

export type AuthResponse = {
  id: string;
  username: string;
  nama_lengkap: string;
  role: petugas_role;
  status: petugas_status;
  id_bank_sampah: string | null;
};

export type UserForToken = {
  id: string;
  username: string;
  nama_lengkap: string;
  role: petugas_role;
  isSuperUser?: boolean | null;
};
