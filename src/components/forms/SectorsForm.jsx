import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
    addDoc,
    collection,
    doc,
    serverTimestamp,
    updateDoc,
} from "firebase/firestore";
import { db } from "../../firebase/firebase";
import { SectorsSchema } from "../../schema/Sectors.schema";

export default function SectorsForm({ sector, onSuccess, onCancel }) {
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm(SectorsSchema);

    /*
    |--------------------------------------------------------------------------
    | Fill Form When Editing
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        if (sector) {

            reset({
                title: {
                    ar: sector.title?.ar || "",
                    en: sector.title?.en || "",
                },

                slug: sector.slug || "",

                meta_description: {
                    ar: sector.meta_description?.ar || "",
                    en: sector.meta_description?.en || "",
                },
            });

        } else {

            reset({
                title: {
                    ar: "",
                    en: "",
                },

                slug: "",

                meta_description: {
                    ar: "",
                    en: "",
                },
            });

        }

    }, [sector, reset]);


    /*
    |--------------------------------------------------------------------------
    | Submit
    |--------------------------------------------------------------------------
    */

    const onSubmit = async (data) => {

        try {

            /*
            |--------------------------------------------------------------------------
            | UPDATE
            |--------------------------------------------------------------------------
            */

            if (sector) {

                await updateDoc(
                    doc(
                        db,
                        "exhibition_sectors",
                        sector.id
                    ),
                    {
                        ...data,
                        updated_at: serverTimestamp(),
                    }
                );


                toast.success(
                    "تم تعديل القطاع بنجاح",
                    {
                        position: "top-center",
                        duration: 3000
                    }
                );

            }


            /*
            |--------------------------------------------------------------------------
            | ADD
            |--------------------------------------------------------------------------
            */

            else {

                await addDoc(
                    collection(
                        db,
                        "exhibition_sectors"
                    ),
                    {
                        ...data,

                        is_active: true,

                        created_at: serverTimestamp(),

                        updated_at: serverTimestamp(),
                    }
                );


                toast.success(
                    "تم إضافة القطاع بنجاح",
                    {
                        position: "top-center",
                        duration: 3000
                    }
                );

            }


            /*
            |--------------------------------------------------------------------------
            | Reset Form
            |--------------------------------------------------------------------------
            */

            reset();


            /*
            |--------------------------------------------------------------------------
            | Notify Parent
            |--------------------------------------------------------------------------
            */

            await onSuccess();


        } catch (error) {

            console.error(
                "Error Saving Sector:",
                error
            );


            toast.error(
                sector
                    ? "حدث خطأ أثناء تعديل القطاع"
                    : "حدث خطأ أثناء إضافة القطاع",
                {
                    position: "top-center",
                    duration: 3000
                }
            );

        }

    };


    return (

        <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white rounded-2xl border border-slate-200 p-6"
        >

            {/* Header */}

            <div className="mb-6">

                <h2 className="text-xl font-bold">

                    {sector
                        ? "تعديل القطاع"
                        : "إضافة قطاع جديد"
                    }

                </h2>


                <p className="text-slate-500 text-sm mt-1">

                    {sector
                        ? "قم بتعديل بيانات القطاع"
                        : "قم بإضافة بيانات القطاع باللغتين"
                    }

                </p>

            </div>


            <hr className="mb-3" />


            <div className="grid md:grid-cols-2 gap-5">


                {/* =========================
                    Arabic Name
                ========================= */}

                <div>

                    <label className="block mb-2 font-medium">
                        اسم القطاع بالعربي
                    </label>


                    <input
                        {...register("title.ar")}
                        type="text"
                        placeholder="القطاع العقاري"
                        className="w-full border border-slate-300 rounded-xl px-4 py-3"
                    />


                    {errors.title?.ar && (

                        <p className="text-red-600 text-sm mt-1">
                            {errors.title.ar.message}
                        </p>

                    )}

                </div>


                {/* =========================
                    English Name
                ========================= */}

                <div>

                    <label className="block mb-2 font-medium">
                        Sector Name
                    </label>


                    <input
                        {...register("title.en")}
                        type="text"
                        placeholder="Real Estate Sector"
                        dir="ltr"
                        className="w-full border border-slate-300 rounded-xl px-4 py-3"
                    />


                    {errors.title?.en && (

                        <p className="text-red-600 text-sm mt-1">
                            {errors.title.en.message}
                        </p>

                    )}

                </div>


                {/* =========================
                    Slug
                ========================= */}

                <div className="md:col-span-2">

                    <label className="block mb-2 font-medium">
                        Slug
                    </label>


                    <input
                        {...register("slug")}
                        type="text"
                        placeholder="real-estate"
                        dir="ltr"
                        className="w-full border border-slate-300 rounded-xl px-4 py-3"
                    />


                    {errors.slug && (

                        <p className="text-red-600 text-sm mt-1">
                            {errors.slug.message}
                        </p>

                    )}


                    <p className="text-xs text-slate-500 mt-2">
                        يستخدم داخل الروابط ويجب أن يكون باللغة الإنجليزية فقط.
                    </p>

                </div>


                {/* =========================
                    Meta Arabic
                ========================= */}

                <div>

                    <label className="block mb-2 font-medium">
                        Meta Description عربي
                    </label>


                    <textarea
                        {...register("meta_description.ar")}
                        rows={4}
                        placeholder="وصف مختصر للقطاع..."
                        className="w-full border border-slate-300 rounded-xl px-4 py-3 resize-none"
                    />


                    {errors.meta_description?.ar && (

                        <p className="text-red-600 text-sm mt-1">
                            {errors.meta_description.ar.message}
                        </p>

                    )}

                </div>


                {/* =========================
                    Meta English
                ========================= */}

                <div>

                    <label className="block mb-2 font-medium">
                        Meta Description English
                    </label>


                    <textarea
                        {...register("meta_description.en")}
                        rows={4}
                        placeholder="Short sector description..."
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


            {/* =========================
                Buttons
            ========================= */}

            <div className="flex justify-end mt-6 gap-3">


                {/* Cancel */}

                <button
                    type="button"
                    onClick={onCancel}
                    disabled={isSubmitting}
                    className="cursor-pointer px-5 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 transition disabled:opacity-50"
                >
                    إلغاء
                </button>


                {/* Submit */}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="cursor-pointer px-6 py-3 rounded-xl text-white bg-linear-to-br from-slate-500 to-slate-900 hover:opacity-90 transition disabled:opacity-50"
                >

                    {isSubmitting
                        ? "جاري الحفظ..."
                        : sector
                            ? "حفظ التعديلات"
                            : "حفظ القطاع"
                    }

                </button>

            </div>

        </form>

    );

}