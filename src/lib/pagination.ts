import z from "zod";

export const PaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const JenisSampahPaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
  id_bank_sampah: z.string().optional(),
  id_pengepul: z.string().optional(),
});

export const BankSampahPaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
  tipe: z.string().optional(),
});

export const PengepulPaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
});

export const WargaPaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
  id_bank_sampah: z.string().optional(),
});

export type PaginationQuery = z.infer<typeof PaginationSchema>;
export type JenisSampahPaginationQuery = z.infer<
  typeof JenisSampahPaginationSchema
>;
export type BankSampahPaginationQuery = z.infer<
  typeof BankSampahPaginationSchema
>;
export type PengepulPaginationQuery = z.infer<typeof PengepulPaginationSchema>;
export type WargaPaginationQuery = z.infer<typeof WargaPaginationSchema>;

// export function pageArgs(query: PaginationQuery) {
//   return {
//     skip: (query.page - 1) * query.limit,
//     take: query.limit,
//   };
// }

export function pageMeta(total: number, query: PaginationQuery) {
  return {
    page: query.page,
    limit: query.limit,
    total,
    total_page: Math.ceil(total / query.limit),
  };
}
