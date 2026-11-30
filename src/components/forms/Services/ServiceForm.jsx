import { useEffect, useState } from "react";
import { HiOutlineRefresh, HiOutlineSave, } from "react-icons/hi";
import { useForm, FormProvider, } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { uploadToCloudinary } from "../../../utils/cloudinary";
import { defaultValues, serviceSchema, } from "../../../schema/Services/serviceSchema";
import ServiceBasicInfo from "../../Services/ServicesComponents/ServiceBasicInfo";
import ServiceSettings from "../../Services/ServicesComponents/ServiceDescription";
import ServiceSections from "../../Services/ServicesComponents/SectionOption";
import { toast } from "sonner";

const OPTIONAL_SECTIONS = ["introduction", "gallery", "features", "usageFields", "cta",];

const EMPTY_ACTIVE_SECTIONS = {
    introduction: false,
    gallery: false,
    features: false,
    usageFields: false,
    cta: false,
};

const SECTION_PATHS = {
    introduction: "content.main.introduction",
    gallery: "content.main.gallery",
    features: "content.main.features",
    usageFields: "content.main.usageFields",
    cta: "content.main.cta",
};

const SECTION_DEFAULTS = {
    introduction: {
        title: {
            ar: "",
            en: "",
        },

        description: {
            ar: "",
            en: "",
        },

        images: [],
    },

    gallery: [],

    features: {
        title: {
            ar: "",
            en: "",
        },

        description: {
            ar: "",
            en: "",
        },

        items: [],
    },

    usageFields: {
        images: [],
        items: [],
    },

    cta: {
        ar: "",
        en: "",
    },
};

const hasOwnProperty = (object, property) => { return Object.prototype.hasOwnProperty.call(object || {}, property) };

