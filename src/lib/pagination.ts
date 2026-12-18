import z from "zod";

export const PaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export type PaginationQuery = z.infer<typeof PaginationSchema>;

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
