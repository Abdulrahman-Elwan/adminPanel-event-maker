import { useState } from "react";
import { useAdmin } from "../context/AdminContext";
import {
    HiOutlineCog,
    HiOutlineUserCircle,
    HiOutlinePhone,
    HiOutlineShare,
    HiOutlineDocumentText,
    HiOutlineColorSwatch,
    HiOutlineChevronLeft,
    HiOutlineArrowLeft,
    HiOutlineHome,
} from "react-icons/hi";
import AccountSecurity from "../components/Settings/AccountSecurity";
import ContactSettings from "../components/Settings/ContactSettings";
import SocialSettings from "../components/Settings/SocialSettings";
import CompanyProfile from "../components/Settings/CompanyProfile";
import { Link } from "react-router-dom";

const settingsSections = [
    {
        id: "account",
        permission: "settingsAccount",
        title: "الحساب والأمان",
        description: "إدارة بيانات حسابك وكلمة المرور.",
        icon: HiOutlineUserCircle,
        color: "blue",
    },
    {
        id: "contact",
        permission: "settingsContact",
        title: "بيانات التواصل",
        description: "أرقام الهواتف والبريد الإلكتروني للشركة.",
        icon: HiOutlinePhone,
        color: "emerald",
    },
    {
        id: "social",
        permission: "settingsSocial",
        title: "السوشيال ميديا",
        description: "إدارة روابط حسابات الشركة.",
        icon: HiOutlineShare,
        color: "pink",
    },
    {
        id: "profile",
        permission: "settingsProfile",
        title: "ملف الشركة",
        description: "رفع الملف التعريفي واستبداله.",
        icon: HiOutlineDocumentText,
        color: "amber",
    },
    {
        id: "theme",
        permission: "settingsTheme",
        title: "الثيم والصفحة الرئيسية",
        description: "التحكم في الألوان والخطوط ونمط الصفحة الرئيسية.",
        icon: HiOutlineColorSwatch,
        color: "indigo",
    },
];

const sectionStyles = {
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    emerald: "bg-emerald-50 text-emerald-600",
    pink: "bg-pink-50 text-pink-600",
    amber: "bg-amber-50 text-amber-600",
    indigo: "bg-indigo-50 text-indigo-600",
};

function SectionHeader({ icon: Icon, title, description }) {
    return (
        <div className="mb-6 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                <Icon size={25} />
            </div>
            <div>
                <h2 className="text-xl font-bold text-gray-800">{title}</h2>
                <p className="mt-1 text-sm leading-6 text-gray-500">
                    {description}
                </p>
            </div>
        </div>
    );
}

export default function Settings() {
    const { hasPermission } = useAdmin();
    const [activeSection, setActiveSection] = useState("account");

    const visibleSections = settingsSections.filter((section) =>
        hasPermission(section.permission)
    );

    const effectiveActiveSection = visibleSections.some(
        (section) => section.id === activeSection
    )
        ? activeSection
        : visibleSections[0]?.id;

    const currentSection = visibleSections.find(
        (section) => section.id === effectiveActiveSection
    );

    const renderSection = () => {
        switch (effectiveActiveSection) {
            case "account":
                return (
                    <>
                        <SectionHeader
                            icon={HiOutlineUserCircle}
                            title="الحساب والأمان"
                            description="عرض البريد الإلكتروني وتغيير كلمة المرور للحساب الحالي."
                        />

                        <AccountSecurity />
                    </>
                );

            case "contact":
                return (
                    <>
                        <SectionHeader
                            icon={HiOutlinePhone}
                            title="بيانات التواصل"
                            description="إدارة أرقام الهواتف والبريد الإلكتروني التي تظهر في الموقع."
                        />
                        <ContactSettings />
                    </>
                );

            case "social":
                return (
                    <>
                        <SectionHeader
                            icon={HiOutlineShare}
                            title="حسابات السوشيال ميديا"
                            description="إدارة الروابط الرسمية لحسابات الشركة."
                        />
                        <SocialSettings />
                    </>
                );

            case "profile":
                return (
                    <>
                        <SectionHeader
                            icon={HiOutlineDocumentText}
                            title="الملف التعريفي للشركة"
                            description="إدارة ملف الشركة بصيغة PDF وإتاحته للزوار."
                        />
                        <CompanyProfile />
                    </>
                );


            case "theme":
                return (
                    <div className="grid gap-5 md:grid-cols-2">
                        <Link
                            to="/adminPanel/setting/theme"
                            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
                        >
                            <div className="flex size-12 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
                                <HiOutlineColorSwatch size={25} />
                            </div>

                            <h3 className="mt-5 text-lg font-black text-slate-900">
                                إدارة الثيمات
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-slate-500">
                                تخصيص ألوان الشركة وخطوطها، وإنشاء ثيم مستقل لكل معرض مع معاينة التغييرات قبل الحفظ.
                            </p>

                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-800">
                                إدارة الثيمات
                                <HiOutlineArrowLeft size={17} />
                            </span>
                        </Link>

                        <Link
                            to="/adminPanel/setting/homepage"
                            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
                        >
                            <div className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                <HiOutlineHome size={25} />
                            </div>

                            <h3 className="mt-5 text-lg font-black text-slate-900">
                                إعدادات الصفحة الرئيسية
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-slate-500">
                                اختيار صفحة الشركة أو صفحة هبوط أحد المعارض وتحديد تاريخ بدء الحملة.
                            </p>

                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-800">
                                إدارة الصفحة الرئيسية
                                <HiOutlineArrowLeft size={17} />
                            </span>
                        </Link>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div dir="rtl" className="min-h-screen space-y-6 p-4 md:p-6">
            {/* Page Header */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-600 to-slate-950 p-6 text-white md:p-8">
                <div className="absolute -left-12 -top-16 h-56 w-56 rounded-full bg-white/5 blur-3xl" />
                <div className="absolute -bottom-20 right-1/3 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />
                <div className="relative z-10">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                        <HiOutlineCog size={28} />
                    </div>
                    <h1 className="text-2xl font-bold md:text-3xl">
                        إعدادات لوحة التحكم
                    </h1>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
                        تحكم في حسابات المديرين وبيانات الشركة وهوية الموقع
                        وإعدادات الصفحة الرئيسية من مكان واحد.
                    </p>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visibleSections.map((section) => {
                    const Icon = section.icon;

                    return (
                        <button
                            key={section.id}
                            type="button"
                            onClick={() => setActiveSection(section.id)}
                            className={`group flex items-start gap-4 rounded-2xl border bg-white p-5 text-right transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${effectiveActiveSection === section.id
                                ? "border-slate-400 shadow-sm ring-1 ring-slate-200"
                                : "border-gray-200"
                                }`}
                        >
                            <div
                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${sectionStyles[section.color]
                                    }`}
                            >
                                <Icon size={25} />
                            </div>
                            <div className="min-w-0 flex-1">
                                <h2 className="font-bold text-gray-800">
                                    {section.title}
                                </h2>
                                <p className="mt-2 text-sm leading-6 text-gray-500">
                                    {section.description}
                                </p>
                                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-slate-600 transition group-hover:text-blue-600">
                                    فتح القسم
                                    <HiOutlineChevronLeft size={17} />
                                </span>
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Active Section */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
                {currentSection && renderSection()}
            </section>
        </div>
    );
}
