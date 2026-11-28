import { z } from "zod";

export const localeSchema = z.enum(["vi", "en"]);

export const resourceSectionSchema = z.enum(["software", "tools", "games"]);

export const sortOptionSchema = z.enum(["newest", "updated", "popular"]);

export const searchQuerySchema = z.object({
  q: z.string().trim().max(120).default(""),
  type: z.enum(["all", "software", "tools", "games", "guides"]).default("all"),
  platform: z.string().trim().optional(),
  tag: z.string().trim().optional(),
});

export const adminResourceDraftSchema = z.object({
  titleVi: z.string().trim().min(2, "Cần nhập tiêu đề tiếng Việt / Vietnamese title is required"),
  descriptionVi: z
    .string()
    .trim()
    .min(6, "Cần nhập mô tả ngắn tiếng Việt / Vietnamese summary is required"),
  titleEn: z.string().trim(),
  descriptionEn: z.string().trim(),
  slug: z
    .string()
    .trim()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Slug chỉ gồm chữ thường, số và dấu gạch ngang"),
  category: z.string().trim().min(1),
  platformText: z.string().trim().min(1),
  version: z.string().trim().min(1),
  status: z.enum(["published", "draft"]),
});

export type AdminResourceDraftInput = z.infer<typeof adminResourceDraftSchema>;
