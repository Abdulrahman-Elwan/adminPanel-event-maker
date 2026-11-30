// src\Data\update\updateExhibition.jsx
import {
    doc,
    serverTimestamp,
    updateDoc,
} from "firebase/firestore";

import { db } from "../../firebase/firebase";
import { uploadToCloudinary } from "../../utils/cloudinary";
import CleanHtml from "../../utils/cleanHtml";

async function uploadMultipleFiles(files, folder) {
    if (!files || files.length === 0) {
        return [];
    }

    return await Promise.all(
        files.map(async (file) => {
            if (!(file instanceof File)) {
                return file;
            }

            return await uploadToCloudinary(file, folder);
        })
    );
}

export default async function updateExhibition(id, data) {
    if (!id) {
        throw new Error("Exhibition ID is required");
    }

    try {
        // Main Image
        let mainImage = null;

        if (data.main_image instanceof File) {
            mainImage = await uploadToCloudinary(
                data.main_image,
                "event-maker/exhibitions/main"
            );
        } else if (data.main_image) {
            mainImage = data.main_image;
        }

        // Main Video
        let mainVideo = null;

        if (data.main_video instanceof File) {
            mainVideo = await uploadToCloudinary(
                data.main_video,
                "event-maker/exhibitions/video"
            );
        } else if (data.main_video) {
            mainVideo = data.main_video;
        }

        // Hero Background Video
        let heroBackgroundVideo = null;

        if (data.hero_background_video instanceof File) {
            heroBackgroundVideo = await uploadToCloudinary(
                data.hero_background_video,
                "event-maker/exhibitions/hero-background"
            );
        } else if (data.hero_background_video) {
            heroBackgroundVideo = data.hero_background_video;
        }

        // Exhibition Logo
        let exhibitionLogo = null;

        if (data.exhibition_logo instanceof File) {
            exhibitionLogo = await uploadToCloudinary(
                data.exhibition_logo,
                "event-maker/exhibitions/logos"
            );
        } else if (data.exhibition_logo) {
            exhibitionLogo = data.exhibition_logo;
        }

        // Portfolio PDF
        let portfolioPdf = null;

        if (data.portfolio_pdf instanceof File) {
            portfolioPdf = await uploadToCloudinary(
                data.portfolio_pdf,
                "event-maker/exhibitions/portfolio"
            );
        } else if (data.portfolio_pdf) {
            portfolioPdf = data.portfolio_pdf;
        }

        // Partners
        const partners = await uploadMultipleFiles(
            data.partners,
            "event-maker/exhibitions/partners"
        );

        // Gallery
        const gallery = await uploadMultipleFiles(
            data.gallery,
            "event-maker/exhibitions/gallery"
        );

        // Speakers
        const speakers = await Promise.all(
            (data.speakers || []).map(async (speaker) => {
                let image = null;

                if (speaker.image instanceof File) {
                    image = await uploadToCloudinary(
                        speaker.image,
                        "event-maker/exhibitions/speakers"
                    );
                } else if (speaker.image) {
                    image = speaker.image;
                }

                return {
                    ...speaker,
                    image,
                };
            })
        );

        // Prepare Data
        const exhibitionData = {
            title: data.title,

            description: {
                ar: CleanHtml(data.description?.ar),
                en: CleanHtml(data.description?.en),
            },

            about_section: data.about_section,
            version: data.version,
            slug: data.slug,
            meta: data.meta,
            series_ids: data.series_ids || [],
            start_date: data.start_date,
            end_date: data.end_date,
            location: data.location,

            category_ids: data.category_ids || [],
            sector_ids: data.sector_ids || [],

            speakers,
            partners,
            stats: data.stats || [],

            main_image: mainImage,
            main_video: mainVideo,
            hero_background_video: heroBackgroundVideo,

            exhibition_logo: exhibitionLogo,
            portfolio_pdf: portfolioPdf,

            gallery,

            is_active: data.is_active ?? true,

            updated_at: serverTimestamp(),
        };

        const exhibitionRef = doc(
            db,
            "exhibitions",
            id
        );

        await updateDoc(
            exhibitionRef,
            exhibitionData
        );

        return {
            id,
            ...exhibitionData,
        };
    } catch (error) {
        console.error("Error Updating Exhibition:", error);
        throw error;
    }
}