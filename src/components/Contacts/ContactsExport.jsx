
import { useState } from "react";
import { HiOutlineDownload, HiOutlineChevronDown } from "react-icons/hi";
import { toast } from "sonner";

function formatDate(value) {
    if (!value) return "";

    const date = typeof value?.toDate === "function"
        ? value.toDate()
        : new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    return date.toLocaleString("en-GB");
}

function getExportRows(contacts) {
    return contacts.map((contact) => {
        const data = contact.contactType === "registration"
            ? contact.data || {}
            : contact;

        return {
            "Request ID": contact.id,
            "Name": data.name || "",
            "Email": data.email || "",
            "Phone": data.phone || "",

            "Request Type": contact.contactType === "general"
                ? "General Contact"
                : contact.registrationType === "visitor"
                    ? "Visitor Registration"
                    : contact.registrationType === "exhibitor"
                        ? "Exhibitor Registration"
                        : "Exhibition Registration",

            "Exhibition": contact.exhibitionTitle || "",
            "Status": contact.status || "",
            "Email Verified": contact.contactType === "registration"
                ? contact.emailVerified ? "Yes" : "No"
                : "",

            "Brand Name": data.brandName || "",
            "Message / Inquiries": data.message || data.inquiries || "",
            "Locale": contact.locale || "",
            "Submitted At": formatDate(contact.submittedAt),

            "Additional Data": Object.entries(data)
                .filter(([key]) => ![
                    "name",
                    "email",
                    "phone",
                    "message",
                    "inquiries",
                ].includes(key))
                .map(([key, value]) => {
                    const formattedValue =
                        typeof value === "object" && value !== null
                            ? JSON.stringify(value)
                            : String(value ?? "");

                    return `${key}: ${formattedValue}`;
                })
                .join(" | "),
        };
    });
}

export default function ContactsExport({
    allContacts,
    filteredContacts,
}) {
    const [open, setOpen] = useState(false);

    const exportExcel = async (contacts, fileName) => {
        if (!contacts.length) {
            toast.error("لا توجد بيانات لتصديرها");
            setOpen(false);
            return;
        }

        try {
            const XLSX = await import("xlsx");

            const rows = getExportRows(contacts);

            const worksheet = XLSX.utils.json_to_sheet(rows);

            worksheet["!cols"] = [
                { wch: 24 },
                { wch: 24 },
                { wch: 32 },
                { wch: 20 },
                { wch: 25 },
                { wch: 28 },
                { wch: 24 },
                { wch: 16 },
                { wch: 24 },
                { wch: 45 },
                { wch: 12 },
                { wch: 22 },
                { wch: 55 },
            ];

            const workbook = XLSX.utils.book_new();

            XLSX.utils.book_append_sheet(
                workbook,
                worksheet,
                "Contacts"
            );

            XLSX.writeFile(
                workbook,
                `${fileName}-${new Date().toISOString().slice(0, 10)}.xlsx`
            );

            toast.success(`تم تصدير ${contacts.length} سجل بنجاح`);
        } catch (error) {
            console.error("Excel export error:", error);
            toast.error("حدث خطأ أثناء تصدير ملف Excel");
        } finally {
            setOpen(false);
        }
    };

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen((previous) => !previous)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-green-700"
            >
                <HiOutlineDownload size={19} />
                تصدير Excel
                <HiOutlineChevronDown size={16} />
            </button>

            {open && (
                <>
                    <button
                        type="button"
                        aria-label="إغلاق القائمة"
                        className="fixed inset-0 z-10 cursor-default"
                        onClick={() => setOpen(false)}
                    />

                    <div className="absolute left-0 top-full z-20 mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                        <button
                            type="button"
                            onClick={() =>
                                exportExcel(allContacts, "all-contacts")
                            }
                            className="w-full rounded-xl px-4 py-3 text-right text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                        >
                            تصدير جميع الاتصالات
                            <span className="mt-1 block text-xs font-normal text-slate-400">
                                {allContacts.length} سجل
                            </span>
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                exportExcel(filteredContacts, "filtered-contacts")
                            }
                            className="w-full rounded-xl px-4 py-3 text-right text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                        >
                            تصدير النتائج المفلترة
                            <span className="mt-1 block text-xs font-normal text-slate-400">
                                {filteredContacts.length} سجل
                            </span>
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
