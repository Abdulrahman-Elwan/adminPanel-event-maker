
export const COMPANY_PROFILE_DEFAULTS = {
    file: null,
};

export const COMPANY_PROFILE_FOLDER = "event-maker/company-profile";

export const COMPANY_PROFILE_MAX_SIZE = 10 * 1024 * 1024;

export const normalizeCompanyProfile = (data) => ({
    file: data?.file &&
        typeof data.file.url === "string" &&
        typeof data.file.public_id === "string"
        ? {
            url: data.file.url,
            public_id: data.file.public_id,
            original_filename: data.file.original_filename || "company-profile.pdf",
            format: data.file.format || "pdf",
            bytes: Number(data.file.bytes) || 0,
            resource_type: data.file.resource_type || "raw",
        }
        : null,
});

export const validateCompanyProfileFile = (file) => {
    if (!file) {
        return "من فضلك اختر ملف PDF.";
    }

    if (
        file.type !== "application/pdf" ||
        !file.name.toLowerCase().endsWith(".pdf")
    ) {
        return "يُسمح برفع ملفات PDF فقط.";
    }

    if (file.size > COMPANY_PROFILE_MAX_SIZE) {
        return "الحد الأقصى لحجم الملف هو 10 ميجابايت.";
    }

    if (file.size === 0) {
        return "الملف المحدد فارغ.";
    }

    return null;
};

export const validateCompanyProfile = (data) => {
    if (!data || typeof data !== "object") {
        return "بيانات الملف التعريفي غير صحيحة.";
    }

    if (data.file === null) {
        return null;
    }

    if (
        !data.file ||
        typeof data.file.url !== "string" ||
        !data.file.url.startsWith("https://") ||
        typeof data.file.public_id !== "string" ||
        !data.file.public_id.trim()
    ) {
        return "بيانات ملف PDF غير صحيحة.";
    }

    return null;
};
