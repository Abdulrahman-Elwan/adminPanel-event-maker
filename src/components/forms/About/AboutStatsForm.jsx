// src/components/forms/About/AboutStatsForm.jsx

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HiOutlinePlus, HiOutlineTrash, HiOutlineSave, HiOutlineX, } from "react-icons/hi";
import putAboutStats from "../../../Data/Put/About/putAboutStats";
import { toast } from "sonner";
import { aboutStatsSchema } from "../../../schema/About/aboutStatsSchema";

export default function AboutStatsForm({ initialData = null, onCancel, onSaved, }) {
    const [isSaving, setIsSaving] = useState(false);

    const { register, control, handleSubmit, formState: { errors, isSubmitting }, } = useForm({
        defaultValues: initialData || {
            title: {
                ar: "",
                en: "",
            },

            description: {
                ar: "",
                en: "",
            },

            stats: [
                {
                    title: {
                        ar: "",
                        en: "",
                    },
                    value: "",
                },
            ],
        },
        resolver: zodResolver(aboutStatsSchema),
    });
    const { fields, append, remove } = useFieldArray({
        control,
        name: "stats",
    });

    async function onSubmit(values) {
        if (isSaving) return;
        setIsSaving(true);
        try {
            const result = await putAboutStats(values);
            toast.success("تم حفظ الإحصائيات بنجاح", { position: "top-center", duration: 3000, });
            onSaved?.(result);
        } catch (error) {
            toast.error(`حدث خطأ أثناء الحفظ : ${error}`, { position: "top-center", duration: 3000, });
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-white rounded-3xl border border-slate-200 p-6 md:p-8">
            {/* Section Title */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold">
                    عنوان القسم
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                    {/* Arabic Title */}
                    <div className="space-y-2">
                        <input
                            {...register("title.ar")}
                            placeholder="العنوان بالعربية"
                            className={`w-full rounded-xl px-4 py-3 border outline-none transition ${errors.title?.ar
                                ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                : "border-slate-200 focus:border-slate-400"
                                }`}
                        />

                        {errors.title?.ar && (
                            <p className="text-sm text-red-500">
                                {errors.title.ar.message}
                            </p>
                        )}
                    </div>

                    {/* English Title */}
                    <div className="space-y-2">
                        <input
                            {...register("title.en")}
                            placeholder="Title English"
                            className={`w-full rounded-xl px-4 py-3 border outline-none transition ${errors.title?.en
                                ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                : "border-slate-200 focus:border-slate-400"
                                }`}
                        />

                        {errors.title?.en && (
                            <p className="text-sm text-red-500">
                                {errors.title.en.message}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Section Description */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold">
                    وصف القسم
                </h2>

                <div className="grid md:grid-cols-2 gap-4">
                    {/* Arabic Description */}
                    <div className="space-y-2">
                        <textarea
                            {...register("description.ar")}
                            placeholder="الوصف بالعربية"
                            rows={5}
                            className={`w-full rounded-xl px-4 py-3 border outline-none transition resize-none ${errors.description?.ar
                                ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                : "border-slate-200 focus:border-slate-400"
                                }`}
                        />

                        {errors.description?.ar && (
                            <p className="text-sm text-red-500">
                                {errors.description.ar.message}
                            </p>
                        )}
                    </div>

                    {/* English Description */}
                    <div className="space-y-2">
                        <textarea
                            {...register("description.en")}
                            placeholder="Description English"
                            rows={5}
                            className={`w-full rounded-xl px-4 py-3 border outline-none transition resize-none ${errors.description?.en
                                ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                : "border-slate-200 focus:border-slate-400"
                                }`}
                        />

                        {errors.description?.en && (
                            <p className="text-sm text-red-500">
                                {errors.description.en.message}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="space-y-5">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold">
                            الإحصائيات
                        </h2>

                        {errors.stats?.message && <p className="text-sm text-red-500 mt-1"> {errors.stats.message}</p>}
                    </div>

                    <button
                        type="button"
                        onClick={() => append({
                            title: {
                                ar: "",
                                en: "",
                            },
                            value: "",
                        })
                        }
                        className="cursor-pointer inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-950 transition-colors duration-500 ease-in-out text-white px-4 py-2 rounded-xl"
                    >
                        <HiOutlinePlus />
                        إضافة إحصائية
                    </button>
                </div>

                {fields.map((field, index) => (
                    <div key={field.id} className="border border-slate-200 rounded-2xl p-5 space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="font-semibold">
                                إحصائية #{index + 1}
                            </h3>

                            {fields.length > 1 && (
                                <button type="button" onClick={() => remove(index)} className="text-red-500 font-bold cursor-pointer bg-red-100 p-2 rounded-full hover:text-red-700 hover:bg-red-200 transition-colors duration-500">
                                    <HiOutlineTrash size={20} />
                                </button>
                            )}
                        </div>

                        <div className="grid md:grid-cols-3 gap-4">
                            {/* Arabic Stat Title */}
                            <div className="space-y-2">
                                <input {...register(`stats.${index}.title.ar`)}
                                    placeholder="العنوان عربي"
                                    className={`w-full border rounded-xl px-4 py-3 outline-none transition ${errors.stats?.[index]?.title?.ar ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-200 focus:border-slate-400"}`}
                                />

                                {errors.stats?.[index]?.title?.ar && <p className="text-sm text-red-500"> {errors.stats[index].title.ar.message}</p>}
                            </div>

                            {/* English Stat Title */}
                            <div className="space-y-2">
                                <input {...register(`stats.${index}.title.en`)}
                                    placeholder="Title English"
                                    className={`w-full border rounded-xl px-4 py-3 outline-none transition ${errors.stats?.[index]?.title?.en ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-200 focus:border-slate-400"}`}
                                />

                                {errors.stats?.[index]?.title?.en && <p className="text-sm text-red-500">{errors.stats[index].title.en.message}</p>}
                            </div>

                            {/* Stat Value */}
                            <div className="space-y-2">
                                <input {...register(`stats.${index}.value`)}
                                    placeholder="500+"
                                    className={`w-full border rounded-xl px-4 py-3 outline-none transition ${errors.stats?.[index]?.value ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-200 focus:border-slate-400"}`}
                                />

                                {errors.stats?.[index]?.value && <p className="text-sm text-red-500">{errors.stats[index].value.message}</p>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-4 border-t">
                <button disabled={isSubmitting} type="submit" className="cursor-pointer inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-950 transition-colors duration-500 ease-in-out text-white px-6 py-3 rounded-xl">
                    <HiOutlineSave />
                    {isSubmitting ? "جاري الحفظ..." : "حفظ البيانات"}
                </button>

                <button disabled={isSubmitting} type="button" onClick={onCancel} className="cursor-pointer inline-flex items-center gap-2 border border-slate-100 bg-slate-100 hover:bg-slate-800 hover:text-slate-100 transition-colors duration-500 ease-in-out px-6 py-3 rounded-xl">
                    <HiOutlineX />
                    إلغاء
                </button>
            </div>
        </form>
    );
}