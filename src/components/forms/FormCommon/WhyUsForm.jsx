import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HiOutlinePlus, HiOutlineTrash, HiOutlineSave, HiOutlineX, } from "react-icons/hi";
import { toast } from "sonner";
import IconPicker from "../../modals/IconPicker";
import { whyUsSchema } from "../../../schema/About/whyUs.schema";

export default function WhyUsForm({ initialData = null, onCancel, onSaved, saveData }) {
    const [isSaving, setIsSaving] = useState(false);

    {/* Form */ }
    const { register, control, setValue, watch, handleSubmit, formState: { errors, isSubmitting, },} = useForm({
        defaultValues: initialData || {
            title: {
                ar: "",
                en: "",
            },
            description: {
                ar: "",
                en: "",
            },
            features: [
                {
                    icon: "",
                    title: {
                        ar: "",
                        en: "",
                    },
                    description: {
                        ar: "",
                        en: "",
                    },
                },
            ],
        },
        resolver: zodResolver(whyUsSchema),
    });

    {/* Features Field Array */ }
    const { fields, append, remove, } = useFieldArray({
        control,
        name: "features",
    });

    {/* Submit */ }
    async function onSubmit(values) {
        if (isSaving) return;

        setIsSaving(true);

        try {
            const result = await saveData(values);

            toast.success("تم حفظ بيانات لماذا نحن بنجاح", { position: "top-center", duration: 3000, });

            onSaved?.(result);
        } catch (error) {
            toast.error(`حدث خطأ أثناء حفظ بيانات لماذا نحن : ${error}`, { position: "top-center", duration: 3000, });
        } finally {
            setIsSaving(false);
        }
    }

    {/* Add Feature */ }
    function handleAddFeature() {
        if (isSaving) return;

        append({
            icon: "",
            title: {
                ar: "",
                en: "",
            },
            description: {
                ar: "",
                en: "",
            },
        });
    }

    {/* Remove Feature */ }
    function handleRemoveFeature(index) {
        if (isSaving) return;

        remove(index);
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-8 bg-white rounded-3xl border border-slate-200 p-6 md:p-8"
        >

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
                            disabled={isSaving}
                            className={`w-full rounded-xl px-4 py-3 border outline-none transition disabled:bg-slate-100 disabled:cursor-not-allowed ${errors.title?.ar
                                ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                : "border-slate-200 focus:border-slate-400"
                                }`}
                        />

                        {errors.title?.ar &&
                            <p className="text-sm text-red-500">
                                {errors.title.ar.message}
                            </p>
                        }
                    </div>

                    {/* English Title */}
                    <div className="space-y-2">
                        <input
                            {...register("title.en")}
                            placeholder="Title English"
                            disabled={isSaving}
                            className={`w-full rounded-xl px-4 py-3 border outline-none transition disabled:bg-slate-100 disabled:cursor-not-allowed ${errors.title?.en
                                ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                : "border-slate-200 focus:border-slate-400"
                                }`}
                        />

                        {errors.title?.en &&
                            <p className="text-sm text-red-500">
                                {errors.title.en.message}
                            </p>
                        }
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
                            disabled={isSaving}
                            className={`w-full rounded-xl px-4 py-3 border outline-none transition resize-none disabled:bg-slate-100 disabled:cursor-not-allowed ${errors.description?.ar
                                ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                : "border-slate-200 focus:border-slate-400"
                                }`}
                        />

                        {errors.description?.ar &&
                            <p className="text-sm text-red-500">
                                {errors.description.ar.message}
                            </p>
                        }
                    </div>

                    {/* English Description */}
                    <div className="space-y-2">
                        <textarea
                            {...register("description.en")}
                            placeholder="Description English"
                            rows={5}
                            disabled={isSaving}
                            className={`w-full rounded-xl px-4 py-3 border outline-none transition resize-none disabled:bg-slate-100 disabled:cursor-not-allowed ${errors.description?.en
                                ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                : "border-slate-200 focus:border-slate-400"
                                }`}
                        />

                        {errors.description?.en &&
                            <p className="text-sm text-red-500">
                                {errors.description.en.message}
                            </p>
                        }
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="space-y-5">

                {/* Features Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-bold">
                            مميزات إيفنت ميكر
                        </h2>

                        {errors.features?.message &&
                            <p className="text-sm text-red-500 mt-1">
                                {errors.features.message}
                            </p>
                        }
                    </div>

                    <button
                        type="button"
                        onClick={handleAddFeature}
                        disabled={isSaving}
                        className="cursor-pointer inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-950 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-500 ease-in-out text-white px-4 py-2 rounded-xl"
                    >
                        <HiOutlinePlus />
                        إضافة ميزة
                    </button>
                </div>

                {/* Feature Items */}
                {fields.map((field, index) => (
                    <div
                        key={field.id}
                        className="border border-slate-200 rounded-2xl p-5 space-y-6"
                    >

                        {/* Feature Header */}
                        <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-slate-800">
                                الميزة #{index + 1}
                            </h3>

                            {fields.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => handleRemoveFeature(index)}
                                    disabled={isSaving}
                                    className="text-red-500 font-bold cursor-pointer bg-red-100 p-2 rounded-full hover:text-red-700 hover:bg-red-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-500"
                                >
                                    <HiOutlineTrash size={20} />
                                </button>
                            )}
                        </div>

                        {/* Icon */}
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700">
                                أيقونة الميزة
                            </label>

                            <IconPicker
                                value={watch(`features.${index}.icon`) || ""}
                                onChange={(iconName) => {
                                    if (isSaving) return;

                                    setValue(
                                        `features.${index}.icon`,
                                        iconName,
                                        {
                                            shouldValidate: true,
                                            shouldDirty: true,
                                        }
                                    );
                                }}
                            />

                            {errors.features?.[index]?.icon &&
                                <p className="text-sm text-red-500">
                                    {errors.features[index].icon.message}
                                </p>
                            }
                        </div>

                        {/* Titles */}
                        <div className="grid md:grid-cols-2 gap-4">

                            {/* Arabic Title */}
                            <div className="space-y-2">
                                <input
                                    {...register(`features.${index}.title.ar`)}
                                    placeholder="عنوان الميزة بالعربية"
                                    disabled={isSaving}
                                    className={`w-full border rounded-xl px-4 py-3 outline-none transition disabled:bg-slate-100 disabled:cursor-not-allowed ${errors.features?.[index]?.title?.ar
                                        ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-200 focus:border-slate-400"
                                        }`}
                                />

                                {errors.features?.[index]?.title?.ar &&
                                    <p className="text-sm text-red-500">
                                        {errors.features[index].title.ar.message}
                                    </p>
                                }
                            </div>

                            {/* English Title */}
                            <div className="space-y-2">
                                <input
                                    {...register(`features.${index}.title.en`)}
                                    placeholder="Feature Title English"
                                    disabled={isSaving}
                                    className={`w-full border rounded-xl px-4 py-3 outline-none transition disabled:bg-slate-100 disabled:cursor-not-allowed ${errors.features?.[index]?.title?.en
                                        ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-200 focus:border-slate-400"
                                        }`}
                                />

                                {errors.features?.[index]?.title?.en &&
                                    <p className="text-sm text-red-500">
                                        {errors.features[index].title.en.message}
                                    </p>
                                }
                            </div>
                        </div>

                        {/* Descriptions */}
                        <div className="grid md:grid-cols-2 gap-4">

                            {/* Arabic Description */}
                            <div className="space-y-2">
                                <textarea
                                    {...register(`features.${index}.description.ar`)}
                                    placeholder="وصف الميزة بالعربية"
                                    rows={4}
                                    disabled={isSaving}
                                    className={`w-full border rounded-xl px-4 py-3 outline-none transition resize-none disabled:bg-slate-100 disabled:cursor-not-allowed ${errors.features?.[index]?.description?.ar
                                        ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-200 focus:border-slate-400"
                                        }`}
                                />

                                {errors.features?.[index]?.description?.ar &&
                                    <p className="text-sm text-red-500">
                                        {errors.features[index].description.ar.message}
                                    </p>
                                }
                            </div>

                            {/* English Description */}
                            <div className="space-y-2">
                                <textarea
                                    {...register(`features.${index}.description.en`)}
                                    placeholder="Feature Description English"
                                    rows={4}
                                    disabled={isSaving}
                                    className={`w-full border rounded-xl px-4 py-3 outline-none transition resize-none disabled:bg-slate-100 disabled:cursor-not-allowed ${errors.features?.[index]?.description?.en
                                        ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-200 focus:border-slate-400"
                                        }`}
                                />

                                {errors.features?.[index]?.description?.en &&
                                    <p className="text-sm text-red-500">
                                        {errors.features[index].description.en.message}
                                    </p>
                                }
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-4 border-t">

                {/* Save */}
                <button
                    type="submit"
                    disabled={isSubmitting || isSaving}
                    className="cursor-pointer inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-950 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-500 ease-in-out text-white px-6 py-3 rounded-xl"
                >
                    <HiOutlineSave />
                    {isSubmitting || isSaving
                        ? "جاري الحفظ..."
                        : "حفظ البيانات"}
                </button>

                {/* Cancel */}
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={isSubmitting || isSaving}
                    className="cursor-pointer inline-flex items-center gap-2 border border-slate-100 bg-slate-100 hover:bg-slate-800 hover:text-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-500 ease-in-out px-6 py-3 rounded-xl"
                >
                    <HiOutlineX />
                    إلغاء
                </button>
            </div>
        </form>
    );
}