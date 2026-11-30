
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { HiOutlineArrowRight, HiOutlineColorSwatch, HiOutlineSave, HiOutlineRefresh } from "react-icons/hi";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { db } from "../../firebase/firebase";
import getThemeSettings from "../../Data/Get/Setting/getThemeSettings";
import putThemeSettings from "../../Data/Put/Setting/putThemeSettings";
import {
    DEFAULT_THEME,
    THEME_FIELDS,
    ARABIC_FONTS,
    ENGLISH_FONTS,
    normalizeTheme,
    validateTheme,
} from "../../schema/Setting/themeSettings.schema";

const inputClass = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100";
const buttonClass = "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50";

export default function ThemeSettings() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [scope, setScope] = useState("company");
    const [exhibitions, setExhibitions] = useState([]);
    const [exhibitionId, setExhibitionId] = useState("");
    const [savedThemes, setSavedThemes] = useState({ company: { ...DEFAULT_THEME }, exhibitions: {} });
    const [theme, setTheme] = useState({ ...DEFAULT_THEME });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);

                const [themes, exhibitionSnapshot] = await Promise.all([
                    getThemeSettings(),
                    getDocs(collection(db, "exhibitions")),
                ]);

                const exhibitionList = exhibitionSnapshot.docs.map(item => ({
                    id: item.id,
                    ...item.data(),
                }));

                setSavedThemes(themes);
                setExhibitions(exhibitionList);

                if (exhibitionList.length) {
                    setExhibitionId(exhibitionList[0].id);
                }
            } catch (error) {
                console.error(error);
                toast.error("تعذر تحميل إعدادات الثيمات");
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    useEffect(() => {
        if (scope === "company") {
            setTheme(normalizeTheme(savedThemes.company));
        } else if (exhibitionId) {
            setTheme(normalizeTheme(savedThemes.exhibitions?.[exhibitionId]));
        } else {
            setTheme({ ...DEFAULT_THEME });
        }

        setErrors({});
    }, [scope, exhibitionId, savedThemes]);

    function updateTheme(name, value) {
        setTheme(previous => ({ ...previous, [name]: value }));
        setErrors(previous => ({ ...previous, [name]: undefined }));
    }

    async function handleSave() {
        const validationErrors = validateTheme(theme);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length) {
            toast.error("راجع القيم المحددة قبل الحفظ");
            return;
        }

        try {
            setSaving(true);

            await putThemeSettings({ scope, exhibitionId, theme });

            setSavedThemes(previous => ({
                ...previous,
                company: scope === "company" ? normalizeTheme(theme) : previous.company,
                exhibitions: scope === "exhibition"
                    ? { ...previous.exhibitions, [exhibitionId]: normalizeTheme(theme) }
                    : previous.exhibitions,
            }));

            toast.success("تم حفظ الثيم بنجاح");
        } catch (error) {
            console.error(error);
            toast.error(error.message || "تعذر حفظ الثيم");
        } finally {
            setSaving(false);
        }
    }

    function resetPreview() {
        const defaults = { ...DEFAULT_THEME };
        setTheme(defaults);
        setErrors({});
    }

    if (loading) {
        return <div dir="rtl" className="p-8 text-center text-slate-500">جاري تحميل إعدادات الثيمات...</div>;
    }

    return (
        <main dir="rtl" className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl space-y-6">
                <header className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <Link to="/adminPanel/setting" className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900">
                            <HiOutlineArrowRight size={18} />
                            العودة للإعدادات
                        </Link>
                        <h1 className="flex items-center gap-3 text-2xl font-black text-slate-900">
                            <HiOutlineColorSwatch size={28} />
                            إدارة الثيمات
                        </h1>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            عدّل ألوان الشركة وخطوطها أو خصّص مظهرًا مستقلًا لكل معرض.
                        </p>
                    </div>

                    <button type="button" onClick={handleSave} disabled={saving} className={`${buttonClass} bg-slate-900 text-white hover:bg-slate-700`}>
                        <HiOutlineSave size={19} />
                        {saving ? "جاري الحفظ..." : "حفظ الثيم"}
                    </button>
                </header>

                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <label className="mb-2 block text-sm font-bold text-slate-700">الثيم المراد تعديله</label>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <button type="button" onClick={() => setScope("company")} className={`${buttonClass} ${scope === "company" ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-700"}`}>
                            ثيم الشركة الأساسي
                        </button>
                        <button type="button" onClick={() => setScope("exhibition")} className={`${buttonClass} ${scope === "exhibition" ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-700"}`}>
                            ثيم معرض محدد
                        </button>
                    </div>

                    {scope === "exhibition" && (
                        <div className="mt-4">
                            <label htmlFor="theme-exhibition" className="block text-sm font-bold text-slate-700">اختر المعرض</label>
                            <select id="theme-exhibition" value={exhibitionId} onChange={event => setExhibitionId(event.target.value)} className={inputClass}>
                                <option value="">اختر المعرض</option>
                                {exhibitions.map(exhibition => {
                                    const title = exhibition.title;

                                    const exhibitionTitle =
                                        typeof title === "string"
                                            ? title
                                            : title?.ar || title?.en || exhibition.slug || exhibition.id;

                                    return (
                                        <option key={exhibition.id} value={exhibition.id}>
                                            {exhibitionTitle}
                                        </option>
                                    );
                                })}
                            </select>
                            {!exhibitions.length && <p className="mt-2 text-sm text-amber-700">لا توجد معارض مسجلة في مجموعة exhibitions.</p>}
                        </div>
                    )}
                </section>

                <div className="grid items-start gap-6 xl:grid-cols-2">
                    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <h2 className="text-lg font-black text-slate-900">إعدادات الألوان والخطوط</h2>
                        <p className="mt-1 text-sm text-slate-500">التغييرات هنا تجريبية حتى تضغط على زر الحفظ.</p>

                        <div className="mt-5 grid gap-4 sm:grid-cols-2">
                            {THEME_FIELDS.map(field => (
                                <div key={field.name}>
                                    <label htmlFor={field.name} className="block text-sm font-bold text-slate-700">{field.label}</label>
                                    <div className="mt-2 flex gap-2">
                                        <input type="color" aria-label={field.label} value={theme[field.name]} onChange={event => updateTheme(field.name, event.target.value)} className="h-12 w-14 cursor-pointer rounded-lg border border-slate-200 bg-white p-1" />
                                        <input id={field.name} value={theme[field.name]} onChange={event => updateTheme(field.name, event.target.value)} className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 text-sm uppercase outline-none focus:border-slate-400" />
                                    </div>
                                    {errors[field.name] && <p className="mt-1 text-xs text-red-600">{errors[field.name]}</p>}
                                </div>
                            ))}



                            <div>
                                <label htmlFor="arabic-font" className="block text-sm font-bold text-slate-700">
                                    الخط العربي
                                </label>

                                <select
                                    id="arabic-font"
                                    value={theme.arabicFont}
                                    onChange={event => updateTheme("arabicFont", event.target.value)}
                                    className={inputClass}
                                >
                                    {ARABIC_FONTS.map(font => (
                                        <option key={font.value} value={font.value}>
                                            {font.label}
                                        </option>
                                    ))}
                                </select>

                                {errors.arabicFont && (
                                    <p className="mt-1 text-xs text-red-600">{errors.arabicFont}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="english-font" className="block text-sm font-bold text-slate-700">
                                    الخط الإنجليزي
                                </label>

                                <select
                                    id="english-font"
                                    value={theme.englishFont}
                                    onChange={event => updateTheme("englishFont", event.target.value)}
                                    className={inputClass}
                                >
                                    {ENGLISH_FONTS.map(font => (
                                        <option key={font.value} value={font.value}>
                                            {font.label}
                                        </option>
                                    ))}
                                </select>

                                {errors.englishFont && (
                                    <p className="mt-1 text-xs text-red-600">{errors.englishFont}</p>
                                )}
                            </div>
                        </div>

                        <button type="button" onClick={resetPreview} className={`${buttonClass} mt-6 border border-slate-200 bg-white text-slate-700 hover:bg-slate-50`}>
                            <HiOutlineRefresh size={18} />
                            استعادة القيم الافتراضية للمعاينة
                        </button>
                    </section>

                    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="border-b border-slate-200 p-5">
                            <h2 className="text-lg font-black text-slate-900">معاينة الثيم</h2>
                            <p className="mt-1 text-sm text-slate-500">معاينة داخل لوحة التحكم فقط، ولا تغيّر الموقع العام.</p>
                        </div>


                        <div
                            style={{
                                backgroundColor: theme.backgroundColor,
                                color: theme.textColor,
                                fontFamily: `"${theme.arabicFont}", sans-serif`,
                            }}
                            className="min-h-[390px] space-y-6 p-6 transition-colors"
                        >
                            <div
                                className="flex items-center justify-between gap-3 rounded-xl p-4"
                                style={{
                                    backgroundColor: theme.primaryColor,
                                    color: "#FFFFFF",
                                }}
                            >
                                <span
                                    className="font-black"
                                    style={{ fontFamily: `"${theme.englishFont}", sans-serif` }}
                                >
                                    Event Maker
                                </span>

                                <span className="text-xs">
                                    الرئيسية · المعارض · تواصل معنا
                                </span>
                            </div>

                            <div className="space-y-3">
                                <span
                                    className="inline-block rounded-full px-3 py-1 text-xs font-bold"
                                    style={{
                                        backgroundColor: theme.secondaryColor,
                                        color: "#FFFFFF",
                                    }}
                                >
                                    {scope === "company" ? "ثيم الشركة" : "ثيم المعرض"}
                                </span>

                                <h3
                                    className="text-3xl font-black leading-relaxed"
                                    style={{ fontFamily: `"${theme.arabicFont}", sans-serif` }}
                                >
                                    نصنع تجارب استثنائية لفعالياتك
                                </h3>

                                <p className="text-sm leading-8">
                                    معاينة توضيحية لكيفية ظهور ألوان الثيم والخطوط في الموقع.
                                </p>

                                <p
                                    dir="ltr"
                                    className="text-sm leading-7"
                                    style={{
                                        fontFamily: `"${theme.englishFont}", sans-serif`,
                                    }}
                                >
                                    We create exceptional experiences for your events.
                                </p>

                                <button
                                    type="button"
                                    className="rounded-xl px-5 py-3 text-sm font-bold"
                                    style={{
                                        backgroundColor: theme.primaryColor,
                                        color: "#FFFFFF",
                                    }}
                                >
                                    اكتشف خدماتنا
                                </button>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                                {[1, 2].map(number => (
                                    <div
                                        key={number}
                                        className="rounded-xl border p-4"
                                        style={{ borderColor: theme.secondaryColor }}
                                    >
                                        <div
                                            className="mb-3 h-2 w-14 rounded-full"
                                            style={{ backgroundColor: theme.secondaryColor }}
                                        />

                                        <h4
                                            className="font-bold"
                                            style={{ fontFamily: `"${theme.arabicFont}", sans-serif` }}
                                        >
                                            تنظيم وإدارة الفعاليات
                                        </h4>

                                        <p className="mt-2 text-sm leading-7">
                                            تصميم وتنفيذ متكامل يناسب أهدافك.
                                        </p>

                                        <p
                                            dir="ltr"
                                            className="mt-2 text-sm leading-7"
                                            style={{
                                                fontFamily: `"${theme.englishFont}", sans-serif`,
                                            }}
                                        >
                                            Professional event management
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </section>
                </div>
            </div>
        </main>
    );
}
