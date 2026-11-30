
import { z } from "zod";

const slideLanguageSchema = z.object({
    eyebrow: z.string().trim().min(1, "هذا الحقل مطلوب"),
    title: z.string().trim().min(1, "العنوان مطلوب"),
    description: z.string().trim().min(1, "الوصف مطلوب"),
    primaryButton: z.string().trim().min(1, "نص الزر الأساسي مطلوب"),
    secondaryButton: z.string().trim().min(1, "نص الزر الثانوي مطلوب"),
});

export const HeroSlideSchema = z.object({
    id: z.number().int().positive(),
    image: z.string().trim().min(1, "يجب اختيار صورة للشريحة"),
    ar: slideLanguageSchema,
    en: slideLanguageSchema,
    link1: z.string().trim().min(1, "رابط الزر الأساسي مطلوب"),
    link2: z.string().trim().min(1, "رابط الزر الثانوي مطلوب"),
});

export const MainHeroSchema = z.object({
    slides: z.array(HeroSlideSchema),
});

export default HeroSlideSchema;
