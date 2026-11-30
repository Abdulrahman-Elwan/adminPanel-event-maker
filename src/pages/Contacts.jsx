
import { useMemo, useState } from "react";

import {
    HiOutlineMail,
    HiOutlineUsers,
    HiOutlineUserGroup,
    HiOutlineBriefcase,
    HiOutlineRefresh,
    HiOutlineClock,
    HiOutlineCheckCircle,
    HiOutlineArchive,
} from "react-icons/hi";

import { useContacts } from "../context/Contacts/ContactsContext";

import ContactsFilters from "../components/Contacts/ContactsFilters";
import ContactsTable from "../components/tables/ContactsTable";
import ContactDetails from "../components/Contacts/ContactDetails";
import ContactsExport from "../components/Contacts/ContactsExport";

const INITIAL_FILTERS = {
    contactType: "all",
    registrationType: "all",
    exhibitionId: "all",
    managementStatus: "all",
    search: "",
    dateFrom: "",
    dateTo: "",
};

const CONTACT_STATUSES = {
    new: {
        label: "جديد",
        color: "bg-blue-50 text-blue-700 border-blue-200",
    },
    in_progress: {
        label: "قيد المتابعة",
        color: "bg-amber-50 text-amber-700 border-amber-200",
    },
    contacted: {
        label: "تم التواصل",
        color: "bg-purple-50 text-purple-700 border-purple-200",
    },
    completed: {
        label: "مكتمل",
        color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    archived: {
        label: "مؤرشف",
        color: "bg-slate-100 text-slate-600 border-slate-200",
    },
};

const VIEW_TABS = [
    { value: "active", label: "الطلبات النشطة" },
    { value: "completed", label: "المكتملة" },
    { value: "archived", label: "الأرشيف" },
    { value: "all", label: "كل الطلبات" },
];

function getDateValue(value) {
    if (!value) return 0;

    const date = typeof value?.toDate === "function"
        ? value.toDate()
        : new Date(value);

    return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function getManagementStatus(contact) {
    return contact.managementStatus || "new";
}

function StatCard({ title, value, icon: Icon, gradient }) {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <p className="text-sm font-medium text-slate-500">
                        {title}
                    </p>

                    <p className="mt-3 text-3xl font-bold text-slate-900">
                        {value}
                    </p>
                </div>

                <div className={`flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg`}>
                    <Icon size={27} />
                </div>
            </div>
        </div>
    );
}

function StatusBadge({ status }) {
    const config = CONTACT_STATUSES[status] || CONTACT_STATUSES.new;

    return (
        <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${config.color}`}>
            {config.label}
        </span>
    );
}

export default function Contacts() {

    const {
        contacts,
        exhibitions,
        statistics,
        managementStatistics,
        loading,
        error,
        refreshContacts,
        updateContactStatus,
        updateMultipleContactsStatus,
        deleteContact,
        deleteMultipleContacts,
    } = useContacts();

    const [filters, setFilters] = useState(INITIAL_FILTERS);
    const [selectedContact, setSelectedContact] = useState(null);
    const [activeView, setActiveView] = useState("active");

    const viewContacts = useMemo(() => {
        return contacts.filter((contact) => {
            const status = getManagementStatus(contact);

            if (activeView === "active") {
                return ["new", "in_progress", "contacted"].includes(status);
            }

            if (activeView === "completed") {
                return status === "completed";
            }

            if (activeView === "archived") {
                return status === "archived";
            }

            return true;
        });
    }, [contacts, activeView]);

    const filteredContacts = useMemo(() => {
        const search = filters.search.trim().toLowerCase();

        const fromDate = filters.dateFrom
            ? new Date(`${filters.dateFrom}T00:00:00`).getTime()
            : null;

        const toDate = filters.dateTo
            ? new Date(`${filters.dateTo}T23:59:59.999`).getTime()
            : null;

        return viewContacts.filter((contact) => {
            if (
                filters.contactType !== "all" &&
                contact.contactType !== filters.contactType
            ) {
                return false;
            }

            if (
                filters.registrationType !== "all" &&
                (
                    contact.contactType !== "registration" ||
                    contact.registrationType !== filters.registrationType
                )
            ) {
                return false;
            }

            if (
                filters.exhibitionId !== "all" &&
                (
                    contact.contactType !== "registration" ||
                    contact.exhibitionId !== filters.exhibitionId
                )
            ) {
                return false;
            }

            if (
                filters.managementStatus !== "all" &&
                getManagementStatus(contact) !== filters.managementStatus
            ) {
                return false;
            }

            if (search) {
                const searchableText = [
                    contact.name,
                    contact.email,
                    contact.phone,
                ]
                    .join(" ")
                    .toLowerCase();

                if (!searchableText.includes(search)) {
                    return false;
                }
            }

            const submittedAt = getDateValue(contact.submittedAt);

            if (fromDate && submittedAt < fromDate) {
                return false;
            }

            if (toDate && submittedAt > toDate) {
                return false;
            }

            return true;
        });
    }, [viewContacts, filters]);

    const handleViewChange = (view) => {
        setActiveView(view);

        // إعادة فلتر الحالة للوضع الافتراضي عند تغيير التبويب
        setFilters((current) => ({
            ...current,
            managementStatus: "all",
        }));
    };

    return (
        <div className="space-y-6 p-4 md:p-6">
            <div className="space-y-8">

                {/* Header */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-500 to-slate-900 p-6 text-white md:p-8">
                    <div className="absolute left-0 top-0 size-72 rounded-full bg-white/5 blur-3xl" />
                    <div className="absolute bottom-0 right-0 size-72 rounded-full bg-white/5 blur-3xl" />

                    <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm">
                                إدارة الاتصالات
                            </span>

                            <h1 className="mt-4 text-2xl font-bold md:text-4xl">
                                مركز الاتصالات والحجوزات
                            </h1>

                            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
                                إدارة رسائل العملاء وتسجيلات الزوار والعارضين
                                ومتابعة جميع الطلبات من مكان واحد.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={refreshContacts}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 font-bold text-slate-900 transition-all duration-300 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 md:px-6 md:py-4"
                        >
                            <HiOutlineRefresh
                                size={21}
                                className={loading ? "animate-spin" : ""}
                            />
                            تحديث البيانات
                        </button>
                    </div>
                </div>

                {/* Main Statistics */}
                <section>
                    <div className="mb-4">
                        <h2 className="text-xl font-bold text-slate-900">
                            ملخص الاتصالات
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            نظرة عامة على جميع الرسائل والحجوزات الواردة
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                        <StatCard
                            title="إجمالي الاتصالات"
                            value={loading ? "..." : statistics.total}
                            icon={HiOutlineMail}
                            gradient="from-slate-500 to-slate-950"
                        />

                        <StatCard
                            title="الاتصالات العامة"
                            value={loading ? "..." : statistics.general}
                            icon={HiOutlineUsers}
                            gradient="from-blue-500 to-blue-950"
                        />

                        <StatCard
                            title="حجوزات الزوار"
                            value={loading ? "..." : statistics.visitors}
                            icon={HiOutlineUserGroup}
                            gradient="from-purple-500 to-purple-950"
                        />

                        <StatCard
                            title="حجوزات العارضين"
                            value={loading ? "..." : statistics.exhibitors}
                            icon={HiOutlineBriefcase}
                            gradient="from-orange-500 to-orange-950"
                        />
                    </div>
                </section>

                {/* Management Statistics */}
                <section>
                    <div className="mb-4">
                        <h2 className="text-xl font-bold text-slate-900">
                            حالات المتابعة
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            توزيع الطلبات حسب مرحلة التعامل معها
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
                        <StatCard
                            title="جديد"
                            value={loading ? "..." : managementStatistics.new}
                            icon={HiOutlineMail}
                            gradient="from-blue-500 to-blue-700"
                        />

                        <StatCard
                            title="قيد المتابعة"
                            value={loading ? "..." : managementStatistics.in_progress}
                            icon={HiOutlineClock}
                            gradient="from-amber-500 to-amber-700"
                        />

                        <StatCard
                            title="تم التواصل"
                            value={loading ? "..." : managementStatistics.contacted}
                            icon={HiOutlineUsers}
                            gradient="from-purple-500 to-purple-700"
                        />

                        <StatCard
                            title="مكتمل"
                            value={loading ? "..." : managementStatistics.completed}
                            icon={HiOutlineCheckCircle}
                            gradient="from-emerald-500 to-emerald-700"
                        />

                        <StatCard
                            title="الأرشيف"
                            value={loading ? "..." : managementStatistics.archived}
                            icon={HiOutlineArchive}
                            gradient="from-slate-500 to-slate-700"
                        />
                    </div>
                </section>

                {/* View Tabs */}
                <section className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                    <div className="flex flex-wrap gap-2">
                        {VIEW_TABS.map((tab) => {
                            const isActive = activeView === tab.value;

                            const count = tab.value === "active"
                                ? managementStatistics.new +
                                managementStatistics.in_progress +
                                managementStatistics.contacted
                                : tab.value === "completed"
                                    ? managementStatistics.completed
                                    : tab.value === "archived"
                                        ? managementStatistics.archived
                                        : contacts.length;

                            return (
                                <button
                                    key={tab.value}
                                    type="button"
                                    onClick={() => handleViewChange(tab.value)}
                                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all ${isActive
                                        ? "bg-slate-900 text-white shadow-md"
                                        : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                                        }`}
                                >
                                    {tab.label}

                                    <span className={`rounded-lg px-2 py-0.5 text-xs ${isActive
                                        ? "bg-white/15 text-white"
                                        : "bg-slate-200 text-slate-600"
                                        }`}>
                                        {loading ? "..." : count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Filters */}
                <ContactsFilters
                    filters={filters}
                    setFilters={setFilters}
                    exhibitions={exhibitions}
                />

                {/* Results */}
                <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex flex-col gap-4 border-b border-slate-200 p-5 md:flex-row md:items-center md:justify-between md:p-6">
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">
                                {VIEW_TABS.find((tab) => tab.value === activeView)?.label}
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                عرض وإدارة بيانات الاتصالات والحجوزات
                            </p>

                            <p className="mt-2 text-sm font-semibold text-slate-700">
                                النتائج: {loading ? "..." : filteredContacts.length}
                            </p>
                        </div>

                        <ContactsExport
                            allContacts={viewContacts}
                            filteredContacts={filteredContacts}
                        />
                    </div>

                    <ContactsTable
                        contacts={filteredContacts}
                        loading={loading}
                        error={error}
                        onRetry={refreshContacts}
                        onView={setSelectedContact}
                        onStatusChange={updateContactStatus}
                        onBulkStatusChange={updateMultipleContactsStatus}
                        onDelete={deleteContact}
                        onBulkDelete={deleteMultipleContacts}
                    />
                </section>
            </div>

            {/* Contact Details */}
            <ContactDetails
                contact={selectedContact}
                onClose={() => setSelectedContact(null)}
            />
        </div>
    );
}
