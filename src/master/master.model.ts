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

export type ParamIdRequest = z.infer<typeof ParamIdSchema>;
export type CreateJenisSampahRequest = z.infer<typeof CreateJenisSampahSchema>;
export type DeleteJenisSampahRequest = z.infer<typeof DeleteJenisSampahSchema>;
