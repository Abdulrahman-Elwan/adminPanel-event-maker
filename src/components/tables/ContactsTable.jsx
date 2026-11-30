
import { useEffect, useMemo, useState } from "react";

import {
    HiOutlineEye,
    HiOutlineMail,
    HiOutlinePhone,
    HiOutlineRefresh,
    HiOutlineCheck,
    HiOutlineX,
    HiOutlineCalendar,
    HiOutlineUser,
    HiOutlineClipboardList,
    HiOutlineTrash,
} from "react-icons/hi";

const MANAGEMENT_STATUSES = {
    new: {
        label: "جديد",
        style: "bg-blue-50 text-blue-700 border-blue-100",
        dot: "bg-blue-500",
    },
    in_progress: {
        label: "قيد المتابعة",
        style: "bg-amber-50 text-amber-700 border-amber-100",
        dot: "bg-amber-500",
    },
    contacted: {
        label: "تم التواصل",
        style: "bg-purple-50 text-purple-700 border-purple-100",
        dot: "bg-purple-500",
    },
    completed: {
        label: "مكتمل",
        style: "bg-emerald-50 text-emerald-700 border-emerald-100",
        dot: "bg-emerald-500",
    },
    archived: {
        label: "مؤرشف",
        style: "bg-slate-100 text-slate-600 border-slate-200",
        dot: "bg-slate-400",
    },
};

const MANAGEMENT_STATUS_OPTIONS = Object.entries(
    MANAGEMENT_STATUSES
).map(([value, config]) => ({
    value,
    label: config.label,
}));

// =========================================
// تنسيق التاريخ
// =========================================

function formatDate(value) {
    if (!value) return "—";

    const date =
        typeof value?.toDate === "function"
            ? value.toDate()
            : new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return new Intl.DateTimeFormat("ar-EG", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(date);
}

// =========================================
// حالة المتابعة
// =========================================

function ManagementStatusBadge({ status }) {
    const config =
        MANAGEMENT_STATUSES[status] || MANAGEMENT_STATUSES.new;

    return (
        <span
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-bold ${config.style}`}
        >
            <span className={`size-1.5 rounded-full ${config.dot}`} />
            {config.label}
        </span>
    );
}

// =========================================
// نوع الاتصال
// =========================================

function ContactTypeBadge({ contact }) {
    if (contact.contactType === "general") {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                <HiOutlineMail size={14} />
                اتصال عام
            </span>
        );
    }

    const isVisitor = contact.registrationType === "visitor";

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${isVisitor
                ? "bg-purple-50 text-purple-700"
                : "bg-orange-50 text-orange-700"
                }`}
        >
            <HiOutlineClipboardList size={14} />

            {isVisitor
                ? "حجز زائر"
                : contact.registrationType === "exhibitor"
                    ? "حجز عارض"
                    : "حجز معرض"}
        </span>
    );
}

// =========================================
// معلومات الاتصال
// =========================================

function ContactInformation({ contact, compact = false }) {
    return (
        <div className="min-w-0">
            <div className="flex items-center gap-2.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                    <HiOutlineUser size={19} />
                </div>

                <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-800">
                        {contact.name || "بدون اسم"}
                    </p>

                    <p className="mt-1 truncate text-xs text-slate-400">
                        {contact.contactType === "general"
                            ? "رسالة تواصل"
                            : "طلب تسجيل معرض"}
                    </p>
                </div>
            </div>

            <div
                className={`mt-3 space-y-2 ${compact ? "pr-1" : "pr-12"
                    }`}
            >
                <div className="flex min-w-0 items-center gap-2 text-xs text-slate-500">
                    <HiOutlineMail
                        size={15}
                        className="shrink-0 text-slate-400"
                    />

                    <span className="truncate" dir="ltr">
                        {contact.email || "لا يوجد بريد إلكتروني"}
                    </span>
                </div>

                <div className="flex min-w-0 items-center gap-2 text-xs text-slate-500">
                    <HiOutlinePhone
                        size={15}
                        className="shrink-0 text-slate-400"
                    />

                    <span dir="ltr">
                        {contact.phone || "لا يوجد رقم هاتف"}
                    </span>
                </div>
            </div>
        </div>
    );
}

// =========================================
// تغيير حالة المتابعة
// =========================================

