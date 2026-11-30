
export const createContactId = () =>
    typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export const CONTACT_SETTINGS_DEFAULTS = {
    phones: [],
    emails: [],

    location: {
        ar: "",
        en: "",
        mapUrl: "",
    },

    workingHours: {
        ar: "",
        en: "",
    },
};

export const createEmptyPhone = () => ({
    id: createContactId(),
    label: "",
    number: "",
    active: true,
});

export const createEmptyEmail = () => ({
    id: createContactId(),
    label: "",
    address: "",
    active: true,
});

export const normalizeContactSettings = (data) => ({
    phones: Array.isArray(data?.phones)
        ? data.phones.map((item) => ({
            id: String(item?.id || createContactId()),
            label: typeof item?.label === "string"
                ? item.label
                : "",
            number: typeof item?.number === "string"
                ? item.number
                : "",
            active: item?.active !== false,
        }))
        : [],

    emails: Array.isArray(data?.emails)
        ? data.emails.map((item) => ({
            id: String(item?.id || createContactId()),
            label: typeof item?.label === "string"
                ? item.label
                : "",
            address: typeof item?.address === "string"
                ? item.address
                : "",
            active: item?.active !== false,
        }))
        : [],

    location: {
        ar: typeof data?.location?.ar === "string"
            ? data.location.ar
            : "",

        en: typeof data?.location?.en === "string"
            ? data.location.en
            : "",

        mapUrl: typeof data?.location?.mapUrl === "string"
            ? data.location.mapUrl
            : "",
    },

    workingHours: {
        ar: typeof data?.workingHours?.ar === "string"
            ? data.workingHours.ar
            : "",

        en: typeof data?.workingHours?.en === "string"
            ? data.workingHours.en
            : "",
    },
});

const PHONE_REGEX = /^[+\d\s().-]{6,25}$/;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const URL_REGEX = /^https?:\/\/.+/i;

export const validateContactItem = (type, item) => {
    if (!item || typeof item !== "object") {
        return "بيانات العنصر غير صحيحة.";
    }

    if (
        typeof item.label !== "string" ||
        !item.label.trim()
    ) {
        return "من فضلك أدخل اسم البيانات.";
    }

    if (
        item.active !== undefined &&
        typeof item.active !== "boolean"
    ) {
        return "حالة ظهور العنصر غير صحيحة.";
    }

    if (
        typeof item.id !== "string" ||
        !item.id.trim()
    ) {
        return "معرّف العنصر غير صحيح.";
    }

    if (type === "phone") {
        const number = item.number?.trim();

        if (!number) {
            return "من فضلك أدخل رقم الهاتف.";
        }

        if (!PHONE_REGEX.test(number)) {
            return "من فضلك أدخل رقم هاتف صحيحًا.";
        }

        return null;
    }

    if (type === "email") {
        const address = item.address?.trim();

        if (!address) {
            return "من فضلك أدخل البريد الإلكتروني.";
        }

        if (!EMAIL_REGEX.test(address)) {
            return "من فضلك أدخل بريدًا إلكترونيًا صحيحًا.";
        }

        return null;
    }

    return "نوع بيانات التواصل غير معروف.";
};

export const validateContactSettings = (data) => {
    if (!data || typeof data !== "object") {
        return "بيانات التواصل غير صحيحة.";
    }

    if (
        !Array.isArray(data.phones) ||
        !Array.isArray(data.emails)
    ) {
        return "قائمة أرقام الهواتف أو البريد الإلكتروني غير صحيحة.";
    }

    for (const phone of data.phones) {
        const error = validateContactItem("phone", phone);

        if (error) return error;
    }

    for (const email of data.emails) {
        const error = validateContactItem("email", email);

        if (error) return error;
    }

    const ids = [
        ...data.phones,
        ...data.emails,
    ].map((item) => item.id);

    if (new Set(ids).size !== ids.length) {
        return "يوجد أكثر من عنصر له نفس المعرّف.";
    }

    const mapUrl = data.location?.mapUrl?.trim();

    if (mapUrl && !URL_REGEX.test(mapUrl)) {
        return "رابط خرائط Google غير صحيح.";
    }

    if (
        data.location !== undefined &&
        (
            typeof data.location !== "object" ||
            data.location === null
        )
    ) {
        return "بيانات الموقع الجغرافي غير صحيحة.";
    }

    if (
        data.workingHours !== undefined &&
        (
            typeof data.workingHours !== "object" ||
            data.workingHours === null
        )
    ) {
        return "بيانات ساعات العمل غير صحيحة.";
    }

    return null;
};
