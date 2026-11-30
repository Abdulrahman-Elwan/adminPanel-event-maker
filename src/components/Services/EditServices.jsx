import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    HiOutlineArrowRight,
    HiOutlinePencil,
    HiOutlineExclamationCircle,
} from "react-icons/hi";
import { toast } from "sonner";

import ServiceForm from "../forms/Services/ServiceForm";
import getServices from "../../Data/Get/Services/getServices";
import putServices from "../../Data/Put/Services/putServices";


export default function EditServices() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        let isMounted = true;

        if (!id) {
            setService(null);
            setNotFound(true);
            setLoading(false);

            return () => {
                isMounted = false;
            };
        }

        async function fetchService() {
            try {
                const services = await getServices();

                if (!isMounted) return;

                const foundService = Array.isArray(services)
                    ? services.find((item) => item?.id === id)
                    : null;

                if (!foundService) {
                    setService(null);
                    setNotFound(true);
                    return;
                }

                setService(foundService);
                setNotFound(false);
            } catch (error) {
                if (!isMounted) return;

                console.error("Error loading service:", error);

                setService(null);
                setNotFound(true);

                toast.error("حدث خطأ أثناء تحميل بيانات الخدمة", {
                    position: "top-center",
                    duration: 3000,
                });
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        fetchService();

        return () => {
            isMounted = false;
        };
    }, [id]);

    const handleSubmit = async (data) => {
        try {
            setSaving(true);

            const updatedService = {
                ...data,
                id: service.id,
            };

            await putServices(updatedService);

            toast.success("تم تعديل الخدمة بنجاح", {
                position: "top-center",
                duration: 3000,
            });

            navigate("/adminPanel/services/lists");
        } catch (error) {
            console.error("Error updating service:", error);

            toast.error("حدث خطأ أثناء تعديل الخدمة", {
                position: "top-center",
                duration: 3000,
            });
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <section dir="rtl" className="space-y-6 p-4 md:p-6">
                <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 p-6 shadow-sm sm:p-8">
                    <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-white/3" />
                    <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-white/3" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                                <HiOutlinePencil className="h-5 w-5" />
                            </div>

                            <div>
                                <h1 className="text-2xl font-bold text-white sm:text-3xl">
                                    تعديل الخدمة
                                </h1>
                                <p className="mt-1 text-sm text-gray-300 sm:text-base">
                                    جاري تحميل بيانات الخدمة...
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex min-h-80 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex flex-col items-center justify-center text-center">
                        <div className="mb-4 h-10 w-10 animate-spin rounded-full border-2 border-gray-200 border-t-gray-700 dark:border-gray-600 dark:border-t-gray-200" />
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            جاري تحميل بيانات الخدمة...
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    if (notFound || !service) {
        return (
            <section dir="rtl" className="space-y-6 p-4 md:p-6">
                <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 p-6 shadow-sm sm:p-8">
                    <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-white/3" />
                    <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-white/3" />

                    <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                                    <HiOutlineExclamationCircle className="h-5 w-5" />
                                </div>

                                <div>
                                    <h1 className="text-2xl font-bold text-white sm:text-3xl">
                                        الخدمة غير موجودة
                                    </h1>
                                    <p className="mt-1 text-sm text-gray-300 sm:text-base">
                                        لم نتمكن من العثور على الخدمة المطلوبة.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 flex items-center gap-2 text-sm text-slate-300">
                                <Link
                                    to="/adminPanel/services"
                                    className="text-[16px] text-orange-500 transition hover:text-white"
                                >
                                    Services
                                </Link>
                                <HiOutlineArrowRight className="h-4 w-4" />
                                <Link
                                    to="/adminPanel/services/lists"
                                    className="transition hover:text-white"
                                >
                                    قائمة الخدمات
                                </Link>
                                <HiOutlineArrowRight className="h-4 w-4" />
                                <span className="text-white">تعديل الخدمة</span>
                            </div>
                        </div>

                        <Link
                            to="/adminPanel/services/lists"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-200 hover:bg-gray-100 active:scale-[0.98] sm:w-auto"
                        >
                            <HiOutlineArrowRight className="h-5 w-5" />
                            العودة للخدمات
                        </Link>
                    </div>
                </div>

                <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500 dark:bg-red-900/20 dark:text-red-400">
                        <HiOutlineExclamationCircle className="h-8 w-8" />
                    </div>

                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                        لم يتم العثور على الخدمة
                    </h2>

                    <p className="mt-2 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
                        قد تكون الخدمة قد تم حذفها أو أن الرابط غير صحيح.
                    </p>

                    <Link
                        to="/adminPanel/services/lists"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
                    >
                        <HiOutlineArrowRight className="h-5 w-5" />
                        العودة إلى قائمة الخدمات
                    </Link>
                </div>
            </section>
        );
    }

    /* EDIT PAGE */
    return (
        <section dir="rtl" className="space-y-6 p-4 md:p-6">
            <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 p-6 shadow-sm sm:p-8">

                {/* Decorative Elements */}

                <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-white/3" />

                <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-white/3" />


                <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                    {/* Header Content */}

                    <div>

                        <div className="flex items-center gap-3">

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">

                                <HiOutlinePencil className="h-5 w-5" />

                            </div>


                            <div>

                                <h1 className="text-2xl font-bold text-white sm:text-3xl">
                                    تعديل الخدمة
                                </h1>

                                <p className="mt-1 text-sm text-gray-300 sm:text-base">
                                    قم بتعديل بيانات ومحتوى الخدمة الحالية.
                                </p>

                            </div>

                        </div>


                        {/* Breadcrumb */}

                        <div className="mt-4 flex items-center gap-2 text-sm text-slate-300">

                            <Link
                                to="/adminPanel/services"
                                className="text-[16px] text-orange-500 transition hover:text-white"
                            >
                                Services
                            </Link>

                            <HiOutlineArrowRight className="h-4 w-4" />

                            <Link
                                to="/adminPanel/services/lists"
                                className="transition hover:text-white"
                            >
                                قائمة الخدمات
                            </Link>

                            <HiOutlineArrowRight className="h-4 w-4" />

                            <span className="text-white">
                                تعديل الخدمة
                            </span>

                        </div>

                    </div>


                    {/* Back Button */}

                    <Link
                        to="/adminPanel/services/lists"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-200 hover:bg-gray-100 active:scale-[0.98] sm:w-auto"
                    >

                        <HiOutlineArrowRight className="h-5 w-5" />

                        العودة للخدمات

                    </Link>

                </div>

            </div>


            {/* =================================================
                SERVICE FORM
            ================================================= */}

            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">

                <ServiceForm
                    initialData={service}
                    onSubmit={handleSubmit}
                    loading={saving}
                />

            </div>

        </section>
    );
}