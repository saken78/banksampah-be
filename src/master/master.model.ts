import z from "zod";
import {
  bank_sampah_status,
  bank_sampah_tipe,
  jenis_sampah_status,
  warga_status,
} from "../../prisma/generated/enums";

export const CreateJenisSampahSchema = z.object({
  nama_sampah: z.string().min(2),
  deskripsi: z.string().min(2).optional(),
  satuan: z.string().default("kg"),
});

export const CreateHargaBSISchema = z.object({
  id_bank_sampah: z.string(),
  id_jenis_sampah: z.string(),
  harga_bsi: z.coerce.number().positive(),
});

export const CreateJenisSampahBSUSchema = z.object({
  id_bank_sampah: z.string(),
  id_jenis_sampah: z.string(),
  harga_nasabah: z.coerce.number().positive(),
});

export const CreateJenisSampahPengepulSchema = z.object({
  id_pengepul: z.string(),
  id_jenis_sampah: z.string(),
  harga_pengepul: z.coerce.number().positive(),
});

export const DeleteJenisSampahSchema = z.object({
  id: z.string(),
});

export const DeleteHargaBSISchema = z.object({
  id: z.string(),
});

export const DeleteHargaBSUSchema = z.object({
  id: z.string(),
});

export const DeleteHargaPengepulSchema = z.object({
  id: z.string(),
});

export const ParamIdSchema = z.object({
  id: z.string(),
});

export const UpdateJenisSampahSchema = z.object({
  nama_sampah: z.string().min(2).optional(),
  deskripsi: z.string().min(2).optional().nullish(),
  satuan: z.string().default("kg").optional(),
});

export const UpdateHargaBSISchema = z.object({
  harga_bsi: z.coerce.number().positive(),
});

export const UpdateJenisSampahBSUSchema = z.object({
  harga_nasabah: z.coerce.number().positive(),
});

export const UpdateJenisSampahPengepulSchema = z.object({
  harga_pengepul: z.coerce.number().positive(),
});

export const CreateBankSampahSchema = z.object({
  nama: z.string().min(1),
  tipe: z.enum(bank_sampah_tipe),
  alamat: z.string().min(4).optional(),
  kontak: z.string().min(4).optional(),
});

export const UpdateBankSampahSchema = z.object({
  nama: z.string().min(1).optional(),
  tipe: z.enum(bank_sampah_tipe).optional(),
  alamat: z.string().min(4).optional(),
  kontak: z.string().min(4).optional(),
});

export const DeleteBankSampahSchema = z.object({
  id: z.string(),
});

export const CreatePengepulSchema = z.object({
  nama: z.string().min(1),
  alamat: z.string().min(4).optional(),
  kontak: z.string().min(4).optional(),
});

export const UpdatePengepulSchema = z.object({
  nama: z.string().min(1).optional(),
  alamat: z.string().min(4).optional(),
  kontak: z.string().min(4).optional(),
});

export const DeletePengepulSchema = z.object({
  id: z.string(),
});

export const CreateWargaSchema = z.object({
  nama_lengkap: z.string().min(2),
  alamat: z.string().min(4).optional(),
  kontak: z.string().optional(),
  id_bank_sampah: z.string(),
});

export const UpdateWargaSchema = z.object({
  nama_lengkap: z.string().min(2).optional(),
  alamat: z.string().min(4).optional().nullable(),
  kontak: z.string().optional().nullable(),
  id_bank_sampah: z.string().optional(),
});

