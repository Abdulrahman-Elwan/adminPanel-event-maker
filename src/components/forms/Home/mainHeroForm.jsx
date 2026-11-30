
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    HiOutlinePhotograph,
    HiOutlineSave,
    HiOutlineX,
    HiOutlineTrash,
    HiOutlineRefresh,
} from "react-icons/hi";
import { toast } from "sonner";
import HeroSlideSchema from "../../../schema/Home/mainHero.schema";

const emptySlide = {
    image: "",
    ar: {
        eyebrow: "",
        title: "",
        description: "",
        primaryButton: "",
        secondaryButton: "",
    },
    en: {
        eyebrow: "",
        title: "",
        description: "",
        primaryButton: "",
        secondaryButton: "",
    },
    link1: "",
    link2: "",
};

function Field({ label, error, ...props }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
                {label}
            </label>
            <input
                {...props}
                className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${error ? "border-red-400" : "border-gray-200"
                    }`}
            />
            {error && (
                <p className="mt-1 text-xs text-red-600">{error}</p>
            )}
        </div>
    );
}

function TextAreaField({ label, error, ...props }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
                {label}
            </label>
            <textarea
                {...props}
                rows={3}
                className={`w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${error ? "border-red-400" : "border-gray-200"
                    }`}
            />
            {error && (
                <p className="mt-1 text-xs text-red-600">{error}</p>
            )}
        </div>
    );
}

function LanguageFields({ register, errors, language, title }) {
    const fields = [
        { name: "eyebrow", label: "النص التمهيدي" },
        { name: "title", label: "العنوان" },
        { name: "description", label: "الوصف", textarea: true },
        { name: "primaryButton", label: "نص الزر الأساسي" },
        { name: "secondaryButton", label: "نص الزر الثانوي" },
    ];

    return (
        <section className="rounded-2xl border border-gray-200 p-5">
            <h3 className="mb-5 text-lg font-bold text-gray-900">
                {title}
            </h3>

            <div className="grid gap-5">
                {fields.map((field) => {
                    const name = `${language}.${field.name}`;
                    const error = errors?.[language]?.[field.name]?.message;

                    const commonProps = {
                        ...register(name),
                        label: field.label,
                        error,
                        placeholder: field.label,
                    };

                    return field.textarea ? (
                        <TextAreaField key={name} {...commonProps} />
                    ) : (
                        <Field key={name} {...commonProps} />
                    );
                })}
            </div>
        </section>
    );
}

export default function MainHeroForm({
    initialData,
    onSubmit,
    onCancel,
    saving = false,
}) {
    const isEditing = Boolean(initialData);

    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(initialData?.image || "");
    const [uploadingImage, setUploadingImage] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(HeroSlideSchema),
        defaultValues: {
            id: initialData?.id ?? 1,
            ...emptySlide,
            ...initialData,
            ar: { ...emptySlide.ar, ...initialData?.ar },
            en: { ...emptySlide.en, ...initialData?.en },
        },
    });

    useEffect(() => {
        reset({
            id: initialData?.id ?? 1,
            ...emptySlide,
            ...initialData,
            ar: { ...emptySlide.ar, ...initialData?.ar },
            en: { ...emptySlide.en, ...initialData?.en },
        });

        setSelectedFile(null);
        setPreviewUrl(initialData?.image || "");
    }, [initialData, reset]);

    // تحرير ذاكرة معاينة الصور المؤقتة عند تغيير الصورة أو إغلاق الفورم.
    useEffect(() => {
        return () => {
            if (previewUrl.startsWith("blob:")) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    const handleImageChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("من فضلك اختر ملف صورة صالحًا");
            event.target.value = "";
            return;
        }

        // لا يوجد حد مخصص للحجم هنا؛ Cloudinary وإعدادات الحساب
        // هما من يحددان إمكانية قبول الملف أثناء الرفع.
        const objectUrl = URL.createObjectURL(file);

        setSelectedFile(file);
        setPreviewUrl(objectUrl);

        // قيمة مؤقتة حتى يتم رفع الصورة والحصول على رابط Cloudinary.
        setValue("image", "upload-pending", {
            shouldValidate: true,
            shouldDirty: true,
        });

        // يسمح باختيار الملف نفسه مرة أخرى عند الحاجة.
        event.target.value = "";
    };

    const handleRemoveImage = () => {
        setSelectedFile(null);
        setPreviewUrl("");

        setValue("image", "", {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    const submitForm = async (data) => {
        let imageUrl = data.image;

        if (selectedFile) {
            setUploadingImage(true);

            try {
                const { uploadToCloudinary } = await import(
                    "../../../utils/cloudinary"
                );

                const uploadedImage = await uploadToCloudinary(
                    selectedFile,
                    "event-maker/home/hero"
                );

                imageUrl = uploadedImage.url;
            } catch (error) {
                console.error("Hero image upload error:", error);
                toast.error(error.message || "تعذر رفع الصورة إلى Cloudinary");
                setUploadingImage(false);
                return;
            }

            setUploadingImage(false);
        }

        if (!imageUrl || imageUrl === "upload-pending") {
            toast.error("من فضلك اختر صورة للشريحة");
            return;
        }

        try {
            await onSubmit({
                ...data,
                image: imageUrl,
            });
        } catch (error) {
            console.error("Hero slide save error:", error);
            toast.error("تعذر حفظ الشريحة");
        }
    };

    return (
        <form
            onSubmit={handleSubmit(submitForm)}
            className="space-y-6"
        >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">
                        {isEditing ? "تعديل الشريحة" : "إضافة شريحة جديدة"}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        أدخل محتوى الشريحة بالعربية والإنجليزية.
                    </p>
                </div>

                <div className="flex gap-2">
                    {onCancel && (
                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={saving || uploadingImage}
                            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                        >
                            <HiOutlineX size={18} />
                            إلغاء
                        </button>
                    )}

                    <button
                        type="submit"
                        disabled={saving || uploadingImage}
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <HiOutlineSave size={18} />
                        {uploadingImage
                            ? "جارٍ رفع الصورة..."
                            : saving
                                ? "جارٍ الحفظ..."
                                : "حفظ الشريحة"}
                    </button>
                </div>
            </div>

            <section className="rounded-2xl border border-gray-200 p-5">
                <div className="mb-5 flex items-center gap-2">
                    <HiOutlinePhotograph
                        size={22}
                        className="text-blue-600"
                    />
                    <h3 className="text-lg font-bold text-gray-900">
                        صورة الشريحة والروابط
                    </h3>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div className="md:col-span-2">
                        <label className="mb-3 block text-sm font-semibold text-gray-700">
                            صورة الشريحة
                        </label>

                        {previewUrl ? (
                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
                                <div className="relative aspect-video max-h-80">
                                    <img
                                        src={previewUrl}
                                        alt="معاينة صورة الشريحة"
                                        className="h-full w-full object-contain"
                                    />
                                </div>

                                <div className="flex flex-wrap gap-3 border-t border-gray-200 p-4">
                                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
                                        <HiOutlineRefresh size={18} />
                                        استبدال الصورة
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={handleImageChange}
                                            disabled={saving || uploadingImage}
                                        />
                                    </label>

                                    <button
                                        type="button"
                                        onClick={handleRemoveImage}
                                        disabled={saving || uploadingImage}
                                        className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                                    >
                                        <HiOutlineTrash size={18} />
                                        حذف الصورة
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center transition hover:border-blue-400 hover:bg-blue-50">
                                <HiOutlinePhotograph
                                    size={40}
                                    className="text-gray-400"
                                />

                                <span className="mt-3 font-bold text-gray-700">
                                    اضغط لاختيار صورة من جهازك
                                </span>

                                <span className="mt-2 text-xs text-gray-500">
                                    اختر ملف صورة بصيغة PNG أو JPG أو WEBP
                                </span>

                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageChange}
                                    disabled={saving || uploadingImage}
                                />
                            </label>
                        )}

                        {errors.image && (
                            <p className="mt-2 text-xs text-red-600">
                                {errors.image.message}
                            </p>
                        )}
                    </div>

                    <Field
                        label="رابط الزر الأساسي (link1)"
                        error={errors.link1?.message}
                        placeholder="exhibitions"
                        {...register("link1")}
                    />

                    <Field
                        label="رابط الزر الثانوي (link2)"
                        error={errors.link2?.message}
                        placeholder="contact"
                        {...register("link2")}
                    />
                </div>
            </section>

            <div className="grid gap-6 xl:grid-cols-2">
                <LanguageFields
                    register={register}
                    errors={errors}
                    language="ar"
                    title="المحتوى العربي"
                />

                <LanguageFields
                    register={register}
                    errors={errors}
                    language="en"
                    title="English Content"
                />
            </div>
        </form>
    );
}
