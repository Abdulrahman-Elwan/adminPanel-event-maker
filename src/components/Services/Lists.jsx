import { useEffect, useMemo, useState } from "react";
import {
    HiOutlinePlus,
    HiOutlineSearch,
    HiOutlinePencil,
    HiOutlineTrash,
    HiOutlinePhotograph,
    HiOutlineExclamationCircle,
    HiOutlineArrowRight,
    HiOutlineCollection,
    HiOutlineRefresh,
} from "react-icons/hi";
import { Link } from "react-router-dom";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { toast } from "sonner";

import { db } from "../../firebase/firebase";
import getServices from "../../Data/Get/Services/getServices";


export default function Lists() {

    /* =========================================================
       STATE
    ========================================================= */

    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);
    const [services, setServices] = useState([]);


    /* =========================================================
       FETCH SERVICES
    ========================================================= */

    const fetchServices = async () => {
        try {
            setLoading(true);

            const data = await getServices();

            /*
                getServices() returns:

                [
                    {
                        id,
                        title,
                        slug,
                        ...
                    }
                ]
            */

            setServices(Array.isArray(data) ? data : []);

        } catch (error) {

            console.error("Error loading services:", error);

            setServices([]);

            toast.error("حدث خطأ أثناء تحميل الخدمات", {
                position: "top-center",
                duration: 3000,
            });

        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        fetchServices();
    }, []);


    /* =========================================================
       SEARCH
    ========================================================= */

    const filteredServices = useMemo(() => {

        const searchValue = search.trim().toLowerCase();

        if (!searchValue) {
            return services;
        }

        return services.filter((service) => {

            const arabicTitle =
                service?.title?.ar?.toLowerCase() || "";

            const englishTitle =
                service?.title?.en?.toLowerCase() || "";

            const slug =
                service?.slug?.toLowerCase() || "";

            return (
                arabicTitle.includes(searchValue) ||
                englishTitle.includes(searchValue) ||
                slug.includes(searchValue)
            );
        });

    }, [services, search]);


    /* =========================================================
       DELETE SERVICE
    ========================================================= */

    const handleDelete = async (service) => {

        const serviceName =
            service?.title?.ar ||
            service?.title?.en ||
            "هذه الخدمة";

        const confirmed = window.confirm(
            `هل أنت متأكد من حذف "${serviceName}"؟\n\nلا يمكن التراجع عن عملية الحذف.`
        );

        if (!confirmed) {
            return;
        }

        try {

            setDeleting(true);

            const docRef = doc(
                db,
                "site_content",
                "services"
            );

            const snapshot = await getDoc(docRef);

            if (!snapshot.exists()) {
                throw new Error("بيانات الخدمات غير موجودة");
            }

            const existingServices =
                snapshot.data()?.services || [];

            if (!Array.isArray(existingServices)) {
                throw new Error("بيانات الخدمات غير صحيحة");
            }

            const updatedServices = existingServices.filter(
                (item) => item?.id !== service?.id
            );

            await setDoc(
                docRef,
                {
                    services: updatedServices,
                },
                {
                    merge: true,
                }
            );

            /*
                Update UI immediately
            */

            setServices(updatedServices);

            toast.success("تم حذف الخدمة بنجاح", {
                position: "top-center",
                duration: 3000,
            });

        } catch (error) {

            console.error(
                "Delete service error:",
                error
            );

            toast.error("حدث خطأ أثناء حذف الخدمة", {
                position: "top-center",
                duration: 3000,
            });

        } finally {
            setDeleting(false);
        }
    };


    /* =========================================================
       REFRESH
    ========================================================= */

    const handleRefresh = async () => {

        setSearch("");

        await fetchServices();

        toast.success("تم تحديث قائمة الخدمات", {
            position: "top-center",
            duration: 2000,
        });
    };


    /* =========================================================
       RENDER
    ========================================================= */

    return (
        <section
            dir="rtl"
            className="space-y-6 p-4 md:p-6"
        >

            {/* =================================================
                PAGE HERO
            ================================================= */}

            <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 p-6 shadow-sm sm:p-8">

                {/* Decorative Elements */}

                <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-white/3" />

                <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-white/3" />


                <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                    {/* Hero Content */}

                    <div className="max-w-2xl">

                        <h1 className="text-2xl font-bold text-white sm:text-3xl">
                            إدارة الخدمات
                        </h1>

                        <p className="mt-2 text-sm leading-7 text-gray-300 sm:text-base">
                            قم بإدارة الخدمات الموجودة على الموقع، وإضافة خدمات جديدة أو تعديل وحذف الخدمات الحالية.
                        </p>


                        {/* Breadcrumb */}

                        <div className="mt-4 flex items-center gap-2 text-sm text-slate-300">

                            <Link
                                to="/adminPanel/services"
                                className="text-[16px] text-orange-500 transition hover:text-white"
                            >
                                Services
                            </Link>

                            <HiOutlineArrowRight className="h-4 w-4" />

                            <span className="text-white">
                                قائمة الخدمات
                            </span>

                        </div>

                    </div>


                    {/* Hero Actions */}

                    <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">

                        {/* Refresh */}

                        <button
                            type="button"
                            onClick={handleRefresh}
                            disabled={loading}
                            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/10 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        >
                            <HiOutlineRefresh
                                className={`h-5 w-5 ${
                                    loading
                                        ? "animate-spin"
                                        : ""
                                }`}
                            />

                            تحديث
                        </button>


                        {/* Add Service */}

                        <Link
                            to="/adminPanel/services/add"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-200 hover:bg-gray-100 active:scale-[0.98] sm:w-auto"
                        >
                            <HiOutlinePlus className="h-5 w-5" />

                            إضافة خدمة
                        </Link>

                    </div>

                </div>

            </div>


            {/* =================================================
                SEARCH + STATISTICS
            ================================================= */}

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto]">

                {/* Search */}

                <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">

                    <div className="relative">

                        <HiOutlineSearch className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) =>
                                setSearch(event.target.value)
                            }
                            placeholder="ابحث عن خدمة بالاسم أو الـ slug..."
                            className="w-full rounded-xl border border-gray-300 bg-gray-50 py-3 pe-10 ps-16 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-400"
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-2xl bg-red-200 px-2 py-1 text-xs text-gray-700 transition hover:bg-red-300 dark:hover:text-white"
                            >
                                مسح
                            </button>
                        )}

                    </div>

                </div>


                {/* Total Services */}

                <div className="flex items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 lg:min-w-55">

                    <div>

                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            إجمالي الخدمات
                        </p>

                        <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                            {services.length}
                        </p>

                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">

                        <HiOutlineCollection className="h-5 w-5" />

                    </div>

                </div>

            </div>


            {/* =================================================
                TABLE CONTAINER
            ================================================= */}

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">

                {/* =================================================
                    DESKTOP TABLE
                ================================================= */}

                <div className="hidden overflow-x-auto md:block">

                    <table className="w-full text-right text-sm">

                        {/* Table Head */}

                        <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-700/50">

                            <tr>

                                <th
                                    scope="col"
                                    className="whitespace-nowrap px-6 py-4 text-xs font-semibold text-gray-600 dark:text-gray-300"
                                >
                                    الخدمة
                                </th>

                                <th
                                    scope="col"
                                    className="whitespace-nowrap px-6 py-4 text-xs font-semibold text-gray-600 dark:text-gray-300"
                                >
                                    الاسم بالإنجليزية
                                </th>

                                <th
                                    scope="col"
                                    className="whitespace-nowrap px-6 py-4 text-xs font-semibold text-gray-600 dark:text-gray-300"
                                >
                                    الحالة
                                </th>

                                <th
                                    scope="col"
                                    className="whitespace-nowrap px-6 py-4 text-xs font-semibold text-gray-600 dark:text-gray-300"
                                >
                                    الترتيب
                                </th>

                                <th
                                    scope="col"
                                    className="whitespace-nowrap px-6 py-4 text-center text-xs font-semibold text-gray-600 dark:text-gray-300"
                                >
                                    الإجراءات
                                </th>

                            </tr>

                        </thead>


                        {/* Table Body */}

                        <tbody>

                            {loading ? (

                                <tr>

                                    <td
                                        colSpan="5"
                                        className="px-6 py-16"
                                    >
                                        <LoadingState />
                                    </td>

                                </tr>

                            ) : filteredServices.length > 0 ? (

                                filteredServices.map((service) => (

                                    <tr
                                        key={service.id}
                                        className="border-b border-gray-100 transition-colors last:border-0 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700/30"
                                    >

                                        {/* Service */}

                                        <td className="px-6 py-4">

                                            <div className="flex items-center gap-3">

                                                <ServiceImage
                                                    service={service}
                                                    size="large"
                                                />

                                                <div className="min-w-0">

                                                    <p className="font-semibold text-gray-900 dark:text-white">
                                                        {service?.title?.ar || "-"}
                                                    </p>

                                                    <p className="mt-1 max-w-62.5 truncate text-xs text-gray-400">
                                                        {service?.slug || "-"}
                                                    </p>

                                                </div>

                                            </div>

                                        </td>


                                        {/* English Title */}

                                        <td className="px-6 py-4">

                                            <p
                                                dir="ltr"
                                                className="max-w-60 text-right font-medium text-gray-700 dark:text-gray-200"
                                            >
                                                {service?.title?.en || "-"}
                                            </p>

                                        </td>


                                        {/* Status */}

                                        <td className="px-6 py-4">

                                            <StatusBadge />

                                        </td>


                                        {/* Order */}

                                        <td className="px-6 py-4">

                                            <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-gray-100 px-2 text-xs font-semibold text-gray-700 dark:bg-gray-700 dark:text-gray-200">
                                                {service?.order ?? "-"}
                                            </span>

                                        </td>


                                        {/* Actions */}

                                        <td className="px-6 py-4">

                                            <div className="flex items-center justify-center gap-2">

                                                {/* Edit */}

                                                <Link
                                                    to={`/adminPanel/services/edit/${service.id}`}
                                                    title="تعديل الخدمة"
                                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-gray-600 dark:text-gray-300 dark:hover:border-blue-800 dark:hover:bg-blue-900/20 dark:hover:text-blue-400"
                                                >
                                                    <HiOutlinePencil className="h-4 w-4" />
                                                </Link>


                                                {/* Delete */}

                                                <button
                                                    type="button"
                                                    disabled={deleting}
                                                    onClick={() =>
                                                        handleDelete(service)
                                                    }
                                                    title="حذف الخدمة"
                                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:text-gray-300 dark:hover:border-red-800 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                                                >
                                                    <HiOutlineTrash className="h-4 w-4" />
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>

                                    <td
                                        colSpan="5"
                                        className="px-6 py-16"
                                    >
                                        <EmptyState
                                            search={search}
                                            onReset={() =>
                                                setSearch("")
                                            }
                                        />
                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>


                {/* =================================================
                    MOBILE
                ================================================= */}

                <div className="md:hidden">

                    {loading ? (

                        <div className="px-6 py-16">
                            <LoadingState />
                        </div>

                    ) : filteredServices.length > 0 ? (

                        <div className="divide-y divide-gray-100 dark:divide-gray-700">

                            {filteredServices.map((service) => (

                                <div
                                    key={service.id}
                                    className="flex items-center gap-3 p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/30"
                                >

                                    {/* Image */}

                                    <ServiceImage
                                        service={service}
                                        size="small"
                                    />


                                    {/* Service Name */}

                                    <div className="min-w-0 flex-1">

                                        <p className="truncate font-semibold text-gray-900 dark:text-white">
                                            {service?.title?.ar || "-"}
                                        </p>

                                        <p className="mt-1 truncate text-xs text-gray-400">
                                            {service?.slug || "-"}
                                        </p>

                                        <div className="mt-1.5 flex flex-wrap items-center gap-2">

                                            <StatusBadge small />

                                            <span className="inline-flex rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                                                الترتيب: {service?.order ?? "-"}
                                            </span>

                                        </div>

                                    </div>


                                    {/* Actions */}

                                    <div className="flex shrink-0 items-center gap-1.5">

                                        {/* Edit */}

                                        <Link
                                            to={`/adminPanel/services/edit/${service.id}`}
                                            title="تعديل"
                                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-gray-600 dark:text-gray-300 dark:hover:border-blue-800 dark:hover:bg-blue-900/20 dark:hover:text-blue-400"
                                        >
                                            <HiOutlinePencil className="h-4 w-4" />
                                        </Link>


                                        {/* Delete */}

                                        <button
                                            type="button"
                                            disabled={deleting}
                                            onClick={() =>
                                                handleDelete(service)
                                            }
                                            title="حذف"
                                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:text-gray-300 dark:hover:border-red-800 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                                        >
                                            <HiOutlineTrash className="h-4 w-4" />
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    ) : (

                        <div className="px-6 py-16">

                            <EmptyState
                                search={search}
                                onReset={() =>
                                    setSearch("")
                                }
                            />

                        </div>

                    )}

                </div>

            </div>

        </section>
    );
}


/* =========================================================
   SERVICE IMAGE
========================================================= */

function ServiceImage({
    service,
    size = "large",
}) {

    const imageUrl =
        service?.coverImage?.url;

    const sizeClasses =
        size === "large"
            ? "h-14 w-14 rounded-xl"
            : "h-12 w-12 rounded-xl";


    if (!imageUrl) {

        return (
            <div
                className={`flex shrink-0 items-center justify-center border border-gray-200 bg-gray-100 text-gray-400 ${sizeClasses} dark:border-gray-600 dark:bg-gray-700`}
            >
                <HiOutlinePhotograph className="h-5 w-5" />
            </div>
        );
    }


    return (
        <div
            className={`shrink-0 overflow-hidden border border-gray-200 bg-gray-100 ${sizeClasses} dark:border-gray-600 dark:bg-gray-700`}
        >
            <img
                src={imageUrl}
                alt={
                    service?.title?.ar ||
                    "Service"
                }
                loading="lazy"
                className="h-full w-full object-cover"
            />
        </div>
    );
}


/* =========================================================
   STATUS BADGE
========================================================= */

/*
    حالياً serviceSchema لا يحتوي على active.

    لذلك لا نفترض أن الخدمة لديها active/featured.

    لو أضفت active لاحقاً:

    active === false
        => غير نشطة

    أي قيمة أخرى
        => نشطة
*/

function StatusBadge({ small = false }) {

    return (
        <span
            className={`inline-flex items-center rounded-full bg-green-100 font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400 ${
                small
                    ? "px-2 py-0.5 text-[10px]"
                    : "px-3 py-1 text-xs"
            }`}
        >

            <span
                className={`me-1.5 rounded-full bg-green-500 ${
                    small
                        ? "h-1.5 w-1.5"
                        : "h-2 w-2"
                }`}
            />

            مضافة

        </span>
    );
}


/* =========================================================
   LOADING STATE
========================================================= */

function LoadingState() {

    return (
        <div className="flex flex-col items-center justify-center text-center">

            <div className="mb-3 h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-gray-700 dark:border-gray-600 dark:border-t-gray-200" />

            <p className="text-sm text-gray-500 dark:text-gray-400">
                جاري تحميل الخدمات...
            </p>

        </div>
    );
}


/* =========================================================
   EMPTY STATE
========================================================= */

function EmptyState({
    search,
    onReset,
}) {

    return (
        <div className="flex flex-col items-center justify-center text-center">

            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500">

                {search ? (
                    <HiOutlineSearch className="h-6 w-6" />
                ) : (
                    <HiOutlineExclamationCircle className="h-6 w-6" />
                )}

            </div>


            <h3 className="font-semibold text-gray-900 dark:text-white">

                {search
                    ? "لم يتم العثور على نتائج"
                    : "لا توجد خدمات"}

            </h3>


            <p className="mt-1 max-w-sm text-xs leading-6 text-gray-400">

                {search
                    ? "جرب البحث باستخدام اسم الخدمة العربي أو الإنجليزي أو الـ slug."
                    : "لم تتم إضافة أي خدمات حتى الآن."}

            </p>


            {search && (

                <button
                    type="button"
                    onClick={onReset}
                    className="mt-4 rounded-lg bg-gray-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
                >
                    مسح البحث
                </button>

            )}

        </div>
    );
}
