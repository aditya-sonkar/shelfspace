import { z } from "zod";

export const BookSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  genre: z.string().optional().default(""),
  description: z.string().optional().default(""),
  status: z.enum(["want-to-read", "reading", "completed"]),
  rating: z.number().min(0).max(5).default(0),
  coverImage: z.string().url("Please enter a valid image URL").or(z.literal("")).optional().default(""),
  shelfId: z.string().nullable().optional(),
});

export const BookUpdateSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  author: z.string().min(1, "Author is required").optional(),
  genre: z.string().optional(),
  description: z.string().optional(),
  status: z.enum(["want-to-read", "reading", "completed"]).optional(),
  rating: z.number().min(0).max(5).optional(),
  coverImage: z.string().url("Please enter a valid image URL").or(z.literal("")).optional(),
  shelfId: z.string().nullable().optional(),
});

export type BookInput = z.infer<typeof BookSchema>;
export type BookUpdateInput = z.infer<typeof BookUpdateSchema>;
