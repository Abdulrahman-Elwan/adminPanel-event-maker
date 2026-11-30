import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    HiOutlinePhotograph,
    HiOutlineVideoCamera,
    HiOutlineUpload,
    HiOutlineX,
} from "react-icons/hi";
import { SessionsSchema } from "../../../schema/Sessions/SessionsSchema";

const defaultValues = {
    title: {
        ar: "",
        en: "",
    },
    youtubeUrl: "",
    poster: {
        url: "",
        public_id: "",
    },
};

export default function AddSessionForm({ onSubmit, saving = false, initialData = null, }) {
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState("");
    const [uploadError, setUploadError] = useState("");
    const [dragging, setDragging] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        setError,
        clearErrors,
        watch,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(SessionsSchema),
        defaultValues,
        mode: "onSubmit",
    });

    const poster = watch("poster");

    const uploadPoster = async (file) => {
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setUploadError("يرجى اختيار ملف صورة صالح.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setUploadError("حجم الصورة يجب ألا يتجاوز 5 ميجابايت.");
            return;
        }

        const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
        const uploadPreset =
            import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "agency_upload";

        if (!cloudName) {
            setUploadError("إعداد Cloudinary غير مكتمل.");
            return;
        }

        setUploading(true);
        setUploadError("");
        setPreview(URL.createObjectURL(file));
        setValue("poster", { url: "", public_id: "" }, {
            shouldValidate: true,
        });

        try {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("upload_preset", uploadPreset);
            formData.append("folder", "event-maker/sessions");

            const response = await fetch(
                `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
                {
                    method: "POST",
                    body: formData,
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error?.message || "فشل رفع الصورة.");
            }

            setValue(
                "poster",
                {
                    url: result.secure_url,
                    public_id: result.public_id,
                },
                {
                    shouldDirty: true,
                    shouldValidate: true,
                }
            );

            clearErrors("poster");
        } catch (error) {
            setValue("poster", { url: "", public_id: "" });
            setPreview("");
            setUploadError(error.message || "حدث خطأ أثناء رفع الصورة.");
        } finally {
            setUploading(false);
        }
    };

    const removePoster = () => {
        setPreview("");
        setValue("poster", { url: "", public_id: "" }, {
            shouldDirty: true,
            shouldValidate: true,
        });
        setError("poster.url", {
            type: "manual",
            message: "بوستر الجلسة مطلوب",
        });
    };

    const submitForm = async (data) => {
        if (uploading) return;

        if (!data.poster?.url || !data.poster?.public_id) {
            setError("poster.url", {
                type: "manual",
                message: "يرجى رفع بوستر الجلسة",
            });
            return;
        }

        await onSubmit({
            ...data,
        });
    };

    const inputClass = (error) => `mt-2 w-full rounded-xl border ${error ? "border-red-500" : "border-gray-200"} bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100`;

    useEffect(() => {
        if (!initialData) return;

        reset({
            title: {
                ar: initialData.title?.ar || "",
                en: initialData.title?.en || "",
            },
            youtubeUrl: initialData.youtubeUrl || "",
            poster: {
                url: initialData.poster?.url || "",
                public_id: initialData.poster?.public_id || "",
            },
            order: initialData.order ?? 0,
        });
    }, [initialData, reset]);

    return (
        <form onSubmit={handleSubmit(submitForm)} className="space-y-6" dir="rtl">
            {/* Session Titles */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                        <HiOutlineVideoCamera size={24} />
                    </div>
                    <div>
                        <h2 className="font-bold text-gray-800">بيانات الجلسة</h2>
                        <p className="mt-1 text-sm text-gray-500">
                            أدخل عنوان الجلسة باللغتين.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                        <label className="text-sm font-semibold text-gray-700">
                            عنوان الجلسة بالعربية *
                        </label>
                        <input
                            {...register("title.ar")}
                            placeholder="أدخل العنوان بالعربية"
                            className={inputClass(errors.title?.ar)}
                        />
                        {errors.title?.ar && (
                            <p className="mt-2 text-xs text-red-500">
                                {errors.title.ar.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="text-sm font-semibold text-gray-700">
                            Session Title in English *
                        </label>
                        <input
                            {...register("title.en")}
                            dir="ltr"
                            placeholder="Enter session title in English"
                            className={inputClass(errors.title?.en)}
                        />
                        {errors.title?.en && (
                            <p className="mt-2 text-xs text-red-500">
                                {errors.title.en.message}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-2">
                        <label className="text-sm font-semibold text-gray-700">
                            رابط فيديو YouTube *
                        </label>
                        <input
                            {...register("youtubeUrl")}
                            dir="ltr"
                            placeholder="https://www.youtube.com/watch?v=..."
                            className={inputClass(errors.youtubeUrl)}
                        />
                        {errors.youtubeUrl && (
                            <p className="mt-2 text-xs text-red-500">
                                {errors.youtubeUrl.message}
                            </p>
                        )}
                    </div>
                </div>
            </section>

            {/* Poster Upload */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                        <HiOutlinePhotograph size={24} />
                    </div>
                    <div>
                        <h2 className="font-bold text-gray-800">بوستر الجلسة</h2>
                        <p className="mt-1 text-sm text-gray-500">
                            اختر صورة الغلاف التي ستظهر في الصفحة الرئيسية.
                        </p>
                    </div>
                </div>

                <label
                    onDragOver={(event) => {
                        event.preventDefault();
                        setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(event) => {
                        event.preventDefault();
                        setDragging(false);
                        uploadPoster(event.dataTransfer.files?.[0]);
                    }}
                    className={`relative flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 text-center transition ${dragging
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
                        }`}
                >
                    <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={uploading || saving}
                        onChange={(event) => {
                            uploadPoster(event.target.files?.[0]);
                            event.target.value = "";
                        }}
                    />

                    {preview || poster?.url ? (
                        <div className="w-full max-w-md">
                            <img
                                src={preview || poster.url}
                                alt="معاينة بوستر الجلسة"
                                className="max-h-64 w-full rounded-xl object-contain"
                            />
                            {uploading && (
                                <p className="mt-3 text-sm text-blue-600">
                                    جارٍ رفع الصورة...
                                </p>
                            )}
                            {!uploading && poster?.url && (
                                <p className="mt-3 text-sm text-green-600">
                                    تم رفع البوستر بنجاح
                                </p>
                            )}
                        </div>
                    ) : (
                        <>
                            <HiOutlineUpload size={34} className="mb-3 text-gray-400" />
                            <p className="font-semibold text-gray-700">
                                اضغط لاختيار البوستر أو اسحبه هنا
                            </p>
                            <p className="mt-2 text-xs text-gray-500">
                                صور JPG وPNG وWebP، بحد أقصى 5 ميجابايت.
                            </p>
                        </>
                    )}
                </label>

                {preview && !poster?.url && !uploading && (
                    <button
                        type="button"
                        onClick={removePoster}
                        className="mt-3 inline-flex items-center gap-2 text-sm text-red-600 hover:text-red-700"
                    >
                        <HiOutlineX size={18} />
                        إزالة البوستر
                    </button>
                )}

                {uploadError && (
                    <p className="mt-3 text-sm text-red-500">{uploadError}</p>
                )}

                {errors.poster?.url && (
                    <p className="mt-3 text-sm text-red-500">
                        {errors.poster.url.message}
                    </p>
                )}
            </section>

            {/* Form Actions */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                    type="button"
                    disabled={saving || uploading}
                    onClick={() => window.history.back()}
                    className="rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                >
                    إلغاء
                </button>

                <button
                    type="submit"
                    disabled={saving || uploading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-br from-slate-500 to-slate-900 px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {uploading ?
                        "جارٍ رفع البوستر..."
                        :
                        saving ?
                            "جارٍ حفظ البيانات..."
                            :
                            initialData ? "حفظ التعديلات" : "إضافة الجلسة الحوارية"}
                </button>
            </div>
        </form>
    );
}