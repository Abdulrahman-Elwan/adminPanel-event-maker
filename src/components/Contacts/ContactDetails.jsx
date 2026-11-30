
import {
    HiOutlineX,
    HiOutlineMail,
    HiOutlinePhone,
    HiOutlineCalendar,
    HiOutlineClipboardList,
    HiOutlineUser,
    HiOutlineCheckCircle,
    HiOutlineClock,
    HiOutlineDocumentText,
    HiOutlineIdentification,
    HiOutlineExternalLink,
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

const REGISTRATION_STATUSES = {
    new: "جديد",
    pending_verification: "بانتظار التحقق",
    confirmed: "مؤكد",
    verification_pending: "بانتظار التحقق",
    verification_sent: "تم إرسال التحقق",
    verification_needs_review: "يحتاج مراجعة",
};

const FIELD_LABELS = {
    name: "الاسم",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    message: "الرسالة",
    inquiries: "الاستفسارات",
    opportunity_type: "نوع الفرصة",
    brandName: "اسم العلامة التجارية",
    companyName: "اسم الشركة",
    company: "الشركة",
    jobTitle: "المسمى الوظيفي",
    position: "المنصب",
    website: "الموقع الإلكتروني",
    country: "الدولة",
    city: "المدينة",
    sector: "القطاع",
    locale: "لغة الطلب",
};

function formatDate(value) {
    if (!value) return "—";

    const date =
        typeof value?.toDate === "function"
            ? value.toDate()
            : new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return new Intl.DateTimeFormat("ar-EG", {
        dateStyle: "full",
        timeStyle: "short",
    }).format(date);
}

function formatLabel(key) {
    return (
        FIELD_LABELS[key] ||
        key
            .replaceAll("_", " ")
            .replace(/([a-z])([A-Z])/g, "$1 $2")
    );
}

function formatValue(value) {
    if (value === null || value === undefined || value === "") {
        return "—";
    }

    if (typeof value === "boolean") {
        return value ? "نعم" : "لا";
    }

    if (Array.isArray(value)) {
        return value.length
            ? value.map(formatValue).join("، ")
            : "—";
    }

    if (typeof value === "object") {
        return Object.entries(value)
            .map(
                ([key, item]) =>
                    `${formatLabel(key)}: ${formatValue(item)}`
            )
            .join("، ");
    }

    return String(value);
}

function SectionTitle({ icon: Icon, title, description }) {
    return (
        <div className="mb-4 flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                <Icon size={19} />
            </div>

            <div className="min-w-0">
                <h3 className="font-bold text-slate-800">
                    {title}
                </h3>

                {description && (
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}

function StatusBadge({ status }) {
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

function ContactTypeBadge({ contact }) {
    const isRegistration = contact.contactType === "registration";

    const isVisitor = contact.registrationType === "visitor";
    const isExhibitor = contact.registrationType === "exhibitor";

    const label = !isRegistration
        ? "اتصال عام"
        : isVisitor
            ? "حجز زائر"
            : isExhibitor
                ? "حجز عارض"
                : "حجز معرض";

    const style = !isRegistration
        ? "bg-blue-50 text-blue-700"
        : isVisitor
            ? "bg-purple-50 text-purple-700"
            : "bg-orange-50 text-orange-700";

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${style}`}
        >
            <HiOutlineClipboardList size={15} />
            {label}
        </span>
    );
}

function InfoCard({ label, value, icon: Icon, direction }) {
    return (
        <div className="min-w-0 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                {Icon && <Icon size={16} />}
                {label}
            </div>

            <p
                dir={direction}
                className="mt-2 break-words text-sm font-bold leading-6 text-slate-800"
            >
                {value || "—"}
            </p>
        </div>
    );
}

function DetailField({ label, value }) {
    return (
        <div className="rounded-2xl border border-slate-100 bg-white p-4 transition hover:border-slate-200">
            <p className="mb-2 text-xs font-bold text-slate-400">
                {label}
            </p>

            <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-700">
                {formatValue(value)}
            </p>
        </div>
    );
}

function RegistrationInformation({ contact }) {
    const registrationStatus =
        REGISTRATION_STATUSES[contact.status] ||
        contact.status ||
        "غير محدد";

    return (
        <section>
            <SectionTitle
                icon={HiOutlineClipboardList}
                title="بيانات التسجيل"
                description="معلومات المعرض وحالة تسجيل صاحب الطلب"
            />

            <div className="rounded-2xl border border-slate-200 p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-400">
                            المعرض المرتبط بالطلب
                        </p>

                        <p className="mt-2 break-words text-sm font-bold leading-6 text-slate-800">
                            {contact.exhibitionTitle || "غير محدد"}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">
                            {registrationStatus}
                        </span>

                        <span
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
                                contact.emailVerified
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-amber-50 text-amber-700"
                            }`}
                        >
                            {contact.emailVerified ? (
                                <HiOutlineCheckCircle size={15} />
                            ) : (
                                <HiOutlineClock size={15} />
                            )}

                            {contact.emailVerified
                                ? "تم التحقق من البريد"
                                : "لم يتم التحقق من البريد"}
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function ContactDetails({ contact, onClose }) {
    if (!contact) return null;

    const isRegistration = contact.contactType === "registration";

    const details = isRegistration
        ? contact.data || {}
        : {
              name: contact.name,
              email: contact.email,
              phone: contact.phone,
              brandName: contact.brandName,
              message: contact.message,
              locale: contact.locale,
          };

    const excludedFields = [
        "name",
        "email",
        "phone",
    ];

    const extraDetails = Object.entries(details).filter(
        ([key, value]) =>
            !excludedFields.includes(key) &&
            value !== undefined &&
            value !== null &&
            value !== ""
    );

    const handleBackdropClick = (event) => {
        if (event.target === event.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onMouseDown={handleBackdropClick}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="contact-details-title"
                className="flex max-h-[94dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:max-h-[90dvh] sm:rounded-3xl"
            >
                {/* Header */}
                <div className="relative shrink-0 overflow-hidden bg-slate-900 px-5 py-5 text-white sm:px-7 sm:py-6">
                    <div className="pointer-events-none absolute -left-12 -top-16 size-48 rounded-full bg-white/5 blur-2xl" />

                    <div className="relative flex items-start justify-between gap-4">
                        <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-white sm:size-14">
                                <HiOutlineUser size={25} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-xs font-medium text-slate-400">
                                    تفاصيل الطلب
                                </p>

                                <h2
                                    id="contact-details-title"
                                    className="mt-1 break-words text-lg font-bold sm:text-xl"
                                >
                                    {contact.name || "بيانات الاتصال"}
                                </h2>

                                <div className="mt-3 flex flex-wrap items-center gap-2">
                                    <ContactTypeBadge contact={contact} />
                                    <StatusBadge
                                        status={contact.managementStatus}
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white transition hover:bg-white/20"
                            aria-label="إغلاق التفاصيل"
                        >
                            <HiOutlineX size={20} />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="min-h-0 flex-1 space-y-7 overflow-y-auto overscroll-contain p-4 sm:p-7">

                    {/* بيانات التواصل */}
                    <section>
                        <SectionTitle
                            icon={HiOutlineIdentification}
                            title="معلومات التواصل"
                            description="البيانات الأساسية لصاحب الطلب"
                        />

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <InfoCard
                                label="الاسم"
                                value={contact.name}
                                icon={HiOutlineUser}
                            />

                            <InfoCard
                                label="البريد الإلكتروني"
                                value={contact.email}
                                icon={HiOutlineMail}
                                direction="ltr"
                            />

                            <InfoCard
                                label="رقم الهاتف"
                                value={contact.phone}
                                icon={HiOutlinePhone}
                                direction="ltr"
                            />

                            <InfoCard
                                label="نوع الطلب"
                                value={
                                    isRegistration
                                        ? contact.registrationType === "visitor"
                                            ? "حجز زائر"
                                            : contact.registrationType === "exhibitor"
                                                ? "حجز عارض"
                                                : "حجز معرض"
                                        : "اتصال عام"
                                }
                                icon={HiOutlineClipboardList}
                            />
                        </div>

                        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {contact.email && (
                                <a
                                    href={`mailto:${contact.email}`}
                                    className="inline-flex min-w-0 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-xs font-bold text-slate-600 transition hover:border-slate-400 hover:bg-slate-50"
                                >
                                    <HiOutlineMail size={17} />
                                    إرسال بريد إلكتروني
                                    <HiOutlineExternalLink size={14} />
                                </a>
                            )}

                            {contact.phone && (
                                <a
                                    href={`tel:${contact.phone}`}
                                    dir="ltr"
                                    className="inline-flex min-w-0 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-xs font-bold text-slate-600 transition hover:border-slate-400 hover:bg-slate-50"
                                >
                                    <HiOutlinePhone size={17} />
                                    الاتصال بصاحب الطلب
                                    <HiOutlineExternalLink size={14} />
                                </a>
                            )}
                        </div>
                    </section>

                    {/* بيانات التسجيل */}
                    {isRegistration && (
                        <RegistrationInformation contact={contact} />
                    )}

                    {/* باقي تفاصيل الطلب */}
                    {extraDetails.length > 0 && (
                        <section>
                            <SectionTitle
                                icon={HiOutlineDocumentText}
                                title="تفاصيل الطلب"
                                description="جميع البيانات والمعلومات الإضافية المرسلة"
                            />

                            <div className="space-y-3">
                                {extraDetails.map(([key, value]) => (
                                    <DetailField
                                        key={key}
                                        label={formatLabel(key)}
                                        value={value}
                                    />
                                ))}
                            </div>
                        </section>
                    )}

                    {/* بيانات التوقيت والمعرف */}
                    <section>
                        <SectionTitle
                            icon={HiOutlineCalendar}
                            title="معلومات الإرسال"
                            description="تاريخ استقبال الطلب ومعرفه"
                        />

                        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
                            <div>
                                <p className="text-xs font-semibold text-slate-400">
                                    تاريخ ووقت الإرسال
                                </p>

                                <p className="mt-2 text-sm font-bold leading-7 text-slate-800">
                                    {formatDate(contact.submittedAt)}
                                </p>
                            </div>

                            <div className="mt-4 border-t border-slate-200 pt-4">
                                <p className="text-xs font-semibold text-slate-400">
                                    رقم الطلب
                                </p>

                                <p
                                    dir="ltr"
                                    className="mt-2 break-all text-xs font-semibold text-slate-600"
                                >
                                    {contact.id}
                                </p>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Footer */}
                <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-100 bg-white px-4 py-3 sm:px-7 sm:py-4">
                    <p className="hidden text-xs text-slate-400 sm:block">
                        تفاصيل الطلب محفوظة في النظام.
                    </p>

                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-700 sm:w-auto"
                    >
                        إغلاق التفاصيل
                    </button>
                </div>
            </div>
        </div>
    );
}
