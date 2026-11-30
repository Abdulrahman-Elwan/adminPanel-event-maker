import PageSeo from "../common/pageSeo";
import SeoForm from "../forms/FormCommon/seoForm";
import getExhibitionsSEO from "../../Data/Get/getExhibitionsSEO";
import putExhibitionsSEO from "../../Data/Put/putExhibitionsSEO";

export default function ExhibitionsSEO() {
    return (
        <PageSeo
            getData={getExhibitionsSEO}
            saveData={putExhibitionsSEO}
            FormComponent={SeoForm}
            breadcrumbTitle="المعارض"
            breadcrumbLink="/adminPanel/exhibitions"
            pageTitle="إدارة SEO للمعارض"
            pageDescription="إدارة بيانات تحسين محركات البحث الخاصة بصفحة المعارض."
            sectionTitle="بيانات SEO للمعارض"
            emptyDescription="لم تتم إضافة بيانات SEO لصفحة المعارض بعد."
            arabicFallbackTitle="المعارض"
            englishFallbackTitle="Exhibitions"
        />
    );
}