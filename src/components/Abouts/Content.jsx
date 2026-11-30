import { useEffect, useState } from "react";
import { toast } from "sonner";
import PageContentSection from "../common/PageContentSection";
import getAboutContent from "../../Data/Get/About/getAboutContent";
import putAboutContent from "../../Data/Put/About/putAboutConten";
import { contentAboutSchema } from "../../schema/About/contentAbout.schema";

export default function Content() {
    const [contentData, setContentData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        async function fetchContent() {
            try {
                const data = await getAboutContent();

                if (!isMounted) return;

                setContentData(data || null);
            } catch (error) {
                if (!isMounted) return;

                console.error("Error loading About content:", error);

                toast.error(
                    `حدث خطأ أثناء تحميل البيانات: ${error.message || error}`,
                    {
                        position: "top-center",
                        duration: 3000,
                    }
                );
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
                onSubmitData: putAboutContent,
                uploadFolder: "event-maker/about/content",
                title: "محتوى About",
                description: "إدارة محتوى قسم من نحن والصور الخاصة به.",
            }}
            sectionBadge="About Content"
            pageTitle="إدارة محتوى من نحن"
            pageDescription="إدارة النصوص والصور الخاصة بقسم من نحن."
            breadcrumbPath="/adminPanel/about"
            breadcrumbLabel="من نحن"
            contentTitle="محتوى القسم"
            contentDescription="معاينة المحتوى الحالي"
            emptyTitle="لا يوجد محتوى"
            emptyDescription="لم تتم إضافة محتوى قسم من نحن حتى الآن."
            imageLabels={[
                "الصورة الرئيسية",
                "الصورة الفرعية الأولى",
                "الصورة الفرعية الثانية",
            ]}
        />
    );
}