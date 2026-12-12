import { prisma } from "../db";
import { RegisterSchema, type RegisterRequest } from "./auth.model";

export const AuthService = {
  async register(request: RegisterRequest) {
    const parsed = RegisterSchema.parse(request);
    const password_hashed = await Bun.password.hash(parsed.password, {
      algorithm: "argon2id",
      memoryCost: 65536,
      timeCost: 3,
    });

    const data = await prisma.petugas.create({
      data: {
        username: request.username,
        password: password_hashed,
        nama_lengkap: request.nama_lengkap,
        role: request.role,
      },
      select: {
        id: true,
        username: true,
        nama_lengkap: true,
        role: true,
        status: true,
        id_bsu: true,
      },
    });

    return data;
  },
};