function StatusSelect({
    contact,
    isUpdating,
    bulkUpdating,
    onChange,
}) {
    return (
        <div className="relative">
            <select
                value={contact.managementStatus || "new"}
                onChange={(event) =>
                    onChange(contact, event.target.value)
                }
                disabled={isUpdating || bulkUpdating}
                aria-label="تغيير حالة المتابعة"
                className="w-full min-w-0 appearance-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 pl-8 text-xs font-bold text-slate-700 outline-none transition hover:border-slate-300 focus:border-slate-500 focus:ring-2 focus:ring-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {MANAGEMENT_STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>

            {isUpdating && (
                <span className="absolute left-2 top-1/2 size-3.5 -translate-y-1/2 animate-spin rounded-full border-2 border-slate-200 border-t-slate-700" />
            )}
        </div>
    );
}

// =========================================
// رسائل العمليات
// =========================================

function ActionMessage({ message, onClose }) {
    if (!message) return null;

    const isSuccess = message.type === "success";

    return (
        <div
            className={`mx-4 mt-4 flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium sm:mx-5 ${isSuccess
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-red-200 bg-red-50 text-red-700"
                }`}
        >
            <div className="flex items-start gap-2">
                {isSuccess ? (
                    <HiOutlineCheck
                        size={18}
                        className="mt-0.5 shrink-0"
                    />
                ) : (
                    <HiOutlineX
                        size={18}
                        className="mt-0.5 shrink-0"
                    />
                )}

                <span>{message.text}</span>
            </div>

            <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-lg p-1 transition hover:bg-black/5"
                aria-label="إغلاق الرسالة"
            >
                <HiOutlineX size={17} />
            </button>
        </div>
    );
}

// =========================================
// حالات التحميل والخطأ والفراغ
// =========================================

function LoadingState() {
    return (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3">
            <div className="size-9 animate-spin rounded-full border-4 border-slate-200 border-t-slate-800" />

            <p className="text-sm text-slate-500">
                جاري تحميل جهات الاتصال...
            </p>
        </div>
    );
}

function ErrorState({ onRetry }) {
    return (
        <div className="flex min-h-64 flex-col items-center justify-center p-8 text-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                <HiOutlineRefresh size={26} />
            </div>

            <h3 className="font-bold text-slate-800">
                تعذر تحميل البيانات
            </h3>

            <p className="mt-2 text-sm text-slate-500">
                حدث خطأ أثناء تحميل جهات الاتصال. حاول مرة أخرى.
            </p>

            <button
                type="button"
                onClick={onRetry}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-700"
            >
                <HiOutlineRefresh size={17} />
                إعادة المحاولة
            </button>
        </div>
    );
}

function EmptyState() {
    return (
        <div className="flex min-h-64 flex-col items-center justify-center p-8 text-center">
            <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <HiOutlineMail size={30} />
            </div>

            <h3 className="font-bold text-slate-800">
                لا توجد اتصالات
            </h3>

            <p className="mt-2 text-sm text-slate-500">
                لا توجد نتائج مطابقة للفلاتر المحددة.
            </p>
        </div>
    );
}

// =========================================
// جدول الاتصالات
// =========================================

