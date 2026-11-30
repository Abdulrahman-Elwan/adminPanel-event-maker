import z from "zod";

export const heroSchema = z.object({
    title_ar: z
        .string()
        .min(3, "العنوان العربي مطلوب"),

    title_en: z
        .string()
        .min(3, "العنوان الإنجليزي مطلوب"),

    description_ar: z
        .string()
        .min(30, "الوصف العربي مطلوب"),

    description_en: z
        .string()
        .min(30, "الوصف الإنجليزي مطلوب"),
});