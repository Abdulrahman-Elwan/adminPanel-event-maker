// src/components/forms/About/PartnersForm.jsx

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    HiOutlineSave,
    HiOutlineX,
    HiOutlinePhotograph,
    HiOutlineTrash,
    HiOutlinePlus,
    HiOutlineOfficeBuilding,
    HiOutlineUserGroup,
} from "react-icons/hi";
import { toast } from "sonner";

import { partnersSchema } from "../../../schema/About/partners.schema";
import { uploadToCloudinary } from "../../../utils/cloudinary";
import putPartners from "../../../Data/Put/About/putPartners";

export default function PartnersForm({
    initialData = null,
    onCancel,
    onSaved,
}) {

    const [isSaving, setIsSaving] = useState(false);

    const {
        register,
        control,
        handleSubmit,
        formState: {
            errors,
            isSubmitting,
        },
    } = useForm({

        defaultValues: initialData || {

            title: {
                ar: "",
                en: "",
            },

            description: {
                ar: "",
                en: "",
            },

            official: [],

            others: [],

        },

        resolver: zodResolver(partnersSchema),

    });


    const saving = isSaving || isSubmitting;


    async function onSubmit(values) {

        if (isSaving) return;

        setIsSaving(true);

        try {

            toast.loading(
                "جاري حفظ شركاء النجاح...",
                {
                    id: "partners-saving",
                    position: "top-center",
                }
            );


            /*
            |--------------------------------------------------------------------------
            | Upload Official Logos
            |--------------------------------------------------------------------------
            */

            const official = await Promise.all(

                (values.official || []).map(
                    async (file) => {

                        // الصورة الموجودة بالفعل
                        if (!(file instanceof File)) {
                            return file;
                        }

                        const uploadedImage =
                            await uploadToCloudinary(
                                file,
                                "event-maker/about/partners/official"
                            );

                        return uploadedImage?.url || "";

                    }
                )

            );


            /*
            |--------------------------------------------------------------------------
            | Upload Other Partners Logos
            |--------------------------------------------------------------------------
            */

            const others = await Promise.all(

                (values.others || []).map(
                    async (file) => {

                        // الصورة الموجودة بالفعل
                        if (!(file instanceof File)) {
                            return file;
                        }

                        const uploadedImage =
                            await uploadToCloudinary(
                                file,
                                "event-maker/about/partners/others"
                            );

                        return uploadedImage?.url || "";

                    }
                )

            );


            const dataToSave = {

                title: values.title,

                description: values.description,

                official,

                others,

            };


            const result =
                await putPartners(dataToSave);


            toast.success(
                "تم حفظ شركاء النجاح بنجاح",
                {
                    id: "partners-saving",
                    position: "top-center",
                    duration: 3000,
                }
            );


            onSaved?.(result);


        } catch (error) {

            console.error(
                "Error saving partners:",
                error
            );

            toast.error(
                error?.message ||
                "حدث خطأ أثناء حفظ شركاء النجاح",
                {
                    id: "partners-saving",
                    position: "top-center",
                    duration: 3000,
                }
            );

        } finally {

            setIsSaving(false);

        }

    }


    return (

        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-8 bg-white rounded-3xl border border-slate-200 p-6 md:p-8"
        >


            {/* ========================================================= */}
            {/* Section Title */}
            {/* ========================================================= */}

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
                            className={`w-full rounded-xl px-4 py-3 border outline-none transition ${
                                errors.title?.ar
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
                            className={`w-full rounded-xl px-4 py-3 border outline-none transition ${
                                errors.title?.en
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


            {/* ========================================================= */}
            {/* Section Description */}
            {/* ========================================================= */}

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
                            className={`w-full rounded-xl px-4 py-3 border outline-none transition resize-none ${
                                errors.description?.ar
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
                            className={`w-full rounded-xl px-4 py-3 border outline-none transition resize-none ${
                                errors.description?.en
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


            {/* ========================================================= */}
            {/* Official / Government Partners */}
            {/* ========================================================= */}

            <div className="space-y-5">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    <div>

                        <div className="flex items-center gap-2">

                            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">

                                <HiOutlineOfficeBuilding size={22} />

                            </div>

                            <h2 className="text-xl font-bold">
                                الجهات الحكومية والرسمية
                            </h2>

                        </div>

                        <p className="text-sm text-slate-500 mt-2">
                            أضف شعارات الجهات الحكومية والرسمية المشاركة.
                        </p>

                        {errors.official?.message && (

                            <p className="text-sm text-red-500 mt-1">
                                {errors.official.message}
                            </p>

                        )}

                    </div>


                    {/* Add Logos */}

                    <Controller
                        name="official"
                        control={control}
                        render={({ field }) => (

                            <label
                                className={`cursor-pointer inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-950 text-white px-5 py-3 rounded-xl transition ${
                                    saving
                                        ? "opacity-50 cursor-not-allowed"
                                        : ""
                                }`}
                            >

                                <HiOutlinePlus />

                                إضافة شعارات

                                <input
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                                    multiple
                                    disabled={saving}
                                    className="hidden"
                                    onChange={(event) => {

                                        const files =
                                            Array.from(
                                                event.target.files || []
                                            );

                                        if (!files.length) return;

                                        field.onChange([
                                            ...(field.value || []),
                                            ...files,
                                        ]);

                                        event.target.value = "";

                                    }}
                                />

                            </label>

                        )}
                    />

                </div>


                {/* Official Logos Preview */}

                <Controller
                    name="official"
                    control={control}
                    render={({ field }) => (

                        field.value?.length ? (

                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">

                                {field.value.map(
                                    (item, index) => {

                                        const preview =
                                            item instanceof File
                                                ? URL.createObjectURL(item)
                                                : item;

                                        return (

                                            <div
                                                key={`${index}-${typeof item === "string" ? item : item.name}`}
                                                className="relative group border border-slate-200 rounded-2xl p-3 bg-slate-50"
                                            >

                                                <div className="h-28 rounded-xl bg-white flex items-center justify-center overflow-hidden border border-slate-100">

                                                    {preview ? (

                                                        <img
                                                            src={preview}
                                                            alt={`Official partner ${index + 1}`}
                                                            className="max-w-full max-h-full object-contain p-3"
                                                        />

                                                    ) : (

                                                        <HiOutlinePhotograph
                                                            size={40}
                                                            className="text-slate-300"
                                                        />

                                                    )}

                                                </div>


                                                {/* Delete */}

                                                <button
                                                    type="button"
                                                    disabled={saving}
                                                    onClick={() => {

                                                        const updated =
                                                            field.value.filter(
                                                                (_, i) =>
                                                                    i !== index
                                                            );

                                                        field.onChange(
                                                            updated
                                                        );

                                                    }}
                                                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition disabled:opacity-50"
                                                >

                                                    <HiOutlineTrash
                                                        size={17}
                                                    />

                                                </button>

                                            </div>

                                        );

                                    }
                                )}

                            </div>

                        ) : (

                            <div className="border border-dashed border-slate-300 rounded-2xl p-10 text-center">

                                <HiOutlineOfficeBuilding
                                    size={45}
                                    className="mx-auto text-slate-300"
                                />

                                <p className="mt-3 text-sm text-slate-400">
                                    لم تتم إضافة جهات حكومية أو رسمية بعد
                                </p>

                            </div>

                        )

                    )}
                />

            </div>


            {/* ========================================================= */}
            {/* Other Partners */}
            {/* ========================================================= */}

            <div className="space-y-5">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    <div>

                        <div className="flex items-center gap-2">

                            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">

                                <HiOutlineUserGroup size={22} />

                            </div>

                            <h2 className="text-xl font-bold">
                                شركاء النجاح والجهات الأخرى
                            </h2>

                        </div>

                        <p className="text-sm text-slate-500 mt-2">
                            أضف شعارات الشركات والمؤسسات والشركاء الآخرين.
                        </p>

                        {errors.others?.message && (

                            <p className="text-sm text-red-500 mt-1">
                                {errors.others.message}
                            </p>

                        )}

                    </div>


                    {/* Add Logos */}

                    <Controller
                        name="others"
                        control={control}
                        render={({ field }) => (

                            <label
                                className={`cursor-pointer inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-950 text-white px-5 py-3 rounded-xl transition ${
                                    saving
                                        ? "opacity-50 cursor-not-allowed"
                                        : ""
                                }`}
                            >

                                <HiOutlinePlus />

                                إضافة شعارات

                                <input
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                                    multiple
                                    disabled={saving}
                                    className="hidden"
                                    onChange={(event) => {

                                        const files =
                                            Array.from(
                                                event.target.files || []
                                            );

                                        if (!files.length) return;

                                        field.onChange([
                                            ...(field.value || []),
                                            ...files,
                                        ]);

                                        event.target.value = "";

                                    }}
                                />

                            </label>

                        )}
                    />

                </div>


                {/* Other Logos Preview */}

                <Controller
                    name="others"
                    control={control}
                    render={({ field }) => (

                        field.value?.length ? (

                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">

                                {field.value.map(
                                    (item, index) => {

                                        const preview =
                                            item instanceof File
                                                ? URL.createObjectURL(item)
                                                : item;

                                        return (

                                            <div
                                                key={`${index}-${typeof item === "string" ? item : item.name}`}
                                                className="relative group border border-slate-200 rounded-2xl p-3 bg-slate-50"
                                            >

                                                <div className="h-28 rounded-xl bg-white flex items-center justify-center overflow-hidden border border-slate-100">

                                                    {preview ? (

                                                        <img
                                                            src={preview}
                                                            alt={`Partner ${index + 1}`}
                                                            className="max-w-full max-h-full object-contain p-3"
                                                        />

                                                    ) : (

                                                        <HiOutlinePhotograph
                                                            size={40}
                                                            className="text-slate-300"
                                                        />

                                                    )}

                                                </div>


                                                {/* Delete */}

                                                <button
                                                    type="button"
                                                    disabled={saving}
                                                    onClick={() => {

                                                        const updated =
                                                            field.value.filter(
                                                                (_, i) =>
                                                                    i !== index
                                                            );

                                                        field.onChange(
                                                            updated
                                                        );

                                                    }}
                                                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition disabled:opacity-50"
                                                >

                                                    <HiOutlineTrash
                                                        size={17}
                                                    />

                                                </button>

                                            </div>

                                        );

                                    }
                                )}

                            </div>

                        ) : (

                            <div className="border border-dashed border-slate-300 rounded-2xl p-10 text-center">

                                <HiOutlineUserGroup
                                    size={45}
                                    className="mx-auto text-slate-300"
                                />

                                <p className="mt-3 text-sm text-slate-400">
                                    لم تتم إضافة شركاء آخرين بعد
                                </p>

                            </div>

                        )

                    )}
                />

            </div>


            {/* ========================================================= */}
            {/* Actions */}
            {/* ========================================================= */}

            <div className="flex flex-wrap gap-3 pt-4 border-t">


                {/* Save */}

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


                {/* Cancel */}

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