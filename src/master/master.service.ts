import { HTTPException } from "hono/http-exception";
import type {
  bank_sampahUpdateInput,
  jenis_sampahUpdateInput,
  pengepulUpdateInput,
  wargaUpdateInput,
} from "../../prisma/generated/models";
import { prisma } from "../db";
import { HttpStatus } from "../lib/http-status";
import {
  pageMeta,
  type BankSampahPaginationQuery,
  type JenisSampahPaginationQuery,
  type PengepulPaginationQuery,
  type WargaPaginationQuery,
} from "../lib/pagination";
import {
  CreateBankSampahSchema,
  CreateHargaBSISchema,
  CreateJenisSampahBSUSchema,
  CreateJenisSampahPengepulSchema,
  CreateJenisSampahSchema,
  CreatePengepulSchema,
  CreateWargaSchema,
  DeleteHargaBSISchema,
  DeleteHargaBSUSchema,
  DeleteHargaPengepulSchema,
  DeleteJenisSampahSchema,
  UpdateBankSampahSchema,
  UpdateHargaBSISchema,
  UpdateJenisSampahBSUSchema,
  UpdateJenisSampahPengepulSchema,
  UpdateJenisSampahSchema,
  UpdatePengepulSchema,
  UpdateWargaSchema,
  type CreateBankSampahRequest,
  type CreateHargaBSIRequest,
  type CreateJenisSampahBSURequest,
  type CreateJenisSampahPengepulRequest,
  type CreateJenisSampahRequest,
  type CreatePengepulRequest,
  type CreateWargaRequest,
  type DeleteBankSampahRequest,
  type DeleteHargaBSIRequest,
  type DeleteHargaBSURequest,
  type DeleteHargaPengepulRequest,
  type DeleteJenisSampahRequest,
  type DeletePengepulRequest,
  type ParamIdRequest,
  type UpdateBankSampahRequest,
  type UpdateHargaBSIRequest,
  type UpdateJenisSampahBSURequest,
  type UpdateJenisSampahPengepulRequest,
  type UpdateJenisSampahRequest,
  type UpdatePengepulRequest,
  type UpdateWargaRequest,
} from "./master.model";
import {
  QueryListBankSampah,
  QueryListJenisSampah,
  QuerylistJenisSampahBSI,
  QueryListJenisSampahBSU,
  QueryListJenisSampahPengepul,
  QueryListPengepul,
  QueryListWarga,
} from "./master.query";

