
export const DEFAULT_HOMEPAGE_SETTINGS = {
    mode: "company",
    exhibition_id: "",
    landing_start_date: "",
};

export function validateHomepageSettings(settings, exhibitions = []) {
    const errors = {};

    if (!["company", "exhibition"].includes(settings.mode)) {
        errors.mode = "اختيار الصفحة الرئيسية غير صحيح";
        return errors;
    }

    // لا نحتاج بيانات المعرض إذا كانت الصفحة الرئيسية للشركة
    if (settings.mode === "company") {
        return errors;
    }

    if (!settings.exhibition_id) {
        errors.exhibition_id = "اختر المعرض المطلوب";
    }

    const exhibition = exhibitions.find(
        item => item.id === settings.exhibition_id
    );

    if (settings.exhibition_id && !exhibition) {
        errors.exhibition_id = "المعرض المحدد غير موجود";
    }

    if (!settings.landing_start_date) {
        errors.landing_start_date = "حدد تاريخ بداية الحملة";
    } else if (!isValidDateString(settings.landing_start_date)) {
        errors.landing_start_date = "تاريخ بداية الحملة غير صحيح";
    }

    if (exhibition) {
        const endDate = getDateString(exhibition.end_date);

        if (!endDate || !isValidDateString(endDate)) {
            errors.exhibition_id =
                "المعرض المحدد لا يحتوي على تاريخ نهاية صالح";
        } else if (
            isValidDateString(settings.landing_start_date) &&
            settings.landing_start_date > endDate
        ) {
            errors.landing_start_date =
                "يجب أن يكون تاريخ بداية الحملة قبل نهاية المعرض أو في يومها";
        }
    }

    return errors;
}

function isValidDateString(value) {
    if (typeof value !== "string") return false;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));

    return (
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day
    );
}

export function getDateString(value) {
    if (!value) return "";

    if (typeof value === "string") {
        const match = value.match(/^(\d{4}-\d{2}-\d{2})/);

        if (match && isValidDateString(match[1])) {
            return match[1];
        }

        const parsed = new Date(value);

        return Number.isNaN(parsed.getTime())
            ? ""
            : formatLocalDate(parsed);
    }

    if (typeof value.toDate === "function") {
        return formatLocalDate(value.toDate());
    }

    if (value instanceof Date) {
        return Number.isNaN(value.getTime())
            ? ""
            : formatLocalDate(value);
    }

    if (typeof value.seconds === "number") {
        return formatLocalDate(new Date(value.seconds * 1000));
    }

    return "";
}

function formatLocalDate(date) {
    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
    ].join("-");
}
