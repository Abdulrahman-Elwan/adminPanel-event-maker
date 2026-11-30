import PageSeo from "../common/pageSeo";
import SeoForm from "../forms/FormCommon/seoForm";
import getServicesSeo from "../../Data/Get/Services/getServicesSeo";
import putServicesSeo from "../../Data/Put/Services/putServicesSeo";

export default function ServiceSEO() {
    return (
        <PageSeo
            getData={getServicesSeo}
            saveData={putServicesSeo}
            FormComponent={SeoForm}
            breadcrumbTitle="الخدمات"
            breadcrumbLink="/adminPanel/services"
            pageTitle="إدارة SEO للخدمات"
            pageDescription="إدارة بيانات تحسين محركات البحث الخاصة بصفحة الخدمات."
            sectionTitle="بيانات SEO للخدمات"
            emptyDescription="لم تتم إضافة بيانات SEO للخدمات بعد."
            arabicFallbackTitle="خدماتنا"
            englishFallbackTitle="Our Services"
        />
    );
}