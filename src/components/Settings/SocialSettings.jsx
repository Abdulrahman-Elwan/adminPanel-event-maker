import {
    HiOutlineShare,
    HiOutlinePlus,
    HiOutlineTrash,
    HiOutlinePencil,
    HiOutlineCheck,
    HiOutlineX,
    HiOutlineRefresh,
    HiOutlineInformationCircle,
    HiOutlineEye,
    HiOutlineEyeOff,
    HiOutlineExternalLink,
} from "react-icons/hi";

import getSocialSettings from "../../Data/Get/Setting/getSocialSettings";
import putSocialSettings from "../../Data/Put/Setting/putSocialSettings";

import {
    SOCIAL_SETTINGS_DEFAULTS,
    SOCIAL_PLATFORMS,
    createEmptySocial,
    validateSocialItem,
} from "../../schema/Setting/socialSettings.schema";
import { useEffect, useState } from "react";

function Field({
    label,
    value,
    onChange,
    placeholder,
    type = "text",
    dir,
}) {
    return (
        <label className="block">
            <span className="mb-2 block text-sm font-semibold text-gray-700">
                {label}
            </span>
            <input
                type={type}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                dir={dir}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
            />
        </label>
    );
}

function SocialEditor({ initialItem, onCancel, onSave, saving }) {
    const [form, setForm] = useState(() => ({ ...initialItem }));
    const [error, setError] = useState("");

    const updateField = (key, value) => {
        setForm((previous) => ({ ...previous, [key]: value }));
        setError("");
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const item = {
            ...form,
            label: form.label.trim(),
            url: form.url.trim(),
        };

        const validationError = validateSocialItem(item);

        if (validationError) {
            setError(validationError);
            return;
        }

        onSave(item);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-blue-100 bg-blue-50/40 p-4 sm:p-5"
        >
            <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <HiOutlineShare size={21} />
                </div>
                <div>
                    <h4 className="font-bold text-gray-800">
                        {initialItem.label
                            ? "تعديل حساب التواصل"
                            : "إضافة حساب تواصل"}
                    </h4>
                    <p className="mt-1 text-xs text-gray-500">
                        حدد المنصة وأدخل اسم الحساب والرابط.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-gray-700">
                        منصة التواصل
                    </span>
                    <select
                        value={form.platform}
                        onChange={(event) =>
                            updateField("platform", event.target.value)
                        }
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                    >
                        {SOCIAL_PLATFORMS.map((platform) => (
                            <option
                                key={platform.value}
                                value={platform.value}
                            >
                                {platform.label}
                            </option>
                        ))}
                    </select>
                </label>

                <Field
                    label="اسم الحساب"
                    value={form.label}
                    onChange={(value) => updateField("label", value)}
                    placeholder="مثال: الحساب الرسمي للشركة"
                />

                <div className="sm:col-span-2">
                    <Field
                        label="رابط الحساب"
                        value={form.url}
                        onChange={(value) => updateField("url", value)}
                        placeholder="https://www.instagram.com/example"
                        type="url"
                        dir="ltr"
                    />
                </div>
            </div>

            <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 bg-white p-3">
                <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(event) =>
                        updateField("active", event.target.checked)
                    }
                    className="h-4 w-4 accent-blue-600"
                />
                <span className="text-sm font-semibold text-gray-700">
                    إظهار الحساب في الموقع
                </span>
            </label>

            {error && (
                <p
                    role="alert"
                    className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700"
                >
                    {error}
                </p>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
                <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {saving ? (
                        <HiOutlineRefresh
                            size={18}
                            className="animate-spin"
                        />
                    ) : (
                        <HiOutlineCheck size={18} />
                    )}
                    {saving ? "جاري الحفظ..." : "حفظ الحساب"}
                </button>

                <button
                    type="button"
                    onClick={onCancel}
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-60"
                >
                    <HiOutlineX size={18} />
                    إلغاء
                </button>
            </div>
        </form>
    );
}

function SocialCard({ item, onEdit, onDelete, onToggle, disabled }) {
    const platformName =
        SOCIAL_PLATFORMS.find(
            (platform) => platform.value === item.platform
        )?.label || item.platform;

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-4 transition hover:border-gray-300">
            <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <HiOutlineShare size={22} />
                    </div>
                    <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <h4 className="break-words font-bold text-gray-800">
                                {item.label}
                            </h4>
                            <span
                                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                    item.active
                                        ? "bg-emerald-50 text-emerald-700"
                                        : "bg-gray-100 text-gray-500"
                                }`}
                            >
                                {item.active ? "ظاهر بالموقع" : "مخفي"}
                            </span>
                        </div>

                        <p className="mt-1 text-xs text-gray-500">
                            {platformName}
                        </p>

                        <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            dir="ltr"
                            className="mt-2 inline-flex max-w-full items-center gap-1 break-all text-sm text-blue-600 hover:underline"
                        >
                            <span className="break-all">{item.url}</span>
                            <HiOutlineExternalLink
                                size={16}
                                className="shrink-0"
                            />
                        </a>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onToggle}
                    disabled={disabled}
                    title={item.active ? "إخفاء الحساب" : "إظهار الحساب"}
                    aria-label={item.active ? "إخفاء الحساب" : "إظهار الحساب"}
                    className={`shrink-0 rounded-lg p-2 transition disabled:cursor-not-allowed disabled:opacity-50 ${
                        item.active
                            ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                >
                    {item.active ? (
                        <HiOutlineEye size={19} />
                    ) : (
                        <HiOutlineEyeOff size={19} />
                    )}
                </button>
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3">
                <button
                    type="button"
                    onClick={onEdit}
                    disabled={disabled}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 disabled:opacity-50"
                >
                    <HiOutlinePencil size={17} />
                    تعديل
                </button>
                <button
                    type="button"
                    onClick={onDelete}
                    disabled={disabled}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                >
                    <HiOutlineTrash size={17} />
                    حذف
                </button>
            </div>
        </div>
    );
}

