
import { useEffect, useState } from "react";

import getContactSettings from "../../Data/Get/Setting/getContactSettings";
import putContactSettings from "../../Data/Put/Setting/putContactSettings";

import {
    createEmptyPhone,
    createEmptyEmail,
    CONTACT_SETTINGS_DEFAULTS,
    validateContactItem,
    validateContactSettings,
} from "../../schema/Setting/contactSettings.schema";

import {
    HiOutlinePhone,
    HiOutlineMail,
    HiOutlinePlus,
    HiOutlineTrash,
    HiOutlinePencil,
    HiOutlineCheck,
    HiOutlineX,
    HiOutlineRefresh,
    HiOutlineInformationCircle,
    HiOutlineEye,
    HiOutlineEyeOff,
    HiOutlineLocationMarker,
    HiOutlineExternalLink,
    HiOutlineClock,
    HiOutlineSave,
} from "react-icons/hi";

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

function TextAreaField({
    label,
    value,
    onChange,
    placeholder,
    dir = "rtl",
    rows = 3,
}) {
    return (
        <label className="block">
            <span className="mb-2 block text-sm font-semibold text-gray-700">
                {label}
            </span>

            <textarea
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                dir={dir}
                rows={rows}
                className="w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm leading-7 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
            />
        </label>
    );
}

function EmptyState({ icon: Icon, title, description }) {
    return (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-5 py-8 text-center">
            <Icon size={32} className="mx-auto mb-3 text-gray-400" />

            <h4 className="font-bold text-gray-700">{title}</h4>

            <p className="mt-2 text-sm leading-6 text-gray-500">
                {description}
            </p>
        </div>
    );
}

function SectionTitle({
    icon: Icon,
    title,
    description,
    count,
    onAdd,
}) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={23} />
                </div>

                <div>
                    <h3 className="font-bold text-gray-800">{title}</h3>

                    <p className="mt-1 text-sm leading-6 text-gray-500">
                        {description}
                    </p>

                    <span className="mt-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                        {count} {count === 1 ? "عنصر" : "عناصر"}
                    </span>
                </div>
            </div>

            <button
                type="button"
                onClick={onAdd}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
                <HiOutlinePlus size={18} />
                إضافة
            </button>
        </div>
    );
}

