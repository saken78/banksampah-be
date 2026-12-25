import { Prisma } from "../../prisma/generated/client";
import { prisma } from "../db";
import type {
  QueryListBankSampah,
  QueryListJenisSampah,
  QueryListJenisSampahBSI,
  QueryListJenisSampahBSU,
  QueryListJenisSampahPengepul,
  QueryListPengepul,
  QueryListWarga,
  TotalBankSampah,
  TotalJenisSampah,
  TotalPengepul,
  TotalWarga,
} from "./master.model";

export async function QueryListJenisSampah(
  take: number,
  offset: number,
  search?: string,
) {
  const condition: Prisma.Sql[] = [];

  if (search) {
    condition.push(Prisma.sql`
      js.nama_sampah like concat("%", ${search}, "%")
      or js.deskripsi like concat("%", ${search}, "%")`);
  }

  const whereClause =
    condition.length > 0
      ? Prisma.sql`where ${Prisma.join(condition, " OR ")}`
      : Prisma.empty;

  const data = await prisma.$queryRaw<QueryListJenisSampah[]>`
      select
          js.id,
          js.nama_sampah,
          js.deskripsi,
          js.satuan,
          js.status,
          js.created_at
      from
          jenis_sampah as js
      ${whereClause}
      LIMIT ${take}
      OFFSET ${offset}`;

  const total = await prisma.$queryRaw<TotalJenisSampah[]>`
      select COUNT(*) as total
      from jenis_sampah as js
      ${whereClause}`;

  const total_num = Number(total[0]?.total ?? 0);

  return {
    data: data,
    total: total_num,
  };
}

export async function QuerylistJenisSampahBSI(
  take: number,
  offset: number,
  search?: string,
  id_bank_sampah?: string,
) {
  const condition: Prisma.Sql[] = [];

  if (id_bank_sampah) {
    condition.push(Prisma.sql`bs.id = ${id_bank_sampah}`);
  }

  if (search) {
    condition.push(Prisma.sql`
      js.nama_sampah like concat("%", ${search}, "%")
      or js.deskripsi like concat("%", ${search}, "%")`);
  }

  const whereClause =
    condition.length > 0
      ? Prisma.sql`where ${Prisma.join(condition, " AND ")}`
      : Prisma.empty;

  const data = await prisma.$queryRaw<QueryListJenisSampahBSI[]>`
      select
        js.id,
        js.nama_sampah,
        js.deskripsi,
        js.satuan,
        hb.id as harga_bsi_id,
        hb.id_bank_sampah as bank_sampah_id,
        bs.nama as bank_sampah_nama,
        hb.harga_bsi,
        js.created_at
      from
        jenis_sampah as js
        left join harga_sampah_bsi as hb on hb.id_jenis_sampah = js.id
        left join bank_sampah as bs on bs.id = hb.id_bank_sampah
      ${whereClause}
      limit ${take}
      OFFSET ${offset}`;

  const total = await prisma.$queryRaw<TotalJenisSampah[]>`
      select COUNT(*) as total
      from
        jenis_sampah as js
        left join harga_sampah_bsi as hb on hb.id_jenis_sampah = js.id
        left join bank_sampah as bs on bs.id = hb.id_bank_sampah
      ${whereClause}`;

  const total_num = Number(total[0]?.total ?? 0);

  return {
    data: data,
    total: total_num,
  };
}

export async function QueryListJenisSampahBSU(
  take: number,
  offset: number,
  id_bank_sampah: string,
  search?: string,
) {
  const condition: Prisma.Sql[] = [];
  if (id_bank_sampah) {
    condition.push(Prisma.sql`bs.id = ${id_bank_sampah}`);
  }

  if (search) {
    condition.push(Prisma.sql`
    (
      js.nama_sampah like concat("%", ${search}, "%")
      or js.deskripsi like concat("%", ${search}, "%")
    )
  `);
  }

  const whereClause =
    condition.length > 0
      ? Prisma.sql`where ${Prisma.join(condition, " AND ")}`
      : Prisma.empty;

  const data = await prisma.$queryRaw<QueryListJenisSampahBSU[]>`
    select
        hb.id as harga_bsu_id,
        js.id as jenis_sampah_id,
        js.nama_sampah,
        js.satuan,
        js.deskripsi,
        js.status,
        hb.harga_nasabah,
        bs.id as bank_sampah_id,
        bs.nama as bank_sampah_nama
    from
        jenis_sampah as js
        join harga_sampah_bsu as hb on hb.id_jenis_sampah = js.id
        join bank_sampah as bs on bs.id = hb.id_bank_sampah
    ${whereClause}
    limit ${take}
    OFFSET ${offset}`;

  const total = await prisma.$queryRaw<TotalJenisSampah[]>`
      select COUNT(*) as total
      from
          jenis_sampah as js
          join harga_sampah_bsu as hb on hb.id_jenis_sampah = js.id
          join bank_sampah as bs on bs.id = hb.id_bank_sampah
      ${whereClause}`;

  const total_num = Number(total[0]?.total ?? 0);
  return {
    data: data,
    total: total_num,
  };
}

