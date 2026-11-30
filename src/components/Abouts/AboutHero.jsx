import { useEffect, useState } from "react";
import { toast } from "sonner";

import PageHeroSection from "../common/PageHeroSection";
import FormComponent from "../forms/FormCommon/FormComponent";

import getAboutHero from "../../Data/Get/About/getAboutHero";
import putAboutHero from "../../Data/Put/About/putAboutHero";

import { heroSchema } from "../../schema/hero.schema";

export default function AboutHero() {
    const [heroData, setHeroData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    async function fetchHero() {
        try {
            setLoading(true);
            const data = await getAboutHero();
            setHeroData(data?.hero || null);
        } catch (error) {
            toast.error(`حدث خطأ أثناء تحميل بيانات Hero : ${error}`, { position: "top-center", duration: 3000, });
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
                onSubmitData: putAboutHero,
                uploadFolder: "event-maker/about/hero",
            }}
            headerBadge="Hero Section"
            pageTitle="إدارة القسم الرئيسي"
            pageDescription="تعديل العنوان والوصف والصورة الرئيسية الخاصة بصفحة من نحن."
            breadcrumbPath="/adminPanel/about"
            breadcrumbLabel="من نحن"
            contentTitle="محتوى Hero"
            contentDescription="إدارة المحتوى الرئيسي لصفحة من نحن"
            previewLabelAr="من نحن"
            previewLabelEn="About Us"
        />
    );
}