function ContactItem({
    item,
    value,
    onEdit,
    onDelete,
    onToggle,
}) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-4 transition hover:border-gray-300">
            <div className="flex items-start justify-between gap-3">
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

                    <p
                        dir="ltr"
                        className="mt-2 break-all text-right text-sm text-gray-600"
                    >
                        {value}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onToggle}
                    title={item.active ? "إخفاء العنصر" : "إظهار العنصر"}
                    aria-label={item.active ? "إخفاء العنصر" : "إظهار العنصر"}
                    className={`rounded-lg p-2 transition ${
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
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                    <HiOutlinePencil size={17} />
                    تعديل
                </button>

                <button
                    type="button"
                    onClick={onDelete}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                >
                    <HiOutlineTrash size={17} />
                    حذف
                </button>
            </div>
        </div>
    );
}

function ContactEditor({
    type,
    initialItem,
    onCancel,
    onSave,
    saving,
}) {
    const [form, setForm] = useState(() => ({
        ...initialItem,
    }));

    const [error, setError] = useState("");

    const isPhone = type === "phone";
    const valueKey = isPhone ? "number" : "address";
    const Icon = isPhone ? HiOutlinePhone : HiOutlineMail;

    const updateField = (key, value) => {
        setForm((previous) => ({
            ...previous,
            [key]: value,
        }));

        setError("");
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const label = form.label.trim();
        const value = form[valueKey].trim();

        if (!label || !value) {
            setError("من فضلك املأ اسم البيانات وقيمتها.");
            return;
        }

        if (isPhone && !/^[+\d\s().-]{6,25}$/.test(value)) {
            setError("من فضلك أدخل رقم هاتف صحيحًا.");
            return;
        }

        if (
            !isPhone &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ) {
            setError("من فضلك أدخل بريدًا إلكترونيًا صحيحًا.");
            return;
        }

        onSave({
            ...form,
            label,
            [valueKey]: value,
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-blue-100 bg-blue-50/40 p-4 sm:p-5"
        >
            <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <Icon size={21} />
                </div>

                <div>
                    <h4 className="font-bold text-gray-800">
                        {initialItem.label
                            ? `تعديل ${isPhone ? "رقم الهاتف" : "البريد الإلكتروني"}`
                            : `إضافة ${isPhone ? "رقم هاتف" : "بريد إلكتروني"}`}
                    </h4>

                    <p className="mt-1 text-xs text-gray-500">
                        أدخل البيانات المطلوبة ثم احفظ التغييرات.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                    label="اسم البيانات"
                    value={form.label}
                    onChange={(value) => updateField("label", value)}
                    placeholder={isPhone ? "رقم خدمة العملاء" : "البريد العام"}
                />

                <Field
                    label={isPhone ? "رقم الهاتف" : "البريد الإلكتروني"}
                    value={form[valueKey]}
                    onChange={(value) => updateField(valueKey, value)}
                    placeholder={
                        isPhone ? "+966 5X XXX XXXX" : "info@example.com"
                    }
                    type={isPhone ? "tel" : "email"}
                    dir="ltr"
                />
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
                    إظهار البيانات في الموقع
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
                        <HiOutlineRefresh size={18} className="animate-spin" />
                    ) : (
                        <HiOutlineCheck size={18} />
                    )}

                    {saving ? "جاري الحفظ..." : "حفظ العنصر"}
                </button>

                <button
                    type="button"
                    onClick={onCancel}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                >
                    <HiOutlineX size={18} />
                    إلغاء
                </button>
            </div>
        </form>
    );
}

export default function ContactSettings() {
    const [data, setData] = useState(CONTACT_SETTINGS_DEFAULTS);
    const [editor, setEditor] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [pageError, setPageError] = useState("");
    const [notice, setNotice] = useState("");

    const [generalForm, setGeneralForm] = useState({
        location: CONTACT_SETTINGS_DEFAULTS.location,
        workingHours: CONTACT_SETTINGS_DEFAULTS.workingHours,
    });

    useEffect(() => {
        let mounted = true;

        const loadSettings = async () => {
            setLoading(true);
            setPageError("");

            try {
                const result = await getContactSettings();

                if (!mounted) return;

                setData(result);

                setGeneralForm({
                    location: result.location,
                    workingHours: result.workingHours,
                });
            } catch (error) {
                if (mounted) {
                    setPageError(
                        error.code === "permission-denied"
                            ? "ليس لديك صلاحية قراءة بيانات التواصل."
                            : "تعذر تحميل بيانات التواصل. حاول مرة أخرى."
                    );
                }
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };

        loadSettings();

        return () => {
            mounted = false;
        };
    }, []);

    const updateGeneralField = (section, field, value) => {
        setGeneralForm((previous) => ({
            ...previous,
            [section]: {
                ...previous[section],
                [field]: value,
            },
        }));

        setPageError("");
        setNotice("");
    };

    const openEditor = (type, item = null) => {
        setNotice("");
        setPageError("");

        setEditor({
            type,
            item: item
                ? { ...item }
                : type === "phone"
                    ? createEmptyPhone()
                    : createEmptyEmail(),
        });
    };

    const saveGeneralSettings = async () => {
        const nextData = {
            ...data,
            ...generalForm,
        };

        const validationError = validateContactSettings(nextData);

        if (validationError) {
            setPageError(validationError);
            return;
        }

        setSaving(true);
        setPageError("");
        setNotice("");

        try {
            const savedData = await putContactSettings(nextData);

            setData(savedData);

            setGeneralForm({
                location: savedData.location,
                workingHours: savedData.workingHours,
            });

            setNotice("تم حفظ الموقع وساعات العمل بنجاح.");
        } catch (error) {
            setPageError(
                error.code === "permission-denied"
                    ? "ليس لديك صلاحية تعديل بيانات التواصل."
                    : error.message || "تعذر حفظ البيانات. حاول مرة أخرى."
            );
        } finally {
            setSaving(false);
        }
    };

    const saveItem = async (item) => {
        const type = editor.type;
        const validationError = validateContactItem(type, item);

        if (validationError) {
            setPageError(validationError);
            return;
        }

        const key = type === "phone" ? "phones" : "emails";

        const nextData = {
            ...data,
            [key]: data[key].some((entry) => entry.id === item.id)
                ? data[key].map((entry) =>
                    entry.id === item.id ? item : entry
                )
                : [...data[key], item],
        };

        setSaving(true);
        setPageError("");
        setNotice("");

        try {
            const savedData = await putContactSettings(nextData);

            setData(savedData);
            setEditor(null);
            setNotice("تم حفظ بيانات التواصل بنجاح.");
        } catch (error) {
            setPageError(
                error.code === "permission-denied"
                    ? "ليس لديك صلاحية تعديل بيانات التواصل."
                    : error.message || "تعذر حفظ البيانات. حاول مرة أخرى."
            );
        } finally {
            setSaving(false);
        }
    };

    const deleteItem = async (type, id) => {
        const confirmed = window.confirm(
            "هل أنت متأكد من حذف هذا العنصر؟"
        );

        if (!confirmed) return;

        const key = type === "phone" ? "phones" : "emails";

        const nextData = {
            ...data,
            [key]: data[key].filter((item) => item.id !== id),
        };

        setSaving(true);
        setPageError("");
        setNotice("");

        try {
            const savedData = await putContactSettings(nextData);

            setData(savedData);
            setEditor(null);
            setNotice("تم حذف العنصر بنجاح.");
        } catch (error) {
            setPageError(
                error.code === "permission-denied"
                    ? "ليس لديك صلاحية حذف بيانات التواصل."
                    : error.message || "تعذر حذف العنصر."
            );
        } finally {
            setSaving(false);
        }
    };

    const toggleItem = async (type, id) => {
        const key = type === "phone" ? "phones" : "emails";

        const nextData = {
            ...data,
            [key]: data[key].map((item) =>
                item.id === id
                    ? { ...item, active: !item.active }
                    : item
            ),
        };

        setSaving(true);
        setPageError("");
        setNotice("");

        try {
            const savedData = await putContactSettings(nextData);

            setData(savedData);
            setNotice("تم تحديث حالة الظهور بنجاح.");
        } catch (error) {
            setPageError(
                error.code === "permission-denied"
                    ? "ليس لديك صلاحية تعديل بيانات التواصل."
                    : error.message || "تعذر تحديث حالة الظهور."
            );
        } finally {
            setSaving(false);
        }
    };

    const totalCount = data.phones.length + data.emails.length;

    const activeCount = [...data.phones, ...data.emails].filter(
        (item) => item.active
    ).length;

    return (
        <div dir="rtl" className="space-y-6">
            {/* Header */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <HiOutlineInformationCircle size={24} />
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-800">
                            إدارة بيانات التواصل
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-gray-500">
                            أضف أرقام الهواتف والبريد الإلكتروني والموقع
                            وساعات العمل التي تريد عرضها على الموقع.
                            ويمكنك إخفاء أي عنصر دون حذفه.
                        </p>
                    </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl bg-gray-50 p-4">
                        <p className="text-sm text-gray-500">
                            إجمالي العناصر
                        </p>

                        <p className="mt-2 text-2xl font-bold text-gray-800">
                            {totalCount}
                        </p>
                    </div>

                    <div className="rounded-xl bg-emerald-50/70 p-4">
                        <p className="text-sm text-emerald-700">
                            العناصر المفعلة
                        </p>

                        <p className="mt-2 text-2xl font-bold text-emerald-800">
                            {activeCount}
                        </p>
                    </div>

                    <div className="col-span-2 rounded-xl bg-blue-50/70 p-4 sm:col-span-1">
                        <p className="text-sm text-blue-700">
                            نوع البيانات
                        </p>

                        <p className="mt-2 text-sm font-bold text-blue-800">
                            هواتف وبريد إلكتروني
                        </p>
                    </div>
                </div>
            </div>

            {pageError && (
                <div
                    role="alert"
                    className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
                >
                    {pageError}
                </div>
            )}

            {notice && (
                <div
                    role="status"
                    className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800"
                >
                    {notice}
                </div>
            )}

            {loading ? (
                <div className="flex items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white p-10 text-gray-500">
                    <HiOutlineRefresh
                        size={22}
                        className="animate-spin"
                    />
                    جاري تحميل بيانات التواصل...
                </div>
            ) : (
                <>
                    {/* Phone Numbers */}
                    <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                        <SectionTitle
                            icon={HiOutlinePhone}
                            title="أرقام الهواتف"
                            description="إدارة أرقام الهاتف وخدمة العملاء والمبيعات."
                            count={data.phones.length}
                            onAdd={() => openEditor("phone")}
                        />

                        {editor?.type === "phone" && (
                            <ContactEditor
                                key={editor.item.id}
                                type="phone"
                                initialItem={editor.item}
                                onCancel={() => setEditor(null)}
                                onSave={saveItem}
                                saving={saving}
                            />
                        )}

                        {data.phones.length ? (
                            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                                {data.phones.map((item) => (
                                    <ContactItem
                                        key={item.id}
                                        item={item}
                                        value={item.number}
                                        onEdit={() => openEditor("phone", item)}
                                        onDelete={() =>
                                            deleteItem("phone", item.id)
                                        }
                                        onToggle={() =>
                                            toggleItem("phone", item.id)
                                        }
                                    />
                                ))}
                            </div>
                        ) : (
                            !editor && (
                                <EmptyState
                                    icon={HiOutlinePhone}
                                    title="لا توجد أرقام هواتف"
                                    description="اضغط على إضافة رقم لإدخال أول رقم هاتف."
                                />
                            )
                        )}
                    </section>

                    {/* Emails */}
                    <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                        <SectionTitle
                            icon={HiOutlineMail}
                            title="البريد الإلكتروني"
                            description="إدارة البريد العام وبريد المبيعات والدعم."
                            count={data.emails.length}
                            onAdd={() => openEditor("email")}
                        />

                        {editor?.type === "email" && (
                            <ContactEditor
                                key={editor.item.id}
                                type="email"
                                initialItem={editor.item}
                                onCancel={() => setEditor(null)}
                                onSave={saveItem}
                                saving={saving}
                            />
                        )}

                        {data.emails.length ? (
                            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                                {data.emails.map((item) => (
                                    <ContactItem
                                        key={item.id}
                                        item={item}
                                        value={item.address}
                                        onEdit={() => openEditor("email", item)}
                                        onDelete={() =>
                                            deleteItem("email", item.id)
                                        }
                                        onToggle={() =>
                                            toggleItem("email", item.id)
                                        }
                                    />
                                ))}
                            </div>
                        ) : (
                            !editor && (
                                <EmptyState
                                    icon={HiOutlineMail}
                                    title="لا توجد عناوين بريد إلكتروني"
                                    description="اضغط على إضافة لإدخال أول بريد إلكتروني."
                                />
                            )
                        )}
                    </section>

                    {/* Location */}
                    <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                        <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                <HiOutlineLocationMarker size={23} />
                            </div>

                            <div>
                                <h3 className="font-bold text-gray-800">
                                    الموقع الجغرافي
                                </h3>

                                <p className="mt-1 text-sm leading-6 text-gray-500">
                                    أدخل عنوان الموقع باللغتين، وأضف رابط
                                    الموقع على خرائط Google.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <TextAreaField
                                label="الموقع باللغة العربية"
                                value={generalForm.location.ar}
                                onChange={(value) =>
                                    updateGeneralField("location", "ar", value)
                                }
                                placeholder="مثال: المملكة العربية السعودية، الرياض..."
                                dir="rtl"
                            />

                            <TextAreaField
                                label="الموقع باللغة الإنجليزية"
                                value={generalForm.location.en}
                                onChange={(value) =>
                                    updateGeneralField("location", "en", value)
                                }
                                placeholder="Example: Riyadh, Saudi Arabia..."
                                dir="ltr"
                            />
                        </div>

                        <div>
                            <Field
                                label="رابط خرائط Google"
                                value={generalForm.location.mapUrl}
                                onChange={(value) =>
                                    updateGeneralField(
                                        "location",
                                        "mapUrl",
                                        value
                                    )
                                }
                                placeholder="https://maps.google.com/..."
                                dir="ltr"
                            />

                            {generalForm.location.mapUrl.trim() && (
                                <a
                                    href={generalForm.location.mapUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
                                >
                                    <HiOutlineExternalLink size={18} />
                                    معاينة رابط الموقع
                                </a>
                            )}
                        </div>
                    </section>

                    {/* Working Hours */}
                    <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                        <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                                <HiOutlineClock size={23} />
                            </div>

                            <div>
                                <h3 className="font-bold text-gray-800">
                                    ساعات العمل
                                </h3>

                                <p className="mt-1 text-sm leading-6 text-gray-500">
                                    حدد مواعيد العمل التي ستظهر لزوار الموقع
                                    باللغتين العربية والإنجليزية.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <TextAreaField
                                label="ساعات العمل باللغة العربية"
                                value={generalForm.workingHours.ar}
                                onChange={(value) =>
                                    updateGeneralField(
                                        "workingHours",
                                        "ar",
                                        value
                                    )
                                }
                                placeholder={"من الأحد إلى الخميس\nمن 9 صباحًا حتى 5 مساءً"}
                                dir="rtl"
                                rows={4}
                            />

                            <TextAreaField
                                label="ساعات العمل باللغة الإنجليزية"
                                value={generalForm.workingHours.en}
                                onChange={(value) =>
                                    updateGeneralField(
                                        "workingHours",
                                        "en",
                                        value
                                    )
                                }
                                placeholder={"Sunday to Thursday\n9:00 AM - 5:00 PM"}
                                dir="ltr"
                                rows={4}
                            />
                        </div>

                        <div className="flex justify-start border-t border-gray-100 pt-4">
                            <button
                                type="button"
                                onClick={saveGeneralSettings}
                                disabled={saving}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {saving ? (
                                    <HiOutlineRefresh
                                        size={19}
                                        className="animate-spin"
                                    />
                                ) : (
                                    <HiOutlineSave size={19} />
                                )}

                                {saving
                                    ? "جاري الحفظ..."
                                    : "حفظ الموقع وساعات العمل"}
                            </button>
                        </div>
                    </section>
                </>
            )}
        </div>
    );
}
