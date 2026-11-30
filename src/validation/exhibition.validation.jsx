import { z } from "zod";

const textRequired = (label) =>
    z.string().trim().min(1, `${label} مطلوب`);

const optionalFile = z.any().nullable().optional();

export const speakerValidationSchema = z.object({
    name: z.object({
        ar: textRequired("اسم المتحدث بالعربي"),
        en: textRequired("اسم المتحدث بالانجليزي"),
    }),

    title: z.object({
        ar: textRequired("المسمى الوظيفي بالعربي"),
        en: textRequired("المسمى الوظيفي بالانجليزي"),
    }),

    image: optionalFile,
});

export const partnerValidationSchema = z.any();

export const statValidationSchema = z.object({
    title: z.object({
        ar: textRequired("عنوان الإحصائية بالعربي"),
        en: textRequired("عنوان الإحصائية بالانجليزي"),
    }),

    value: textRequired("القيمة مطلوبة"),
});

export const aboutCardValidationSchema = z.object({
    icon: textRequired("الأيقونة مطلوبة"),

    title: z.object({
        ar: textRequired("عنوان البطاقة بالعربي"),
        en: textRequired("عنوان البطاقة بالانجليزي"),
    }),

    description: z.object({
        ar: textRequired("وصف البطاقة بالعربي"),
        en: textRequired("وصف البطاقة بالانجليزي"),
    }),
});

export const exhibitionValidationSchema = z
    .object({
        title: z.object({
            ar: textRequired("اسم المعرض بالعربي"),
            en: textRequired("اسم المعرض بالانجليزي"),
        }),

        description: z.object({
            ar: textRequired("الوصف العربي مطلوب"),
            en: textRequired("الوصف الانجليزي مطلوب"),
        }),

        about_section: z.object({
            cards: z.array(aboutCardValidationSchema),
        }),

        version: textRequired("نسخة المعرض مطلوبة"),

        slug: z
            .string()
            .trim()
            .min(1, "Slug مطلوب")
            .regex(
                /^[a-z0-9-]+$/,
                "يسمح فقط بحروف انجليزية صغيرة وأرقام و -"
            ),

        meta: z.object({
            ar: textRequired("Meta عربي مطلوب"),
            en: textRequired("Meta English مطلوب"),
        }),

        series_ids: z.array(z.string()).optional().default([]),

        start_date: textRequired("تاريخ البداية مطلوب"),

        end_date: textRequired("تاريخ النهاية مطلوب"),

        location: z.object({
            address: z.object({
                ar: z.string().min(3, "العنوان العربي مطلوب"),
                en: z.string().min(3, "العنوان الإنجليزي مطلوب"),
            }),

            google_map: z
                .string()
                .url("رابط Google Maps غير صحيح"),
        }),

        category_ids: z
            .array(z.string())
            .min(1, "اختر تصنيف واحد على الأقل"),

        sector_ids: z
            .array(z.string())
            .optional()
            .default([]),

        speakers: z.array(speakerValidationSchema),

        partners: z.array(partnerValidationSchema),

        stats: z.array(statValidationSchema),

        main_image: z.any().refine(
            (file) => !!file,
            "الصورة الرئيسية مطلوبة"
        ),

        main_video: z.any().optional(),

        hero_background_video: optionalFile,

        // ملفات اختيارية
        exhibition_logo: optionalFile,

        portfolio_pdf: optionalFile,

        gallery: z.array(z.any()),
    })
    .refine(
        (data) =>
            new Date(data.end_date) >=
            new Date(data.start_date),
        {
            message: "تاريخ النهاية يجب أن يكون بعد البداية",
            path: ["end_date"],
        }
    );