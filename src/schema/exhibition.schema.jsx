// src/schema/exhibition.schema.js

export const exhibitionDefaultValues = {
    title: {
        ar: "",
        en: "",
    },
    description: {
        ar: "",
        en: "",
    },
    about_section: {
        cards: [],
    },
    version: "",
    slug: "",
    meta: {
        ar: "",
        en: "",
    },
    series_id: [],
    start_date: "",
    end_date: "",
    location: {
        address: {
            ar: "",
            en: "",
        },
        google_map: "",
    },
    category_ids: [],
    sector_ids: [],
    speakers: [],
    partners: [],
    stats: [],
    main_image: null,
    main_video: null,
    hero_background_video: null,
    exhibition_logo: null,
    portfolio_pdf: null,
    gallery: [],
};

export const speakerSchema = {
    name: {
        ar: "",
        en: "",
    },
    title: {
        ar: "",
        en: "",
    },
    image: null,
};

export const partnerSchema = null;

export const statSchema = {
    title: {
        ar: "",
        en: "",
    },
    value: "",
};

export const aboutCardSchema = {
    icon: "",
    title: {
        ar: "",
        en: "",
    },
    description: {
        ar: "",
        en: "",
    },
};