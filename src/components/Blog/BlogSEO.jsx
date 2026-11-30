import PageSeo from "../common/pageSeo";
import SeoForm from "../forms/FormCommon/seoForm";
import getBlogSeo from "../../Data/Get/Blog/getBlogSeo";
import putBlogSeo from "../../Data/Put/Blog/putBlogSeo";

export default function BlogSEO() {
    return (
        <PageSeo
            getData={getBlogSeo}
            saveData={putBlogSeo}
            FormComponent={SeoForm}
            breadcrumbTitle="المدونة"
            breadcrumbLink="/adminPanel/blog"
            pageTitle="إدارة SEO للمدونة"
            pageDescription="إدارة بيانات تحسين محركات البحث الخاصة بصفحة المدونة."
            sectionTitle="بيانات SEO للمدونة"
            emptyDescription="لم تتم إضافة بيانات SEO لصفحة المدونة بعد."
            arabicFallbackTitle="المدونة"
            englishFallbackTitle="Blog"
        />
    );
}
