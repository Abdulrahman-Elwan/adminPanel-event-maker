import { z } from "zod";

const textRequired = (label) =>
    z.string()
        .trim()
        .min(1, `${label} مطلوب`)
    ;


export const sectorsValidationSchema = z.object({
    title: z.object({
        ar: textRequired("اسم القطاع بالعربي"),
        en: textRequired("اسم القطاع بالانجليزي"),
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
        ar: textRequired("Meta Description عربي"),
        en: textRequired("Meta Description English"),
    }),

});