export async function QueryListJenisSampahPengepul(
  take: number,
  offset: number,
  id_pengepul: string,
  search?: string,
) {
  const condition: Prisma.Sql[] = [];
  if (id_pengepul) {
    condition.push(Prisma.sql`p.id = ${id_pengepul}`);
  }

  if (search) {
    condition.push(Prisma.sql`
    (
      js.nama_sampah like concat("%", ${search}, "%")
      or js.deskripsi like concat("%", ${search}, "%")
    )
  `);
  }

  const whereClause =
    condition.length > 0
      ? Prisma.sql`where ${Prisma.join(condition, " AND ")}`
      : Prisma.empty;

  const data = await prisma.$queryRaw<QueryListJenisSampahPengepul[]>`
    select
      js.nama_sampah,
      js.satuan,
      js.deskripsi,
      js.status,
      hp.id as harga_pengepul_id,
      hp.harga_pengepul,
      p.nama as pengepul_nama
    from
      jenis_sampah as js
      join harga_sampah_pengepul as hp on hp.id_jenis_sampah = js.id
      join pengepul as p on p.id = hp.id_pengepul
    ${whereClause}
    limit ${take}
    OFFSET ${offset}`;

  const total = await prisma.$queryRaw<TotalJenisSampah[]>`
      select COUNT(*) as total
      from
        jenis_sampah as js
        join harga_sampah_pengepul as hp on hp.id_jenis_sampah = js.id
        join pengepul as p on p.id = hp.id_pengepul
      ${whereClause}`;

  const total_num = Number(total[0]?.total ?? 0);
  return {
    data: data,
    total: total_num,
  };
}

export async function QueryListBankSampah(
  take: number,
  offset: number,
  search?: string,
  tipe?: string,
) {
  const condition: Prisma.Sql[] = [];
  if (search) {
    condition.push(Prisma.sql`
      (
      bs.nama like concat("%", ${search}, "%")
      or bs.alamat like concat("%", ${search}, "%")
      or bs.kontak like concat("%", ${search}, "%")
    )`);
  }

  if (tipe) {
    condition.push(Prisma.sql`bs.tipe = ${tipe}`);
  }

  const whereClause =
    condition.length > 0
      ? Prisma.sql`where ${Prisma.join(condition, " AND ")}`
      : Prisma.empty;

  const data = await prisma.$queryRaw<QueryListBankSampah[]>`
      select
            bs.id,
            bs.nama,
            bs.tipe,
            bs.alamat,
            bs.kontak,
            bs.status,
            bs.saldo_kas,
            bs.created_at
      from bank_sampah as bs
      ${whereClause}
      limit ${take}
      OFFSET ${offset}`;
  const total = await prisma.$queryRaw<TotalBankSampah[]>`
      select COUNT(*) as total
      from bank_sampah as bs
      ${whereClause}`;
  const total_num = Number(total[0]?.total ?? 0);
  return {
    data: data,
    total: total_num,
  };
}

export async function QueryListPengepul(
  take: number,
  offset: number,
  search?: string,
) {
  const condition: Prisma.Sql[] = [];
  if (search) {
    condition.push(Prisma.sql`
      p.nama like concat("%", ${search}, "%")
      or p.alamat like concat("%", ${search}, "%")
      or p.kontak like concat("%", ${search}, "%")`);
  }

  const whereClause =
    condition.length > 0
      ? Prisma.sql`where ${Prisma.join(condition, " OR ")}`
      : Prisma.empty;

  const data = await prisma.$queryRaw<QueryListPengepul[]>`
      select
          p.id,
          p.nama,
          p.kontak,
          p.alamat,
          p.status,
          p.created_at
      from pengepul as p
      ${whereClause}
      limit ${take}
      OFFSET ${offset}`;
  const total = await prisma.$queryRaw<TotalPengepul[]>`
      select COUNT(*) as total
      from pengepul as p
      ${whereClause}`;
  const total_num = Number(total[0]?.total ?? 0);
  return {
    data: data,
    total: total_num,
  };
}

export async function QueryListWarga(
  take: number,
  offset: number,
  search?: string,
  id_bank_sampah?: string,
) {
  const condition: Prisma.Sql[] = [];

  if (search) {
    condition.push(Prisma.sql`
      (
        w.nama_lengkap LIKE CONCAT("%", ${search}, "%")
        OR w.alamat LIKE CONCAT("%", ${search}, "%")
        OR w.kontak LIKE CONCAT("%", ${search}, "%")
        OR bs.nama LIKE CONCAT("%", ${search}, "%")
      )
    `);
  }

  if (id_bank_sampah) {
    condition.push(Prisma.sql`
      w.id_bank_sampah = ${id_bank_sampah}
    `);
  }

  const whereClause =
    condition.length > 0
      ? Prisma.sql`WHERE ${Prisma.join(condition, " AND ")}`
      : Prisma.empty;

  const data = await prisma.$queryRaw<QueryListWarga[]>`
    SELECT
      w.id,
      w.nama_lengkap,
      w.alamat,
      w.kontak,
      w.status,
      w.saldo,
      w.created_at,
      bs.id as id_bank_sampah,
      bs.nama as nama_bank_sampah,
      bs.tipe as tipe_bank_sampah,
      bs.alamat as alamat_bank_sampah,
      bs.kontak as kontak_bank_sampah,
      bs.status as status_bank_sampah,
      bs.created_at as created_at_bank_sampah,
      bs.saldo_kas as saldo_bank_sampah
    FROM warga AS w
    LEFT JOIN bank_sampah AS bs
      ON w.id_bank_sampah = bs.id
    ${whereClause}
    LIMIT ${take}
    OFFSET ${offset}
  `;

  const total = await prisma.$queryRaw<TotalWarga[]>`
    SELECT COUNT(*) AS total
    FROM warga AS w
    LEFT JOIN bank_sampah AS bs
      ON w.id_bank_sampah = bs.id
    ${whereClause}
  `;

  const total_num = Number(total[0]?.total ?? 0);

  return {
    data,
    total: total_num,
  };
}
