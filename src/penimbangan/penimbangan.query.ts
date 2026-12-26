import { Prisma } from "../../prisma/generated/client";
import { prisma } from "../db";
import type {
  DetailTimbanganRow,
  PenimbanganHeaderRow,
  RiwayatFilter,
} from "./penimbangan.model";

export async function QueryListPenimbangan(
  take: number,
  offset: number,
  idBankSampah: string,
  filter: RiwayatFilter,
) {
  const condition: Prisma.Sql[] = [
    Prisma.sql`p.id_bank_sampah = ${idBankSampah}`,
  ];

  if (filter.idWarga) {
    condition.push(Prisma.sql`p.id_warga = ${filter.idWarga}`);
  }
  if (filter.statusSetor === "belum") {
    condition.push(Prisma.sql`p.id_penjualan_ke_induk is null`);
  }
  if (filter.statusSetor === "sudah") {
    condition.push(Prisma.sql`p.id_penjualan_ke_induk is not null`);
  }
  if (filter.dari) {
    condition.push(Prisma.sql`p.tanggal >= ${filter.dari}`);
  }
  if (filter.sampai) {
    condition.push(Prisma.sql`p.tanggal <= ${filter.sampai}`);
  }
  if (filter.search) {
    condition.push(Prisma.sql`
      (
        p.id like concat("%", ${filter.search}, "%")
        or w.nama_lengkap like concat("%", ${filter.search}, "%")
        or w.kontak like concat("%", ${filter.search}, "%")
        or exists (
          select 1 from detail_timbangan as dt
          join jenis_sampah as js on js.id = dt.id_jenis_sampah
          where dt.id_penimbangan = p.id
            and js.nama_sampah like concat("%", ${filter.search}, "%")
        )
      )
    `);
  }

  const whereClause = Prisma.sql`where ${Prisma.join(condition, " AND ")}`;

  const data = await prisma.$queryRaw<PenimbanganHeaderRow[]>`
    select
      p.id,
      p.tanggal,
      p.total_harga,
      p.transaksiId as transaksi_id,
      p.id_penjualan_ke_induk,
      w.id as id_warga,
      w.nama_lengkap as nama_warga,
      w.kontak as kontak_warga,
      bs.id as id_bank_sampah,
      bs.nama as nama_bank_sampah,
      pt.id as id_petugas,
      pt.nama_lengkap as nama_petugas
    from penimbangan as p
    join warga as w on w.id = p.id_warga
    join bank_sampah as bs on bs.id = p.id_bank_sampah
    join petugas as pt on pt.id = p.id_petugas
    ${whereClause}
    order by p.tanggal desc
    limit ${take}
    offset ${offset}`;

  const total = await prisma.$queryRaw<{ total: number }[]>`
    select count(*) as total
    from penimbangan as p
    join warga as w on w.id = p.id_warga
    ${whereClause}`;

  return {
    data,
    total: Number(total[0]?.total ?? 0),
  };
}

export async function QueryDetailTimbangan(ids: string[]) {
  if (ids.length === 0) return [];

  return prisma.$queryRaw<DetailTimbanganRow[]>`
    select
      dt.id_penimbangan,
      dt.id_jenis_sampah,
      js.nama_sampah,
      js.satuan,
      dt.berat_kg,
      dt.harga,
      dt.subtotal
    from detail_timbangan as dt
    join jenis_sampah as js on js.id = dt.id_jenis_sampah
    where dt.id_penimbangan in (${Prisma.join(ids)})
    order by dt.created_at asc`;
}
