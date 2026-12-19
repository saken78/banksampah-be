import { AuthService } from "../auth/auth.service";
import { prisma } from "../db";
import { winstonlogger } from "../lib/winston-logger";

export async function Bootstrap(): Promise<void> {
  const su = await prisma.petugas.findFirst({
    where: {
      isSuperUser: true,
    },
  });
  if (su === null) {
    await AuthService.register({
      nama_lengkap: Bun.env.AD_NAME,
      username: Bun.env.AD_EMAIL,
      password: Bun.env.AD_PASSWORD,
      role: "admin",
      isSuperUser: true,
    });

    winstonlogger.info("Superuser berhasil dibuat");
  }
}
