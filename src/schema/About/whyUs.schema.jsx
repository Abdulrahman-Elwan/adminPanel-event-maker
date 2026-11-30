// src/schema/About/whyUs.schema.jsx

import { z } from "zod";

export const whyUsSchema = z.object({
    title: z.object({
        ar: z.string()
            .min(3, "العنوان العربي يجب أن يحتوي على 3 أحرف على الأقل"),

        en: z.string()
            .min(3, "English title must contain at least 3 characters"),
    }),

    description: z.object({
        ar: z.string()
            .min(10, "الوصف العربي يجب أن يحتوي على 10 أحرف على الأقل"),

        en: z.string()
            .min(10, "English description must contain at least 10 characters"),
    }),

    features: z
        .array(
            z.object({
                icon: z.string()
                    .min(1, "يرجى اختيار أيقونة"),

                title: z.object({
                    ar: z.string()
                        .min(2, "عنوان الميزة بالعربية مطلوب"),

                    en: z.string()
                        .min(2, "Feature title is required"),
                }),

                description: z.object({
                    ar: z.string()
                        .min(10, "وصف الميزة بالعربية يجب أن يحتوي على 10 أحرف على الأقل"),

                    en: z.string()
                        .min(10, "Feature description must contain at least 10 characters"),
                }),

            })

        )
        .min(3, "يجب إضافة 3 مميزات على الأقل"),
});