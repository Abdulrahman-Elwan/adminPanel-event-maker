import { useEffect, useState } from "react";
import { HiOutlineTrash, HiOutlineUpload } from "react-icons/hi";
import { uploadToCloudinary } from "../../../utils/cloudinary"

export default function ImageUploader({ title, images = [], maxImages = 2, folder, onChange }) {
    const [previews, setPreviews] = useState(
        images.map((image) => image?.url).filter(Boolean)
    );
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        setPreviews(images.map((image) => image?.url).filter(Boolean));
    }, [images, setPreviews]);

    const handleImages = async (event) => {
        const files = Array.from(event.target.files || []);
        if (!files.length || images.length >= maxImages) return;

        const availableFiles = files.slice(0, maxImages - images.length);
        const uploadedImages = [];

        try {
            setUploading(true);

            for (const file of availableFiles) {
                const preview = URL.createObjectURL(file);
                setPreviews((prev) => [...prev, preview]);

                const uploadedImage = await uploadToCloudinary(file, folder);

                uploadedImages.push({
                    url: uploadedImage.url,
                    public_id: uploadedImage.public_id,
                });
            }

            onChange([...images, ...uploadedImages]);
        } catch (error) {
            console.error("Image upload failed:", error);
        } finally {
            setUploading(false);
            event.target.value = "";
        }
    };

    const removeImage = (index) => {
        const newImages = images.filter((_, imageIndex) => imageIndex !== index);
        onChange(newImages);
    };

    return (
        <div>
            <label className="field-label">{title}</label>

            <label className="flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-5 text-center transition hover:border-blue-400 dark:border-gray-600 dark:bg-gray-700/30">
                <HiOutlineUpload className="mb-2 h-6 w-6 text-gray-400" />
                <span className="text-sm text-gray-600 dark:text-gray-300">
                    {uploading
                        ? "جاري رفع الصور..."
                        : images.length >= maxImages
                            ? `تم الوصول للحد الأقصى (${maxImages})`
                            : `إضافة صورة${maxImages > 1 ? " أو صورتين" : ""}`}
                </span>

                <input
                    type="file"
                    multiple={maxImages > 1}
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImages}
                    disabled={uploading || images.length >= maxImages}
                    className="hidden"
                />
            </label>

            {images.length > 0 && (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {images.map((image, index) => (
                        <div
                            key={`${image.public_id || image.url}-${index}`}
                            className="relative aspect-video overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700"
                        >
                            <img
                                src={image.url}
                                alt={`${title} ${index + 1}`}
                                className="h-full w-full object-cover"
                            />

                            <button
                                type="button"
                                onClick={() => removeImage(index)}
                                className="absolute right-2 top-2 rounded-lg bg-red-500 p-2 text-white shadow hover:bg-red-600"
                            >
                                <HiOutlineTrash className="h-4 w-4" />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <p className="field-hint">
                يمكنك إضافة {maxImages} {maxImages === 2 ? "صورتين كحد أقصى" : "صورة كحد أقصى"}.
            </p>
        </div>
    );
}