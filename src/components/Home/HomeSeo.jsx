
import PageSeo from "../common/pageSeo";
import SeoForm from "../forms/FormCommon/seoForm";
import getHomeSeo from "../../Data/Get/Home/getHomeSeo";
import putHomeSeo from "../../Data/Put/Home/putHomeSeo";

export default function HomeSeo() {
    return (
        <PageSeo
            getData={getHomeSeo}
            saveData={putHomeSeo}
            FormComponent={SeoForm}
            breadcrumbTitle="الصفحة الرئيسية"
            breadcrumbLink="/adminPanel/home"
            pageTitle="إدارة SEO للصفحة الرئيسية"
            pageDescription="إدارة بيانات تحسين محركات البحث الخاصة بالصفحة الرئيسية."
            sectionTitle="بيانات SEO للصفحة الرئيسية"
            emptyDescription="لم تتم إضافة بيانات SEO للصفحة الرئيسية بعد."
            arabicFallbackTitle="الصفحة الرئيسية"
            englishFallbackTitle="Home"
        />
    );
}
