import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import CategoriesTable from "../tables/CategoriesTable";
import CategoriesForm from "../forms/FormCommon/CategoriesForm";

export default function PageCategories({
    getData,
    saveData,
    deleteData,
    collectionName,
    breadcrumbTitle = "التصنيفات",
    breadcrumbLink = "/adminPanel",
    pageTitle = "إدارة التصنيفات",
    pageDescription = "إضافة وتعديل وحذف التصنيفات.",
    addButtonText = "+ إضافة تصنيف",
    addTitle = "إضافة تصنيف جديد",
    editTitle = "تعديل التصنيف",
    tableEmptyText = "لا توجد تصنيفات حتى الآن",
    loadingText = "جاري تحميل التصنيفات...",
    successAddMessage = "تم إضافة التصنيف بنجاح",
    successEditMessage = "تم تعديل التصنيف بنجاح",
    successDeleteMessage = "تم حذف التصنيف بنجاح",
    errorLoadMessage = "حدث خطأ أثناء تحميل التصنيفات",
    errorAddMessage = "حدث خطأ أثناء إضافة التصنيف",
    errorEditMessage = "حدث خطأ أثناء تعديل التصنيف",
    errorDeleteMessage = "حدث خطأ أثناء حذف التصنيف",
    formDescriptionAdd = "قم بإضافة بيانات التصنيف باللغتين",
    formDescriptionEdit = "قم بتعديل بيانات التصنيف",
    deleteConfirmMessage = "هل أنت متأكد من حذف هذا التصنيف؟",
    categoryNameArLabel = "اسم التصنيف بالعربي",
    categoryNameEnLabel = "Category Name",
    categoryNameArPlaceholder = "العقارات",
    categoryNameEnPlaceholder = "Real Estate",
    slugPlaceholder = "real-estate",
    metaArLabel = "Meta Description عربي",
    metaEnLabel = "Meta Description English",
    metaArPlaceholder = "وصف مختصر للتصنيف...",
    metaEnPlaceholder = "Short category description...",
    slugDescription = "يستخدم داخل الروابط ويجب أن يكون باللغة الإنجليزية فقط.",
}) {
    const [showForm, setShowForm] = useState(false);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const getCategories = useCallback(async () => {
        try {
            setLoading(true);

            const data = await getData();

            setCategories(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Error loading categories:", error);

            toast.error(`${errorLoadMessage}: ${error.message || error}`, {
                position: "top-center",
                duration: 3000,
            });

            setCategories([]);
        } finally {
            setLoading(false);
        }
    }, [getData, errorLoadMessage]);

    useEffect(() => {
        getCategories();
    }, [getCategories]);

    function handleAdd() {
        setSelectedCategory(null);
        setShowForm(true);
    }

    function handleEdit(category) {
        setSelectedCategory(category);
        setShowForm(true);
    }

    async function handleFormSuccess() {
        setShowForm(false);
        setSelectedCategory(null);
        await getCategories();
    }

    function handleCancel() {
        setShowForm(false);
        setSelectedCategory(null);
    }

    async function handleDelete(id) {
        const confirmed = window.confirm(deleteConfirmMessage);
        if (!confirmed) return;

        try {
            await deleteData(collectionName, id);
            setCategories((prevCategories) =>
                prevCategories.filter((category) => category.id !== id)
            );

            toast.success(successDeleteMessage, { position: "top-center", duration: 3000, });
        } catch (error) {
            toast.error(`${errorDeleteMessage}: ${error}`, { position: "top-center", duration: 3000, });
        }
    }

    return (
        <div className="p-4 md:p-6">
            <div className="space-y-6 mt-5 md:mt-0">

                {/* Header */}
                <div className="flex flex-col items-start md:flex-row md:items-center justify-between bg-linear-to-br from-slate-500 to-slate-900 border border-slate-200 text-white rounded-2xl p-6 mb-6 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">
                            {pageTitle}
                        </h1>

                        <p className="text-slate-300 mt-1">
                            {pageDescription}
                        </p>

                        <div className="flex items-center mt-3 gap-2 text-sm">

                            <Link to={breadcrumbLink} className="text-[15px] text-orange-500 hover:text-orange-500 font-medium">
                                {breadcrumbTitle}
                            </Link>

                            <span className="text-gray-300">
                                /
                            </span>

                            <span className="text-[15px] text-gray-300">
                                التصنيفات
                            </span>
                        </div>
                    </div>

                    <button type="button" onClick={handleAdd}
                        className="cursor-pointer w-full md:w-40 text-white px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-950 transition-colors duration-500 ease-in-out"
                    >
                        {addButtonText}
                    </button>
                </div>


                {/* Form */}
                {showForm && (
                    <CategoriesForm
                        category={selectedCategory}
                        onSuccess={handleFormSuccess}
                        onCancel={handleCancel}
                        saveData={saveData}
                        addTitle={addTitle}
                        editTitle={editTitle}
                        formDescriptionAdd={formDescriptionAdd}
                        formDescriptionEdit={formDescriptionEdit}
                        successAddMessage={successAddMessage}
                        successEditMessage={successEditMessage}
                        errorAddMessage={errorAddMessage}
                        errorEditMessage={errorEditMessage}
                        categoryNameArLabel={categoryNameArLabel}
                        categoryNameEnLabel={categoryNameEnLabel}
                        categoryNameArPlaceholder={categoryNameArPlaceholder}
                        categoryNameEnPlaceholder={categoryNameEnPlaceholder}
                        slugPlaceholder={slugPlaceholder}
                        metaArLabel={metaArLabel}
                        metaEnLabel={metaEnLabel}
                        metaArPlaceholder={metaArPlaceholder}
                        metaEnPlaceholder={metaEnPlaceholder}
                        slugDescription={slugDescription}
                    />
                )}

                {/* Table */}
                <CategoriesTable categories={categories} loading={loading} onEdit={handleEdit} onDelete={handleDelete} emptyText={tableEmptyText} loadingText={loadingText} />
            </div>
        </div>
    );
}
