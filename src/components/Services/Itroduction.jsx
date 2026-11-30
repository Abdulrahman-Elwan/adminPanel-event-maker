import { useEffect, useState } from "react";
import { toast } from "sonner";
import PageContentSection from "../common/PageContentSection";
import { contentAboutSchema } from "../../schema/About/contentAbout.schema";
import getServicesContent from "../../Data/Get/Services/getServicesContent";
import putServicesContent from "../../Data/Put/Services/putServicesContent";

export default function Itroduction() {
    const [contentData, setContentData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        async function fetchContent() {
            try {
                const data = await getServicesContent();

                if (!isMounted) return;

                setContentData(data || null);
            } catch (error) {
                if (!isMounted) return;

                console.error("Error loading services content:", error);

                toast.error(`حدث خطأ أثناء تحميل البيانات: ${error.message || error}`, {
                    position: "top-center",
                    duration: 3000,
                });
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        fetchContent();

        return () => {
            isMounted = false;
        };
    }, []);


    return (
        <PageContentSection
            data={contentData}
            loading={loading}
            isEditing={isEditing}
            onEdit={() => setIsEditing(true)}
            onCancel={() => setIsEditing(false)}
            onSaved={(updatedData) => {
                setContentData(updatedData);
                setIsEditing(false);
            }}
            formProps={{
                schema: contentAboutSchema,
                onSubmitData: putServicesContent,
                uploadFolder: "event-maker/services/content",
                title: "محتوى services",
                description: "إدارة محتوى قسم الخدمات والصور الخاصة به.",
            }}
            sectionBadge="services Content"
            pageTitle="إدارة محتوى الخدمات"
            pageDescription="إدارة النصوص والصور الخاصة بقسم الخدمات."
            breadcrumbPath="/adminPanel/services"
            breadcrumbLabel="الخدمات"
            contentTitle="محتوى القسم"
            contentDescription="معاينة المحتوى الحالي"
            emptyTitle="لا يوجد محتوى"
            emptyDescription="لم تتم إضافة محتوى قسم الخدمات حتى الآن."
            imageLabels={[
                "الصورة الرئيسية",
                "الصورة الفرعية الأولى",
                "الصورة الفرعية الثانية",
            ]}
        />
    );
}