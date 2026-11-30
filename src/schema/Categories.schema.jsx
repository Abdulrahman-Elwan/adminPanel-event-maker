import { zodResolver } from "@hookform/resolvers/zod";
import { categoryValidationSchema } from "../validation/Categories.validation";

export const CategoriesSchema = {
    defaultValues: {
        title: {
            ar: '',
            en: '',
        },
        slug: '',
        meta_description: {
            ar: '',
            en: '',
        },
    },
    resolver : zodResolver(categoryValidationSchema),
};