import { useEffect, useState } from "react";
import { HiOutlinePhotograph, HiOutlineSave, HiOutlineRefresh, } from "react-icons/hi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { uploadToCloudinary } from "../../../utils/cloudinary";
import { toast } from "sonner";
import ReactQuill from "react-quill-new";
import CleanHtml from "../../../utils/CleanHtml";

const quillModules = {
    toolbar: [
        [{ header: [2, 3, 4, 5, 6, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ list: "ordered" }, { list: "bullet" }],
        [{ color: [] }, { background: [] }],
        [{ align: [] }],
        ["blockquote"],
        ["link"],
        ["clean"],
    ],
};
const quillFormats = ["header", "bold", "italic", "underline", "strike", "list", "background", "color", "align", "blockquote", "link",];

export default function FormComponentContent({ initialData, onCancel, onSaved, schema, onSubmitData, uploadFolder,
    title = "محتوى القسم",
    description = "إدارة محتوى القسم والصور الخاصة به.",
}) {
    const [loading, setLoading] = useState(false);

    // Images
    const [mainImage, setMainImage] = useState(null);
    const [secondaryImage1, setSecondaryImage1] = useState(null);
    const [secondaryImage2, setSecondaryImage2] = useState(null);

    // Previews
    const [mainPreview, setMainPreview] = useState("");
    const [secondaryPreview1, setSecondaryPreview1] = useState("");
    const [secondaryPreview2, setSecondaryPreview2] = useState("");

    const { handleSubmit, reset, setValue, watch, formState: { errors }, } = useForm({
        defaultValues: {
            content_ar: "",
            content_en: "",
        },
        resolver: zodResolver(schema),
    });

    const contentAr = watch("content_ar");
    const contentEn = watch("content_en");

    // Load Initial Data
    useEffect(() => {
        if (!initialData) return;

        reset({
            content_ar: initialData.content_ar || "",
            content_en: initialData.content_en || "",
        });

        setMainPreview(initialData.main_image?.url || "");
        setSecondaryPreview1(initialData.secondary_image_1?.url || "");
        setSecondaryPreview2(initialData.secondary_image_2?.url || "");

        setMainImage(null);
        setSecondaryImage1(null);
        setSecondaryImage2(null);
    }, [initialData, reset]);

    // Image Handler
    function handleImageChange(event, setImage, setPreview) {
        const file = event.target.files?.[0];
        if (!file) return;
        setImage(file);
        setPreview(URL.createObjectURL(file));
    }

    // Submit
    async function onSubmit(data) {
        try {
            setLoading(true);
            let mainImageData = initialData?.main_image || {
                url: "",
                public_id: "",
            };

            if (mainImage) {
                mainImageData = await uploadToCloudinary(mainImage, uploadFolder);
            }

            let secondaryImage1Data =
                initialData?.secondary_image_1 || {
                    url: "",
                    public_id: "",
                };

            if (secondaryImage1) {
                secondaryImage1Data = await uploadToCloudinary(secondaryImage1, uploadFolder);
            }

            let secondaryImage2Data =
                initialData?.secondary_image_2 || {
                    url: "",
                    public_id: "",
                };

            if (secondaryImage2) {
                secondaryImage2Data = await uploadToCloudinary(secondaryImage2, uploadFolder);
            }

            const contentData = {
                content_ar: CleanHtml(data.content_ar),
                content_en: CleanHtml(data.content_en),
                main_image: mainImageData,
                secondary_image_1: secondaryImage1Data,
                secondary_image_2: secondaryImage2Data,
            };
            await onSubmitData(contentData);
            toast.success("تم حفظ التغييرات بنجاح", { position: "top-center", duration: 3000, });
            onSaved?.(contentData);
        } catch (error) {
            toast.error(`حدث خطأ أثناء حفظ التغييرات : ${error}`, { position: "top-center", duration: 3000, });
        } finally {
            setLoading(false);
        }
    }

    // Reset
    function handleReset() {
        reset({
            content_ar: initialData?.content_ar || "",
            content_en: initialData?.content_en || "",
        });
        setMainImage(null);
        setSecondaryImage1(null);
        setSecondaryImage2(null);
        setMainPreview(initialData?.main_image?.url || "");
        setSecondaryPreview1(initialData?.secondary_image_1?.url || "");
        setSecondaryPreview2(initialData?.secondary_image_2?.url || "");
        document.querySelectorAll('input[type="file"]').forEach((input) => { input.value = ""; });
    }

    function ImageUploader({ id, label, preview, image, setImage, setPreview, }) {
        return (
            <div>
                <label className="block mb-2 text-sm font-semibold text-slate-700">
                    {label}
                </label>

                <div className="space-y-4">
                    {/* Preview */}
                    <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                        {preview ?
                            (<img src={preview} alt={label} className="w-full h-full object-cover" />) :
                            (
                                <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                                    <HiOutlinePhotograph size={45} />
                                    <p className="mt-3 text-sm">
                                        لا توجد صورة
                                    </p>
                                </div>
                            )}
                    </div>

                    {/* Upload */}
                    <label htmlFor={id} className="cursor-pointer flex items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-300 px-5 py-4 text-sm font-semibold text-slate-600 hover:border-slate-500 hover:bg-slate-50 transition">
                        <HiOutlinePhotograph size={22} />
                        اختر صورة

                        <input id={id} type="file" accept="image/png,image/jpeg,image/webp" className="hidden"
                            onChange={(e) => handleImageChange(e, setImage, setPreview)}
                        />
                    </label>

                    {image && (
                        <p className="text-xs text-slate-500">
                            الصورة الجديدة:
                            <span className="font-semibold text-slate-700 mr-1">
                                {image.name}
                            </span>
                        </p>
                    )}
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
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

                <div className="p-6 space-y-8">
                    {/* Arabic */}
                    <div>
                        <label className="block mb-2 text-sm font-semibold text-slate-700">
                            المحتوى بالعربية
                        </label>

                        <div className="about-quill description-ar px-0">
                            <ReactQuill
                                theme="snow"
                                value={contentAr}
                                onChange={(value) =>
                                    setValue("content_ar", value,
                                        { shouldValidate: true, }
                                    )
                                }
                                modules={quillModules}
                                formats={quillFormats}
                                placeholder="اكتب المحتوى بالعربية..."
                            />

                            {errors.content_ar && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.content_ar.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* English */}
                    <div>
                        <label className="block mb-2 text-sm font-semibold text-slate-700">
                            Content in English
                        </label>

                        <div dir="ltr" className="about-quill">
                            <ReactQuill
                                theme="snow"
                                value={contentEn}
                                onChange={(value) =>
                                    setValue("content_en", value,
                                        { shouldValidate: true, }
                                    )
                                }
                                modules={quillModules}
                                formats={quillFormats}
                                placeholder="Write content..."
                            />

                            {errors.content_en && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.content_en.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Images */}
                    <div>
                        <div className="mb-5">
                            <h3 className="text-lg font-bold text-slate-900">
                                صور القسم
                            </h3>

                            <p className="text-sm text-slate-500 mt-1">
                                أضف الصورة الرئيسية والصور
                                الفرعية الخاصة بالقسم.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <ImageUploader id="main-image" label="الصورة الرئيسية" preview={mainPreview} image={mainImage} setImage={setMainImage} setPreview={setMainPreview} />
                            <ImageUploader id="secondary-image-1" label="الصورة الفرعية الأولى" preview={secondaryPreview1} image={secondaryImage1} setImage={setSecondaryImage1} setPreview={setSecondaryPreview1} />
                            <ImageUploader id="secondary-image-2" label="الصورة الفرعية الثانية" preview={secondaryPreview2} image={secondaryImage2} setImage={setSecondaryImage2} setPreview={setSecondaryPreview2} />
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex flex-col sm:flex-row items-center justify-end gap-3 p-6 border-t bg-slate-50">
                    <button type="button" onClick={onCancel}
                        className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
                    >
                        إلغاء
                    </button>

                    <button type="button" onClick={handleReset}
                        className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
                    >
                        <HiOutlineRefresh size={19} />
                        إعادة تعيين
                    </button>

                    <button type="submit" disabled={loading}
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