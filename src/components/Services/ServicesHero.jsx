import { useEffect, useState } from "react";
import { toast } from "sonner";
import PageHeroSection from "../common/PageHeroSection";
import FormComponent from "../forms/FormCommon/FormComponent";
import { heroSchema } from "../../schema/hero.schema";
import getServicesHero from "../../Data/Get/Services/getServicesHero";
import putServicesHero from "../../Data/Put/Services/putServicesHero";

export default function ServicesHero() {
    const [heroData, setHeroData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    async function fetchHero() {
        try {
            setLoading(true);
            const data = await getServicesHero();
            setHeroData(data || null);
        } catch (error) {
            toast.error(`حدث خطأ أثناء تحميل بيانات Hero : ${error}`, { position: "top-center", duration: 3000,});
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
                onSubmitData: putServicesHero,
                uploadFolder: "event-maker/services/hero",
            }}
            pageTitle="إدارة القسم الرئيسي"
            pageDescription="تعديل العنوان والوصف والصورة الرئيسية الخاصة بصفحة الخدمات."
            breadcrumbPath="/adminPanel/services"
            breadcrumbLabel="الخدمات"
            contentTitle="محتوى Hero"
            contentDescription="إدارة المحتوى الرئيسي لصفحة الخدمات"
            previewLabelAr="الخدمات"
            previewLabelEn="Services"
        />
    );
}