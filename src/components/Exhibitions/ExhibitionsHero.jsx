import { useEffect, useState } from "react";
import { toast } from "sonner";

import PageHeroSection from "../common/PageHeroSection";
import FormComponent from "../forms/FormCommon/FormComponent";

import getExhibitionsHero from "../../Data/Get/getExhibitionsHero";
import putExhibitionsHero from "../../Data/Put/putExhibitionsHero";

import { heroSchema } from "../../schema/hero.schema";

export default function ExhibitionsHero() {
    const [heroData, setHeroData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    async function fetchHero() {
        try {
            setLoading(true);

            const data = await getExhibitionsHero();

            setHeroData(data?.hero || null);
        } catch (error) {
            toast.error(
                `حدث خطأ أثناء تحميل بيانات Hero: ${error}`,
                {
                    position: "top-center",
                    duration: 3000,
                }
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchHero();
    }, []);

    return (
        <PageHeroSection
            data={heroData}
            loading={loading}
            isEditing={isEditing}
            onEdit={() => setIsEditing(true)}
            onCancel={() => setIsEditing(false)}
            onSaved={async () => {
                await fetchHero();
                setIsEditing(false);
            }}
            FormComponent={FormComponent}
            formProps={{
                schema: heroSchema,
                onSubmitData: putExhibitionsHero,
                uploadFolder: "event-maker/exhibitions/hero",
                title: "محتوى Hero صفحة المعارض",
                description: "إدارة العنوان والوصف والصورة الرئيسية الخاصة بصفحة المعارض.",
                imageLabel: "صورة Hero المعارض",
                titlePlaceholderAr: "اكتب عنوان صفحة المعارض...",
                titlePlaceholderEn: "Enter exhibitions page title...",
                descriptionPlaceholderAr: "اكتب وصف صفحة المعارض...",
                descriptionPlaceholderEn: "Enter exhibitions page description...",
            }}
            headerBadge="Hero Section"
            pageTitle="إدارة Hero المعارض"
            pageDescription="إدارة المحتوى الرئيسي والصورة التي تظهر في بداية صفحة المعارض."
            breadcrumbPath="/adminPanel/exhibitions"
            breadcrumbLabel="المعارض"
            previewLabelAr="المعارض"
            previewLabelEn="Exhibitions"
            contentTitle="محتوى Hero المعارض"
            contentDescription="إدارة العنوان والوصف والصورة الرئيسية باللغتين العربية والإنجليزية."
        />
    );
}