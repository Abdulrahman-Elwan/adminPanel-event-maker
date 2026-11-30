import { HiOutlineInformationCircle, HiOutlinePhotograph, HiOutlineDocumentText, HiOutlineChartBar, HiOutlineStar, HiOutlineUsers, HiOutlineOfficeBuilding, HiOutlineEye, HiOutlineSearch, } from "react-icons/hi";
import { Link } from "react-router-dom";
import { useAbout } from "../context/About/AboutContext";

export default function About() {
    const { loading, error, summary, status, } = useAbout();
    const sections = [
        {
            title: "Hero Section",
            description: "إدارة العنوان والوصف والصورة الرئيسية",
            path: "/adminPanel/about/hero",
            icon: HiOutlinePhotograph,
            dark: true,
            completed: status.hero,
        },


        {
            title: "من نحن",
            description: "إدارة المحتوى والصورة الخاصة بقسم من نحن",
            path: "/adminPanel/about/content",
            icon: HiOutlineDocumentText,
            dark: false,
            completed: status.content,
        },

        {
            title: "الإحصائيات",
            description: "إدارة أرقام وإحصائيات الشركة",
            path: "/adminPanel/about/stats",
            icon: HiOutlineChartBar,
            dark: true,
            completed: status.stats,
        },

        {
            title: "لماذا نحن",
            description: "إدارة المميزات ونقاط القوة",
            path: "/adminPanel/about/why-us",
            icon: HiOutlineStar,
            dark: false,
            completed: status.whyUs,
        },

        {
            title: "فريق العمل",
            description: "إدارة أعضاء فريق العمل ومعلوماتهم",
            path: "/adminPanel/about/team",
            icon: HiOutlineUsers,
            dark: true,
            completed: status.team,
        },

        {
            title: "شركاء النجاح",
            description: "إدارة شعارات وروابط شركاء النجاح",
            path: "/adminPanel/about/partners",
            icon: HiOutlineOfficeBuilding,
            dark: false,
            completed: status.partners,
        },

        {
            title: "SEO",
            description: "إدارة بيانات تحسين محركات البحث لصفحة من نحن",
            path: "/adminPanel/about/seo",
            icon: HiOutlineSearch,
            dark: true,
            completed: status.seo,
        },
    ];

    if (loading) {
        return (
            <div className="p-6 ">
                <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
                    <div className="mx-auto w-10 h-10 rounded-full border-4 border-slate-200 border-t-slate-700 animate-spin" />
                    <p className="mt-4 text-sm text-slate-500">
                        جاري تحميل بيانات صفحة من نحن...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-6">
                <div className="bg-white rounded-3xl border border-red-200 p-8 text-center">
                    <h2 className="text-xl font-bold text-red-600">
                        حدث خطأ أثناء تحميل البيانات
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                        حاول تحديث الصفحة مرة أخرى.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-6 space-y-6">
            <div className="space-y-8">

                {/* Header */}
                <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-8 text-white">
                    <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                        <div>
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                                <HiOutlineInformationCircle size={18} />
                                إدارة صفحة من نحن
                            </span>

                            <h1 className="mt-4 text-3xl md:text-4xl font-bold">
                                مركز إدارة صفحة من نحن
                            </h1>

                            <p className="mt-3 text-slate-300 max-w-2xl">
                                إدارة محتوى صفحة من نحن بالكامل، بما في ذلك
                                القسم الرئيسي والإحصائيات والمميزات وفريق العمل
                                وشركاء النجاح وبيانات تحسين محركات البحث.
                            </p>
                        </div>

                        <Link
                            to="/about"
                            target="_blank"
                            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white text-slate-900 px-6 py-4 font-bold hover:scale-105 transition-all duration-300"
                        >
                            <HiOutlineEye size={22} />
                            معاينة الصفحة
                        </Link>
                    </div>
                </div>

                {/* Sections */}
                <div>
                    <div className="mb-5">
                        <h2 className="text-2xl font-bold text-slate-900">
                            أقسام الصفحة
                        </h2>

                        <p className="text-slate-500 text-sm mt-1">
                            اختر القسم الذي تريد تعديله
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                        {sections.map((section) => {
                            const Icon = section.icon;

                            return (
                                <Link
                                    key={section.path}
                                    to={section.path}
                                    className={`group rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${section.dark
                                            ? "bg-linear-to-br from-slate-500 to-slate-900 text-white shadow-lg"
                                            : "bg-white border border-slate-200 text-slate-900 hover:shadow-xl"
                                        }`}
                                >

                                    <div
                                        className={`transition-all duration-500 group-hover:scale-105 group-hover:rotate-3 ${section.dark
                                                ? "text-white"
                                                : "text-slate-900"
                                            }`}
                                    >
                                        <Icon size={40} />
                                    </div>

                                    <div className="flex items-start justify-between gap-3">
                                        <div>

                                            <h3
                                                className={`mt-5 font-bold text-xl ${section.dark
                                                        ? "text-white"
                                                        : "text-slate-900"
                                                    }`}
                                            >
                                                {section.title}
                                            </h3>

                                            <p
                                                className={`mt-2 text-sm ${section.dark
                                                        ? "text-slate-300"
                                                        : "text-slate-500"
                                                    }`}
                                            >
                                                {section.description}
                                            </p>

                                        </div>
                                    </div>

                                    <div
                                        className={`mt-5 text-sm font-semibold ${section.dark
                                                ? "text-white"
                                                : "text-slate-700"
                                            }`}
                                    >
                                        إدارة القسم ←
                                    </div>

                                </Link>
                            );
                        })}

                    </div>
                </div>

                {/* Dynamic Statistics */}
                <div>
                    <div className="mb-5">
                        <h2 className="text-2xl font-bold text-slate-900">
                            ملخص المحتوى
                        </h2>

                        <p className="text-slate-500 text-sm mt-1">
                            نظرة سريعة على محتوى صفحة من نحن
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                        {/* Stats */}
                        <SummaryCard
                            title="الإحصائيات"
                            count={summary.statsCount}
                            gradient="from-orange-500 to-orange-950"
                        />

                        {/* Why Us */}
                        <SummaryCard
                            title="لماذا نحن"
                            count={summary.whyUsCount}
                            gradient="from-purple-500 to-purple-950"
                        />

                        {/* Team */}
                        <SummaryCard
                            title="أعضاء الفريق"
                            count={summary.teamCount}
                            gradient="from-blue-500 to-blue-950"
                        />

                        {/* Partners */}
                        <SummaryCard
                            title="شركاء النجاح"
                            count={summary.partnersCount}
                            gradient="from-green-500 to-green-950"
                        />

                    </div>
                </div>

                {/* Content Status */}
                <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">

                    <div className="p-6 border-b">
                        <h2 className="font-bold text-2xl text-slate-900">
                            حالة محتوى الصفحة
                        </h2>

                        <p className="text-slate-500 text-sm mt-1">
                            حالة الأقسام الحالية في صفحة من نحن
                        </p>
                    </div>

                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

                        {sections.map((section) => (
                            <div
                                key={section.path}
                                className="flex items-center justify-between rounded-2xl border border-slate-200 p-4"
                            >
                                <span className="font-medium text-slate-700">
                                    {section.title}
                                </span>

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${section.completed
                                            ? "bg-green-50 text-green-600"
                                            : "bg-orange-50 text-orange-600"
                                        }`}
                                >
                                    {section.completed
                                        ? "مكتمل"
                                        : "غير مكتمل"}
                                </span>
                            </div>
                        ))}

                    </div>
                </div>

            </div>
        </div>
    );


}

/* Summary Card */
function SummaryCard({ title, count, gradient, }) {
    return (<div className="bg-white rounded-3xl border border-slate-200 p-6 hover:shadow-xl transition-all duration-500">


        <p className="text-slate-500">
            {title}
        </p>

        <div
            className={`size-14 mt-3 rounded-xl flex items-center justify-center text-white bg-linear-to-br ${gradient}`}
        >
            <h2 className="text-2xl font-bold">
                {count}
            </h2>
        </div>

    </div>
    );


}
