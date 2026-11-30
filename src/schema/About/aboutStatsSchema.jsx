// src/schema/About/aboutStatsSchema.jsx

import { z } from "zod";

export const aboutStatsSchema = z.object({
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

    stats: z
        .array(
            z.object({
                title: z.object({
                    ar: z.string()
                        .min(2, "العنوان العربي مطلوب"),

                    en: z.string()
                        .min(2, "English title is required"),
                }),

                value: z.string().min(1, "القيمة مطلوبة")
                    .regex(
                        /^[0-9]+(\+|%|K\+|M\+)?$/i,
                        "صيغة القيمة غير صحيحة"
                    ),
            })
        )
        .min(4, "يجب إضافة 4 إحصائيات على الأقل"),
});