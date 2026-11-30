import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import { exhibitionDefaultValues } from "../../schema/exhibition.schema";
import { exhibitionValidationSchema } from "../../validation/exhibition.validation";

import useCategories from "../../hooks/useCategories";
import useSectors from "../../hooks/useSectors";
import useExhibitionSeries from "../../hooks/useExhibitionSeries";

import putExhibition from "../../Data/Put/putExhibition";
import updateExhibition from "../../Data/update/updateExhibition";
import putExhibitionSeries from "../../Data/Put/putExhibitionSeries";

import SubmitOverlay from "../ui/SubmitOverlay";

import BasicInfoSection from "../Exhibitions/componentsForm/BasicInfoSection";
import DescriptionSection from "../Exhibitions/componentsForm/DescriptionSection";
import AboutCardsSection from "../Exhibitions/componentsForm/AboutCardsSection";
import MetaSection from "../Exhibitions/componentsForm/MetaSection";
import MediaSection from "../Exhibitions/componentsForm/MediaSection";
import DatesCategoriesSection from "../Exhibitions/componentsForm/Dates&CategoriesSection";
import SpeakersSection from "../Exhibitions/componentsForm/SpeakersSection";
import PartnersSection from "../Exhibitions/componentsForm/PartnersSection";
import StatsSection from "../Exhibitions/componentsForm/StatsSection";

export default function ExhibitionForm({ exhibitionData = null }) {
    const navigate = useNavigate();

    const mainImageInputRef = useRef(null);
    const galleryInputRef = useRef(null);
    const logoInputRef = useRef(null);
    const pdfInputRef = useRef(null);
    const heroBackgroundVideoInputRef = useRef(null);

    const { categories, loadingCategories } = useCategories();
    const { sectors, loadingSectors } = useSectors();

    const {
        series,
        loadingSeries,
        refreshSeries,
    } = useExhibitionSeries();

    const categoryOptions = categories?.map((category) => ({
        value: category.id,
        label: category.title?.ar || category.title?.en || "تصنيف بدون اسم",
    }));

    const sectorOptions = sectors?.map((sector) => ({
        value: sector.id,
        label: sector.title?.ar || sector.title?.en || "قطاع بدون اسم",
    }));

    const seriesOptions = series
        .filter((item) => item.is_active !== false)
        .map((item) => ({
            value: item.id,
            label: item.title?.ar || item.title?.en || "سلسلة بدون اسم",
            titleEn: item.title?.en || "",
        }));

    const {
        register,
        handleSubmit,
        control,
        reset,
        watch,
        setValue,
        getValues,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: exhibitionDefaultValues,
        resolver: zodResolver(exhibitionValidationSchema),
    });

    // Create a new exhibition series
    async function handleCreateSeries(title) {
        try {
            const newSeries = await putExhibitionSeries({ title });

            await refreshSeries();

            const currentSeriesIds = getValues("series_ids") || [];

            setValue(
                "series_ids",
                [...new Set([...currentSeriesIds, newSeries.id])],
                {
                    shouldValidate: true,
                    shouldDirty: true,
                }
            );

            toast.success("تم إنشاء سلسلة المعرض واختيارها بنجاح", {
                position: "top-center",
                duration: 3000,
            });

            return newSeries;
        } catch (error) {
            console.error("Error creating exhibition series:", error);

            toast.error("حدث خطأ أثناء إنشاء سلسلة المعرض", {
                position: "top-center",
                duration: 3000,
            });

            throw error;
        }
    }

    async function onSubmit(data) {
        try {
            if (exhibitionData?.id) {
                await updateExhibition(exhibitionData.id, data);

                toast.success("تم تعديل المعرض بنجاح", {
                    position: "top-center",
                    duration: 3000,
                });

                navigate("/adminPanel/exhibitions/manage");
                reset();
            } else {
                await putExhibition(data);

                toast.success("تم إضافة المعرض بنجاح", {
                    position: "top-center",
                    duration: 3000,
                });

                reset();
            }
        } catch (error) {
            console.error("Error saving exhibition:", error);

            toast.error(
                exhibitionData?.id
                    ? "حدث خطأ أثناء تعديل المعرض"
                    : "حدث خطأ أثناء إضافة المعرض",
                {
                    position: "top-center",
                    duration: 3000,
                }
            );
        }
    }

    useEffect(() => {
        if (!exhibitionData) return;

        reset({
            ...exhibitionDefaultValues,
            ...exhibitionData,

            series_ids: exhibitionData.series_ids || (exhibitionData.series_id ? [exhibitionData.series_id] : []),

            description: {
                ar: exhibitionData.description?.ar || "",
                en: exhibitionData.description?.en || "",
            },

            meta: {
                ar: exhibitionData.meta?.ar || "",
                en: exhibitionData.meta?.en || "",
            },

            exhibition_logo: exhibitionData.exhibition_logo || null,
            portfolio_pdf: exhibitionData.portfolio_pdf || null,
        });
    }, [exhibitionData, reset]);

    return (
        <>
            <SubmitOverlay isOpen={isSubmitting} />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <BasicInfoSection
                    register={register}
                    errors={errors}
                />

                <DescriptionSection
                    control={control}
                    errors={errors}
                />

                <AboutCardsSection
                    control={control}
                    register={register}
                    errors={errors}
                />

                <MetaSection
                    register={register}
                    errors={errors}
                />

                <MediaSection
                    control={control}
                    errors={errors}
                    mainImageInputRef={mainImageInputRef}
                    galleryInputRef={galleryInputRef}
                    logoInputRef={logoInputRef}
                    pdfInputRef={pdfInputRef}
                    heroBackgroundVideoInputRef={heroBackgroundVideoInputRef}
                />

                <DatesCategoriesSection
                    register={register}
                    control={control}
                    errors={errors}
                    categoryOptions={categoryOptions}
                    sectorOptions={sectorOptions}
                    loadingCategories={loadingCategories}
                    loadingSectors={loadingSectors}
                    seriesOptions={seriesOptions}
                    loadingSeries={loadingSeries}
                    onCreateSeries={handleCreateSeries}
                />

                <SpeakersSection
                    control={control}
                    register={register}
                    errors={errors}
                />

                <PartnersSection
                    control={control}
                    watch={watch}
                    setValue={setValue}
                    errors={errors}
                />

                <StatsSection
                    control={control}
                    register={register}
                    errors={errors}
                />

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="cursor-pointer bg-linear-to-br from-slate-500 to-slate-900 text-white px-8 py-3 rounded-xl hover:opacity-95 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                    {isSubmitting && (
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    )}

                    {isSubmitting ? "جاري رفع المعرض..." : "حفظ المعرض"}
                </button>
            </form>
        </>
    );
}