export type UpdateWargaRequest = z.infer<typeof UpdateWargaSchema>;
export type CreateWargaRequest = z.infer<typeof CreateWargaSchema>;
export type DeletePengepulRequest = z.infer<typeof DeletePengepulSchema>;
export type UpdatePengepulRequest = z.infer<typeof UpdatePengepulSchema>;
export type CreatePengepulRequest = z.infer<typeof CreatePengepulSchema>;
export type DeleteBankSampahRequest = z.infer<typeof DeleteBankSampahSchema>;
export type UpdateBankSampahRequest = z.infer<typeof UpdateBankSampahSchema>;
export type CreateBankSampahRequest = z.infer<typeof CreateBankSampahSchema>;
export type UpdateJenisSampahRequest = z.infer<typeof UpdateJenisSampahSchema>;
export type UpdateHargaBSIRequest = z.infer<typeof UpdateHargaBSISchema>;
export type UpdateJenisSampahBSURequest = z.infer<
  typeof UpdateJenisSampahBSUSchema
>;
export type UpdateJenisSampahPengepulRequest = z.infer<
  typeof UpdateJenisSampahPengepulSchema
>;
export type ParamIdRequest = z.infer<typeof ParamIdSchema>;
export type CreateJenisSampahRequest = z.infer<typeof CreateJenisSampahSchema>;
export type CreateHargaBSIRequest = z.infer<typeof CreateHargaBSISchema>;
export type CreateJenisSampahBSURequest = z.infer<
  typeof CreateJenisSampahBSUSchema
>;
export type CreateJenisSampahPengepulRequest = z.infer<
  typeof CreateJenisSampahPengepulSchema
>;
export type DeleteJenisSampahRequest = z.infer<typeof DeleteJenisSampahSchema>;
export type DeleteHargaBSIRequest = z.infer<typeof DeleteHargaBSISchema>;
export type DeleteHargaBSURequest = z.infer<typeof DeleteHargaBSUSchema>;
export type DeleteHargaPengepulRequest = z.infer<
  typeof DeleteHargaPengepulSchema
>;

export type QueryListJenisSampah = {
  id: string;
  nama_sampah: string;
  deskripsi: string | null;
  satuan: string;
  status: jenis_sampah_status;
  created_at: Date;
};

export type QueryListJenisSampahBSI = {
  id: string;
  nama_sampah: string;
  deskripsi: string | null;
  satuan: string;
  harga_bsi_id: string | null;
  bank_sampah_id: string | null;
  bank_sampah_nama: string | null;
  harga_bsi: number | null;
  created_at: Date;
};

export type TotalJenisSampah = {
  total: number;
};

export type QueryListJenisSampahBSU = {
  harga_bsu_id: string;
  jenis_sampah_id: string;
  nama_sampah: string;
  satuan: string;
  deskripsi: string | null;
  status: jenis_sampah_status;
  harga_nasabah: number;
  bank_sampah_id: string;
  bank_sampah_nama: string;
};

export type QueryListJenisSampahPengepul = {
  nama_sampah: string;
  satuan: string;
  deskripsi: string | null;
  status: jenis_sampah_status;
  harga_pengepul_id: string;
  harga_pengepul: number;
  pengepul_nama: string;
};

export type QueryListBankSampah = {
  id: string;
  nama: string;
  tipe: bank_sampah_tipe;
  alamat: string | null;
  kontak: string | null;
  status: bank_sampah_status;
  saldo_kas: number;
  created_at: Date;
};

export type TotalBankSampah = {
  total: number;
};

export type QueryListPengepul = {
  id: string;
  nama: string;
  alamat: string | null;
  kontak: string | null;
  status: bank_sampah_status;
  created_at: Date;
};

export type TotalPengepul = {
  total: number;
};

export type QueryListWarga = {
  id: string;
  nama: string;
  alamat: string | null;
  kontak: string | null;
  status: warga_status;
  saldo: number;
  created_at: Date;
  id_bank_sampah: string;
  nama_bank_sampah: string;
  tipe_bank_sampah: string;
  alamat_bank_sampah: string | null;
  kontak_bank_sampah: string | null;
  status_bank_sampah: bank_sampah_status;
  created_at_bank_sampah: Date;
  saldo_bank_sampah: number;
};

export type TotalWarga = {
  total: number;
};