export const MasterService = {
  async createJenisSampah(request: CreateJenisSampahRequest) {
    const parsed = CreateJenisSampahSchema.parse(request);
    const jenis_sampah = await prisma.jenis_sampah.create({
      data: {
        nama_sampah: parsed.nama_sampah,
        deskripsi: parsed.deskripsi ?? null,
        satuan: parsed.satuan,
      },
    });
    return jenis_sampah;
  },
  async createHargaSampahBSI(request: CreateHargaBSIRequest) {
    const parsed = CreateHargaBSISchema.parse(request);
    const bank_sampah = await prisma.bank_sampah.findUnique({
      where: {
        id: parsed.id_bank_sampah,
      },
    });
    if (!bank_sampah) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Bank sampah tidak ditemukan",
      });
    }
    if (bank_sampah.tipe !== "bsi") {
      throw new HTTPException(HttpStatus.BAD_REQUEST, {
        message: "Bank sampah bukan BSI",
      });
    }
    const jenis_sampah = await prisma.jenis_sampah.findUnique({
      where: {
        id: parsed.id_jenis_sampah,
      },
    });
    if (!jenis_sampah) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Jenis sampah tidak ditemukan",
      });
    }
    const exist = await prisma.harga_sampah_bsi.findUnique({
      where: {
        id_bank_sampah_id_jenis_sampah: {
          id_bank_sampah: parsed.id_bank_sampah,
          id_jenis_sampah: parsed.id_jenis_sampah,
        },
      },
    });
    if (exist) {
      throw new HTTPException(HttpStatus.CONFLICT, {
        message: "Harga untuk jenis sampah ini sudah ada",
      });
    }
    const data = await prisma.harga_sampah_bsi.create({
      data: {
        id_bank_sampah: parsed.id_bank_sampah,
        id_jenis_sampah: parsed.id_jenis_sampah,
        harga_bsi: parsed.harga_bsi,
      },
    });
    return data;
  },
  async createHargaSampahBSU(request: CreateJenisSampahBSURequest) {
    const parsed = CreateJenisSampahBSUSchema.parse(request);
    const bank_sampah = await prisma.bank_sampah.findUnique({
      where: {
        id: parsed.id_bank_sampah,
      },
    });
    if (!bank_sampah) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Bank sampah tidak ditemukan",
      });
    }
    const jenis_sampah = await prisma.jenis_sampah.findUnique({
      where: {
        id: parsed.id_jenis_sampah,
      },
    });
    if (!jenis_sampah) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Jenis sampah tidak ditemukan",
      });
    }
    const exist = await prisma.harga_sampah_bsu.findUnique({
      where: {
        id_bank_sampah_id_jenis_sampah: {
          id_bank_sampah: parsed.id_bank_sampah,
          id_jenis_sampah: parsed.id_jenis_sampah,
        },
      },
    });
    if (exist) {
      throw new HTTPException(HttpStatus.CONFLICT, {
        message: "Harga untuk jenis sampah ini sudah ada",
      });
    }
    const data = await prisma.harga_sampah_bsu.create({
      data: {
        id_bank_sampah: parsed.id_bank_sampah,
        id_jenis_sampah: parsed.id_jenis_sampah,
        harga_nasabah: parsed.harga_nasabah,
      },
    });
    return data;
  },
  async createHargaSampahPengepul(request: CreateJenisSampahPengepulRequest) {
    const parsed = CreateJenisSampahPengepulSchema.parse(request);
    const pengepul = await prisma.pengepul.findUnique({
      where: {
        id: parsed.id_pengepul,
      },
    });
    if (!pengepul) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Pengepul tidak ditemukan",
      });
    }
    const jenis_sampah = await prisma.jenis_sampah.findUnique({
      where: {
        id: parsed.id_jenis_sampah,
      },
    });
    if (!jenis_sampah) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Jenis sampah tidak ditemukan",
      });
    }
    const exist = await prisma.harga_sampah_pengepul.findUnique({
      where: {
        id_pengepul_id_jenis_sampah: {
          id_pengepul: parsed.id_pengepul,
          id_jenis_sampah: parsed.id_jenis_sampah,
        },
      },
    });
    if (exist) {
      throw new HTTPException(HttpStatus.CONFLICT, {
        message: "Harga untuk jenis sampah ini sudah ada",
      });
    }
    const data = await prisma.harga_sampah_pengepul.create({
      data: {
        id_pengepul: parsed.id_pengepul,
        id_jenis_sampah: parsed.id_jenis_sampah,
        harga_pengepul: parsed.harga_pengepul,
      },
    });
    return data;
  },
  async listJenisSampahBSI(query: JenisSampahPaginationQuery) {
    const offset = (query.page - 1) * query.limit;
    const list = await QuerylistJenisSampahBSI(
      query.limit,
      offset,
      query.search,
      query.id_bank_sampah,
    );

    return {
      data: list.data,
      meta: pageMeta(list.total, query),
    };
  },
  async listJenisSampahBSU(query: JenisSampahPaginationQuery) {
    const offset = (query.page - 1) * query.limit;
    if (!query.id_bank_sampah) {
      throw new HTTPException(HttpStatus.BAD_REQUEST, {
        message: "query id_bank_sampah wajib diisi",
      });
    }
    const list = await QueryListJenisSampahBSU(
      query.limit,
      offset,
      query.id_bank_sampah,
      query.search,
    );

    return {
      data: list.data,
      meta: pageMeta(list.total, query),
    };
  },
  async listJenisSampahPengepul(query: JenisSampahPaginationQuery) {
    const offset = (query.page - 1) * query.limit;
    if (!query.id_pengepul) {
      throw new HTTPException(HttpStatus.BAD_REQUEST, {
        message: "query id_bank_sampah wajib diisi",
      });
    }
    const list = await QueryListJenisSampahPengepul(
      query.limit,
      offset,
      query.id_pengepul,
      query.search,
    );

    return {
      data: list.data,
      meta: pageMeta(list.total, query),
    };
  },

  async getJenisSampah(query: JenisSampahPaginationQuery) {
    const offset = (query.page - 1) * query.limit;

    const list = await QueryListJenisSampah(query.limit, offset, query.search);

    return {
      data: list.data,
      meta: pageMeta(list.total, query),
    };
  },

  async getJenisSampahById(param: ParamIdRequest) {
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
    const exist = await prisma.jenis_sampah.findUnique({
      where: {
        id: id,
      },
    });
    if (!exist) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Jenis sampah tidak ditemukan",
      });
    }
    const payload: jenis_sampahUpdateInput = {};

    if (parsed.nama_sampah !== undefined)
      payload.nama_sampah = parsed.nama_sampah;

    if (parsed.deskripsi !== undefined) payload.deskripsi = parsed.deskripsi;

    if (parsed.satuan !== undefined) payload.satuan = parsed.satuan;

    const data = await prisma.jenis_sampah.update({
      where: {
        id: id,
      },
      data: payload,
    });
    return data;
  },
  async updateHargaSampahBSI(id: string, request: UpdateHargaBSIRequest) {
    const parsed = UpdateHargaBSISchema.parse(request);
    const exist = await prisma.harga_sampah_bsi.findUnique({
      where: {
        id: id,
      },
    });
    if (!exist) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Harga tidak ditemukan",
      });
    }
    const data = await prisma.harga_sampah_bsi.update({
      where: {
        id: id,
      },
      data: {
        harga_bsi: parsed.harga_bsi,
      },
    });
    return data;
  },
  async updateHargaSampahBSU(id: string, request: UpdateJenisSampahBSURequest) {
    const parsed = UpdateJenisSampahBSUSchema.parse(request);

    const exist = await prisma.harga_sampah_bsu.findUnique({
      where: {
        id: id,
      },
    });

    if (!exist) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Harga tidak ditemukan",
      });
    }

    const data = await prisma.harga_sampah_bsu.update({
      where: {
        id: id,
      },
      data: {
        harga_nasabah: parsed.harga_nasabah,
      },
    });
    return data;
  },
  async updateHargaSampahPengepul(
    id: string,
    request: UpdateJenisSampahPengepulRequest,
  ) {
    const parsed = UpdateJenisSampahPengepulSchema.parse(request);

    const exist = await prisma.harga_sampah_pengepul.findUnique({
      where: {
        id: id,
      },
    });

    if (!exist) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Harga tidak ditemukan",
      });
    }

    const data = await prisma.harga_sampah_pengepul.update({
      where: {
        id: id,
      },
      data: {
        harga_pengepul: parsed.harga_pengepul,
      },
    });
    return data;
  },
  async deleteJenisSampah(request: DeleteJenisSampahRequest) {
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
  async deleteHargaBSI(request: DeleteHargaBSIRequest) {
    const parsed = DeleteHargaBSISchema.parse(request);
    const exist = await prisma.harga_sampah_bsi.findUnique({
      where: {
        id: parsed.id,
      },
    });
    if (!exist) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Harga tidak ditemukan",
      });
    }
    await prisma.harga_sampah_bsi.delete({
      where: {
        id: parsed.id,
      },
    });
    return {
      message: "Harga BSI berhasil dihapus",
    };
  },
  async deleteHargaBSU(request: DeleteHargaBSURequest) {
    const parsed = DeleteHargaBSUSchema.parse(request);
    const exist = await prisma.harga_sampah_bsu.findUnique({
      where: {
        id: parsed.id,
      },
    });
    if (!exist) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Harga tidak ditemukan",
      });
    }
    await prisma.harga_sampah_bsu.delete({
      where: {
        id: parsed.id,
      },
    });
    return {
      message: "Harga BSU berhasil dihapus",
    };
  },
  async deleteHargaPengepul(request: DeleteHargaPengepulRequest) {
    const parsed = DeleteHargaPengepulSchema.parse(request);
    const exist = await prisma.harga_sampah_pengepul.findUnique({
      where: {
        id: parsed.id,
      },
    });
    if (!exist) {
      throw new HTTPException(HttpStatus.NOT_FOUND, {
        message: "Harga tidak ditemukan",
      });
    }
    await prisma.harga_sampah_pengepul.delete({
      where: {
        id: parsed.id,
      },
    });
    return {
      message: "Harga pengepul berhasil dihapus",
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
  async listBankSampah(query: BankSampahPaginationQuery) {
    const offset = (query.page - 1) * query.limit;
    const list = await QueryListBankSampah(
      query.limit,
      offset,
      query.search,
      query.tipe,
    );
    return {
      data: list.data,
      meta: pageMeta(list.total, query),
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
  async listPengepul(query: PengepulPaginationQuery) {
    const offset = (query.page - 1) * query.limit;
    const list = await QueryListPengepul(query.limit, offset, query.search);
    return {
      data: list.data,
      meta: pageMeta(list.total, query),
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
  async listWarga(query: WargaPaginationQuery) {
    const offset = (query.page - 1) * query.limit;
    const list = await QueryListWarga(
      query.limit,
      offset,
      query.search,
      query.id_bank_sampah,
    );
    return {
      data: list.data,
      meta: pageMeta(list.total, query),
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
