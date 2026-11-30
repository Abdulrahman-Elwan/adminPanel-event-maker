import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HiOutlineSave, HiOutlineX } from "react-icons/hi";
import { toast } from "sonner";
import { seoSchema } from "../../../schema/common/seo.schema";

export default function SeoForm({
    initialData = null,
    onCancel,
    onSaved,
    saveData,
}) {
    const [isSaving, setIsSaving] = useState(false);

    const {
        register,
        reset,
        handleSubmit,
        watch,
        formState: {
            errors,
        },
    } = useForm({
        defaultValues: {
            title: {
                ar: "",
                en: "",
            },
            description: {
                ar: "",
                en: "",
            },
            keywords: {
                ar: "",
                en: "",
            },
        },
        resolver: zodResolver(seoSchema),
    });

    useEffect(() => {
        if (initialData) {
            reset({
                title: {
                    ar: initialData?.title?.ar || "",
                    en: initialData?.title?.en || "",
                },
                description: {
                    ar: initialData?.description?.ar || "",
                    en: initialData?.description?.en || "",
                },
                keywords: {
                    ar: initialData?.keywords?.ar || "",
                    en: initialData?.keywords?.en || "",
                },
            });
        }
    }, [initialData, reset]);

    const descriptionAr = watch("description.ar") || "";
    const descriptionEn = watch("description.en") || "";

    async function onSubmit(values) {
        if (isSaving) return;

        setIsSaving(true);

        try {
            const result = await saveData(values);

            toast.success("تم حفظ بيانات SEO بنجاح", {
                position: "top-center",
                duration: 3000,
            });

            onSaved?.(result);
        } catch (error) {
            console.error("SEO Save Error:", error);

            toast.error("حدث خطأ أثناء حفظ بيانات SEO", {
                position: "top-center",
                duration: 3000,
            });
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            <div className="p-3 px-4 rounded-2xl bg-white">
                {/* SEO Title */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-700">
                            عنوان SEO بالعربي
                        </label>

                        <input
                            type="text"
                            {...register("title.ar")}
                            placeholder="مثال: خدمات تنظيم المعارض والمؤتمرات"
                            className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition
                            ${errors.title?.ar
                                    ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                    : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                }`}
                        />

                        {errors.title?.ar && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.title.ar.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-700">
                            عنوان SEO بالإنجليزية
                        </label>

                        <input
                            type="text"
                            dir="ltr"
                            {...register("title.en")}
                            placeholder="Example: Exhibition & Event Management Services"
                            className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition
                            ${errors.title?.en
                                    ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                    : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                }`}
                        />

                        {errors.title?.en && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.title.en.message}
                            </p>
                        )}
                    </div>

                </div>

                {/* SEO Description */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-700">
                            وصف SEO بالعربي
                        </label>

                        <textarea
                            rows={5}
                            {...register("description.ar")}
                            placeholder="اكتب وصفًا مختصرًا وجذابًا للصفحة..."
                            className={`w-full rounded-lg border px-4 py-3 text-sm outline-none resize-none transition
                            ${errors.description?.ar
                                    ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                    : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                }`}
                        />

                        <div className="flex items-center justify-between mt-1">
                            {errors.description?.ar ? (
                                <p className="text-sm text-red-500">
                                    {errors.description.ar.message}
                                </p>
                            ) : (
                                <span />
                            )}

                            <span
                                className={`text-xs ${descriptionAr.length > 160
                                        ? "text-red-500"
                                        : "text-gray-500"
                                    }`}
                            >
                                {descriptionAr.length}/160
                            </span>
                        </div>
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-700">
                            وصف SEO بالإنجليزية
                        </label>

                        <textarea
                            rows={5}
                            dir="ltr"
                            {...register("description.en")}
                            placeholder="Write a short and engaging description for the page..."
                            className={`w-full rounded-lg border px-4 py-3 text-sm outline-none resize-none transition
                            ${errors.description?.en
                                    ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                    : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                }`}
                        />

                        <div className="flex items-center justify-between mt-1">
                            {errors.description?.en ? (
                                <p className="text-sm text-red-500">
                                    {errors.description.en.message}
                                </p>
                            ) : (
                                <span />
                            )}

                            <span
                                className={`text-xs ${descriptionEn.length > 160
                                        ? "text-red-500"
                                        : "text-gray-500"
                                    }`}
                            >
                                {descriptionEn.length}/160
                            </span>
                        </div>
                    </div>

                </div>

                {/* Keywords */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-700">
                            الكلمات المفتاحية بالعربي
                        </label>

                        <input
                            type="text"
                            {...register("keywords.ar")}
                            placeholder="معارض، مؤتمرات، تنظيم فعاليات، بوثات"
                            className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition
                            ${errors.keywords?.ar
                                    ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                    : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                }`}
                        />

                        {errors.keywords?.ar && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.keywords.ar.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-700">
                            الكلمات المفتاحية بالإنجليزية
                        </label>

                        <input
                            type="text"
                            dir="ltr"
                            {...register("keywords.en")}
                            placeholder="exhibitions, conferences, event management, booths"
                            className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition
                            ${errors.keywords?.en
                                    ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                    : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                }`}
                        />

                        {errors.keywords?.en && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.keywords.en.message}
                            </p>
                        )}
                    </div>

                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">

                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={isSaving}
                        className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <HiOutlineX className="text-lg" />
                        إلغاء
                    </button>
                )}

                <button
                    type="submit"
                    disabled={isSaving}
                    className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-br from-slate-500 to-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-500 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <HiOutlineSave className="text-lg" />

                    {isSaving ? "جاري الحفظ..." : "حفظ البيانات"}
                </button>

            </div>

        </form>
    );
}