export default function ServiceForm({ initialData = null, onSubmit, loading = false, }) {
    const isEditMode = Boolean(initialData);
    const [activeSections, setActiveSections] = useState(EMPTY_ACTIVE_SECTIONS);
    const [uploadingImage, setUploadingImage] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const methods = useForm({
        defaultValues: structuredClone(defaultValues),
        resolver: zodResolver(serviceSchema),
    });

    const { handleSubmit, setValue, reset, unregister, } = methods;

    const getFormData = (data) => {
        const main = data?.content?.main || {};
        const normalizedMain = {};

        if (hasOwnProperty(main, "introduction")) {
            normalizedMain.introduction = {
                title: {
                    ar:
                        main.introduction?.title?.ar || "",

                    en:
                        main.introduction?.title?.en || "",
                },

                description: {
                    ar:
                        main.introduction?.description?.ar || "",

                    en:
                        main.introduction?.description?.en || "",
                },

                images:
                    Array.isArray(main.introduction?.images)
                        ? main.introduction.images
                        : [],
            };
        }

        if (hasOwnProperty(main, "gallery")) {
            normalizedMain.gallery =
                Array.isArray(main.gallery)
                    ? main.gallery
                    : [];
        }

        if (hasOwnProperty(main, "features")) {
            normalizedMain.features = {

                title: {
                    ar:
                        main.features?.title?.ar || "",

                    en:
                        main.features?.title?.en || "",
                },

                description: {
                    ar:
                        main.features?.description?.ar || "",

                    en:
                        main.features?.description?.en || "",
                },

                items:
                    Array.isArray(main.features?.items)
                        ? main.features.items
                        : [],
            };
        }

        if (hasOwnProperty(main, "usageFields")) {
            normalizedMain.usageFields = {

                images:
                    Array.isArray(main.usageFields?.images)
                        ? main.usageFields.images
                        : [],

                items:
                    Array.isArray(main.usageFields?.items)
                        ? main.usageFields.items
                        : [],
            };
        }

        if (hasOwnProperty(main, "cta")) {
            normalizedMain.cta = {
                ar:
                    main.cta?.ar || "",

                en:
                    main.cta?.en || "",
            };
        }

        return {
            title: {
                ar:
                    data?.title?.ar || "",

                en:
                    data?.title?.en || "",
            },

            slug:
                data?.slug || "",

            shortDescription: {
                ar:
                    data?.shortDescription?.ar || "",

                en:
                    data?.shortDescription?.en || "",
            },

            mainDescription: {
                ar:
                    data?.mainDescription?.ar || "",

                en:
                    data?.mainDescription?.en || "",
            },

            coverImage: {
                url:
                    data?.coverImage?.url || "",

                public_id:
                    data?.coverImage?.public_id || "",
            },

            order:
                data?.order ?? 0,

            content: {
                main: normalizedMain,
            },
        };
    };

    const getActiveSections = (data) => {
        const main = data?.content?.main || {};

        return {
            introduction: hasOwnProperty(main, "introduction"),
            gallery: hasOwnProperty(main, "gallery"),
            features: hasOwnProperty(main, "features"),
            usageFields: hasOwnProperty(main, "usageFields"),
            cta: hasOwnProperty(main, "cta"),
        };
    };

    useEffect(() => {

        if (initialData) {
            const normalizedData = getFormData(initialData);
            const initialActiveSections = getActiveSections(initialData);

            reset(normalizedData);
            setActiveSections(initialActiveSections);

            return;
        }

        reset(structuredClone(defaultValues));

        setActiveSections({
            ...EMPTY_ACTIVE_SECTIONS,
        });

    }, [initialData, reset]);

    const toggleSection = (section) => {

        if (!OPTIONAL_SECTIONS.includes(section)) {
            return;
        }

        const path = SECTION_PATHS[section];
        const isCurrentlyActive = activeSections[section];

        if (isCurrentlyActive) {
            unregister(path);

            setActiveSections((prev) => ({
                ...prev,
                [section]: false,
            }));

            return;
        }

        setValue(
            path,
            structuredClone(SECTION_DEFAULTS[section]),
            {
                shouldDirty: true,
                shouldTouch: false,
                shouldValidate: false,
            }
        );

        setActiveSections((prev) => ({
            ...prev,
            [section]: true,
        }));
    };

    const handleSubmitForm = async (data) => {

        try {
            setUploadingImage(true);

            const galleryItems = data?.content?.main?.gallery || [];

            const uploadedGallery = await Promise.all(
                galleryItems.map(
                    async (item) => {

                        if (!(item instanceof File)) {
                            return item;
                        }

                        const uploaded =
                            await uploadToCloudinary(
                                item,
                                "event-maker/services/gallery"
                            );

                        return {
                            type:
                                item.type?.startsWith("video/")
                                    ? "video"
                                    : "image",

                            url:
                                uploaded.url,

                            public_id:
                                uploaded.public_id,
                        };
                    }
                )
            );

            const mainContent = {
                ...data?.content?.main,
            };

            if (activeSections.gallery) {
                mainContent.gallery = uploadedGallery;
            } else {
                delete mainContent.gallery;
            }

            OPTIONAL_SECTIONS.forEach(
                (section) => {
                    if (!activeSections[section]) {
                        delete mainContent[section];
                    }
                }
            );

            const payload = {
                ...data,

                coverImage: {
                    url: data?.coverImage?.url || "",
                    public_id: data?.coverImage?.public_id || "",
                },

                content: {
                    main: mainContent,
                },
            };

            if (onSubmit) {
                await onSubmit(payload);
            }

        } catch (error) {

            toast.error(
                `حدث خطأ أثناء حفظ الخدمة: ${error?.message || error}`,
                {
                    position: "top-center",
                    duration: 5000,
                }
            );

            throw error;

        } finally {
            setUploadingImage(false);
            setSubmitting(false);
        }
    };

    const handleSubmitError = (errors) => {
        console.log("ACTIVE SECTIONS:", activeSections);
        console.log("FORM ERRORS:", errors);
        console.log("FORM VALUES:", methods.getValues());
        setSubmitting(false);
    };

    const handleFormSubmit = async (event) => {

        setSubmitting(true);

        await handleSubmit(
            handleSubmitForm,
            handleSubmitError
        )(event);
    };

    const handleReset = () => {

        if (isEditMode) {
            const normalizedData = getFormData(initialData);
            const initialActiveSections = getActiveSections(initialData);

            reset(normalizedData);
            setActiveSections(initialActiveSections);

            return;
        }

        reset(structuredClone(defaultValues));

        setActiveSections({
            ...EMPTY_ACTIVE_SECTIONS,
        });
    };

    const isLoading =
        loading ||
        submitting ||
        uploadingImage;

    return (
        <FormProvider {...methods}>
            <form
                onSubmit={handleFormSubmit}
                dir="rtl"
            >

                <div className="space-y-6 p-2">

                    <ServiceBasicInfo />

                    <ServiceSettings />

                    <ServiceSections
                        activeSections={activeSections}
                        toggleSection={toggleSection}
                    />

                    <div className="sticky bottom-4 z-20">
                        <div className="flex flex-col-reverse gap-3 rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-lg backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/95 sm:flex-row sm:items-center sm:justify-between">

                            <button
                                type="button"
                                onClick={handleReset}
                                disabled={isLoading}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 sm:w-auto"
                            >
                                <HiOutlineRefresh className="h-5 w-5" />
                                إعادة تعيين
                            </button>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-gray-900 sm:w-auto"
                            >

                                {isLoading ? (
                                    <>
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white dark:border-gray-900/30 dark:border-t-gray-900" />
                                        جاري الحفظ...
                                    </>
                                ) : (
                                    <>
                                        <HiOutlineSave className="h-5 w-5" />
                                        {isEditMode
                                            ? "حفظ التعديلات"
                                            : "إضافة الخدمة"}
                                    </>
                                )}

                            </button>

                        </div>
                    </div>

                </div>

            </form>
        </FormProvider>
    );
}