// src\components\Exhibitions\componentsForm\MediaSection.jsx
import { Controller } from "react-hook-form";

export default function MediaSection({
    control,
    errors,
    mainImageInputRef,
    galleryInputRef,
    logoInputRef,
    pdfInputRef,
    heroBackgroundVideoInputRef,
}) {
    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold text-xl mb-6">
                الوسائط
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

                {/* Main Image */}
                <div>
                    <label className="block mb-2 font-medium">
                        الصورة الرئيسية *
                    </label>

                    <Controller
                        name="main_image"
                        control={control}
                        render={({ field }) => {
                            const preview =
                                field.value instanceof File
                                    ? URL.createObjectURL(field.value)
                                    : field.value?.url || field.value;

                            return (
                                <>
                                    <input
                                        ref={mainImageInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0] || null;
                                            field.onChange(file);
                                        }}
                                        className="cursor-pointer w-full border border-slate-300 rounded-xl p-3"
                                    />

                                    {errors.main_image && (
                                        <p className="text-red-600 text-sm mt-1">
                                            {errors.main_image.message}
                                        </p>
                                    )}

                                    {preview && (
                                        <div className="relative mt-4 w-full max-w-sm">
                                            <img
                                                src={preview}
                                                alt="Main Preview"
                                                className="w-full h-48 object-cover rounded-xl border border-slate-200"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    field.onChange(null);

                                                    if (mainImageInputRef.current) {
                                                        mainImageInputRef.current.value = "";
                                                    }
                                                }}
                                                className="cursor-pointer absolute top-2 right-2 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-700 transition"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    )}
                                </>
                            );
                        }}
                    />
                </div>

                {/* Hero Background Video */}
                <div className="md:col-span-2">
                    <label className="block mb-2 font-medium">
                        فيديو خلفية الـ Hero
                        <span className="text-slate-400 text-sm mr-2">
                            (اختياري)
                        </span>
                    </label>

                    <Controller
                        name="hero_background_video"
                        control={control}
                        render={({ field }) => {
                            const isFile = field.value instanceof File;

                            const preview = isFile
                                ? URL.createObjectURL(field.value)
                                : field.value?.url || field.value || null;

                            return (
                                <>
                                    <input
                                        ref={heroBackgroundVideoInputRef}
                                        type="file"
                                        accept="video/*"
                                        onChange={(e) => {
                                            field.onChange(e.target.files?.[0] || null);
                                        }}
                                        className="cursor-pointer w-full border border-slate-300 rounded-xl p-3"
                                    />

                                    <p className="text-xs text-slate-500 mt-2">
                                        ارفع فيديو لاستخدامه كخلفية للقسم الرئيسي في صفحة المعرض.
                                        إذا لم يتم رفع فيديو، ستُستخدم الصورة الرئيسية بدلًا منه.
                                    </p>

                                    {errors.hero_background_video && (
                                        <p className="text-red-600 text-sm mt-1">
                                            {errors.hero_background_video.message}
                                        </p>
                                    )}

                                    {preview && (
                                        <div className="relative mt-4 w-full max-w-2xl">
                                            <video
                                                src={preview}
                                                controls
                                                muted
                                                playsInline
                                                className="w-full h-64 object-cover rounded-xl border border-slate-200 bg-black"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    field.onChange(null);

                                                    if (heroBackgroundVideoInputRef.current) {
                                                        heroBackgroundVideoInputRef.current.value = "";
                                                    }
                                                }}
                                                className="cursor-pointer absolute top-2 right-2 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-700 transition"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    )}
                                </>
                            );
                        }}
                    />
                </div>

                {/* Main Video */}
                <div>
                    <label className="block mb-2 font-medium">
                        الفيديو الرئيسي
                    </label>

                    <Controller
                        name="main_video"
                        control={control}
                        render={({ field }) => {
                            const preview =
                                field.value instanceof File
                                    ? URL.createObjectURL(field.value)
                                    : field.value?.url || field.value;

                            return (
                                <>
                                    <input
                                        type="file"
                                        accept="video/*"
                                        onChange={(e) =>
                                            field.onChange(e.target.files?.[0] || null)
                                        }
                                        className="cursor-pointer w-full border border-slate-300 rounded-xl p-3"
                                    />

                                    {preview && (
                                        <video
                                            src={preview}
                                            controls
                                            className="w-full h-48 rounded-xl mt-4"
                                        />
                                    )}
                                </>
                            );
                        }}
                    />
                </div>

                {/* Exhibition Logo */}
                <div>
                    <label className="block mb-2 font-medium">
                        لوجو المعرض
                        <span className="text-slate-400 text-sm mr-2">
                            (اختياري)
                        </span>
                    </label>

                    <Controller
                        name="exhibition_logo"
                        control={control}
                        render={({ field }) => {
                            const preview =
                                field.value instanceof File
                                    ? URL.createObjectURL(field.value)
                                    : field.value?.url || field.value;

                            return (
                                <>
                                    <input
                                        ref={logoInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) =>
                                            field.onChange(e.target.files?.[0] || null)
                                        }
                                        className="cursor-pointer w-full border border-slate-300 rounded-xl p-3"
                                    />

                                    {errors.exhibition_logo && (
                                        <p className="text-red-600 text-sm mt-1">
                                            {errors.exhibition_logo.message}
                                        </p>
                                    )}

                                    {preview && (
                                        <div className="relative mt-4 w-full max-w-sm border border-slate-200 rounded-xl p-4 bg-slate-50">
                                            <img
                                                src={preview}
                                                alt="Exhibition Logo"
                                                className="w-full h-32 object-contain"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    field.onChange(null);

                                                    if (logoInputRef.current) {
                                                        logoInputRef.current.value = "";
                                                    }
                                                }}
                                                className="cursor-pointer absolute top-2 right-2 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-700 transition"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    )}
                                </>
                            );
                        }}
                    />
                </div>

                {/* Exhibition PDF */}
                <div>
                    <label className="block mb-2 font-medium">
                        ملف المعرض PDF
                        <span className="text-slate-400 text-sm mr-2">
                            (اختياري - بحد أقصى 10 ميجابايت)
                        </span>
                    </label>

                    <Controller
                        name="portfolio_pdf"
                        control={control}
                        render={({ field }) => {
                            const isFile = field.value instanceof File;

                            const pdfUrl = isFile
                                ? URL.createObjectURL(field.value)
                                : field.value?.url || null;

                            const fileName = isFile
                                ? field.value.name
                                : field.value?.original_filename ||
                                field.value?.public_id?.split("/").pop() ||
                                "ملف المعرض";

                            return (
                                <>
                                    <input
                                        ref={pdfInputRef}
                                        type="file"
                                        accept="application/pdf,.pdf"
                                        onChange={(e) =>
                                            field.onChange(e.target.files?.[0] || null)
                                        }
                                        className="cursor-pointer w-full border border-slate-300 rounded-xl p-3"
                                    />

                                    {errors.portfolio_pdf && (
                                        <p className="text-red-600 text-sm mt-1">
                                            {errors.portfolio_pdf.message}
                                        </p>
                                    )}

                                    {pdfUrl && (
                                        <div className="relative mt-4 flex items-center gap-3 border border-slate-200 rounded-xl p-4 bg-slate-50">
                                            <div className="w-12 h-12 rounded-lg bg-red-100 text-red-600 flex items-center justify-center font-bold text-xs shrink-0">
                                                PDF
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-medium text-slate-700 truncate">
                                                    {fileName}
                                                </p>

                                                <a
                                                    href={pdfUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-sm text-blue-600 hover:underline"
                                                >
                                                    عرض ملف PDF
                                                </a>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    field.onChange(null);

                                                    if (pdfInputRef.current) {
                                                        pdfInputRef.current.value = "";
                                                    }
                                                }}
                                                className="cursor-pointer bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-700 transition shrink-0"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    )}
                                </>
                            );
                        }}
                    />
                </div>

                {/* Gallery */}
                <div className="md:col-span-2">
                    <label className="block mb-2 font-medium">
                        معرض الصور والفيديو
                    </label>

                    <Controller
                        name="gallery"
                        control={control}
                        render={({ field }) => (
                            <>
                                <input
                                    ref={galleryInputRef}
                                    type="file"
                                    accept="image/*,video/*"
                                    multiple
                                    onChange={(e) => {
                                        const files = Array.from(e.target.files || []);

                                        field.onChange([
                                            ...(field.value || []),
                                            ...files,
                                        ]);

                                        e.target.value = "";
                                    }}
                                    className="cursor-pointer w-full border border-slate-300 rounded-xl p-3"
                                />

                                {field.value?.length > 0 && (
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
                                        {field.value.map((item, index) => {
                                            const isFile = item instanceof File;

                                            const previewUrl = isFile
                                                ? URL.createObjectURL(item)
                                                : item?.url || item;

                                            const isVideo = isFile
                                                ? item.type?.startsWith("video/")
                                                : typeof previewUrl === "string" &&
                                                /\.(mp4|webm|ogg|mov|m4v|avi)$/i.test(
                                                    previewUrl
                                                );

                                            const fileName = isFile
                                                ? item.name
                                                : item?.public_id?.split("/")?.pop() ||
                                                `file-${index}`;

                                            return (
                                                <div
                                                    key={
                                                        isFile
                                                            ? `${item.name}-${item.lastModified}-${index}`
                                                            : `${item?.public_id || previewUrl}-${index}`
                                                    }
                                                    className="relative group border border-slate-200 rounded-xl overflow-hidden bg-slate-50"
                                                >
                                                    {isVideo ? (
                                                        <video
                                                            src={previewUrl}
                                                            controls
                                                            className="w-full h-32 object-cover"
                                                        />
                                                    ) : (
                                                        <img
                                                            src={previewUrl}
                                                            alt={fileName}
                                                            className="w-full h-32 object-cover"
                                                        />
                                                    )}

                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const updated = field.value.filter(
                                                                (_, i) => i !== index
                                                            );

                                                            field.onChange(updated);

                                                            if (galleryInputRef.current) {
                                                                galleryInputRef.current.value = "";
                                                            }
                                                        }}
                                                        className="cursor-pointer absolute top-2 right-2 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                                                    >
                                                        ×
                                                    </button>

                                                    <div className="p-2">
                                                        <p className="text-xs text-slate-600 truncate">
                                                            {fileName}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </>
                        )}
                    />
                </div>
            </div>
        </div>
    );
}