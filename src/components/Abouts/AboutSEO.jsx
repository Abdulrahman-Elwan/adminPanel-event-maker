import PageSeo from "../common/pageSeo";
import SeoForm from "../forms/FormCommon/seoForm";
import getAboutSeo from "../../Data/Get/About/getAboutSeo";
import putAboutSeo from "../../Data/Put/About/putAboutSeo";

export default function AboutSEO() {
    return (
        <PageSeo
            getData={getAboutSeo}
            saveData={putAboutSeo}
            FormComponent={SeoForm}
            breadcrumbTitle="من نحن"
            breadcrumbLink="/adminPanel/about"
            pageTitle="إدارة SEO لمن نحن"
            pageDescription="إدارة بيانات تحسين محركات البحث الخاصة بصفحة من نحن."
            sectionTitle="بيانات SEO لمن نحن"
            emptyDescription="لم تتم إضافة بيانات SEO لصفحة من نحن بعد."
            arabicFallbackTitle="من نحن"
            englishFallbackTitle="About Us"
        />
    );
}