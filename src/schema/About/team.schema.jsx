// src/schema/About/team.schema.jsx

import { z } from "zod";

export const teamSchema = z.object({
    title: z.object({
        ar: z.string()
            .min(
                3,
                "العنوان العربي يجب أن يحتوي على 3 أحرف على الأقل"
            ),

        en: z.string()
            .min(
                3,
                "English title must contain at least 3 characters"
            ),
    }),

    description: z.object({
        ar: z.string()
            .min(10, "الوصف العربي يجب أن يحتوي على 10 أحرف على الأقل"),

        en: z.string()
            .min(10, "English description must contain at least 10 characters"),
    }),

    members: z
        .array(
            z.object({
                image: z.any()
                    .refine((value) => value, "صورة العضو مطلوبة"),

                name: z.object({
                    ar: z.string()
                        .min(2, "الاسم العربي يجب أن يحتوي على حرفين على الأقل"),

                    en: z.string()
                        .min(2, "English name must contain at least 2 characters"),
                }),

                position: z.object({
                    ar: z.string()
                        .min(2, "المسمى الوظيفي بالعربي يجب أن يحتوي على حرفين على الأقل"),

                    en: z.string()
                        .min(2, "English position must contain at least 2 characters"),
                }),
            })

        )
        .min(1, "يجب إضافة عضو واحد على الأقل إلى الفريق"),
});