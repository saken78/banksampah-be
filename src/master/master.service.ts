import { HTTPException } from "hono/http-exception";
import type { jenis_sampahUpdateInput } from "../../prisma/generated/models";
import { prisma } from "../db";
import { HttpStatus } from "../lib/http-status";
import {
  CreateJenisSampahSchema,
  DeleteJenisSampahSchema,
  type CreateJenisSampahRequest,
  type DeleteJenisSampahRequest,
  type ParamIdRequest,
  type UpdateJenisSampahRequest,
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
  async listJenisSampah() {
    const data = await prisma.jenis_sampah.findMany();
    return data;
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
    const payload: jenis_sampahUpdateInput = {};

    if (request.nama_sampah !== undefined)
      payload.nama_sampah = request.nama_sampah;

    if (request.deskripsi !== undefined) payload.deskripsi = request.deskripsi;

    if (request.satuan !== undefined) payload.satuan = request.satuan;

    if (request.harga_nasabah !== undefined)
      payload.harga_nasabah = request.harga_nasabah;
    if (request.harga_bsu !== undefined) payload.harga_bsu = request.harga_bsu;

    if (request.harga_pengepul !== undefined)
      payload.harga_pengepul = request.harga_pengepul;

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

    if (exist) {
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
};
