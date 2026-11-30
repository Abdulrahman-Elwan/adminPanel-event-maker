
export const SOCIAL_PLATFORMS = [
    { value: "instagram", label: "Instagram" },
    { value: "facebook", label: "Facebook" },
    { value: "linkedin", label: "LinkedIn" },
    { value: "x", label: "X (Twitter)" },
    { value: "youtube", label: "YouTube" },
    { value: "tiktok", label: "TikTok" },
    { value: "snapchat", label: "Snapchat" },
    { value: "pinterest", label: "Pinterest" },
    { value: "whatsapp", label: "WhatsApp" },
    { value: "telegram", label: "Telegram" },
];

export const SOCIAL_SETTINGS_DEFAULTS = {
    socials: [],
};

export const createSocialId = () =>
    typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export const createEmptySocial = () => ({
    id: createSocialId(),
    platform: "instagram",
    label: "",
    url: "",
    active: true,
});

export const normalizeSocialSettings = (data) => ({
    socials: Array.isArray(data?.socials)
        ? data.socials.map((item) => ({
            id: String(item?.id || createSocialId()),
            platform: typeof item?.platform === "string"
                ? item.platform
                : "instagram",
            label: typeof item?.label === "string"
                ? item.label
                : "",
            url: typeof item?.url === "string"
                ? item.url
                : "",
            active: item?.active !== false,
        }))
        : [],
});

export const validateSocialItem = (item) => {
    if (!item || typeof item !== "object") {
        return "بيانات حساب التواصل غير صحيحة.";
    }

    if (typeof item.id !== "string" || !item.id.trim()) {
        return "معرّف العنصر غير صحيح.";
    }

    if (
        typeof item.platform !== "string" ||
        !SOCIAL_PLATFORMS.some(
            (platform) => platform.value === item.platform
        )
    ) {
        return "من فضلك اختر منصة تواصل صحيحة.";
    }

    if (typeof item.label !== "string" || !item.label.trim()) {
        return "من فضلك أدخل اسم الحساب.";
    }

    if (item.active !== undefined && typeof item.active !== "boolean") {
        return "حالة ظهور الحساب غير صحيحة.";
    }

    if (typeof item.url !== "string" || !item.url.trim()) {
        return "من فضلك أدخل رابط الحساب.";
    }

    try {
        const parsedUrl = new URL(item.url.trim());

        if (
            !["https:", "http:"].includes(parsedUrl.protocol) ||
            !parsedUrl.hostname.includes(".")
        ) {
            return "من فضلك أدخل رابطًا صحيحًا يبدأ بـ https://.";
        }
    } catch {
        return "من فضلك أدخل رابط حساب صحيحًا.";
    }

    return null;
};

export const validateSocialSettings = (data) => {
    if (!data || typeof data !== "object") {
        return "بيانات السوشيال ميديا غير صحيحة.";
    }

    if (!Array.isArray(data.socials)) {
        return "قائمة حسابات التواصل غير صحيحة.";
    }

    for (const item of data.socials) {
        const error = validateSocialItem(item);
        if (error) return error;
    }

    const ids = data.socials.map((item) => item.id);

    if (new Set(ids).size !== ids.length) {
        return "يوجد أكثر من حساب له نفس المعرّف.";
    }

    return null;
};
