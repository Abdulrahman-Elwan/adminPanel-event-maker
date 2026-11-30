// src/components/forms/About/TeamForm.jsx

import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HiOutlinePlus, HiOutlineTrash, HiOutlineSave, HiOutlineX, HiOutlinePhotograph, } from "react-icons/hi";
import { toast } from "sonner";
import { uploadToCloudinary } from "../../../utils/cloudinary";
import { teamSchema } from "../../../schema/About/team.schema";
import putTeam from "../../../Data/Put/About/putTeam";

export default function TeamForm({ initialData = null, onCancel, onSaved, }) {
    const [isSaving, setIsSaving] = useState(false);

    const { register, control, handleSubmit, formState: { errors, isSubmitting, }, } = useForm({
        defaultValues: initialData || {
            title: {
                ar: "",
                en: "",
            },
            description: {
                ar: "",
                en: "",
            },
            members: [
                {
                    image: "",
                    name: {
                        ar: "",
                        en: "",
                    },
                    position: {
                        ar: "",
                        en: "",
                    },
                },
            ],
        },
        resolver: zodResolver(teamSchema),
    });

    const { fields, append, remove, } = useFieldArray({
        control,
        name: "members",
    });

    async function onSubmit(values) {
    if (isSaving) return;

    setIsSaving(true);

    try {
        toast.loading("جاري حفظ بيانات فريق العمل...", {
            id: "team-saving",
            position: "top-center",
        });

        const members = await Promise.all(
            values.members.map(async (member) => {

                let image = member.image;

                // FileList -> File
                if (image instanceof FileList) {
                    image = image?.[0] || "";
                }

                // لو المستخدم اختار صورة جديدة
                if (image instanceof File) {
                    const uploadedImage = await uploadToCloudinary(
                        image,
                        "event-maker/team"
                    );

                    image = uploadedImage?.url || "";
                }

                return {
                    image,

                    name: {
                        ar: member.name?.ar || "",
                        en: member.name?.en || "",
                    },

                    position: {
                        ar: member.position?.ar || "",
                        en: member.position?.en || "",
                    },
                };
            })
        );

        const dataToSave = {
            title: values.title,
            description: values.description,
            members,
        };

        const result = await putTeam(dataToSave);

        toast.success("تم حفظ فريق العمل بنجاح", {
            id: "team-saving",
            position: "top-center",
            duration: 3000,
        });

        onSaved?.(result);

    } catch (error) {

        console.error(error);

        toast.error(
            "حدث خطأ أثناء حفظ فريق العمل",
            {
                id: "team-saving",
                position: "top-center",
                duration: 3000,
            }
        );

    } finally {
        setIsSaving(false);
    }
}

    const saving = isSaving || isSubmitting;

    return (

        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-8 bg-white rounded-3xl border border-slate-200 p-6 md:p-8"
        >

            {/* ================= Section Title ================= */}

            <div className="space-y-4">

                <h2 className="text-xl font-bold">
                    عنوان القسم
                </h2>

                <div className="grid md:grid-cols-2 gap-4">

                    {/* Arabic */}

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


                    {/* English */}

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


            {/* ================= Section Description ================= */}

            <div className="space-y-4">

                <h2 className="text-xl font-bold">
                    وصف القسم
                </h2>

                <div className="grid md:grid-cols-2 gap-4">

                    {/* Arabic */}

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


                    {/* English */}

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


            {/* ================= Team Members ================= */}

            <div className="space-y-5">

                <div className="flex items-center justify-between">

                    <div>

                        <h2 className="text-xl font-bold">
                            أعضاء الفريق
                        </h2>

                        {errors.members?.message && (

                            <p className="text-sm text-red-500 mt-1">

                                {errors.members.message}

                            </p>

                        )}

                    </div>


                    <button
                        type="button"
                        disabled={saving}
                        onClick={() =>
                            append({
                                image: "",
                                name: {
                                    ar: "",
                                    en: "",
                                },
                                position: {
                                    ar: "",
                                    en: "",
                                },
                            })
                        }
                        className="cursor-pointer inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-950 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-500 text-white px-4 py-2 rounded-xl"
                    >

                        <HiOutlinePlus />

                        إضافة عضو

                    </button>

                </div>


                {/* Members */}

                {fields.map((field, index) => (

                    <div
                        key={field.id}
                        className="border border-slate-200 rounded-2xl p-5 space-y-5"
                    >

                        {/* Member Header */}

                        <div className="flex items-center justify-between">

                            <h3 className="font-semibold">

                                عضو #{index + 1}

                            </h3>


                            {fields.length > 1 && (

                                <button
                                    type="button"
                                    disabled={saving}
                                    onClick={() => remove(index)}
                                    className="text-red-500 font-bold cursor-pointer bg-red-100 p-2 rounded-full hover:text-red-700 hover:bg-red-200 disabled:opacity-50 transition-colors duration-500"
                                >

                                    <HiOutlineTrash size={20} />

                                </button>

                            )}

                        </div>


                        {/* ================= Image ================= */}

                        <div className="space-y-2">

                            <label className="block text-sm font-semibold text-slate-700">

                                صورة العضو

                            </label>


                            <div className="flex flex-col md:flex-row gap-5 items-start">

                                {/* Preview */}

                                <div className="w-32 h-40 shrink-0 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">

                                    {field.image ? (

                                        <img
                                            src={field.image}
                                            alt={`Team member ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />

                                    ) : (

                                        <div className="w-full h-full flex flex-col items-center justify-center text-slate-300">

                                            <HiOutlinePhotograph size={40} />

                                            <span className="text-xs mt-2">
                                                لا توجد صورة
                                            </span>

                                        </div>

                                    )}

                                </div>


                                {/* Upload */}

                                <div className="flex-1 w-full">

                                    <input
                                        type="file"
                                        accept="image/*"
                                        {...register(`members.${index}.image`)}
                                        className={`w-full border rounded-xl px-4 py-3 outline-none transition ${errors.members?.[index]?.image
                                                ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                                : "border-slate-200 focus:border-slate-400"
                                            }`}
                                    />

                                    <p className="text-xs text-slate-400 mt-2">

                                        اختر صورة واضحة للعضو بصيغة JPG أو PNG أو WEBP.

                                    </p>


                                    {errors.members?.[index]?.image && (

                                        <p className="text-sm text-red-500 mt-2">

                                            {errors.members[index].image.message}

                                        </p>

                                    )}

                                </div>

                            </div>

                        </div>


                        {/* ================= Name ================= */}

                        <div className="grid md:grid-cols-2 gap-4">

                            {/* Arabic Name */}

                            <div className="space-y-2">

                                <label className="block text-sm font-semibold text-slate-700">

                                    الاسم بالعربية

                                </label>

                                <input
                                    {...register(
                                        `members.${index}.name.ar`
                                    )}
                                    placeholder="اسم العضو بالعربية"
                                    className={`w-full border rounded-xl px-4 py-3 outline-none transition ${errors.members?.[index]?.name?.ar
                                            ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                            : "border-slate-200 focus:border-slate-400"
                                        }`}
                                />

                                {errors.members?.[index]?.name?.ar && (

                                    <p className="text-sm text-red-500">

                                        {
                                            errors.members[index].name.ar.message
                                        }

                                    </p>

                                )}

                            </div>


                            {/* English Name */}

                            <div className="space-y-2">

                                <label className="block text-sm font-semibold text-slate-700">

                                    الاسم بالإنجليزية

                                </label>

                                <input
                                    {...register(
                                        `members.${index}.name.en`
                                    )}
                                    placeholder="Member Name"
                                    className={`w-full border rounded-xl px-4 py-3 outline-none transition ${errors.members?.[index]?.name?.en
                                            ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                            : "border-slate-200 focus:border-slate-400"
                                        }`}
                                />

                                {errors.members?.[index]?.name?.en && (

                                    <p className="text-sm text-red-500">

                                        {
                                            errors.members[index].name.en.message
                                        }

                                    </p>

                                )}

                            </div>

                        </div>


                        {/* ================= Position ================= */}

                        <div className="grid md:grid-cols-2 gap-4">

                            {/* Arabic Position */}

                            <div className="space-y-2">

                                <label className="block text-sm font-semibold text-slate-700">

                                    المسمى الوظيفي بالعربية

                                </label>

                                <input
                                    {...register(
                                        `members.${index}.position.ar`
                                    )}
                                    placeholder="مدير الفعاليات"
                                    className={`w-full border rounded-xl px-4 py-3 outline-none transition ${errors.members?.[index]?.position?.ar
                                            ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                            : "border-slate-200 focus:border-slate-400"
                                        }`}
                                />

                                {errors.members?.[index]?.position?.ar && (

                                    <p className="text-sm text-red-500">

                                        {
                                            errors.members[index].position.ar.message
                                        }

                                    </p>

                                )}

                            </div>


                            {/* English Position */}

                            <div className="space-y-2">

                                <label className="block text-sm font-semibold text-slate-700">

                                    المسمى الوظيفي بالإنجليزية

                                </label>

                                <input
                                    {...register(
                                        `members.${index}.position.en`
                                    )}
                                    placeholder="Event Manager"
                                    className={`w-full border rounded-xl px-4 py-3 outline-none transition ${errors.members?.[index]?.position?.en
                                            ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                            : "border-slate-200 focus:border-slate-400"
                                        }`}
                                />

                                {errors.members?.[index]?.position?.en && (

                                    <p className="text-sm text-red-500">

                                        {
                                            errors.members[index].position.en.message
                                        }

                                    </p>

                                )}

                            </div>

                        </div>

                    </div>

                ))}

            </div>


            {/* ================= Actions ================= */}

            <div className="flex flex-wrap gap-3 pt-4 border-t">

                <button
                    type="submit"
                    disabled={saving}
                    className="cursor-pointer inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-950 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-500 text-white px-6 py-3 rounded-xl"
                >

                    <HiOutlineSave />

                    {saving
                        ? "جاري الحفظ..."
                        : "حفظ البيانات"
                    }

                </button>


                <button
                    type="button"
                    disabled={saving}
                    onClick={onCancel}
                    className="cursor-pointer inline-flex items-center gap-2 border border-slate-100 bg-slate-100 hover:bg-slate-800 hover:text-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-500 px-6 py-3 rounded-xl"
                >

                    <HiOutlineX />

                    إلغاء

                </button>

            </div>

        </form>

    );

}