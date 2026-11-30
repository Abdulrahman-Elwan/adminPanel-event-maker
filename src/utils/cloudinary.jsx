
const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

const MAX_PDF_SIZE = 10 * 1024 * 1024;

export async function uploadToCloudinary(file, folder = "event-maker") {
    if (!file) return null;

    if (!(file instanceof File)) return file;

    const isPdf = file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf");

    if (isPdf) {
        if (file.type !== "application/pdf") {
            throw new Error("الملف المحدد ليس ملف PDF صالح النوع.");
        }

        if (file.size > MAX_PDF_SIZE) {
            throw new Error("الحد الأقصى لحجم ملف PDF هو 10 ميجابايت.");
        }
    }

    const resourceType = isPdf
        ? "raw"
        : file.type?.startsWith("video/")
            ? "video"
            : "image";

    const url = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    if (folder) {
        formData.append("folder", folder);
    }

    const response = await fetch(url, {
        method: "POST",
        body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
        console.error("Cloudinary Error:", data);
        throw new Error(
            data.error?.message || "فشل رفع الملف إلى Cloudinary."
        );
    }

    return {
        url: data.secure_url,
        public_id: data.public_id,
        resource_type: data.resource_type,
        format: data.format,
        bytes: data.bytes,
        original_filename: file.name,
    };
}
