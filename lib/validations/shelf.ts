import { z } from "zod";
import { DEFAULT_SHELF_COLOR } from "@/constants/shelf-colors";

export const ShelfSchema = z.object({
  name: z.string().min(1, "Shelf name is required"),
  description: z.string().optional().default(""),
  color: z.string().optional().default(DEFAULT_SHELF_COLOR),
});

export const ShelfUpdateSchema = ShelfSchema.partial();

export type ShelfInput = z.infer<typeof ShelfSchema>;
export type ShelfUpdateInput = z.infer<typeof ShelfUpdateSchema>;
