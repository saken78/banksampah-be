import { HTTPException } from "hono/http-exception";
import type {
  bank_sampahUpdateInput,
  jenis_sampahUpdateInput,
  pengepulUpdateInput,
  wargaUpdateInput,
} from "../../prisma/generated/models";
import { prisma } from "../db";
import { HttpStatus } from "../lib/http-status";
import { pageMeta, type PaginationQuery } from "../lib/pagination";
import {
  CreateBankSampahSchema,
  CreateJenisSampahSchema,
  CreatePengepulSchema,
  CreateWargaSchema,
  DeleteJenisSampahSchema,
  UpdateBankSampahSchema,
  UpdateJenisSampahSchema,
  UpdatePengepulSchema,
  UpdateWargaSchema,
  type CreateBankSampahRequest,
  type CreateJenisSampahRequest,
  type CreatePengepulRequest,
  type CreateWargaRequest,
  type DeleteBankSampahRequest,
  type DeleteJenisSampahRequest,
  type DeletePengepulRequest,
  type ParamIdRequest,
  type UpdateBankSampahRequest,
  type UpdateJenisSampahRequest,
  type UpdatePengepulRequest,
  type UpdateWargaRequest,
} from "./master.model";

export const MasterService = {
  async createSampah(request: CreateJenisSampahRequest) {
    const parsed = CreateJenisSampahSchema.parse(request);
    const jenis_sampah = await prisma.jenis_sampah.create({
      data: {
        nama_sampah: parsed.nama_sampah,
        deskripsi: parsed.deskripsi ?? null,
        satuan: parsed.satuan,
        harga_nasabah: parsed.harga_nasabah,
        harga_bsu: parsed.harga_bsu,
        harga_pengepul: parsed.harga_pengepul,
      },
    });
    return jenis_sampah;
  },
  async listJenisSampah(query: PaginationQuery) {
    const offset = (query.page - 1) * query.limit;
    const data = await prisma.jenis_sampah.findMany({
      take: query.limit,
      skip: offset,
    });
    const total = await prisma.jenis_sampah.count();
    return {
      data: data,
      meta: pageMeta(total, query),
    };
  },
  async getJenisSampah(param: ParamIdRequest) {
    const data = await prisma.jenis_sampah.findUnique({
      where: {
        id: param.id,
      },
    });

    if (!data) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Jenis sampah tidak ditemukan",
      });
    }
    return data;
  },
  async updateJenisSampah(id: string, request: UpdateJenisSampahRequest) {
    const parsed = UpdateJenisSampahSchema.parse(request);
    const payload: jenis_sampahUpdateInput = {};

    if (parsed.nama_sampah !== undefined)
      payload.nama_sampah = parsed.nama_sampah;

    if (parsed.deskripsi !== undefined) payload.deskripsi = parsed.deskripsi;

    if (parsed.satuan !== undefined) payload.satuan = parsed.satuan;

    if (parsed.harga_nasabah !== undefined)
      payload.harga_nasabah = parsed.harga_nasabah;
    if (parsed.harga_bsu !== undefined) payload.harga_bsu = parsed.harga_bsu;

    if (parsed.harga_pengepul !== undefined)
      payload.harga_pengepul = parsed.harga_pengepul;

    const data = await prisma.jenis_sampah.update({
      where: {
        id: id,
      },
      data: payload,
    });
    return data;
  },
  async deleteSampah(request: DeleteJenisSampahRequest) {
    const parsed = DeleteJenisSampahSchema.parse(request);
    const exist = await prisma.jenis_sampah.findUnique({
      where: {
        id: parsed.id,
      },
    });

    if (!exist) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Jenis Sampah ini sudah terhapus",
      });
    }

    await prisma.jenis_sampah.delete({
      where: {
        id: parsed.id,
      },
    });

    return {
      message: "Jenis sampah berhasil dihapus",
    };
  },
  async createBankSampah(request: CreateBankSampahRequest) {
    const parsed = CreateBankSampahSchema.parse(request);
    const data = await prisma.bank_sampah.create({
      data: {
        nama: parsed.nama,
        tipe: parsed.tipe,
        alamat: parsed.alamat ?? null,
        kontak: parsed.kontak ?? null,
      },
    });
    return data;
  },
  async listBankSampah(query: PaginationQuery) {
    const offset = (query.page - 1) * query.limit;
    const data = await prisma.bank_sampah.findMany({
      skip: offset,
      take: query.limit,
    });
    const total = await prisma.bank_sampah.count();
    return {
      data: data,
      meta: pageMeta(total, query),
    };
  },
  async getBankSampah(id: string) {
    const data = await prisma.bank_sampah.findUnique({
      where: {
        id: id,
      },
    });
    if (!data) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Bank sampah tidak ada",
      });
    }
    return data;
  },
  async updateBankSampah(id: string, request: UpdateBankSampahRequest) {
    const parsed = UpdateBankSampahSchema.parse(request);
    const payload: bank_sampahUpdateInput = {};

    if (parsed.nama !== undefined) payload.nama = parsed.nama;
    if (parsed.tipe !== undefined) payload.tipe = parsed.tipe;
    if (parsed.alamat !== undefined) payload.alamat = parsed.alamat;
    if (parsed.kontak !== undefined) payload.kontak = parsed.kontak;

    const data = await prisma.bank_sampah.update({
      where: {
        id: id,
      },
      data: payload,
    });
    return data;
  },
  async deleteBankSampah(request: DeleteBankSampahRequest) {
    const exist = await prisma.bank_sampah.findUnique({
      where: {
        id: request.id,
      },
    });
    if (!exist) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Bank sampah ini sudah terhapus",
      });
    }
    await prisma.bank_sampah.delete({
      where: {
        id: request.id,
      },
    });
    return {
      message: "Bank sampah berhasil dihapus",
    };
  },
  async createPengepul(request: CreatePengepulRequest) {
    const parsed = CreatePengepulSchema.parse(request);
    const data = await prisma.pengepul.create({
      data: {
        nama: parsed.nama,
        alamat: parsed.alamat ?? null,
        kontak: parsed.kontak ?? null,
      },
    });
    return data;
  },
  async listPengepul(query: PaginationQuery) {
    const offset = (query.page - 1) * query.limit;
    const data = await prisma.pengepul.findMany({
      skip: offset,
      take: query.limit,
    });
    const total = await prisma.pengepul.count();
    return {
      data: data,
      meta: pageMeta(total, query),
    };
  },
  async updatePengepul(id: string, request: UpdatePengepulRequest) {
    const parsed = UpdatePengepulSchema.parse(request);
    const payload: pengepulUpdateInput = {};

    if (parsed.nama !== undefined) payload.nama = parsed.nama;
    if (parsed.alamat !== undefined) payload.alamat = parsed.alamat;
    if (parsed.kontak !== undefined) payload.kontak = parsed.kontak;

    const data = await prisma.pengepul.update({
      where: {
        id: id,
      },
      data: payload,
    });

    return data;
  },
  async deletePengepul(request: DeletePengepulRequest) {
    const exist = await prisma.pengepul.findUnique({
      where: {
        id: request.id,
      },
    });
    if (!exist) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Pengepul ini sudah terhapus",
      });
    }
    await prisma.pengepul.delete({
      where: {
        id: request.id,
      },
    });
    return {
      message: "Pengepul berhasil dihapus",
    };
  },

  async createWarga(request: CreateWargaRequest) {
    const parsed = CreateWargaSchema.parse(request);
    const bank_sampah = await prisma.bank_sampah.findUnique({
      where: {
        id: parsed.id_bank_sampah,
      },
    });
    if (!bank_sampah) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Bank sampah tidak di temukan",
      });
    }
    const data = await prisma.warga.create({
      data: {
        nama_lengkap: parsed.nama_lengkap,
        alamat: parsed.alamat ?? null,
        kontak: parsed.kontak ?? null,
        id_bank_sampah: parsed.id_bank_sampah,
      },
    });
    return data;
  },
  async listWarga(query: PaginationQuery) {
    const offset = (query.page - 1) * query.limit;
    const data = await prisma.warga.findMany({
      skip: offset,
      take: query.limit,
      include: {
        bank_sampah: {
          select: {
            nama: true,
            alamat: true,
            kontak: true,
            tipe: true,
          },
        },
      },
    });
    const total = await prisma.warga.count();
    return {
      data: data,
      meta: pageMeta(total, query),
    };
  },
  async updateWarga(id: string, request: UpdateWargaRequest) {
    const parsed = UpdateWargaSchema.parse(request);
    const payload: wargaUpdateInput = {};

    let data;
    if (parsed.nama_lengkap !== undefined)
      payload.nama_lengkap = parsed.nama_lengkap;
    if (parsed.alamat !== undefined) payload.alamat = parsed.alamat;
    if (parsed.kontak !== undefined) payload.kontak = parsed.kontak;
    if (parsed.id_bank_sampah !== undefined) {
      payload.bank_sampah = {
        connect: {
          id: parsed.id_bank_sampah,
        },
      };
    }
    data = await prisma.warga.update({
      where: {
        id: id,
      },
      data: payload,
    });

    return data;
  },
};
