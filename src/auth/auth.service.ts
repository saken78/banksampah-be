import { HTTPException } from "hono/http-exception";
import { prisma } from "../db";
import {
  LoginSchema,
  RegisterSchema,
  type LoginRequest,
  type RegisterRequest,
} from "./auth.model";
import { HttpStatus } from "../lib/http-status";
import { renewTokens } from "./auth.helper";
import type { Context } from "hono";

export const AuthService = {
  async register(request: RegisterRequest) {
    const exist = await prisma.petugas.findUnique({
      where: {
        username: request.username,
      },
    });

    if (exist) {
      throw new HTTPException(HttpStatus.FOUND, {
        message: "Username ini sudah ada",
      });
    }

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
  async login(c: Context, request: LoginRequest) {
    const parsed = LoginSchema.parse(request);
    const user = await prisma.petugas.findUnique({
      where: {
        username: parsed.username,
      },
      select: {
        id: true,
        username: true,
        password: true,
        role: true,
        nama_lengkap: true,
      },
    });

    if (!user) {
      throw new HTTPException(HttpStatus.UNAUTHORIZED, {
        message: "Password atau email salah",
      });
    }

    const match = Bun.password.verify(request.password, user.password);

    if (!match) {
      throw new HTTPException(HttpStatus.UNAUTHORIZED, {
        message: "Password atau email salah",
      });
    }

    await renewTokens(c, user);

    return {
      id: user.id,
      username: user.username,
      nama_lengkap: user.nama_lengkap,
      role: user.role,
    };
  },
};
