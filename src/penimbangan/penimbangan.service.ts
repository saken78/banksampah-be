import { HTTPException } from "hono/http-exception";
import { prisma } from "../db";
import { HttpStatus } from "../lib/http-status";
import {
  CatatPenimbanganSchema,
  type CatatPenimbanganRequest,
} from "./penimbangan.model";
import type { Context } from "hono";
import type { JWT_PAYLOAD } from "../auth/auth.model";

export const PenimbanganService = {
  async catat(request: CatatPenimbanganRequest, c: Context) {
    const parsed = CatatPenimbanganSchema.parse(request);

    // check warga & bank_sampah
    const [warga, bankSampah] = await Promise.all([
      prisma.warga.findUnique({
        where: {
          id: parsed.id_warga,
        },
      }),
      prisma.bank_sampah.findUnique({
        where: {
          id: parsed.id_bank_sampah,
        },
      }),
    ]);
    if (!warga) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Warga tidak ditemukan",
      });
    }
    if (!bankSampah) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Bank sampah tidak ditemukan",
      });
    }

    const jenisIds = parsed.items.map((item) => {
      return item.id_jenis_sampah;
    });

    const uniqueJenisId = Array.from(new Set(jenisIds));

    // find jenis_sampah from db
    const jenis_sampah = await prisma.harga_sampah_bsu.findMany({
      where: {
        id_jenis_sampah: {
          in: uniqueJenisId,
        },
        id_bank_sampah: parsed.id_bank_sampah,
      },
      select: {
        id: true,
        harga_nasabah: true,
      },
    });

    if (jenis_sampah.length !== parsed.items.length) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: `Beberapa jenis sampah dengan tidak ditemukan`,
      });
    }

    // match jenis_sampah db and parsed
    const details = parsed.items.map((item) => {
      const jenis = jenis_sampah.find((j) => j.id === item.id_jenis_sampah)!;

      const berat_kg = Number(item.kg);
      const harga_nasabah = Number(jenis?.harga_nasabah);
      const subtotal = berat_kg * harga_nasabah;

      return {
        id_jenis_sampah: jenis?.id,
        berat_kg: berat_kg,
        harga_nasabah: harga_nasabah,
        subtotal: subtotal,
      };
    });

    const total = details.reduce(
      (acc: number, item): number => acc + item.subtotal,
      0,
    );

    const transaksi = await prisma.$transaction(async (tx) => {
      const petugas: JWT_PAYLOAD | undefined = c.get("user");
      if (!petugas?.sub) {
        throw new HTTPException(HttpStatus.UNAUTHORIZED, {
          message: "Id Petugas undefined",
        });
      }
      const transaksi = await tx.transaksi.create({
        data: {
          id_warga: parsed.id_warga,
          id_bank_sampah: parsed.id_bank_sampah,
          id_petugas: petugas.sub,
          jenis_transaksi: "setor_sampah",
          nilai: total,
        },
      });

      const penimbangan = await tx.penimbangan.create({
        data: {
          id_warga: parsed.id_warga,
          id_bank_sampah: parsed.id_bank_sampah,
          id_petugas: petugas.sub,
          total_harga: total,
          transaksiId: transaksi.id,
        },
      });

      const detail = await tx.detail_timbangan.createMany({
        data: details.map((item) => ({
          id_penimbangan: penimbangan.id,
          id_jenis_sampah: item.id_jenis_sampah,
          berat_kg: item.berat_kg,
          harga: item.harga_nasabah,
          subtotal: item.subtotal,
        })),
      });

      const bank_sampah = await tx.bank_sampah.update({
        where: {
          id: parsed.id_bank_sampah,
        },
        data: {
          saldo_kas: {
            increment: total,
          },
        },
      });

      return {
        penimbangan,
        detail,
        transaksi,
        bank_sampah,
      };
    });
    return transaksi;
  },
};