export default function ContactsTable({ contacts, loading, error, onView, onRetry, onStatusChange, onBulkStatusChange, onDelete, onBulkDelete, }) {
    const [selectedIds, setSelectedIds] = useState([]);
    const [bulkStatus, setBulkStatus] = useState("");
    const [updatingId, setUpdatingId] = useState(null);
    const [bulkUpdating, setBulkUpdating] = useState(false);
    const [actionMessage, setActionMessage] = useState(null);
    const [deletingContact, setDeletingContact] = useState(null);
    const [deletingId, setDeletingId] = useState(null);
    const [bulkDeleting, setBulkDeleting] = useState(false);
    const [showBulkDeleteConfirmation, setShowBulkDeleteConfirmation] = useState(false);

    const getContactKey = (contact) => `${contact.contactType}-${contact.id}`;
    const visibleKeys = useMemo(() => contacts.map(getContactKey), [contacts]);
    const selectedContacts = useMemo(() =>
        contacts.filter((contact) => selectedIds.includes(getContactKey(contact))),
        [contacts, selectedIds]
    );
    const allVisibleSelected = contacts.length > 0 && contacts.every((contact) => selectedIds.includes(getContactKey(contact)));

    useEffect(() => {
        setSelectedIds([]);
        setBulkStatus("");
    }, [visibleKeys.join("|")]);

    // =========================================
    // تحديد السجلات
    // =========================================
    const toggleContact = (contact) => {
        const key = getContactKey(contact);

        setSelectedIds((current) =>
            current.includes(key)
                ? current.filter((item) => item !== key)
                : [...current, key]
        );

        setActionMessage(null);
    };

    const toggleAllVisible = () => {
        if (allVisibleSelected) {
            setSelectedIds((current) =>
                current.filter((key) => !visibleKeys.includes(key))
            );
        } else {
            setSelectedIds((current) => [
                ...new Set([...current, ...visibleKeys]),
            ]);
        }

        setActionMessage(null);
    };

    // =========================================
    // تحديث حالة سجل واحد
    // =========================================
    const handleStatusChange = async (contact, status) => {
        if (!status || status === contact.managementStatus) {
            return;
        }

        const key = getContactKey(contact);

        setUpdatingId(key);
        setActionMessage(null);

        try {
            await onStatusChange(contact, status);

            setActionMessage({
                type: "success",
                text: "تم تحديث حالة الاتصال بنجاح.",
            });
        } catch (err) {
            console.error("Error updating contact status:", err);

            setActionMessage({
                type: "error",
                text: err.message || "تعذر تحديث حالة الاتصال.",
            });
        } finally {
            setUpdatingId(null);
        }
    };

    // =========================================
    // تحديث حالات مجموعة سجلات
    // =========================================
    const handleBulkStatusChange = async () => {
        if (!selectedContacts.length || !bulkStatus) return;

        setBulkUpdating(true);
        setActionMessage(null);

        try {
            const count = await onBulkStatusChange(
                selectedContacts,
                bulkStatus
            );

            setSelectedIds([]);
            setBulkStatus("");

            setActionMessage({
                type: "success",
                text: `تم تحديث حالة ${count} سجل بنجاح.`,
            });
        } catch (err) {
            console.error("Error updating contacts:", err);

            setActionMessage({
                type: "error",
                text: err.message || "تعذر تحديث السجلات المحددة.",
            });
        } finally {
            setBulkUpdating(false);
        }
    };

    // =========================================
    // حذف مجموعة سجلات
    // =========================================
    const handleBulkDelete = async () => {
        if (!selectedContacts.length || bulkDeleting) return;

        if (typeof onBulkDelete !== "function") {
            setActionMessage({
                type: "error",
                text: "خاصية الحذف الجماعي غير متاحة حاليًا.",
            });

            setShowBulkDeleteConfirmation(false);
            return;
        }

        setBulkDeleting(true);
        setActionMessage(null);

        try {
            const count = await onBulkDelete(selectedContacts);

            setSelectedIds([]);
            setBulkStatus("");
            setShowBulkDeleteConfirmation(false);

            setActionMessage({
                type: "success",
                text: `تم حذف ${count} سجل نهائيًا بنجاح.`,
            });
        } catch (err) {
            console.error("Error deleting selected contacts:", err);

            setActionMessage({
                type: "error",
                text: err.message || "تعذر حذف السجلات المحددة. حاول مرة أخرى.",
            });
        } finally {
            setBulkDeleting(false);
        }
    };

    // =========================================
    // فتح نافذة الحذف
    // =========================================
    const openDeleteConfirmation = (contact) => {
        setActionMessage(null);
        setDeletingContact(contact);
    };

    // =========================================
    // حذف اتصال أو حجز واحد
    // =========================================
    const handleDeleteContact = async () => {
        if (!deletingContact || deletingId) return;

        if (typeof onDelete !== "function") {
            setActionMessage({
                type: "error",
                text: "خاصية الحذف غير متاحة حاليًا.",
            });

            setDeletingContact(null);
            return;
        }

        const key = getContactKey(deletingContact);
        const isGeneral = deletingContact.contactType === "general";

        setDeletingId(key);
        setActionMessage(null);

        try {
            await onDelete(deletingContact);

            setSelectedIds((current) =>
                current.filter((id) => id !== key)
            );

            setDeletingContact(null);

            setActionMessage({
                type: "success",
                text: isGeneral
                    ? "تم حذف رسالة التواصل نهائيًا بنجاح."
                    : "تم حذف حجز المعرض نهائيًا بنجاح.",
            });
        } catch (err) {
            console.error("Error deleting contact:", err);

            setActionMessage({
                type: "error",
                text: err.message || "تعذر حذف السجل. حاول مرة أخرى.",
            });
        } finally {
            setDeletingId(null);
        }
    };

    if (loading) return <LoadingState />;
    if (error) return <ErrorState onRetry={onRetry} />;
    if (!contacts.length) return <EmptyState />;

    const deletingIsGeneral = deletingContact?.contactType === "general";

    return (
        <div className="w-full min-w-0">
            <ActionMessage
                message={actionMessage}
                onClose={() => setActionMessage(null)}
            />

            {/* العمليات الجماعية */}
            {selectedContacts.length > 0 && (
                <div className="m-4 rounded-2xl border border-blue-100 bg-slate-200/70 p-4 sm:mx-5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <div className="flex items-center gap-2">
                                <p className="font-bold text-slate-800">
                                    تم تحديد {selectedContacts.length} سجل
                                </p>
                            </div>

                            <p className="mt-2 text-xs text-slate-500">
                                يمكنك تغيير حالة المتابعة أو حذف جميع السجلات المحددة.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex">
                            <select
                                value={bulkStatus}
                                onChange={(event) =>
                                    setBulkStatus(event.target.value)
                                }
                                disabled={bulkUpdating}
                                className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-slate-500 sm:min-w-40"
                            >
                                <option value="">
                                    اختر الحالة الجديدة
                                </option>

                                {MANAGEMENT_STATUS_OPTIONS.map((option) => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </select>

                            <button
                                type="button"
                                onClick={handleBulkStatusChange}
                                disabled={!bulkStatus || bulkUpdating}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {bulkUpdating ? (
                                    <>
                                        <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                        جاري التحديث
                                    </>
                                ) : (
                                    <>
                                        <HiOutlineCheck size={17} />
                                        تطبيق التغيير
                                    </>
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedIds([]);
                                    setBulkStatus("");
                                }}
                                disabled={bulkUpdating || bulkDeleting}
                                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
                            >
                                إلغاء التحديد
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowBulkDeleteConfirmation(true)}
                                disabled={bulkUpdating || bulkDeleting}
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <HiOutlineTrash size={17} />
                                حذف المحدد
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* عرض الكمبيوتر والتابلت */}
            <div className="hidden overflow-hidden md:block">
                <div className="w-full overflow-x-auto">
                    <table className="w-full table-fixed text-right">
                        <thead className="bg-slate-50/80">
                            <tr className="text-xs font-bold text-slate-500">
                                <th className="w-12 px-3 py-4 text-center">
                                    <input
                                        type="checkbox"
                                        checked={allVisibleSelected}
                                        onChange={toggleAllVisible}
                                        aria-label="تحديد كل السجلات الظاهرة"
                                        className="size-4 cursor-pointer accent-slate-900"
                                    />
                                </th>

                                <th className="w-[29%] px-3 py-4">
                                    بيانات الاتصال
                                </th>

                                <th className="w-[16%] px-3 py-4">
                                    نوع الطلب
                                </th>

                                <th className="w-[17%] px-3 py-4">
                                    تاريخ الإرسال
                                </th>

                                <th className="w-[20%] px-3 py-4">
                                    حالة المتابعة
                                </th>

                                <th className="w-[17%] px-3 py-4 text-center">
                                    الإجراءات
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {contacts.map((contact) => {
                                const key = getContactKey(contact);
                                const isSelected = selectedIds.includes(key);
                                const isUpdating = updatingId === key;

                                return (
                                    <tr
                                        key={key}
                                        className={`transition-colors ${isSelected
                                            ? "bg-blue-50/50"
                                            : "hover:bg-slate-50/70"
                                            }`}
                                    >
                                        <td className="px-3 py-5 text-center">
                                            <input
                                                type="checkbox"
                                                checked={isSelected}
                                                onChange={() =>
                                                    toggleContact(contact)
                                                }
                                                aria-label={`تحديد سجل ${contact.name || contact.id}`}
                                                className="size-4 cursor-pointer accent-slate-900"
                                            />
                                        </td>

                                        <td className="overflow-hidden px-3 py-5">
                                            <ContactInformation
                                                contact={contact}
                                            />
                                        </td>

                                        <td className="px-3 py-5">
                                            <ContactTypeBadge contact={contact} />
                                        </td>

                                        <td className="px-3 py-5">
                                            <div className="flex items-start gap-2 text-xs text-slate-500">
                                                <HiOutlineCalendar
                                                    size={16}
                                                    className="mt-0.5 shrink-0 text-slate-400"
                                                />

                                                <span className="leading-6">
                                                    {formatDate(contact.submittedAt)}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-3 py-5">
                                            <div className="space-y-2">
                                                <ManagementStatusBadge
                                                    status={contact.managementStatus}
                                                />

                                                <StatusSelect
                                                    contact={contact}
                                                    isUpdating={isUpdating}
                                                    bulkUpdating={bulkUpdating}
                                                    onChange={handleStatusChange}
                                                />
                                            </div>
                                        </td>

                                        <td className="px-3 py-5">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => onView(contact)}
                                                    title="عرض التفاصيل"
                                                    aria-label="عرض تفاصيل الاتصال"
                                                    className="inline-flex size-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                                                >
                                                    <HiOutlineEye size={18} />
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        openDeleteConfirmation(contact)
                                                    }
                                                    title="حذف نهائي"
                                                    aria-label="حذف الاتصال"
                                                    className="inline-flex size-9 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
                                                >
                                                    <HiOutlineTrash size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* عرض الموبايل */}
            <div className="space-y-3 p-3 md:hidden">
                <div className="flex items-center justify-between px-1">
                    <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-600">
                        <input
                            type="checkbox"
                            checked={allVisibleSelected}
                            onChange={toggleAllVisible}
                            aria-label="تحديد كل السجلات الظاهرة"
                            className="size-4 cursor-pointer accent-slate-900"
                        />

                        تحديد الكل
                    </label>

                    <span className="text-xs text-slate-400">
                        {contacts.length} سجل
                    </span>
                </div>

                {contacts.map((contact) => {
                    const key = getContactKey(contact);
                    const isSelected = selectedIds.includes(key);
                    const isUpdating = updatingId === key;

                    return (
                        <article
                            key={key}
                            className={`overflow-hidden rounded-2xl border bg-white transition ${isSelected
                                ? "border-blue-300 ring-2 ring-blue-50"
                                : "border-slate-200"
                                }`}
                        >
                            <div className="flex items-start justify-between gap-3 p-4">
                                <div className="min-w-0 flex-1">
                                    <ContactInformation
                                        contact={contact}
                                        compact
                                    />
                                </div>

                                <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() => toggleContact(contact)}
                                    aria-label={`تحديد سجل ${contact.name || contact.id}`}
                                    className="mt-1 size-4 shrink-0 cursor-pointer accent-slate-900"
                                />
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-4 py-3">
                                <ContactTypeBadge contact={contact} />

                                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                    <HiOutlineCalendar
                                        size={15}
                                        className="text-slate-400"
                                    />

                                    {formatDate(contact.submittedAt)}
                                </div>
                            </div>

                            <div className="space-y-3 p-4">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-semibold text-slate-500">
                                        حالة المتابعة الحالية
                                    </span>

                                    <ManagementStatusBadge
                                        status={contact.managementStatus}
                                    />
                                </div>

                                <StatusSelect
                                    contact={contact}
                                    isUpdating={isUpdating}
                                    bulkUpdating={bulkUpdating}
                                    onChange={handleStatusChange}
                                />

                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => onView(contact)}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-700"
                                    >
                                        <HiOutlineEye size={18} />
                                        عرض التفاصيل
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            openDeleteConfirmation(contact)
                                        }
                                        title="حذف نهائي"
                                        aria-label="حذف الاتصال"
                                        className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white"
                                    >
                                        <HiOutlineTrash size={20} />
                                    </button>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            {/* ملخص النتائج */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-4 py-4 text-xs text-slate-500 sm:px-5">
                <span>
                    عدد السجلات الظاهرة:{" "}
                    <strong className="text-slate-700">
                        {contacts.length}
                    </strong>
                </span>

                {selectedContacts.length > 0 && (
                    <span>
                        المحدد:{" "}
                        <strong className="text-blue-700">
                            {selectedContacts.length}
                        </strong>
                    </span>
                )}
            </div>

            {/* نافذة تأكيد الحذف */}
            {deletingContact && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
                    onMouseDown={(event) => {
                        if (
                            event.target === event.currentTarget &&
                            !deletingId
                        ) {
                            setDeletingContact(null);
                        }
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-contact-title"
                        className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
                    >
                        <div className="p-6 text-center">
                            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                                <HiOutlineTrash size={30} />
                            </div>

                            <h3
                                id="delete-contact-title"
                                className="mt-5 text-xl font-bold text-slate-900"
                            >
                                {deletingIsGeneral
                                    ? "حذف رسالة التواصل؟"
                                    : "حذف حجز المعرض؟"}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                هل أنت متأكد من حذف{" "}
                                {deletingIsGeneral
                                    ? "رسالة التواصل الخاصة بـ"
                                    : "حجز المعرض الخاص بـ"}

                                <span className="font-bold text-slate-800">
                                    {" "}
                                    {deletingContact.name || "هذا العميل"}
                                </span>
                                ؟
                            </p>

                            <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-4 text-right">
                                <p className="text-xs font-bold leading-6 text-red-700">
                                    تنبيه: سيتم حذف هذا السجل نهائيًا من قاعدة
                                    البيانات، ولن تتمكن من استعادته بعد ذلك.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 p-5 sm:flex-row">
                            <button
                                type="button"
                                disabled={Boolean(deletingId)}
                                onClick={() => setDeletingContact(null)}
                                className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
                            >
                                إلغاء
                            </button>

                            <button
                                type="button"
                                disabled={Boolean(deletingId)}
                                onClick={handleDeleteContact}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {deletingId ? (
                                    <>
                                        <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                        جاري الحذف...
                                    </>
                                ) : (
                                    <>
                                        <HiOutlineTrash size={17} />
                                        حذف نهائي
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* نافذة تأكيد الحذف الجماعي */}
            {showBulkDeleteConfirmation && (
                <div
                    className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
                    onMouseDown={(event) => {
                        if (
                            event.target === event.currentTarget &&
                            !bulkDeleting
                        ) {
                            setShowBulkDeleteConfirmation(false);
                        }
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="bulk-delete-title"
                        className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
                    >
                        <div className="p-6 text-center">
                            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                                <HiOutlineTrash size={30} />
                            </div>

                            <h3
                                id="bulk-delete-title"
                                className="mt-5 text-xl font-bold text-slate-900"
                            >
                                حذف السجلات المحددة؟
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                هل أنت متأكد من حذف جميع السجلات المحددة؟
                                سيتم حذف البيانات التالية نهائيًا:
                            </p>

                            <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-4 text-right">
                                <div className="flex items-center justify-between gap-3 text-sm">
                                    <span className="text-slate-600">
                                        عدد السجلات المحددة
                                    </span>

                                    <strong className="text-red-700">
                                        {selectedContacts.length} سجل
                                    </strong>
                                </div>

                                <div className="mt-2 flex items-center justify-between gap-3 text-sm">
                                    <span className="text-slate-600">
                                        رسائل التواصل
                                    </span>

                                    <strong className="text-slate-800">
                                        {selectedContacts.filter(
                                            (contact) =>
                                                contact.contactType === "general"
                                        ).length}
                                    </strong>
                                </div>

                                <div className="mt-2 flex items-center justify-between gap-3 text-sm">
                                    <span className="text-slate-600">
                                        حجوزات المعارض
                                    </span>

                                    <strong className="text-slate-800">
                                        {selectedContacts.filter(
                                            (contact) =>
                                                contact.contactType === "registration"
                                        ).length}
                                    </strong>
                                </div>
                            </div>

                            <p className="mt-4 text-xs font-bold leading-6 text-red-600">
                                تنبيه: لا يمكن التراجع عن عملية الحذف أو استعادة
                                السجلات بعد تنفيذها.
                            </p>
                        </div>

                        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 p-5 sm:flex-row">
                            <button
                                type="button"
                                disabled={bulkDeleting}
                                onClick={() =>
                                    setShowBulkDeleteConfirmation(false)
                                }
                                className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
                            >
                                إلغاء
                            </button>

                            <button
                                type="button"
                                disabled={bulkDeleting || !selectedContacts.length}
                                onClick={handleBulkDelete}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {bulkDeleting ? (
                                    <>
                                        <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                        جاري حذف السجلات...
                                    </>
                                ) : (
                                    <>
                                        <HiOutlineTrash size={17} />
                                        تأكيد الحذف النهائي
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
