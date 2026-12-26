import z from "zod";

export const CatatPenimbanganSchema = z.object({
  id_warga: z.uuid(),
  id_bank_sampah: z.uuid(),
  items: z
    .array(
      z.object({
        id_jenis_sampah: z.uuid(),
        kg: z.coerce.number().positive(),
      }),
    )
    .min(1),
});

export type CatatPenimbanganRequest = z.infer<typeof CatatPenimbanganSchema>;

export const PenimbanganRiwayatSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  id_bank_sampah: z.uuid(),
  id_warga: z.uuid().optional(),
  search: z.string().optional(),
  dari: z.coerce.date().optional(),
  sampai: z.coerce.date().optional(),
  status_setor: z.enum(["belum", "sudah"]).optional(),
});

export type PenimbanganRiwayatQuery = z.infer<typeof PenimbanganRiwayatSchema>;

export type PenimbanganRiwayatItem = {
  id: string;
  tanggal: Date;
  total_berat: number;
  total_harga: number;
  transaksi_id: string | null;
  warga: { id: string; nama_lengkap: string | null; kontak: string | null };
  bank_sampah: { id: string; nama: string };
  petugas: { id: string; nama_lengkap: string };
  id_penjualan_ke_induk: string | null;
  details: {
    id_jenis_sampah: string;
    nama_sampah: string;
    satuan: string;
    berat_kg: number;
    harga: number;
    subtotal: number;
  }[];
};

export type PenimbanganRiwayatResponse = {
  data: PenimbanganRiwayatItem[];
  meta: { page: number; limit: number; total: number; total_page: number };
};

export type PenimbanganHeaderRow = {
  id: string;
  tanggal: Date;
  total_harga: number | string;
  transaksi_id: string | null;
  id_warga: string;
  nama_warga: string | null;
  kontak_warga: string | null;
  id_bank_sampah: string;
  nama_bank_sampah: string;
  id_petugas: string;
  nama_petugas: string;
  id_penjualan_ke_induk: string | null;
};

export type DetailTimbanganRow = {
  id_penimbangan: string;
  id_jenis_sampah: string;
  nama_sampah: string;
  satuan: string;
  berat_kg: number | string;
  harga: number | string;
  subtotal: number | string;
};

export type RiwayatFilter = {
  search?: string | undefined;
  idWarga?: string | undefined;
  dari?: Date | undefined;
  sampai?: Date | undefined;
  statusSetor?: "belum" | "sudah" | undefined;
};

export type DetailMap = Map<string, PenimbanganRiwayatItem["details"]>;
// details (many) , but penimbangan (one), so push details to penimbangan.
export function groupDetailsByPenimbangan(
  rows: DetailTimbanganRow[],
): DetailMap {
  const map: DetailMap = new Map();
  for (const row of rows) {
    const details = map.get(row.id_penimbangan) ?? [];
    console.log(details);
    details.push({
      id_jenis_sampah: row.id_jenis_sampah,
      nama_sampah: row.nama_sampah,
      satuan: row.satuan,
      berat_kg: Number(row.berat_kg),
      harga: Number(row.harga),
      subtotal: Number(row.subtotal),
    });
    map.set(row.id_penimbangan, details);
  }
  return map;
}
