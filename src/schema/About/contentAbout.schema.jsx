import { z } from "zod";

function isQuillContentEmpty(value) {
    if (!value) return true;

    const text = value
        .replace(/<(.|\n)*?>/g, "")
        .replace(/&nbsp;/g, " ")
        .trim();

    return text.length === 0;
}

export const contentAboutSchema = z.object({

    content_ar: z
        .string()
        .refine(
            (value) => !isQuillContentEmpty(value),
            {
                message: "المحتوى بالعربية مطلوب",
            }
        ),

    content_en: z
        .string()
        .refine(
            (value) => !isQuillContentEmpty(value),
            {
                message: "المحتوى بالإنجليزية مطلوب",
            }
        ),

});