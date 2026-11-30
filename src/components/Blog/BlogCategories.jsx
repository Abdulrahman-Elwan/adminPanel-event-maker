import PageCategories from "../common/pageCategories";
import getBlogCategories from "../../Data/Get/Blog/getBlogCategories";
import putBlogCategories from "../../Data/Put/Blog/putBlogCategories";
import deleteDataCategories from "../../Data/Delete/deleteDataCategories";

export default function BlogCategories() {
    return (
        <PageCategories
            getData={getBlogCategories}
            saveData={putBlogCategories}
            deleteData={deleteDataCategories}
            collectionName="blog_categories"

            breadcrumbTitle="المدونة"
            breadcrumbLink="/adminPanel/blog"

            pageTitle="تصنيفات المقالات"
            pageDescription="إضافة وتعديل وحذف تصنيفات المقالات"

            addButtonText="+ إضافة تصنيف"
            addTitle="إضافة تصنيف جديد"
            editTitle="تعديل التصنيف"

            tableEmptyText="لا توجد تصنيفات مضافة حتى الآن."
            loadingText="جاري تحميل التصنيفات..."

            successAddMessage="تم إضافة التصنيف بنجاح"
            successEditMessage="تم تعديل التصنيف بنجاح"
            successDeleteMessage="تم حذف التصنيف بنجاح"

            errorLoadMessage="حدث خطأ أثناء تحميل التصنيفات"
            errorAddMessage="حدث خطأ أثناء إضافة التصنيف"
            errorEditMessage="حدث خطأ أثناء تعديل التصنيف"
            errorDeleteMessage="حدث خطأ أثناء حذف التصنيف"

            formDescriptionAdd="إضافة تصنيف جديد للمقالات"
            formDescriptionEdit="تعديل بيانات التصنيف"

            deleteConfirmMessage="هل أنت متأكد من حذف هذا التصنيف؟"

            categoryNameArLabel="اسم التصنيف بالعربية"
            categoryNameEnLabel="اسم التصنيف بالإنجليزية"

            categoryNameArPlaceholder="أدخل اسم التصنيف بالعربية"
            categoryNameEnPlaceholder="أدخل اسم التصنيف بالإنجليزية"

            slugPlaceholder="مثال: exhibitions"

            metaArLabel="الوصف التعريفي بالعربية"
            metaEnLabel="الوصف التعريفي بالإنجليزية"

            metaArPlaceholder="أدخل الوصف التعريفي بالعربية"
            metaEnPlaceholder="أدخل الوصف التعريفي بالإنجليزية"

            slugDescription="يُستخدم الـ Slug في رابط صفحة التصنيف ويُفضل أن يكون باللغة الإنجليزية."
        />
    );

}