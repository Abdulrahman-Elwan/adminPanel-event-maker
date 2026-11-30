// src/components/pages/About/Partners.jsx

import { useEffect, useState } from "react";
import {
    HiOutlineBriefcase,
    HiOutlineArrowRight,
    HiOutlinePencilAlt,
    HiOutlinePlus,
    HiOutlineOfficeBuilding,
} from "react-icons/hi";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import getPartners from "../../Data/Get/About/getPartners";
import PartnersForm from "../forms/About/PartnersForm";

export default function Partners() {
    const [partnersData, setPartnersData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const officialPartners = partnersData?.official || [];
    const otherPartners = partnersData?.others || [];
    const allPartners = [...officialPartners, ...otherPartners,];

    async function fetchPartners() {

        try {

            setLoading(true);

            const data = await getPartners();
            setPartnersData(data || null);

        } catch (error) {

            console.error("Error fetching Partners:", error);

            toast.error(
                "حدث خطأ أثناء تحميل بيانات شركاء النجاح",
                {
                    position: "top-center",
                    duration: 3000,
                }
            );

        } finally {

            setLoading(false);

        }

    }

    function handleEdit() {
        setIsEditing(true);
    }

    function handleCancel() {
        setIsEditing(false);
    }

    function handleSaved(updatedData) {

        setPartnersData(updatedData);

        setIsEditing(false);

    }

    useEffect(() => {
        fetchPartners();
    }, []);

    return (

        <div className="p-4 md:p-6 space-y-6">

            <div className="space-y-8">

                {/* ================= Header ================= */}

                <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-8 text-white">

                    <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />

                    <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />

                    <div className="relative z-10">

                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">

                            <HiOutlineBriefcase size={18} />

                            Partners

                        </span>


                        <h1 className="mt-4 text-3xl md:text-4xl font-bold">

                            إدارة شركاء النجاح

                        </h1>


                        <p className="mt-3 text-slate-300 max-w-2xl">

                            إدارة شعارات الجهات الحكومية والرسمية والشركاء والجهات الأخرى المتعاونة مع إيفنت ميكر.

                        </p>


                        <div className="flex items-center gap-2 text-sm text-slate-300 mt-4">

                            <Link
                                to="/adminPanel/about"
                                className="hover:text-white transition text-orange-500 text-[16px]"
                            >
                                من نحن
                            </Link>

                            <HiOutlineArrowRight />

                            <span className="text-white">
                                Partners
                            </span>

                        </div>

                    </div>

                </div>


                {/* ================= Content ================= */}

                {!isEditing ? (

                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

                        {/* Card Header */}

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 border-b">

                            <div>

                                <h2 className="text-xl font-bold text-slate-900">

                                    محتوى شركاء النجاح

                                </h2>


                                <p className="text-sm text-slate-500 mt-1">

                                    {partnersData
                                        ? "معاينة بيانات وشعارات الشركاء الحالية"
                                        : "لم تتم إضافة بيانات شركاء النجاح بعد"
                                    }

                                </p>

                            </div>


                            <button
                                type="button"
                                onClick={handleEdit}
                                disabled={loading}
                                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-br from-slate-500 to-slate-950 text-white px-6 py-3 text-sm font-semibold hover:opacity-90 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            >

                                {partnersData ? (
                                    <HiOutlinePencilAlt size={19} />
                                ) : (
                                    <HiOutlinePlus size={19} />
                                )}

                                {loading
                                    ? "جاري التحميل..."
                                    : partnersData
                                        ? "تعديل شركاء النجاح"
                                        : "إضافة شركاء النجاح"
                                }

                            </button>

                        </div>


                        {/* ================= Loading ================= */}

                        {loading ? (

                            <div className="p-12 text-center">

                                <div className="mx-auto w-10 h-10 rounded-full border-4 border-slate-200 border-t-slate-700 animate-spin" />

                            </div>

                        ) : partnersData ? (

                            <div className="p-6 md:p-8 space-y-8">

                                {/* ================= Statistics ================= */}

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

                                        <p className="text-sm text-slate-500">
                                            إجمالي الشركاء
                                        </p>

                                        <p className="mt-2 text-3xl font-bold text-slate-800">
                                            {(allPartners || []).length}
                                        </p>

                                    </div>


                                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

                                        <p className="text-sm text-slate-500">
                                            جهات حكومية ورسمية
                                        </p>

                                        <p className="mt-2 text-3xl font-bold text-slate-800">

                                            {(officialPartners || []).length}

                                        </p>

                                    </div>


                                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

                                        <p className="text-sm text-slate-500">
                                            جهات أخرى
                                        </p>

                                        <p className="mt-2 text-3xl font-bold text-slate-800">

                                            {(otherPartners || []).length}

                                        </p>

                                    </div>

                                </div>

                                {/* ================= Arabic Preview ================= */}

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

                                                {partnersData.title?.ar ||
                                                    "شركاء النجاح"
                                                }

                                            </h3>


                                            <p className="mt-4 text-sm md:text-base leading-7 text-slate-500">

                                                {partnersData.description?.ar ||
                                                    "نفخر بشراكاتنا مع الجهات الرائدة."
                                                }

                                            </p>

                                        </div>


                                        {/* Partners */}

                                        <div className="mt-10">

                                            <div className="flex items-center gap-2 mb-5">

                                                <HiOutlineBriefcase
                                                    size={20}
                                                    className="text-slate-500"
                                                />

                                                <h4 className="font-bold text-slate-800">

                                                    الشركاء

                                                </h4>

                                            </div>


                                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">

                                                {allPartners.map((logo, index) => (

                                                    <div
                                                        key={index}
                                                        className="group relative h-32 bg-white border border-slate-200 rounded-2xl flex items-center justify-center p-6 hover:border-slate-300 hover:shadow-md transition-all duration-300"
                                                    >

                                                        {logo ? (

                                                            <img
                                                                src={logo}
                                                                alt={`شريك النجاح ${index + 1}`}
                                                                className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                                                            />

                                                        ) : (

                                                            <div className="flex flex-col items-center justify-center text-slate-300">

                                                                <HiOutlineOfficeBuilding size={35} />

                                                                <span className="text-xs mt-2">
                                                                    لا يوجد لوجو
                                                                </span>

                                                            </div>

                                                        )}

                                                    </div>

                                                ))}

                                            </div>

                                        </div>

                                    </div>

                                </div>


                                {/* ================= English Preview ================= */}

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

                                                {partnersData.title?.en ||
                                                    "Our Partners"
                                                }

                                            </h3>


                                            <p className="mt-4 text-sm md:text-base leading-7 text-slate-500">

                                                {partnersData.description?.en ||
                                                    "We are proud of our partnerships with leading organizations."
                                                }

                                            </p>

                                        </div>


                                        {/* Partners */}

                                        <div className="mt-10">

                                            <div className="flex items-center gap-2 mb-5">

                                                <HiOutlineBriefcase
                                                    size={20}
                                                    className="text-slate-500"
                                                />

                                                <h4 className="font-bold text-slate-800">

                                                    Partners

                                                </h4>

                                            </div>


                                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">

                                                {allPartners.map((logo, index) => (

                                                    <div
                                                        key={index}
                                                        className="group relative h-32 bg-white border border-slate-200 rounded-2xl flex items-center justify-center p-6 hover:border-slate-300 hover:shadow-md transition-all duration-300"
                                                    >

                                                        {logo ? (

                                                            <img
                                                                src={logo}
                                                                alt={`Partner ${index + 1}`}
                                                                className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                                                            />

                                                        ) : (

                                                            <div className="flex flex-col items-center justify-center text-slate-300">

                                                                <HiOutlineOfficeBuilding size={35} />

                                                                <span className="text-xs mt-2">
                                                                    No Logo
                                                                </span>

                                                            </div>

                                                        )}

                                                    </div>

                                                ))}

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ) : (

                            /* ================= Empty State ================= */

                            <div className="p-12 text-center">

                                <HiOutlineBriefcase
                                    size={55}
                                    className="mx-auto text-slate-300"
                                />


                                <h3 className="mt-4 font-bold text-slate-700">

                                    لا توجد بيانات

                                </h3>


                                <p className="mt-2 text-sm text-slate-400">

                                    لم تتم إضافة بيانات شركاء النجاح بعد.

                                </p>

                            </div>

                        )}

                    </div>

                ) : (

                    <PartnersForm
                        initialData={partnersData}
                        onCancel={handleCancel}
                        onSaved={handleSaved}
                    />

                )}

            </div>

        </div>

    );

}