import { HTTPException } from "hono/http-exception";
import { prisma } from "../db";
import { HttpStatus } from "../lib/http-status";
import {
  CatatPenimbanganSchema,
  type CatatPenimbanganRequest,
} from "./penimbangan.model";

export const PenimbanganService = {
  async catat(request: CatatPenimbanganRequest) {
    const parsed = CatatPenimbanganSchema.parse(request);
    // find jenis_sampah from db
    const jenis_sampah = await prisma.jenis_sampah.findMany({
      where: {
        id: {
          in: parsed.items.map((item) => item.id_jenis_sampah),
        },
      },
      select: {
        id: true,
        nama_sampah: true,
        harga_nasabah: true,
        satuan: true,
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
      const transaksi = await tx.transaksi.create({
        data: {
          id_warga: parsed.id_warga,
          id_bank_sampah: parsed.id_bank_sampah,
          id_petugas: parsed.id_petugas,
          jenis_transaksi: "setor_sampah",
          nilai: total,
        },
      });

      const penimbangan = await tx.penimbangan.create({
        data: {
          id_warga: parsed.id_warga,
          id_bank_sampah: parsed.id_bank_sampah,
          id_petugas: parsed.id_petugas,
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

      return {
        penimbangan,
        detail,
        transaksi,
      };
    });
    return transaksi;
  },
};
