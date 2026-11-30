
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import {
    HiOutlineArrowRight,
    HiOutlineHome,
    HiOutlineSave,
} from "react-icons/hi";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { db } from "../../firebase/firebase";
import getHomepageSettings from "../../Data/Get/Setting/getHomepageSettings";
import putHomepageSettings from "../../Data/Put/Setting/putHomepageSettings";
import {
    getDateString,
    validateHomepageSettings,
} from "../../schema/Setting/homepageSettings.schema";

const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100";

const buttonClass =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50";

const errorClass = "mt-2 text-sm leading-6 text-red-600";

function getExhibitionTitle(exhibition) {
    const title = exhibition?.title;
    const slug = exhibition?.slug;

    const normalizedTitle =
        typeof title === "string"
            ? title
            : title?.ar || title?.en;

    const normalizedSlug =
        typeof slug === "string"
            ? slug
            : slug?.ar || slug?.en;

    return normalizedTitle || normalizedSlug || exhibition?.id || "معرض بدون اسم";
}

export default function HomepageSettings() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [settings, setSettings] = useState({
        mode: "company",
        exhibition_id: "",
        landing_start_date: "",
    });

    const [exhibitions, setExhibitions] = useState([]);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        let isMounted = true;

        async function loadData() {
            try {
                setLoading(true);

                const [savedSettings, exhibitionSnapshot] = await Promise.all([
                    getHomepageSettings(),
                    getDocs(collection(db, "exhibitions")),
                ]);

                const list = exhibitionSnapshot.docs.map(item => ({
                    ...item.data(),
                    id: item.id,
                }));

                const normalizedSettings = {
                    mode:
                        savedSettings?.mode === "exhibition"
                            ? "exhibition"
                            : "company",
                    exhibition_id: savedSettings?.exhibition_id || "",
                    landing_start_date:
                        getDateString(savedSettings?.landing_start_date) || "",
                };

                if (!isMounted) return;

                setExhibitions(list);
                setSettings(normalizedSettings);
            } catch (error) {
                console.error("Error loading homepage settings:", error);

                if (isMounted) {
                    toast.error("تعذر تحميل إعدادات الصفحة الرئيسية");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadData();

        return () => {
            isMounted = false;
        };
    }, []);

    const selectedExhibition = exhibitions.find(
        item => item.id === settings.exhibition_id
    );

    function updateField(name, value) {
        setSettings(previous => ({
            ...previous,
            [name]: value,
        }));

        setErrors(previous => ({
            ...previous,
            [name]: undefined,
        }));
    }

    function updateMode(mode) {
        setSettings(previous => ({
            ...previous,
            mode,
        }));

        setErrors({});
    }

    async function handleSave() {
        const validationErrors = validateHomepageSettings(
            settings,
            exhibitions
        );

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            const firstError = Object.values(validationErrors).find(
                error => typeof error === "string" && error.trim()
            );

            console.error(
                "Homepage validation errors:",
                validationErrors
            );

            toast.error(firstError || "راجع إعدادات الصفحة الرئيسية");
            return;
        }

        try {
            setSaving(true);

            const saved = await putHomepageSettings(
                settings,
                exhibitions
            );

            setSettings({
                mode: saved?.mode === "exhibition" ? "exhibition" : "company",
                exhibition_id: saved?.exhibition_id || "",
                landing_start_date:
                    getDateString(saved?.landing_start_date) || "",
            });

            setErrors({});
            toast.success("تم حفظ إعدادات الصفحة الرئيسية");
        } catch (error) {
            console.error("Error saving homepage settings:", error);
            toast.error(error.message || "تعذر حفظ الإعدادات");
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <div
                dir="rtl"
                className="p-8 text-center text-slate-500"
            >
                جاري تحميل الإعدادات...
            </div>
        );
    }

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8"
        >
            <div className="mx-auto max-w-4xl space-y-6">
                <header className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <Link
                            to="/adminPanel/setting"
                            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900"
                        >
                            <HiOutlineArrowRight size={18} />
                            العودة للإعدادات
                        </Link>

                        <h1 className="flex items-center gap-3 text-2xl font-black text-slate-900">
                            <HiOutlineHome size={28} />
                            إعدادات الصفحة الرئيسية
                        </h1>

                        <p className="mt-2 text-sm leading-7 text-slate-500">
                            حدد ما إذا كانت الصفحة الرئيسية تعرض محتوى الشركة
                            أو صفحة هبوط لمعرض محدد.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleSave}
                        disabled={saving}
                        className={`${buttonClass} bg-slate-900 text-white hover:bg-slate-700`}
                    >
                        <HiOutlineSave size={19} />
                        {saving ? "جاري الحفظ..." : "حفظ الإعدادات"}
                    </button>
                </header>

                <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <h2 className="text-lg font-black text-slate-900">
                        نمط الصفحة الرئيسية
                    </h2>

                    <label
                        className={`flex cursor-pointer gap-4 rounded-2xl border p-4 transition ${
                            settings.mode === "company"
                                ? "border-slate-900 bg-slate-50"
                                : "border-slate-200"
                        }`}
                    >
                        <input
                            type="radio"
                            name="homepage-mode"
                            checked={settings.mode === "company"}
                            onChange={() => updateMode("company")}
                            className="mt-1 size-4 accent-slate-900"
                        />

                        <span>
                            <span className="block font-bold text-slate-900">
                                الصفحة الرئيسية للشركة
                            </span>

                            <span className="mt-1 block text-sm leading-6 text-slate-500">
                                عرض محتوى الشركة المعتاد.
                            </span>
                        </span>
                    </label>

                    <label
                        className={`flex gap-4 rounded-2xl border p-4 transition ${
                            settings.mode === "exhibition"
                                ? "border-slate-900 bg-slate-50"
                                : "border-slate-200"
                        } ${
                            !exhibitions.length
                                ? "cursor-not-allowed opacity-50"
                                : "cursor-pointer"
                        }`}
                    >
                        <input
                            type="radio"
                            name="homepage-mode"
                            checked={settings.mode === "exhibition"}
                            disabled={!exhibitions.length}
                            onChange={() => updateMode("exhibition")}
                            className="mt-1 size-4 accent-slate-900"
                        />

                        <span>
                            <span className="block font-bold text-slate-900">
                                صفحة هبوط لمعرض
                            </span>

                            <span className="mt-1 block text-sm leading-6 text-slate-500">
                                عرض صفحة المعرض خلال الحملة، ثم العودة تلقائيًا
                                إلى صفحة الشركة بعد انتهاء المعرض.
                            </span>

                            {!exhibitions.length && (
                                <span className="mt-2 block text-sm text-amber-700">
                                    لم يتم العثور على معارض. أضف معرضًا أولًا
                                    لتفعيل هذا الخيار.
                                </span>
                            )}
                        </span>
                    </label>
                </section>

                {settings.mode === "exhibition" && (
                    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                        <h2 className="text-lg font-black text-slate-900">
                            إعدادات صفحة المعرض
                        </h2>

                        <div>
                            <label
                                htmlFor="exhibition_id"
                                className="block text-sm font-bold text-slate-700"
                            >
                                المعرض المطلوب
                            </label>

                            <select
                                id="exhibition_id"
                                value={settings.exhibition_id}
                                onChange={event =>
                                    updateField(
                                        "exhibition_id",
                                        event.target.value
                                    )
                                }
                                className={inputClass}
                            >
                                <option value="">اختر المعرض</option>

                                {exhibitions.map(exhibition => (
                                    <option
                                        key={exhibition.id}
                                        value={exhibition.id}
                                    >
                                        {getExhibitionTitle(exhibition)}
                                    </option>
                                ))}
                            </select>

                            {errors.exhibition_id && (
                                <p className={errorClass}>
                                    {errors.exhibition_id}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="landing_start_date"
                                className="block text-sm font-bold text-slate-700"
                            >
                                تاريخ بداية الحملة
                            </label>

                            <input
                                id="landing_start_date"
                                type="date"
                                value={settings.landing_start_date}
                                onChange={event =>
                                    updateField(
                                        "landing_start_date",
                                        event.target.value
                                    )
                                }
                                max={
                                    selectedExhibition
                                        ? getDateString(
                                              selectedExhibition.end_date
                                          ) || undefined
                                        : undefined
                                }
                                className={inputClass}
                            />

                            {errors.landing_start_date && (
                                <p className={errorClass}>
                                    {errors.landing_start_date}
                                </p>
                            )}

                            {selectedExhibition && (
                                <p className="mt-2 text-xs leading-6 text-slate-500">
                                    تاريخ انتهاء المعرض:{" "}
                                    {getDateString(
                                        selectedExhibition.end_date
                                    ) || "غير محدد"}
                                </p>
                            )}
                        </div>
                    </section>
                )}

                {Object.values(errors).some(
                    error => typeof error === "string" && error.trim()
                ) && (
                    <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700"
                    >
                        <p className="mb-2 font-bold">
                            يرجى مراجعة البيانات التالية:
                        </p>

                        <ul className="list-inside list-disc space-y-1">
                            {Object.entries(errors).map(([field, error]) =>
                                typeof error === "string" && error.trim() ? (
                                    <li key={field}>{error}</li>
                                ) : null
                            )}
                        </ul>
                    </div>
                )}

                <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
                    <h2 className="font-bold text-blue-950">
                        كيف سيعمل الجدول الزمني؟
                    </h2>

                    <ul className="mt-3 space-y-2 text-sm leading-7 text-blue-900">
                        <li>
                            قبل تاريخ بداية الحملة: تظهر الصفحة الرئيسية للشركة.
                        </li>
                        <li>
                            من بداية الحملة حتى نهاية يوم انتهاء المعرض: تظهر
                            صفحة هبوط المعرض.
                        </li>
                        <li>
                            بعد نهاية يوم المعرض: تعود الصفحة الرئيسية للشركة
                            تلقائيًا.
                        </li>
                    </ul>

                </section>
            </div>
        </main>
    );
}
