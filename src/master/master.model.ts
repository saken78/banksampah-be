import z from "zod";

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

// export type UpdateJenisSampahRequest = {
//   nama_sampah?: string;
//   deskripsi?: string | null;
//   satuan?: string;
//   harga_nasabah?: number;
//   harga_bsu?: number;
//   harga_pengepul?: number;
// };

export type UpdateJenisSampahRequest = z.infer<typeof UpdateJenisSampahSchema>;
export type ParamIdRequest = z.infer<typeof ParamIdSchema>;
export type CreateJenisSampahRequest = z.infer<typeof CreateJenisSampahSchema>;
export type DeleteJenisSampahRequest = z.infer<typeof DeleteJenisSampahSchema>;
