import { zodResolver } from "@hookform/resolvers/zod";
import { sectorsValidationSchema } from "../validation/Sectors.validation";

export const SectorsSchema = {
    defaultValues: {
        title: {
            ar: "",
            en: "",
        },

        slug: "",

        meta_description: {
            ar: "",
            en: "",
        },
    },

    resolver: zodResolver(sectorsValidationSchema),
};