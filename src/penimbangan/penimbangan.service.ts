import { HTTPException } from "hono/http-exception";
import { prisma } from "../db";
import { HttpStatus } from "../lib/http-status";
import {
  CatatPenimbanganSchema,
  groupDetailsByPenimbangan,
  type CatatPenimbanganRequest,
  type PenimbanganRiwayatQuery,
} from "./penimbangan.model";
import type { Context } from "hono";
import type { JWT_PAYLOAD } from "../auth/auth.model";
import {
  QueryDetailTimbangan,
  QueryListPenimbangan,
} from "./penimbangan.query";

export const PenimbanganService = {
  async catat(request: CatatPenimbanganRequest, c: Context) {
    const parsed = CatatPenimbanganSchema.parse(request);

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
        id_jenis_sampah: true,
        harga_nasabah: true,
      },
    });

    if (jenis_sampah.length !== uniqueJenisId.length) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: `Beberapa jenis sampah dengan tidak ditemukan`,
      });
    }

    // match jenis_sampah db and parsed
    const details = parsed.items.map((item) => {
      const jenis = jenis_sampah.find(
        (j) => j.id_jenis_sampah === item.id_jenis_sampah,
      )!;

      const berat_kg = Number(item.kg);
      const harga_nasabah = Number(jenis?.harga_nasabah);
      const subtotal = berat_kg * harga_nasabah;

      return {
        id_jenis_sampah: jenis.id_jenis_sampah,
        berat_kg: berat_kg,
        harga_nasabah: harga_nasabah,
        subtotal: subtotal,
      };
    });

    const total = details.reduce(
      (acc: number, item): number => acc + item.subtotal,
      0,
    );

    const result = await prisma.$transaction(async (tx) => {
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

      await tx.warga.update({
        where: {
          id: parsed.id_warga,
        },
        data: {
          saldo: {
            increment: total,
          },
        },
      });

      return {
        penimbangan,
        detail,
        transaksi,
      };
    });
    return result;
  },
  async riwayat(query: PenimbanganRiwayatQuery, c: Context) {
    const user: JWT_PAYLOAD | undefined = c.get("user");
    let idBankSampah = query.id_bank_sampah;
    if (user?.role === "petugas_bsu") {
      if (!user.sub) {
        throw new HTTPException(HttpStatus.UNAUTHORIZED, {
          message: "Id petugas undefined",
        });
      }
      const petugas = await prisma.petugas.findUnique({
        where: {
          id: user.sub,
        },
      });
      if (!petugas?.id_bank_sampah) {
        throw new HTTPException(HttpStatus.FORBIDDEN, {
          message: "Akun petugas belum terhubung ke BSU",
        });
      }
      if (idBankSampah !== petugas.id_bank_sampah) {
        throw new HTTPException(HttpStatus.FORBIDDEN, {
          message: "Tidak boleh mengakses riwayat BSU lain",
        });
      }
    }

    const offset = (query.page - 1) * query.limit;
    const list = await QueryListPenimbangan(query.limit, offset, idBankSampah, {
      search: query.search?.trim(),
      idWarga: query.id_warga,
      statusSetor: query.status_setor,
      dari: query.dari,
      sampai: query.sampai,
    });
    const detailRows = await QueryDetailTimbangan(
      list.data.map((row) => row.id),
    );
    const detailsByPenimbangan = groupDetailsByPenimbangan(detailRows);

    return {
      data: list.data.map((row) => {
        const details = detailsByPenimbangan.get(row.id) ?? [];
        return {
          id: row.id,
          tanggal: row.tanggal,
          total_berat: details.reduce((sum, item) => sum + item.berat_kg, 0),
          total_harga: Number(row.total_harga),
          transaksi_id: row.transaksi_id,
          id_penjualan_ke_induk: row.id_penjualan_ke_induk,
          warga: {
            id: row.id_warga,
            nama_lengkap: row.nama_warga,
            kontak: row.kontak_warga,
          },
          bank_sampah: {
            id: row.id_bank_sampah,
            nama: row.nama_bank_sampah,
          },
          petugas: {
            id: row.id_petugas,
            nama_lengkap: row.nama_petugas,
          },
          details,
        };
      }),
      meta: {
        page: query.page,
        limit: query.limit,
        total: list.total,
        total_page: Math.ceil(list.total / query.limit),
      },
    };
  },
};
