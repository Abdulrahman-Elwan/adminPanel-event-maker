import { useEffect, useState } from "react";
import {
    HiOutlineArrowRight,
    HiOutlineGlobeAlt,
    HiOutlinePencilAlt,
    HiOutlinePlus,
    HiOutlineSearch,
    HiOutlineQuestionMarkCircle,
} from "react-icons/hi";
import { Link } from "react-router-dom";
import { toast } from "sonner";

export default function PageSeo({ getData, saveData, FormComponent, breadcrumbTitle, breadcrumbLink, pageTitle, pageDescription, sectionTitle, emptyDescription,
    arabicFallbackTitle = "عنوان الصفحة",
    englishFallbackTitle = "Page Title",
}) {
    const [seoData, setSeoData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    function handleCancel() {
        setIsEditing(false);
    }

    function handleSaved(updatedData) {
        setSeoData(updatedData);
        setIsEditing(false);
    }

    useEffect(() => {
        let isMounted = true;

        async function fetchSeo() {
            try {
                const data = await getData();

                if (!isMounted) return;

                setSeoData(data || null);
            } catch (error) {
                if (!isMounted) return;

                console.error("SEO Fetch Error:", error);

                toast.error("حدث خطأ أثناء تحميل بيانات SEO", {
                    position: "top-center",
                    duration: 3000,
                });
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        fetchSeo();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <div className="p-4 md:p-6 space-y-6">
            <div className="space-y-8">

                {/* Header */}
                <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-8 text-white shadow-sm">
                    <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
                    <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-white/5 blur-3xl" />

                    <div className="relative z-10">

                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/10 px-4 py-2 text-sm font-medium text-slate-200">
                            <HiOutlineGlobeAlt size={18} />
                            SEO
                        </span>

                        <h1 className="mt-5 text-3xl md:text-4xl font-bold tracking-tight">
                            {pageTitle}
                        </h1>

                        <p className="mt-3 max-w-2xl text-sm md:text-base leading-7 text-slate-300">
                            {pageDescription}
                        </p>

                        <div className="mt-5 flex items-center gap-2 text-sm text-slate-300">

                            <Link
                                to={breadcrumbLink}
                                className="text-[16px] font-medium text-orange-500 transition-all duration-300 hover:text-white"
                            >
                                {breadcrumbTitle}
                            </Link>

                            <HiOutlineArrowRight size={17} />

                            <span className="text-white font-medium">
                                SEO
                            </span>

                        </div>
                    </div>
                </div>

                {/* Content */}
                {!isEditing ? (
                    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                        {/* Card Header */}
                        <div className="flex flex-col gap-5 border-b border-slate-200 bg-slate-50/70 p-6 md:flex-row md:items-center md:justify-between md:p-7">

                            <div>
                                <div className="flex items-center gap-3">

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                                        <HiOutlineSearch size={20} />
                                    </div>

                                    <div>
                                        <h2 className="text-xl font-bold text-slate-900">
                                            {sectionTitle}
                                        </h2>

                                        <p className="mt-1 text-sm text-slate-500">
                                            {seoData
                                                ? "معاينة بيانات SEO الحالية"
                                                : emptyDescription}
                                        </p>
                                    </div>

                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsEditing(true)}
                                disabled={loading}
                                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-br from-slate-500 to-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-500 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {seoData
                                    ? <HiOutlinePencilAlt size={19} />
                                    : <HiOutlinePlus size={19} />}

                                {loading
                                    ? "جاري التحميل..."
                                    : seoData
                                        ? "تعديل SEO"
                                        : "إضافة SEO"}
                            </button>

                        </div>

                        {/* Loading */}
                        {loading ? (
                            <div className="p-12 md:p-16 text-center">

                                <div className="mx-auto h-11 w-11 animate-spin rounded-full border-4 border-slate-200 border-t-slate-700" />

                                <p className="mt-4 text-sm text-slate-400">
                                    جاري تحميل بيانات SEO...
                                </p>

                            </div>
                        ) : seoData ? (
                            <div className="space-y-6 p-6 md:p-8">

                                {/* Arabic Preview */}
                                <div
                                    dir="rtl"
                                    className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#f8fafc] transition-all duration-300 hover:border-slate-300"
                                >
                                    <div className="absolute left-0 top-0 h-1 w-full bg-linear-to-r from-slate-400 to-slate-800" />

                                    <div className="px-6 py-8 md:px-10 md:py-10">

                                        <div className="flex items-center justify-between gap-4">

                                            <span className="inline-flex items-center rounded-full bg-slate-200 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-slate-600">
                                                Arabic SEO
                                            </span>

                                            <span className="text-xs font-medium text-slate-400">
                                                AR
                                            </span>

                                        </div>

                                        <div className="mt-6">

                                            <h3 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                                                {seoData?.title?.ar || arabicFallbackTitle}
                                            </h3>

                                            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
                                                <p className="text-sm leading-7 text-slate-600 md:text-base">
                                                    {seoData?.description?.ar || "لا يوجد وصف"}
                                                </p>
                                            </div>

                                        </div>

                                        <div className="mt-7">

                                            <h4 className="mb-3 text-sm font-bold text-slate-700">
                                                Keywords
                                            </h4>

                                            <div className="flex flex-wrap gap-2">

                                                {(seoData?.keywords?.ar || "")
                                                    .split(",")
                                                    .filter(Boolean)
                                                    .map((keyword, index) => (
                                                        <span
                                                            key={index}
                                                            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600"
                                                        >
                                                            {keyword.trim()}
                                                        </span>
                                                    ))}

                                            </div>

                                        </div>

                                    </div>
                                </div>

                                {/* English Preview */}
                                <div
                                    dir="ltr"
                                    className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#f8fafc] transition-all duration-300 hover:border-slate-300"
                                >
                                    <div className="absolute left-0 top-0 h-1 w-full bg-linear-to-r from-slate-400 to-slate-800" />

                                    <div className="px-6 py-8 md:px-10 md:py-10">

                                        <div className="flex items-center justify-between gap-4">

                                            <span className="inline-flex items-center rounded-full bg-slate-200 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-slate-600">
                                                English SEO
                                            </span>

                                            <span className="text-xs font-medium text-slate-400">
                                                EN
                                            </span>

                                        </div>

                                        <div className="mt-6">

                                            <h3 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                                                {seoData?.title?.en || englishFallbackTitle}
                                            </h3>

                                            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
                                                <p className="text-sm leading-7 text-slate-600 md:text-base">
                                                    {seoData?.description?.en || "No description available"}
                                                </p>
                                            </div>

                                        </div>

                                        <div className="mt-7">

                                            <h4 className="mb-3 text-sm font-bold text-slate-700">
                                                Keywords
                                            </h4>

                                            <div className="flex flex-wrap gap-2">

                                                {(seoData?.keywords?.en || "")
                                                    .split(",")
                                                    .filter(Boolean)
                                                    .map((keyword, index) => (
                                                        <span
                                                            key={index}
                                                            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600"
                                                        >
                                                            {keyword.trim()}
                                                        </span>
                                                    ))}

                                            </div>

                                        </div>

                                    </div>
                                </div>

                            </div>
                        ) : (
                            <div className="p-12 md:p-16 text-center">

                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
                                    <HiOutlineQuestionMarkCircle
                                        size={38}
                                        className="text-slate-400"
                                    />
                                </div>

                                <h3 className="mt-5 font-bold text-slate-800">
                                    لا توجد بيانات
                                </h3>

                                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
                                    {emptyDescription}
                                </p>

                            </div>
                        )}

                    </div>
                ) : (
                    <FormComponent
                        initialData={seoData}
                        onCancel={handleCancel}
                        onSaved={handleSaved}
                        saveData={saveData}
                    />
                )}

            </div>
        </div>
    );
}
