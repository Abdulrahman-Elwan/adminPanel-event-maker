
import { useEffect, useState } from "react";

import {
    HiOutlineLightBulb,
    HiOutlineArrowRight,
    HiOutlinePencilAlt,
    HiOutlinePlus,
} from "react-icons/hi";

import { Link } from "react-router-dom";
import { toast } from "sonner";

import IconRenderer from "./IconRenderer";

export default function PageWhyUs({
    getData,
    saveData,
    FormComponent,
    breadcrumbTitle,
    breadcrumbLink,
    pageTitle,
    pageDescription,
    sectionTitle,
    emptyDescription,
    arabicFallbackTitle,
    englishFallbackTitle,
}) {
    const [whyUsData, setWhyUsData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    // Edit
    function handleEdit() {
        setIsEditing(true);
    }

    // Cancel
    function handleCancel() {
        setIsEditing(false);
    }

    // Saved
    function handleSaved(updatedData) {
        setWhyUsData(updatedData);
        setIsEditing(false);
    }

    // Fetch on Mount
    useEffect(() => {
        let isMounted = true;

        async function fetchWhyUs() {
            try {
                const data = await getData();

                if (!isMounted) return;

                setWhyUsData(data || null);
            } catch (error) {
                if (!isMounted) return;

                console.error("Error loading Why Us data:", error);

                toast.error(
                    `حدث خطأ أثناء تحميل بيانات لماذا نحن: ${error.message || error}`,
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

        fetchWhyUs();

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
                            <HiOutlineLightBulb size={18} />
                            Why Us
                        </span>

                        <h1 className="mt-4 text-3xl md:text-4xl font-bold">
                            {pageTitle}
                        </h1>

                        <p className="mt-3 text-slate-300 max-w-2xl">
                            {pageDescription}
                        </p>

                        <div className="flex items-center gap-2 text-sm text-slate-300 mt-4">
                            <Link
                                to={breadcrumbLink}
                                className="hover:text-white transition text-orange-500 text-[16px]"
                            >
                                {breadcrumbTitle}
                            </Link>

                            <HiOutlineArrowRight />

                            <span className="text-white">
                                Why Us
                            </span>
                        </div>
                    </div>
                </div>

                {/* Content */}
                {!isEditing ? (
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

                        {/* Card Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 border-b">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900">
                                    {sectionTitle}
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    {whyUsData
                                        ? "معاينة المحتوى والمميزات الحالية"
                                        : emptyDescription}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleEdit}
                                disabled={loading}
                                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-br from-slate-500 to-slate-950 text-white px-6 py-3 text-sm font-semibold hover:opacity-90 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {whyUsData ? (
                                    <HiOutlinePencilAlt size={19} />
                                ) : (
                                    <HiOutlinePlus size={19} />
                                )}

                                {loading
                                    ? "جاري التحميل..."
                                    : whyUsData
                                        ? "تعديل لماذا نحن"
                                        : "إضافة لماذا نحن"}
                            </button>
                        </div>

                        {/* Loading */}
                        {loading ? (
                            <div className="p-12 text-center">
                                <div className="mx-auto w-10 h-10 rounded-full border-4 border-slate-200 border-t-slate-700 animate-spin" />
                            </div>
                        ) : whyUsData ? (
                            <div className="p-6 md:p-8 space-y-8">

                                {/* Arabic Preview */}
                                <div
                                    dir="rtl"
                                    className="relative overflow-hidden rounded-2xl bg-[#f8fafc] border border-slate-100"
                                >
                                    <div className="px-8 py-10 md:px-12 md:py-12">

                                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                                            Arabic Preview
                                        </span>

                                        <div className="mt-4 max-w-3xl">
                                            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                                                {whyUsData.title?.ar || arabicFallbackTitle}
                                            </h3>

                                            <p className="mt-4 text-sm md:text-base leading-7 text-slate-500">
                                                {whyUsData.description?.ar || "الوصف العربي للقسم"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Arabic Features */}
                                    <div className="px-8 pb-8 md:px-12 md:pb-12">
                                        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                                            {(whyUsData.features || []).map((feature, index) => (
                                                <div
                                                    key={index}
                                                    className={`flex min-h-42.5 flex-col items-center justify-center px-6 py-8 text-center border-slate-200 ${index < 3 ? "md:border-b" : ""} ${index % 3 !== 2 ? "md:border-l" : ""}`}
                                                >
                                                    {/* Icon */}
                                                    <div className="flex h-12 w-12 items-center justify-center text-slate-700">
                                                        <IconRenderer
                                                            name={feature.icon}
                                                            size={28}
                                                            strokeWidth={1.8}
                                                        />
                                                    </div>

                                                    {/* Title */}
                                                    <h4 className="mt-4 text-base font-bold text-slate-900">
                                                        {feature.title?.ar || "عنوان الميزة"}
                                                    </h4>

                                                    {/* Description */}
                                                    <p className="mt-2 max-w-[220px] text-xs leading-5 text-slate-400">
                                                        {feature.description?.ar || "وصف الميزة"}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* English Preview */}
                                <div
                                    dir="ltr"
                                    className="relative overflow-hidden rounded-2xl bg-[#f8fafc] border border-slate-100"
                                >
                                    <div className="px-8 py-10 md:px-12 md:py-12">

                                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                                            English Preview
                                        </span>

                                        <div className="mt-4 max-w-3xl">
                                            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                                                {whyUsData.title?.en || englishFallbackTitle}
                                            </h3>

                                            <p className="mt-4 text-sm md:text-base leading-7 text-slate-500">
                                                {whyUsData.description?.en || "English description"}
                                            </p>
                                        </div>

                                        {/* English Features */}
                                        <div className="mt-10 grid grid-cols-1 md:grid-cols-3">
                                            {(whyUsData.features || []).slice(0, 6).map((feature, index) => (
                                                <div
                                                    key={index}
                                                    className={`flex min-h-24.5 flex-col items-center justify-center px-6 py-8 text-center border-slate-200 ${index < 3 ? "md:border-b" : ""} ${index % 3 !== 2 ? "md:border-r" : ""}`}
                                                >
                                                    {/* Icon */}
                                                    <div className="flex h-10 w-10 items-center justify-center text-[#252b67]">
                                                        <IconRenderer
                                                            name={feature.icon}
                                                            size={25}
                                                        />
                                                    </div>

                                                    {/* Title */}
                                                    <h4 className="mt-3 text-base font-bold text-[#252b67]">
                                                        {feature.title?.en || "Feature Title"}
                                                    </h4>

                                                    {/* Description */}
                                                    <p className="mt-1 max-w-[190px] text-xs leading-5 text-slate-400">
                                                        {feature.description?.en || "Feature description"}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            /* Empty State */
                            <div className="p-12 text-center">
                                <HiOutlineLightBulb
                                    size={55}
                                    className="mx-auto text-slate-300"
                                />

                                <h3 className="mt-4 font-bold text-slate-700">
                                    لا توجد بيانات
                                </h3>

                                <p className="mt-2 text-sm text-slate-400">
                                    {emptyDescription}
                                </p>
                            </div>
                        )}
                    </div>
                ) : (
                    /* Form */
                    <FormComponent
                        initialData={whyUsData}
                        onCancel={handleCancel}
                        onSaved={handleSaved}
                        saveData={saveData}
                    />
                )}
            </div>
        </div>
    );
}
