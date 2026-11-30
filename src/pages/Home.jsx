
import { Link } from "react-router-dom";
import {
    HiOutlinePhotograph,
    HiOutlineSearch,
    HiOutlineArrowLeft,
    HiOutlineHome,
} from "react-icons/hi";

const sections = [
    {
        title: "القسم الرئيسي Hero",
        description:
            "إدارة العنوان الرئيسي والوصف والصورة والأزرار التي تظهر في بداية الصفحة الرئيسية.",
        path: "/adminPanel/home/hero",
        icon: HiOutlinePhotograph,
        color: "blue",
    },
    {
        title: "تحسين محركات البحث SEO",
        description:
            "إدارة عنوان الصفحة ووصفها والكلمات المفتاحية لتحسين ظهور الموقع في نتائج البحث.",
        path: "/adminPanel/home/seo",
        icon: HiOutlineSearch,
        color: "emerald",
    },
];

export default function Home() {
    return (
        <div dir="rtl" className="space-y-6 p-4 md:p-6">

            {/* Header */}
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-8 text-white">
                <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-white/5 blur-3xl"></div>
                <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-white/5 blur-3xl"></div>

                <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm">
                            إدارة الصفحة الرئيسية
                        </span>

                        <h1 className="mt-4 text-3xl font-bold md:text-4xl">
                            مركز إدارة الصفحة الرئيسية
                        </h1>

                        <p className="mt-3 max-w-2xl leading-7 text-blue-100">
                            إدارة محتوى الصفحة الرئيسية لمنصة Event Maker، وتخصيص القسم
                            الرئيسي Hero، بالإضافة إلى إعدادات تحسين محركات البحث SEO.
                        </p>
                    </div>

                    <Link
                        to="/adminPanel/home/seo"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 font-bold text-slate-900 transition-all duration-300 hover:scale-105"
                    >
                        <HiOutlineSearch size={22} />
                        إدارة SEO
                    </Link>
                </div>
            </div>


            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {sections.map((section) => {
                    const Icon = section.icon;
                    const isBlue = section.color === "blue";

                    return (
                        <Link
                            key={section.path}
                            to={section.path}
                            className="group rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div
                                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${isBlue
                                        ? "bg-blue-50 text-blue-600"
                                        : "bg-emerald-50 text-emerald-600"
                                        }`}
                                >
                                    <Icon size={25} />
                                </div>

                                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-500">
                                    إعدادات الصفحة
                                </span>
                            </div>

                            <h2 className="mt-5 text-lg font-bold text-gray-800">
                                {section.title}
                            </h2>

                            <p className="mt-2 min-h-14 text-sm leading-7 text-gray-500">
                                {section.description}
                            </p>

                            <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 text-sm font-semibold text-blue-600">
                                <span>إدارة الإعدادات</span>
                                <HiOutlineArrowLeft
                                    size={19}
                                    className="transition group-hover:-translate-x-1"
                                />
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
