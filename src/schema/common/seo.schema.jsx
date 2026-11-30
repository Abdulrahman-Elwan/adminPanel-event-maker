import { z } from "zod";

export const seoSchema = z.object({
    title: z.object({
        ar: z
            .string()
            .trim()
            .min(1, "عنوان SEO بالعربي مطلوب")
            .max(60, "عنوان SEO بالعربي يجب ألا يتجاوز 60 حرف"),
        en: z
            .string()
            .trim()
            .min(1, "عنوان SEO بالإنجليزية مطلوب")
            .max(60, "عنوان SEO بالإنجليزية يجب ألا يتجاوز 60 حرف"),
    }),

    description: z.object({
        ar: z
            .string()
            .trim()
            .min(1, "وصف SEO بالعربي مطلوب")
            .max(160, "وصف SEO بالعربي يجب ألا يتجاوز 160 حرف"),
        en: z
            .string()
            .trim()
            .min(1, "وصف SEO بالإنجليزية مطلوب")
            .max(160, "وصف SEO بالإنجليزية يجب ألا يتجاوز 160 حرف"),
    }),

    keywords: z.object({
        ar: z
            .string()
            .trim()
            .min(1, "الكلمات المفتاحية بالعربي مطلوبة"),
        en: z
            .string()
            .trim()
            .min(1, "الكلمات المفتاحية بالإنجليزية مطلوبة"),
    }),
});