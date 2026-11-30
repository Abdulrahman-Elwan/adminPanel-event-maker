
import { useEffect, useState } from "react";
import { toast } from "sonner";

import PageHeroSection from "../common/PageHeroSection";
import FormComponent from "../forms/FormCommon/FormComponent";

import getBlogHero from "../../Data/Get/Blog/getBlogHero";
import putBlogHero from "../../Data/Put/Blog/putBlogHero";

import { heroSchema } from "../../schema/hero.schema";

export default function BlogHero() {
    const [heroData, setHeroData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    async function fetchHero() {
        try {
            const data = await getBlogHero();
            setHeroData(data?.hero || null);
        } catch (error) {
            toast.error(
                `حدث خطأ أثناء تحميل بيانات Hero: ${
                    error?.message || error
                }`,
                {
                    position: "top-center",
                    duration: 3000,
                }
            );
        }
    }

    useEffect(() => {
        let isMounted = true;

        async function loadHero() {
            try {
                const data = await getBlogHero();

                if (isMounted) {
                    setHeroData(data?.hero || null);
                }
            } catch (error) {
                if (isMounted) {
                    toast.error(
                        `حدث خطأ أثناء تحميل بيانات Hero: ${
                            error?.message || error
                        }`,
                        {
                            position: "top-center",
                            duration: 3000,
                        }
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadHero();

        return () => {
            isMounted = false;
        };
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
                onSubmitData: putBlogHero,
                uploadFolder: "event-maker/blog/hero",
            }}
            headerBadge="Hero Section"
            pageTitle="إدارة القسم الرئيسي"
            pageDescription="تعديل العنوان والوصف والصورة الرئيسية الخاصة بصفحة المدونة."
            breadcrumbPath="/adminPanel/blog"
            breadcrumbLabel="المدونة"
            contentTitle="محتوى Hero"
            contentDescription="إدارة المحتوى الرئيسي لصفحة المدونة"
            previewLabelAr="المدونة"
            previewLabelEn="Blog"
        />
    );
}