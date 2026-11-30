import z from "zod";

/* Default Values */
export const defaultValues = {
    title: {
        ar: "",
        en: "",
    },

    slug: "",

    shortDescription: {
        ar: "",
        en: "",
    },

    mainDescription: {
        ar: "",
        en: "",
    },

    coverImage: {
        url: "",
        public_id: "",
    },

    order: 0,

    content: {
        main: {},
    },
};

/* Reusable Schemas */
const languageSchema = z.object({
    ar: z.string().trim().min(1, "هذا الحقل مطلوب"),

    en: z.string().trim().min(1, "This field is required"),
});

/* Cloudinary image */
const imageSchema = z.object({
    url: z.string().trim().min(1, "رابط الصورة مطلوب"),

    public_id: z.string().trim().min(1, "Public ID الصورة مطلوب"),
});

/* Introduction Section */
const introductionSchema = z.object({
    title: languageSchema,
    description: languageSchema,
    images: z.array(imageSchema).max(2, "يمكن إضافة صورتين فقط"),
});

/* Gallery Section */
const galleryItemSchema = z.union([
    z.instanceof(File),

    z.object({
        type: z.enum(["image", "video"]),
        url: z.string().trim().min(1, "رابط الملف مطلوب"),
        public_id: z.string().trim().optional(),
        thumbnail: z.string().trim().optional(),
    }),
]);

const gallerySchema = z.array(galleryItemSchema);

/* Features Section */
const featureItemSchema = z.object({
    ar: z.string().trim().min(1, "نص الكارت بالعربية مطلوب"),

    en: z.string().trim().min(1, "نص الكارت بالإنجليزية مطلوب"),
});

const featuresSchema = z.object({
    title: languageSchema,
    description: languageSchema,
    items: z.array(featureItemSchema).min(1, "يجب إضافة كارت واحد على الأقل"),
});

/* Usage Fields Section */
const usageFieldItemSchema = z.object({
    ar: z.string().trim().min(1, "النقطة بالعربية مطلوبة"),

    en: z.string().trim().min(1, "النقطة بالإنجليزية مطلوبة"),
});

const usageFieldsSchema = z.object({
    images: z.array(imageSchema).max(2, "يمكن إضافة صورتين فقط"),

    items: z.array(usageFieldItemSchema).min(1, "يجب إضافة نقطة واحدة على الأقل"),
});

/* CTA Section */
const ctaSchema = languageSchema;

/* Content Main Schema */
const contentMainSchema = z.object({
    introduction: introductionSchema.optional(),
    gallery: gallerySchema.optional(),
    features: featuresSchema.optional(),
    usageFields: usageFieldsSchema.optional(),
    cta: ctaSchema.optional(),
});

/* Main Service Schema */
export const serviceSchema = z.object({

    /* Basic Information */
    title: z.object({
        ar: z.string().trim().min(1, "اسم الخدمة بالعربية مطلوب"),

        en: z.string().trim().min(1, "اسم الخدمة بالإنجليزية مطلوب"),
    }),

    slug: z.string().trim().min(1, "Slug مطلوب")
        .regex(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            "Slug يجب أن يحتوي على حروف إنجليزية صغيرة وأرقام وشرطات فقط"
        ),

    shortDescription: z.object({
        ar: z.string().trim().min(15, "الوصف المختصر بالعربية مطلوب"),

        en: z.string().trim().min(15, "الوصف المختصر بالإنجليزية مطلوب"),
    }),

    mainDescription: z.object({
        ar: z.string().trim().min(15, "الوصف الرئيسي بالعربية مطلوب"),

        en: z.string().trim().min(15, "الوصف الرئيسي بالإنجليزية مطلوب"),
    }),

    coverImage: imageSchema,

    order: z.number().int("ترتيب الخدمة يجب أن يكون رقمًا صحيحًا").min(0, "ترتيب الخدمة لا يمكن أن يكون أقل من 0"),

    /* Content */
    content: z.object({
        main: contentMainSchema,
    }).optional(),
});


/* Optional Exports */
export {
    languageSchema,
    imageSchema,
    introductionSchema,
    galleryItemSchema,
    gallerySchema,
    featureItemSchema,
    featuresSchema,
    usageFieldItemSchema,
    usageFieldsSchema,
    ctaSchema,
    contentMainSchema,
};
