import PageCategories from "../common/pageCategories";
import getCategoriesData from "../../Data/Get/getCategories";
import putCategories from "../../Data/Put/putCategories"
import deleteDataCategories from "../../Data/Delete/deleteDataCategories"
export default function ExhibitionCategories() {
    return (
        <PageCategories
            getData={getCategoriesData}
            saveData={putCategories}
            deleteData={deleteDataCategories}
            collectionName="exhibition_categories"

            breadcrumbTitle="المعارض"
            breadcrumbLink="/adminPanel/exhibitions"

            pageTitle="تصنيفات المعارض"
            pageDescription="إضافة وتعديل وحذف تصنيفات المعارض"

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

            formDescriptionAdd="إضافة تصنيف جديد للمعارض"
            formDescriptionEdit="تعديل بيانات التصنيف"

            deleteConfirmMessage="هل أنت متأكد من حذف هذا التصنيف؟"

            categoryNameArLabel="اسم التصنيف بالعربية"
            categoryNameEnLabel="اسم التصنيف بالإنجليزية"

            categoryNameArPlaceholder="أدخل اسم التصنيف بالعربية"
            categoryNameEnPlaceholder="أدخل اسم التصنيف بالإنجليزية"

            slugPlaceholder="مثال: real-estate-exhibitions"

            metaArLabel="الوصف التعريفي بالعربية"
            metaEnLabel="الوصف التعريفي بالإنجليزية"

            metaArPlaceholder="أدخل الوصف التعريفي بالعربية"
            metaEnPlaceholder="أدخل الوصف التعريفي بالإنجليزية"

            slugDescription="يُستخدم الـ Slug في رابط صفحة التصنيف ويُفضل أن يكون باللغة الإنجليزية."
        />
    );

}