import { getSignedCookie } from "hono/cookie";
import { createMiddleware } from "hono/factory";
import { HTTPException } from "hono/http-exception";
import { verify } from "hono/jwt";
import { HttpStatus } from "../lib/http-status";
import { SECRET } from "../lib/secret";
import type { JWT_PAYLOAD } from "./auth.model";

export const AuthGuard = createMiddleware(async (c, next) => {
  const token = await getSignedCookie(c, SECRET, "access_token");

  if (!token) {
    throw new HTTPException(HttpStatus.UNAUTHORIZED, {
      message: "Belum login",
    });
  }

  let payload: JWT_PAYLOAD;
  try {
    payload = await verify(token, SECRET, "HS256");
  } catch {
    throw new HTTPException(HttpStatus.UNAUTHORIZED, {
      message: "Sesi tidak valid atau sudah kedaluwarsa",
    });
  }

  c.set("user", {
    sub: payload.sub,
    username: payload.username,
    role: payload.role,
    isSuperUser: payload.isSuperUser,
    nama_lengkap: payload.nama_lengkap,
  });
  await next();
});

export const RequireSuperUser = createMiddleware(async (c, next) => {
  const token = await getSignedCookie(c, SECRET, "access_token");
  if (!token) {
    throw new HTTPException(HttpStatus.UNAUTHORIZED, {
      message: "Belum login",
    });
  }
  let payload: JWT_PAYLOAD;
  try {
    payload = await verify(token, SECRET, "HS256");
  } catch {
    throw new HTTPException(HttpStatus.UNAUTHORIZED, {
      message: "Sesi tidak valid atau sudah kedaluwarsa",
    });
  }
  if (payload.role !== "admin" && payload.isSuperUser !== true) {
    throw new HTTPException(HttpStatus.FORBIDDEN, {
      message: "hanya admin dan superuser yang bisa akses",
    });
  }
  await next();
});

// export function RequireRole(...roles: petugas_role[]) {
//   return createMiddleware(async (c, next) => {
//     const user = c.get("user");
//     if (!user.role || !roles.includes(user.role)) {
//       throw new HTTPException(HttpStatus.FORBIDDEN, {
//         message: "Akses ditolak",
//       });
//     }
//     await next();
//   });
// }

// export function currentPetugasId(c: Context): string {
//   const user = c.get("user");
//   if (!user.sub) {
//     throw new HTTPException(HttpStatus.UNAUTHORIZED, {
//       message: "Sesi tidak valid",
//     });
//   }
//   return user.sub;
// }

// export function resolveUnitId(c: Context, requested?: string | null): string {
//   const user = c.get("user");
//
//   if (user.role === "petugas_bsu") {
//     if (!user.id_bank_sampah) {
//       throw new HTTPException(HttpStatus.FORBIDDEN, {
//         message: "Akun petugas belum terhubung ke unit",
//       });
//     }
//     if (requested && requested !== user.id_bank_sampah) {
//       throw new HTTPException(HttpStatus.FORBIDDEN, {
//         message: "Tidak boleh mengakses unit lain",
//       });
//     }
//     return user.id_bank_sampah;
//   }
//
//   if (requested) return requested;
//
//   throw new HTTPException(HttpStatus.BAD_REQUEST, {
//     message: "id_bank_sampah wajib diisi",
//   });
// }
