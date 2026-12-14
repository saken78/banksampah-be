import z from "zod";

export const CatatPenimbanganSchema = z.object({
  id_warga: z.uuid(),
  id_petugas: z.uuid(),
  id_bank_sampah: z.uuid(),
  items: z
    .array(
      z.object({
        id_jenis_sampah: z.uuid(),
        kg: z.coerce.number().positive(),
      }),
    )
    .min(1),
  // jenis_sampah: z.enum([
  //   "Kardus",
  //   "Kaleng",
  //   "Gelas",
  //   "Beling",
  //   "Kresek",
  //   "Plastik",
  //   "Bak Campur",
  //   "Tutup Botol",
  //   "Tutup Galon",
  //   "Botol Putih",
  //   "Botol Biru",
  //   "Blowing",
  //   "Gembos",
  //   "Duplex",
  //   "Karak",
  //   "Kertas Putih",
  //   "Jelantah",
  // ]),
});

export type CatatPenimbanganRequest = z.infer<typeof CatatPenimbanganSchema>;
