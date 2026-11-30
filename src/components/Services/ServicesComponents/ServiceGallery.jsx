import { useRef } from "react";
import { Controller, useFormContext,} from "react-hook-form";
import { HiOutlineUpload, HiOutlineTrash,} from "react-icons/hi";
import OptionalSection from "../ServicesUI/OptionalSection";
import FieldError from "../ServicesUI/FieldError";

export default function ServiceGallery({ active, onToggle,}) {
    const { control, formState: { errors },} = useFormContext();
    const galleryInputRef = useRef(null);

    return (
        <OptionalSection
            title="Gallery"
            description="أضف مجموعة من الصور والفيديوهات الخاصة بالخدمة"
            active={active}
            onToggle={onToggle}
        >
            <div>
                <label className="field-label">
                    معرض الصور والفيديوهات
                </label>

                <Controller
                    name="content.main.gallery"
                    control={control}
                    render={({ field }) => (
                        <>
                            {/* Upload Area */}
                            <label
                                htmlFor="gallery-upload"
                                className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-5 text-center transition hover:border-blue-400 hover:bg-blue-50/50 dark:border-gray-600 dark:bg-gray-700/30"
                            >
                                <HiOutlineUpload className="mb-3 h-8 w-8 text-gray-400" />

                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                                    اضغط لاختيار الصور والفيديوهات
                                </span>

                                <span className="mt-1 text-xs text-gray-400">
                                    يمكنك تحديد عدة ملفات في نفس المرة
                                </span>

                                <span className="mt-2 text-xs text-gray-400">
                                    JPG, PNG, WEBP, MP4, WEBM, MOV
                                </span>

                                <input
                                    ref={galleryInputRef}
                                    id="gallery-upload"
                                    type="file"
                                    accept="image/*,video/*"
                                    multiple
                                    onChange={(e) => {
                                        const files = Array.from(
                                            e.target.files || []
                                        );

                                        if (!files.length) return;

                                        field.onChange([
                                            ...(field.value || []),
                                            ...files,
                                        ]);

                                        e.target.value = "";
                                    }}
                                    className="hidden"
                                />
                            </label>

                            {/* Validation Error */}
                            <FieldError
                                message={
                                    errors?.content?.main?.gallery?.message
                                }
                            />

                            {/* Files Preview */}
                            {field.value?.length > 0 && (
                                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-7">
                                    {field.value.map((item, index) => {
                                        const isFile = item instanceof File;

                                        const previewUrl = isFile
                                            ? URL.createObjectURL(item)
                                            : item?.url || "";

                                        const isVideo = isFile
                                            ? item.type?.startsWith("video/")
                                            : item?.type === "video" ||
                                            /\.(mp4|webm|ogg|mov|m4v|avi)$/i.test(
                                                previewUrl
                                            );

                                        const fileName = isFile
                                            ? item.name
                                            : item?.public_id
                                                ?.split("/")
                                                ?.pop() ||
                                            `file-${index + 1}`;

                                        return (
                                            <div
                                                key={
                                                    isFile
                                                        ? `${item.name}-${item.lastModified}-${index}`
                                                        : `${item?.public_id || previewUrl}-${index}`
                                                }
                                                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800"
                                            >
                                                {/* Preview */}
                                                <div className="aspect-video bg-gray-100 dark:bg-gray-700">
                                                    {isVideo ? (
                                                        <video
                                                            src={previewUrl}
                                                            controls
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <img
                                                            src={previewUrl}
                                                            alt={fileName}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    )}
                                                </div>

                                                {/* File Name */}
                                                <div className="truncate px-3 py-2 text-xs text-gray-600 dark:text-gray-300">
                                                    {fileName}
                                                </div>

                                                {/* Delete Button */}
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        const updated =
                                                            field.value.filter(
                                                                (_, i) =>
                                                                    i !== index
                                                            );

                                                        field.onChange(updated);

                                                        if (
                                                            galleryInputRef.current
                                                        ) {
                                                            galleryInputRef.current.value =
                                                                "";
                                                        }
                                                    }}
                                                    className="absolute right-2 top-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-red-500 text-white shadow-md transition hover:bg-red-600"
                                                >
                                                    <HiOutlineTrash className="h-4 w-4" />
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            <p className="field-hint mt-3">
                                يمكنك تحديد أي عدد من الصور والفيديوهات ورفعها معًا.
                            </p>
                        </>
                    )}
                />

            </div>
        </OptionalSection>
    );
}