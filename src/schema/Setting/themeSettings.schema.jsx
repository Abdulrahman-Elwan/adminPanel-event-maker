
export const DEFAULT_THEME = {
    primaryColor: "#0F172A",
    secondaryColor: "#0EA5E9",
    backgroundColor: "#FFFFFF",
    textColor: "#1E293B",
    arabicFont: "Cairo",
    englishFont: "Roboto",
};

export const THEME_FIELDS = [
    { name: "primaryColor", label: "اللون الأساسي" },
    { name: "secondaryColor", label: "اللون الثانوي" },
    { name: "backgroundColor", label: "لون الخلفية" },
    { name: "textColor", label: "لون النصوص" },
];

// الخطوط العربية
export const ARABIC_FONTS = [
    { value: "Cairo", label: "Cairo - كايرو" },
    { value: "Tajawal", label: "Tajawal - تجوال" },
    { value: "Almarai", label: "Almarai - المراعي" },
    { value: "IBM Plex Sans Arabic", label: "IBM Plex Sans Arabic" },
    { value: "Noto Sans Arabic", label: "Noto Sans Arabic" },
    { value: "Noto Kufi Arabic", label: "Noto Kufi Arabic" },
    { value: "Noto Naskh Arabic", label: "Noto Naskh Arabic" },
    { value: "Readex Pro", label: "Readex Pro" },
    { value: "Alexandria", label: "Alexandria" },
    { value: "Changa", label: "Changa" },
    { value: "Lemonada", label: "Lemonada" },
    { value: "El Messiri", label: "El Messiri" },
    { value: "Amiri", label: "Amiri" },
    { value: "Lateef", label: "Lateef" },
    { value: "Reem Kufi", label: "Reem Kufi" },
    { value: "Mada", label: "Mada" },
    { value: "Markazi Text", label: "Markazi Text" },
    { value: "Scheherazade New", label: "Scheherazade New" },
    { value: "Aref Ruqaa", label: "Aref Ruqaa" },
    { value: "Harmattan", label: "Harmattan" },
    { value: "Katibeh", label: "Katibeh" },
    { value: "Rakkas", label: "Rakkas" },
    { value: "Baloo Bhaijaan 2", label: "Baloo Bhaijaan 2" },
    { value: "Lalezar", label: "Lalezar" },
    { value: "Mirza", label: "Mirza" },
    { value: "Jomhuria", label: "Jomhuria" },
    { value: "Noto Sans", label: "Noto Sans" },
    { value: "Arial", label: "Arial" },
    { value: "Tahoma", label: "Tahoma" },
    { value: "Verdana", label: "Verdana" },
];

// الخطوط الإنجليزية
export const ENGLISH_FONTS = [
    { value: "Roboto", label: "Roboto" },
    { value: "Open Sans", label: "Open Sans" },
    { value: "Montserrat", label: "Montserrat" },
    { value: "Poppins", label: "Poppins" },
    { value: "Lato", label: "Lato" },
    { value: "Inter", label: "Inter" },
    { value: "Nunito", label: "Nunito" },
    { value: "Nunito Sans", label: "Nunito Sans" },
    { value: "Raleway", label: "Raleway" },
    { value: "Ubuntu", label: "Ubuntu" },
    { value: "Oswald", label: "Oswald" },
    { value: "Playfair Display", label: "Playfair Display" },
    { value: "Merriweather", label: "Merriweather" },
    { value: "Lora", label: "Lora" },
    { value: "PT Sans", label: "PT Sans" },
    { value: "PT Serif", label: "PT Serif" },
    { value: "Source Sans 3", label: "Source Sans 3" },
    { value: "Source Serif 4", label: "Source Serif 4" },
    { value: "DM Sans", label: "DM Sans" },
    { value: "DM Serif Display", label: "DM Serif Display" },
    { value: "Manrope", label: "Manrope" },
    { value: "Work Sans", label: "Work Sans" },
    { value: "Fira Sans", label: "Fira Sans" },
    { value: "Barlow", label: "Barlow" },
    { value: "Libre Baskerville", label: "Libre Baskerville" },
    { value: "Cormorant Garamond", label: "Cormorant Garamond" },
    { value: "Josefin Sans", label: "Josefin Sans" },
    { value: "Quicksand", label: "Quicksand" },
    { value: "Comfortaa", label: "Comfortaa" },
    { value: "Space Grotesk", label: "Space Grotesk" },
    { value: "Plus Jakarta Sans", label: "Plus Jakarta Sans" },
    { value: "Outfit", label: "Outfit" },
    { value: "Barlow Condensed", label: "Barlow Condensed" },
    { value: "Arial", label: "Arial" },
    { value: "Helvetica", label: "Helvetica" },
    { value: "Georgia", label: "Georgia" },
    { value: "Verdana", label: "Verdana" },
    { value: "Tahoma", label: "Tahoma" },
    { value: "Trebuchet MS", label: "Trebuchet MS" },
    { value: "Times New Roman", label: "Times New Roman" },
    { value: "Courier New", label: "Courier New" },
];

// قائمة موحدة عند الحاجة إليها في أجزاء أخرى من المشروع
export const THEME_FONTS = [
    ...ARABIC_FONTS,
    ...ENGLISH_FONTS.filter(
        englishFont =>
            !ARABIC_FONTS.some(
                arabicFont => arabicFont.value === englishFont.value
            )
    ),
];

export function normalizeTheme(theme = {}) {
    return {
        primaryColor: theme.primaryColor || DEFAULT_THEME.primaryColor,
        secondaryColor: theme.secondaryColor || DEFAULT_THEME.secondaryColor,
        backgroundColor: theme.backgroundColor || DEFAULT_THEME.backgroundColor,
        textColor: theme.textColor || DEFAULT_THEME.textColor,

        // دعم البيانات القديمة المحفوظة في Firestore
        arabicFont:
            theme.arabicFont ||
            theme.headingFont ||
            DEFAULT_THEME.arabicFont,

        englishFont:
            theme.englishFont ||
            theme.bodyFont ||
            DEFAULT_THEME.englishFont,
    };
}

export function validateTheme(theme) {
    const errors = {};

    THEME_FIELDS.forEach(({ name, label }) => {
        if (!/^#[0-9A-Fa-f]{6}$/.test(theme[name] || "")) {
            errors[name] = `قيمة ${label} غير صحيحة`;
        }
    });

    if (
        !ARABIC_FONTS.some(font => font.value === theme.arabicFont)
    ) {
        errors.arabicFont = "اختر خطًا عربيًا صحيحًا";
    }

    if (
        !ENGLISH_FONTS.some(font => font.value === theme.englishFont)
    ) {
        errors.englishFont = "اختر خطًا إنجليزيًا صحيحًا";
    }

    return errors;
}
