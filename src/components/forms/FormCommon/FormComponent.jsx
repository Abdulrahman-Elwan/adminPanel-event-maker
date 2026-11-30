import { useEffect, useState } from "react";
import { HiOutlinePhotograph, HiOutlineSave, HiOutlineRefresh, } from "react-icons/hi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { uploadToCloudinary } from "../../../utils/cloudinary";
import { toast } from "sonner";

export default function FormComponent({ initialData, onCancel, onSaved, schema, uploadFolder, onSubmitData,
    title = "محتوى Hero",
    description = "أدخل المحتوى الذي سيظهر للزائر.",
    imageLabel = "صورة Hero",
    titlePlaceholderAr = "اكتب عنوان الصفحة...",
    titlePlaceholderEn = "Enter page title...",
    descriptionPlaceholderAr = "اكتب وصف القسم...",
    descriptionPlaceholderEn = "Enter section description...",
}) {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, reset, formState: { errors }, } = useForm({
        defaultValues: {
            title_ar: "",
            title_en: "",
            description_ar: "",
            description_en: "",
        },
        resolver: schema ? zodResolver(schema) : undefined,
    });

    /* Image */
    function handleImageChange(e) {
        const file = e.target.files?.[0];
        if (!file) return;
        setImage(file);
        const imageUrl = URL.createObjectURL(file);
        setPreview(imageUrl);
    }

    /* Submit */
    async function handleFormSubmit(data) {
        try {
            setLoading(true);
            let imageData = null;
            if (image) {
                imageData = await uploadToCloudinary(image, uploadFolder);
            }

            const formData = {
                title: {
                    ar: data.title_ar,
                    en: data.title_en,
                },

                description: {
                    ar: data.description_ar,
                    en: data.description_en,
                },

                image:
                    imageData ||
                    initialData?.image || {
                        url: "",
                        public_id: "",
                    },
            };

            await onSubmitData(formData);

            toast.success("تم حفظ التغييرات بنجاح", { position: "top-center", duration: 3000, });

            if (onSaved) { await onSaved(); }
        } catch (error) {
            toast.error(`حدث خطأ أثناء حفظ التغييرات : ${error}`, { position: "top-center", duration: 3000, });
        } finally {
            setLoading(false);
        }
    }

    /* Reset */
    function handleReset() {
        reset({
            title_ar: initialData?.title?.ar || "",
            title_en: initialData?.title?.en || "",
            description_ar: initialData?.description?.ar || "",
            description_en: initialData?.description?.en || "",
        });
        setImage(null);
        setPreview(initialData?.image?.url || "");
        const fileInput = document.getElementById("form-component-image");
        if (fileInput) { fileInput.value = ""; }
    }

    /* Initial Data */
    useEffect(() => {
        if (!initialData) return;
        reset({
            title_ar: initialData.title?.ar || "",
            title_en: initialData.title?.en || "",
            description_ar: initialData.description?.ar || "",
            description_en: initialData.description?.en || "",
        });
        setPreview(initialData.image?.url || "");
        setImage(null);
    }, [initialData, reset]);

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)}>
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">

                {/* Header */}
                <div className="p-6 border-b">
                    <h2 className="text-xl font-bold text-slate-900">
                        {title}
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                        {description}
                    </p>
                </div>

                <div className="p-6 space-y-6">

                    {/* Titles */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                        {/* Arabic */}
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-slate-700">
                                العنوان بالعربية
                            </label>

                            <input
                                {...register("title_ar")}
                                dir="rtl"
                                placeholder={titlePlaceholderAr}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 transition"
                            />

                            {errors.title_ar && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.title_ar.message}
                                </p>
                            )}
                        </div>

                        {/* English */}
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-slate-700">
                                العنوان بالإنجليزية
                            </label>

                            <input
                                {...register("title_en")}
                                dir="ltr"
                                placeholder={titlePlaceholderEn}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 transition"
                            />

                            {errors.title_en && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.title_en.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Descriptions */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                        {/* Arabic */}
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-slate-700">
                                الوصف بالعربية
                            </label>

                            <textarea
                                {...register("description_ar")}
                                dir="rtl"
                                rows={6}
                                placeholder={descriptionPlaceholderAr}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none resize-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 transition"
                            />

                            {errors.description_ar && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.description_ar.message}
                                </p>
                            )}
                        </div>

                        {/* English */}
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-slate-700">
                                الوصف بالإنجليزية
                            </label>

                            <textarea
                                {...register("description_en")}
                                dir="ltr"
                                rows={6}
                                placeholder={descriptionPlaceholderEn}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none resize-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 transition"
                            />

                            {errors.description_en && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.description_en.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Image */}
                    <div>
                        <label className="block mb-2 text-sm font-semibold text-slate-700">
                            {imageLabel}
                        </label>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                            {/* Preview */}
                            <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                                {preview ? (
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                                        <HiOutlinePhotograph size={50} />

                                        <p className="mt-3 text-sm">
                                            لا توجد صورة
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Upload */}
                            <div className="flex flex-col justify-center">
                                <label
                                    htmlFor="form-component-image"
                                    className="cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center hover:border-slate-500 hover:bg-slate-50 transition"
                                >
                                    <HiOutlinePhotograph size={45} className="mx-auto text-slate-500" />

                                    <p className="mt-3 font-semibold text-slate-700">
                                        اختر صورة
                                    </p>

                                    <p className="mt-1 text-sm text-slate-400">
                                        PNG, JPG أو WEBP
                                    </p>

                                    <input id="form-component-image" type="file" accept="image/png,image/jpeg,image/webp" onChange={handleImageChange} className="hidden" />
                                </label>

                                {image && (
                                    <p className="mt-3 text-sm text-slate-500">
                                        الصورة المختارة:{" "}
                                        <span className="font-medium text-slate-700">
                                            {image.name}
                                        </span>
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex flex-col sm:flex-row items-center justify-end gap-3 p-6 border-t bg-slate-50">

                    {/* Cancel */}
                    <button
                        type="button"
                        onClick={onCancel}
                        className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
                    >
                        إلغاء
                    </button>

                    {/* Reset */}
                    <button
                        type="button"
                        onClick={handleReset}
                        className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
                    >
                        <HiOutlineRefresh size={19} />
                        إعادة تعيين
                    </button>

                    {/* Save */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-br from-slate-500 to-slate-950 text-white px-7 py-3 text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition"
                    >
                        <HiOutlineSave size={19} />

                        {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
                    </button>
                </div>
            </div>
        </form>
    );
}