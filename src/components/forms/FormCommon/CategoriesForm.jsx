import { useEffect } from "react";
import { CategoriesSchema } from "../../../schema/Categories.schema";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function CategoriesForm({
    category,
    onSuccess,
    onCancel,
    saveData,
    addTitle = "إضافة تصنيف جديد",
    editTitle = "تعديل التصنيف",
    formDescriptionAdd = "قم بإضافة بيانات التصنيف باللغتين",
    formDescriptionEdit = "قم بتعديل بيانات التصنيف",
    successAddMessage = "تم إضافة التصنيف بنجاح",
    successEditMessage = "تم تعديل التصنيف بنجاح",
    errorAddMessage = "حدث خطأ أثناء إضافة التصنيف",
    errorEditMessage = "حدث خطأ أثناء تعديل التصنيف",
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


    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: CategoriesSchema.defaultValues,
        resolver: CategoriesSchema.resolver,
    });

    useEffect(() => {
        if (category) {
            reset({
                title: {
                    ar: category.title?.ar || "",
                    en: category.title?.en || "",
                },

                slug: category.slug || "",

                meta_description: {
                    ar: category.meta_description?.ar || "",
                    en: category.meta_description?.en || "",
                },
            });

        } else {

            reset(CategoriesSchema.defaultValues);

        }

    }, [category, reset]);

    const onSubmit = async (data) => {

        try {

            await saveData(data, category?.id || null);

            toast.success(
                category
                    ? successEditMessage
                    : successAddMessage,
                {
                    position: "top-center",
                    duration: 3000,
                }
            );

            reset(CategoriesSchema.defaultValues);

            await onSuccess();

        } catch (error) {

            console.error("Error saving category:", error);

            toast.error(
                category
                    ? errorEditMessage
                    : errorAddMessage,
                {
                    position: "top-center",
                    duration: 3000,
                }
            );

        }

    };

    return (

        <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white rounded-2xl border border-slate-200 p-6"
        >

            <div className="mb-6">

                <h2 className="text-xl font-bold">
                    {category ? editTitle : addTitle}
                </h2>

                <p className="text-slate-500 text-sm mt-1">
                    {category
                        ? formDescriptionEdit
                        : formDescriptionAdd
                    }
                </p>

            </div>


            <hr className="mb-3" />


            <div className="grid md:grid-cols-2 gap-5">

                {/* Arabic Name */}
                <div>

                    <label className="block mb-2 font-medium">
                        {categoryNameArLabel}
                    </label>

                    <input
                        {...register("title.ar")}
                        type="text"
                        placeholder={categoryNameArPlaceholder}
                        className="w-full border border-slate-300 rounded-xl px-4 py-3"
                    />

                    {errors.title?.ar && (

                        <p className="text-red-600 text-sm mt-1">
                            {errors.title.ar.message}
                        </p>

                    )}

                </div>


                {/* English Name */}
                <div>

                    <label className="block mb-2 font-medium">
                        {categoryNameEnLabel}
                    </label>

                    <input
                        {...register("title.en")}
                        type="text"
                        placeholder={categoryNameEnPlaceholder}
                        dir="ltr"
                        className="w-full border border-slate-300 rounded-xl px-4 py-3"
                    />

                    {errors.title?.en && (

                        <p className="text-red-600 text-sm mt-1">
                            {errors.title.en.message}
                        </p>

                    )}

                </div>


                {/* Slug */}
                <div className="md:col-span-2">

                    <label className="block mb-2 font-medium">
                        Slug
                    </label>

                    <input
                        {...register("slug")}
                        type="text"
                        placeholder={slugPlaceholder}
                        dir="ltr"
                        className="w-full border border-slate-300 rounded-xl px-4 py-3"
                    />

                    {errors.slug && (

                        <p className="text-red-600 text-sm mt-1">
                            {errors.slug.message}
                        </p>

                    )}

                    <p className="text-xs text-slate-500 mt-2">
                        {slugDescription}
                    </p>

                </div>


                {/* Meta Arabic */}
                <div>

                    <label className="block mb-2 font-medium">
                        {metaArLabel}
                    </label>

                    <textarea
                        {...register("meta_description.ar")}
                        rows={4}
                        placeholder={metaArPlaceholder}
                        className="w-full border border-slate-300 rounded-xl px-4 py-3 resize-none"
                    />

                    {errors.meta_description?.ar && (

                        <p className="text-red-600 text-sm mt-1">
                            {errors.meta_description.ar.message}
                        </p>

                    )}

                </div>


                {/* Meta English */}
                <div>

                    <label className="block mb-2 font-medium">
                        {metaEnLabel}
                    </label>

                    <textarea
                        {...register("meta_description.en")}
                        rows={4}
                        placeholder={metaEnPlaceholder}
                        dir="ltr"
                        className="w-full border border-slate-300 rounded-xl px-4 py-3 resize-none"
                    />

                    {errors.meta_description?.en && (

                        <p className="text-red-600 text-sm mt-1">
                            {errors.meta_description.en.message}
                        </p>

                    )}

                </div>

            </div>


            {/* Buttons */}
            <div className="flex justify-end mt-6 gap-3">

                <button
                    type="button"
                    onClick={onCancel}
                    disabled={isSubmitting}
                    className="cursor-pointer px-5 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 transition disabled:opacity-50"
                >
                    إلغاء
                </button>


                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="cursor-pointer px-6 py-3 rounded-xl text-white bg-linear-to-br from-slate-500 to-slate-900 hover:opacity-90 transition disabled:opacity-50"
                >

                    {isSubmitting
                        ? "جاري الحفظ..."
                        : category
                            ? "حفظ التعديلات"
                            : "حفظ التصنيف"
                    }

                </button>

            </div>

        </form>

    );


}
