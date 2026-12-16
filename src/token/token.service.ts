import { getSignedCookie } from "hono/cookie";
import { SECRET } from "../lib/secret";
import type { Context } from "hono";
import { verify } from "hono/jwt";
import { HTTPException } from "hono/http-exception";
import { HttpStatus } from "../lib/http-status";
import type { JWT_PAYLOAD } from "../auth/auth.model";
import { prisma } from "../db";
import { renewTokens } from "../auth/auth.helper";
import type { RefreshResponse } from "./token.model";

export const TokenService = {
  async refresh(c: Context): Promise<RefreshResponse> {
    const rt = await getSignedCookie(c, SECRET, "refresh_token");

    if (!rt) {
      throw new HTTPException(HttpStatus.UNAUTHORIZED, {
        message: "refresh token tidak ada, silahkan login kembali",
      });
    }

    let payload: JWT_PAYLOAD;
    try {
      payload = await verify(rt, SECRET, "HS256");
    } catch {
      throw new HTTPException(HttpStatus.UNAUTHORIZED, {
        message: "refresh token tidak ada, silahkan login kembali",
      });
    }

    if (!payload.sub) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "username not found from user",
      });
    }

    const user = await prisma.petugas.findUnique({
      where: {
        id: payload.sub,
      },
      select: {
        id: true,
        role: true,
        username: true,
        nama_lengkap: true,
        expires_at: true,
        rt_hash: true,
      },
    });

    if (!user || !user.rt_hash) {
      throw new HTTPException(HttpStatus.UNAUTHORIZED, {
        message: "User tidak ada atau refresh token tidak ada",
      });
    }

    if (user.expires_at && new Date() > user.expires_at) {
      throw new HTTPException(HttpStatus.UNAUTHORIZED, {
        message: "refresh token sudah expired",
      });
    }

    let valid;
    try {
      valid = await Bun.password.verify(rt, user.rt_hash);
    } catch {
      throw new HTTPException(HttpStatus.UNAUTHORIZED, {
        message: "Invalid atau token expired",
      });
    }

    if (!valid) {
      throw new HTTPException(HttpStatus.UNAUTHORIZED, {
        message: "Refresh token tidak valid",
      });
    }

    await renewTokens(c, user);

    return {
      message: "Token generated successfully",
    };
  },
};
