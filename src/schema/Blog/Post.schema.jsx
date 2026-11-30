import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const postValidationSchema = z.object({
    title: z.object({
        ar: z
            .string()
            .trim()
            .min(1, "عنوان المقال بالعربية مطلوب"),

        en: z
            .string()
            .trim()
            .min(1, "عنوان المقال بالإنجليزية مطلوب"),
    }),

    content: z.object({
        ar: z
            .string()
            .trim()
            .min(1, "محتوى المقال بالعربية مطلوب"),

        en: z
            .string()
            .trim()
            .min(1, "محتوى المقال بالإنجليزية مطلوب"),
    }),

    coverImage: z.object({
        url: z
            .string()
            .min(1, "صورة المقال مطلوبة"),

        public_id: z
            .string()
            .optional()
            .or(z.literal("")),

        alt: z.object({
            ar: z
                .string()
                .trim()
                .min(1, "النص البديل للصورة بالعربية مطلوب"),

            en: z
                .string()
                .trim()
                .min(1, "النص البديل للصورة بالإنجليزية مطلوب"),
        }),
    }),

    categories: z
        .array(z.string())
        .min(1, "يجب اختيار تصنيف واحد على الأقل"),

    status: z.enum(
        ["draft", "published", "private"],
        {
            message: "حالة النشر غير صحيحة",
        }
    ),

    scheduledAt: z
        .string()
        .optional()
        .or(z.literal("")),

    seo: z.object({

        slug: z
            .string()
            .trim()
            .min(1, "Slug مطلوب")
            .regex(
                /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                "Slug يجب أن يحتوي على حروف إنجليزية صغيرة وأرقام وشرطات فقط"
            ),

        metaTitle: z.object({
            ar: z
                .string()
                .trim()
                .min(1, "Meta Title بالعربية مطلوب"),

            en: z
                .string()
                .trim()
                .min(1, "Meta Title بالإنجليزية مطلوب")
        }),

        metaDescription: z.object({
            ar: z
                .string()
                .trim()
                .min(1, "Meta Description بالعربية مطلوب"),

            en: z
                .string()
                .trim()
                .min(1, "Meta Description بالإنجليزية مطلوب")
        }),

    }),

}).superRefine((data) => {
    if (data.status === "published" && !data.scheduledAt) {
        return;
    }
});

export const PostSchema = {
    defaultValues: {
        title: {
            ar: "",
            en: "",
        },

        content: {
            ar: "",
            en: "",
        },

        coverImage: {
            url: "",
            public_id: "",
            alt: {
                ar: "",
                en: "",
            },
        },

        categories: [],

        status: "draft",

        scheduledAt: "",

        seo: {

            slug: "",

            metaTitle: {
                ar: "",
                en: "",
            },

            metaDescription: {
                ar: "",
                en: "",
            },

        },

    },
    resolver: zodResolver(postValidationSchema),
};