function EmptyState() {
    return (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-5 py-8 text-center">
            <HiOutlineShare
                size={32}
                className="mx-auto mb-3 text-gray-400"
            />
            <h4 className="font-bold text-gray-700">
                لا توجد حسابات سوشيال ميديا
            </h4>
            <p className="mt-2 text-sm leading-6 text-gray-500">
                اضغط على إضافة حساب لإدخال أول رابط.
            </p>
        </div>
    );
}

export default function SocialSettings() {
    const [data, setData] = useState(SOCIAL_SETTINGS_DEFAULTS);
    const [editor, setEditor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [pageError, setPageError] = useState("");
    const [notice, setNotice] = useState("");

    useEffect(() => {
        let mounted = true;

        const loadSettings = async () => {
            setLoading(true);
            setPageError("");

            try {
                const result = await getSocialSettings();
                if (mounted) setData(result);
            } catch (error) {
                console.error("Social settings load error:", {
                    code: error.code,
                    message: error.message,
                });

                if (mounted) {
                    setPageError(
                        error.code === "permission-denied"
                            ? "تعذر قراءة بيانات السوشيال ميديا بسبب صلاحيات Firestore."
                            : "تعذر تحميل بيانات السوشيال ميديا. حاول مرة أخرى."
                    );
                }
            } finally {
                if (mounted) setLoading(false);
            }
        };

        loadSettings();

        return () => {
            mounted = false;
        };
    }, []);

    const openEditor = (item = null) => {
        setNotice("");
        setPageError("");
        setEditor(item ? { ...item } : createEmptySocial());
    };

    const persistData = async (nextData, successMessage) => {
        setSaving(true);
        setPageError("");
        setNotice("");

        try {
            const savedData = await putSocialSettings(nextData);
            setData(savedData);
            setEditor(null);
            setNotice(successMessage);
        } catch (error) {
            console.error("Social settings save error:", {
                code: error.code,
                message: error.message,
            });

            setPageError(
                error.code === "permission-denied"
                    ? "ليس لديك صلاحية تعديل إعدادات السوشيال ميديا."
                    : error.message || "تعذر حفظ البيانات. حاول مرة أخرى."
            );
        } finally {
            setSaving(false);
        }
    };

    const saveItem = async (item) => {
        const validationError = validateSocialItem(item);

        if (validationError) {
            setPageError(validationError);
            return;
        }

        const exists = data.socials.some(
            (social) => social.id === item.id
        );

        const nextData = {
            socials: exists
                ? data.socials.map((social) =>
                    social.id === item.id ? item : social
                )
                : [...data.socials, item],
        };

        await persistData(nextData, "تم حفظ حساب التواصل بنجاح.");
    };

    const deleteItem = async (id) => {
        if (!window.confirm("هل أنت متأكد من حذف حساب التواصل ده؟")) {
            return;
        }

        const nextData = {
            socials: data.socials.filter((item) => item.id !== id),
        };

        await persistData(nextData, "تم حذف الحساب بنجاح.");
    };

    const toggleItem = async (id) => {
        const nextData = {
            socials: data.socials.map((item) =>
                item.id === id
                    ? { ...item, active: !item.active }
                    : item
            ),
        };

        await persistData(nextData, "تم تحديث حالة ظهور الحساب بنجاح.");
    };

    const totalCount = data.socials.length;
    const activeCount = data.socials.filter((item) => item.active).length;

    return (
        <div dir="rtl" className="space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <HiOutlineInformationCircle size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800">
                            إدارة روابط السوشيال ميديا
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-gray-500">
                            أضف روابط حسابات الشركة، وحدد الحسابات التي تريد
                            إظهارها على الموقع أو إخفاءها دون حذفها.
                        </p>
                    </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl bg-gray-50 p-4">
                        <p className="text-sm text-gray-500">
                            إجمالي الحسابات
                        </p>
                        <p className="mt-2 text-2xl font-bold text-gray-800">
                            {totalCount}
                        </p>
                    </div>

                    <div className="rounded-xl bg-emerald-50/70 p-4">
                        <p className="text-sm text-emerald-700">
                            الحسابات المفعّلة
                        </p>
                        <p className="mt-2 text-2xl font-bold text-emerald-800">
                            {activeCount}
                        </p>
                    </div>
                </div>
            </div>

            {pageError && (
                <div
                    role="alert"
                    className="rounded-xl bg-red-50 p-4 text-sm leading-6 text-red-700"
                >
                    {pageError}
                </div>
            )}

            {notice && (
                <div
                    role="status"
                    className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-800"
                >
                    {notice}
                </div>
            )}

            {loading ? (
                <div className="flex items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white p-10 text-gray-500">
                    <HiOutlineRefresh size={22} className="animate-spin" />
                    جاري تحميل حسابات السوشيال ميديا...
                </div>
            ) : (
                <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                <HiOutlineShare size={23} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800">
                                    حسابات الشركة
                                </h3>
                                <p className="mt-1 text-sm leading-6 text-gray-500">
                                    إدارة روابط الحسابات وحالة ظهورها.
                                </p>
                                <span className="mt-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                                    {totalCount} حساب
                                </span>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => openEditor()}
                            disabled={saving}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:opacity-50"
                        >
                            <HiOutlinePlus size={18} />
                            إضافة حساب
                        </button>
                    </div>

                    {editor && (
                        <SocialEditor
                            key={editor.id}
                            initialItem={editor}
                            onCancel={() => setEditor(null)}
                            onSave={saveItem}
                            saving={saving}
                        />
                    )}

                    {data.socials.length ? (
                        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                            {data.socials.map((item) => (
                                <SocialCard
                                    key={item.id}
                                    item={item}
                                    onEdit={() => openEditor(item)}
                                    onDelete={() => deleteItem(item.id)}
                                    onToggle={() => toggleItem(item.id)}
                                    disabled={saving}
                                />
                            ))}
                        </div>
                    ) : (
                        !editor && <EmptyState />
                    )}
                </section>
            )}
        </div>
    );
}
