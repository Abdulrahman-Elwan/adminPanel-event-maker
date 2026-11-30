import { useEffect, useState } from "react";
import { HiOutlineChartBar, HiOutlineArrowRight, HiOutlinePencilAlt, HiOutlinePlus, } from "react-icons/hi";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import getAboutStats from "../../Data/Get/About/getAboutStats";
import AboutStatsForm from "../forms/About/AboutStatsForm";

export default function AboutStats() {
    const [statsData, setStatsData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    function handleEdit() {
        setIsEditing(true);
    }

    function handleCancel() {
        setIsEditing(false);
    }

    function handleSaved(updatedData) {
        setStatsData(updatedData);
        setIsEditing(false);
    }

    useEffect(() => {
        let isMounted = true;

        async function fetchStats() {
            try {
                const data = await getAboutStats();

                if (!isMounted) return;

                setStatsData(data?.stats || null);
            } catch (error) {
                if (!isMounted) return;

                console.error("Error loading About Stats:", error);

                toast.error(
                    `حدث خطأ أثناء تحميل البيانات: ${error.message || error}`,
                    {
                        position: "top-center",
                        duration: 3000,
                    }
                );
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        fetchStats();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <div className="p-4 md:p-6 space-y-6">
            <div className="space-y-8">

                {/* Header */}
                <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-8 text-white">
                    <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
                    <div className="relative z-10">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                            <HiOutlineChartBar size={18} />
                            About Stats
                        </span>

                        <h1 className="mt-4 text-3xl md:text-4xl font-bold">
                            إدارة الإحصائيات
                        </h1>

                        <p className="mt-3 text-slate-300 max-w-2xl">
                            إدارة الأرقام والإحصائيات الخاصة بصفحة من نحن.
                        </p>

                        <div className="flex items-center gap-2 text-sm text-slate-300 mt-4">
                            <Link to="/adminPanel/about" className="hover:text-white transition text-orange-500 text-[16px]">
                                من نحن
                            </Link>
                            <HiOutlineArrowRight />
                            <span className="text-white">
                                Stats
                            </span>
                        </div>
                    </div>
                </div>

                {!isEditing ?
                    (
                        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 border-b">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-900">
                                        محتوى الإحصائيات
                                    </h2>

                                    <p className="text-sm text-slate-500 mt-1">
                                        {statsData ? "معاينة الإحصائيات الحالية" : "لم تتم إضافة إحصائيات بعد"}
                                    </p>
                                </div>

                                <button type="button" onClick={handleEdit} disabled={loading}
                                    className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-br from-slate-500 to-slate-950 text-white px-6 py-3 text-sm font-semibold hover:opacity-90 transition-all duration-500">
                                    {statsData ? <HiOutlinePencilAlt size={19} /> : <HiOutlinePlus size={19} />}

                                    {
                                        loading ?
                                            "جاري التحميل..."
                                            :
                                            statsData ? "تعديل الإحصائيات" : "إضافة الإحصائيات"
                                    }
                                </button>
                            </div>

                            {loading ? (
                                <div className="p-12 text-center">
                                    <div className="mx-auto w-10 h-10 rounded-full border-4 border-slate-200 border-t-slate-700 animate-spin" />
                                </div>
                            ) : statsData ? (
                                <div className="p-6 md:p-8 space-y-8">

                                    {/* Arabic Preview */}
                                    <div dir="rtl" className="relative overflow-hidden rounded-2xl bg-[#f8fafc] border border-slate-100">
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 px-8 py-10 md:px-12 md:py-12">

                                            {/* Content */}
                                            <div className="flex flex-col justify-center text-right">
                                                <span className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                                                    Arabic Preview
                                                </span>

                                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                                                    {statsData.title?.ar || "العنوان العربي"}
                                                </h3>

                                                <p className="mt-4 max-w-xl text-sm md:text-base leading-7 text-slate-500">
                                                    {statsData.description?.ar || "الوصف العربي للإحصائيات"}
                                                </p>
                                            </div>

                                            {/* Stats */}
                                            <div className="grid grid-cols-2 gap-x-8 gap-y-8 content-center">
                                                {(statsData.stats || []).slice(0, 4).map((item, index) => {
                                                    return (
                                                        <div key={index} className="flex items-start gap-4">
                                                            <div className="min-w-0">
                                                                <div className="text-3xl md:text-4xl font-bold tracking-tight text-slate-700 leading-none">
                                                                    {item.value}
                                                                </div>

                                                                <div className="mt-2 text-sm font-semibold text-slate-500">
                                                                    {item.title?.ar}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>


                                    {/* English Preview */}
                                    <div dir="ltr" className="relative overflow-hidden rounded-2xl bg-[#f8fafc] border border-slate-100">
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 px-8 py-10 md:px-12 md:py-12">

                                            {/* Content */}
                                            <div className="flex flex-col justify-center text-left">
                                                <span className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                                                    English Preview
                                                </span>

                                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                                                    {statsData.title?.en || "Let's build something great."}
                                                </h3>

                                                <p className="mt-4 max-w-xl text-sm md:text-base leading-7 text-slate-500">
                                                    {statsData.description?.en || "English description"}
                                                </p>
                                            </div>

                                            {/* Stats */}
                                            <div className="grid grid-cols-2 gap-x-8 gap-y-8 content-center">
                                                {(statsData.stats || []).slice(0, 4).map((item, index) => {
                                                    return (
                                                        <div key={index} className="flex items-start gap-4">
                                                            <div className="min-w-0">
                                                                <div className="text-3xl md:text-4xl font-bold tracking-tight text-slate-700 leading-none">
                                                                    {item.value}
                                                                </div>

                                                                <div className="mt-2 text-sm font-semibold text-slate-500">
                                                                    {item.title?.en}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            ) : (
                                <div className="p-12 text-center">
                                    <HiOutlineChartBar
                                        size={55}
                                        className="mx-auto text-slate-300"
                                    />

                                    <h3 className="mt-4 font-bold text-slate-700">
                                        لا توجد إحصائيات
                                    </h3>

                                    <p className="mt-2 text-sm text-slate-400">
                                        لم يتم إضافة بيانات الإحصائيات بعد.
                                    </p>
                                </div>
                            )}
                        </div>
                    )
                    :
                    (
                        <AboutStatsForm initialData={statsData} onCancel={handleCancel} onSaved={handleSaved} />
                    )}
            </div>
        </div>
    );
}