import { z } from "zod";

const textRequired = (label) => z.string().trim().min(1, `${label} مطلوب`);

export const categoryValidationSchema = z.object({
    title: z.object({
        ar: textRequired("اسم التصنيف بالعربي"),
        en: textRequired("اسم التصنيف بالانجليزي"),
    }),

    slug: z
        .string()
        .trim()
        .min(1, "Slug مطلوب")
        .regex(
            /^[a-z0-9-]+$/,
            "يسمح فقط بحروف إنجليزية صغيرة وأرقام و -"
        ),

    meta_description: z.object({
        ar: textRequired("Meta Description عربي مطلوب"),
        en: textRequired("Meta Description English مطلوب"),
    }),
});