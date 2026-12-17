import z from "zod";
import { bank_sampah_tipe } from "../../prisma/generated/enums";

export const CreateJenisSampahSchema = z.object({
  nama_sampah: z.string().min(2),
  deskripsi: z.string().min(2).optional(),
  satuan: z.string().default("kg"),
  harga_nasabah: z.coerce.number().positive(),
  harga_bsu: z.coerce.number().positive(),
  harga_pengepul: z.coerce.number().positive(),
});

export const DeleteJenisSampahSchema = z.object({
  id: z.string(),
});

export const ParamIdSchema = z.object({
  id: z.string(),
});

export const UpdateJenisSampahSchema = z.object({
  nama_sampah: z.string().min(2).optional(),
  deskripsi: z.string().min(2).optional().nullish(),
  satuan: z.string().default("kg").optional(),
  harga_nasabah: z.coerce.number().positive().optional(),
  harga_bsu: z.coerce.number().positive().optional(),
  harga_pengepul: z.coerce.number().positive().optional(),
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
export type ParamIdRequest = z.infer<typeof ParamIdSchema>;
export type CreateJenisSampahRequest = z.infer<typeof CreateJenisSampahSchema>;
export type DeleteJenisSampahRequest = z.infer<typeof DeleteJenisSampahSchema>;
