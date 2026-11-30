
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";

import {
    HiOutlineCollection,
    HiOutlineCalendar,
    HiOutlineDocumentText,
    HiOutlineUsers,
    HiOutlineMail,
    HiOutlineChatAlt2,
    HiOutlinePhone,
} from "react-icons/hi";

import { BiCategory } from "react-icons/bi";
import { LuUsers } from "react-icons/lu";

import { db } from "../firebase/firebase";
import getExhibitions from "../Data/Get/getExhibitions";
import getSessions from "../Data/Get/Sessions/getSessions";
import getPartners from "../Data/Get/About/getPartners";

const emptyData = {
    exhibitions: [],
    upcomingExhibitions: 0,
    articles: 0,
    sessions: 0,
    blogCategories: 0,
    exhibitionCategories: 0,
    partners: 0,
    contactSubmissions: [],
    exhibitionRegistrations: [],
    latestRequests: [],
    contactsAccessError: false,
    activities: [],
};

function getDate(value) {
    if (!value) return null;

    if (typeof value?.toDate === "function") {
        return value.toDate();
    }

    if (typeof value === "object" && value.seconds) {
        return new Date(value.seconds * 1000);
    }

    if (typeof value === "string" || typeof value === "number") {
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? null : date;
    }

    return null;
}

function getTitle(item) {
    const title = item?.title || item?.name || item?.title_ar;

    if (typeof title === "string") return title;

    if (title && typeof title === "object") {
        return title.ar || title.en || "بدون عنوان";
    }

    return "بدون عنوان";
}

function getItemDate(item) {
    return (
        getDate(item.created_at) ||
        getDate(item.createdAt) ||
        getDate(item.updated_at) ||
        getDate(item.updatedAt)
    );
}

function formatTimeAgo(date) {
    if (!date) return "التاريخ غير متاح";

    const diff = Date.now() - date.getTime();
    const minutes = Math.max(0, Math.floor(diff / 60000));

    if (minutes < 1) return "الآن";
    if (minutes < 60) return `منذ ${minutes} دقيقة`;

    const hours = Math.floor(minutes / 60);

    if (hours < 24) return `منذ ${hours} ساعة`;

    const days = Math.floor(hours / 24);

    if (days === 1) return "أمس";
    if (days < 30) return `منذ ${days} يوم`;

    return date.toLocaleDateString("ar-EG");
}

function formatDate(date) {
    if (!date) return "غير متاح";

    return date.toLocaleDateString("ar-EG", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

function getExhibitionStartDate(item) {
    const candidates = [
        item.start_date,
        item.startDate,
        item.start_at,
        item.startAt,
        item.startDateTime,
        item.start_date_time,
        item.date?.start,
        item.dates?.start,
    ];

    for (const value of candidates) {
        const date = getDate(value);
        if (date) return date;
    }

    return null;
}

function countItems(value) {
    if (Array.isArray(value)) {
        return value.length;
    }

    if (value && typeof value === "object") {
        return Object.keys(value).length;
    }

    return 0;
}

function getActivityRecords(exhibitions, posts) {
    const exhibitionActivities = exhibitions.map((item) => ({
        id: `exhibition-${item.id}`,
        title: "إضافة أو تحديث معرض",
        description: getTitle(item),
        date: getItemDate(item),
    }));

    const postActivities = posts.map((item) => ({
        id: `post-${item.id}`,
        title: "إضافة أو تحديث مقالة",
        description: getTitle(item),
        date: getItemDate(item),
    }));

    return [...exhibitionActivities, ...postActivities]
        .filter((item) => item.date)
        .sort((a, b) => b.date.getTime() - a.date.getTime())
        .slice(0, 5);
}

// تجهيز طلبات التواصل العامة
function normalizeContactSubmission(doc) {
    const item = doc.data();

    return {
        id: doc.id,
        name: item.name || "بدون اسم",
        email: item.email || "غير متاح",
        phone: item.phone || "غير متاح",
        type: "general",
        typeLabel: "طلب تواصل عام",
        exhibitionTitle: "",
        date: getItemDate(item),
    };
}

// تجهيز تسجيلات المعارض
function normalizeExhibitionRegistration(doc) {
    const item = doc.data();
    const registrationData = item.data || {};

    const exhibitionTitle =
        item.exhibition?.title?.ar ||
        item.exhibition?.title?.en ||
        item.exhibition?.title ||
        "غير محدد";

    const registrationType = item.registrationType;

    return {
        id: doc.id,
        name: registrationData.name || "بدون اسم",
        email: registrationData.email || "غير متاح",
        phone: registrationData.phone || "غير متاح",
        type: registrationType,
        typeLabel:
            registrationType === "visitor"
                ? "تسجيل زائر"
                : registrationType === "exhibitor"
                    ? "تسجيل عارض"
                    : "تسجيل معرض",
        exhibitionTitle,
        date: getItemDate(item),
    };
}

function getLatestRequests(contactSubmissions, exhibitionRegistrations) {
    return [...contactSubmissions, ...exhibitionRegistrations]
        .sort((a, b) => {
            const dateA = a.date?.getTime() || 0;
            const dateB = b.date?.getTime() || 0;

            return dateB - dateA;
        })
        .slice(0, 5);
}

function getTypeStyle(type) {
    switch (type) {
        case "visitor":
            return "bg-blue-50 text-blue-700 border-blue-100";

        case "exhibitor":
            return "bg-purple-50 text-purple-700 border-purple-100";

        default:
            return "bg-orange-50 text-orange-700 border-orange-100";
    }
}

export default function Dashboard() {
    const [data, setData] = useState(emptyData);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let mounted = true;

        async function loadDashboard() {
            setLoading(true);
            setError("");

            try {
                const [
                    exhibitions,
                    sessions,
                    partners,
                    postsSnapshot,
                    blogCategoriesSnapshot,
                    exhibitionCategoriesSnapshot,
                    contactResult,
                    registrationResult,
                ] = await Promise.all([
                    getExhibitions(),
                    getSessions(),
                    getPartners(),
                    getDocs(collection(db, "blog_posts")),
                    getDocs(collection(db, "blog_categories")),
                    getDocs(collection(db, "exhibition_categories")),

                    // قراءة طلبات التواصل بشكل مستقل
                    getDocs(collection(db, "contact_submissions"))
                        .then((snapshot) => ({
                            success: true,
                            snapshot,
                        }))
                        .catch((err) => ({
                            success: false,
                            error: err,
                        })),

                    // قراءة تسجيلات المعارض بشكل مستقل
                    getDocs(collection(db, "exhibition_registrations"))
                        .then((snapshot) => ({
                            success: true,
                            snapshot,
                        }))
                        .catch((err) => ({
                            success: false,
                            error: err,
                        })),
                ]);

                const posts = postsSnapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));

                const contactSubmissions = contactResult.success
                    ? contactResult.snapshot.docs.map(normalizeContactSubmission)
                    : [];

                const exhibitionRegistrations = registrationResult.success
                    ? registrationResult.snapshot.docs.map(normalizeExhibitionRegistration)
                    : [];

                const contactsAccessError =
                    !contactResult.success || !registrationResult.success;

                const now = new Date();

                const upcomingExhibitions = exhibitions.filter((item) => {
                    const startDate = getExhibitionStartDate(item);

                    if (!startDate || startDate < now) return false;

                    const status = String(item.status || "").toLowerCase();

                    return ![
                        "finished",
                        "completed",
                        "ended",
                        "منتهي",
                        "منتهية",
                    ].includes(status);
                }).length;

                const nextData = {
                    exhibitions,
                    upcomingExhibitions,
                    articles: posts.length,
                    sessions: sessions.length,
                    blogCategories: blogCategoriesSnapshot.size,
                    exhibitionCategories: exhibitionCategoriesSnapshot.size,
                    partners: countItems(partners),

                    contactSubmissions,
                    exhibitionRegistrations,

                    latestRequests: getLatestRequests(
                        contactSubmissions,
                        exhibitionRegistrations
                    ),

                    contactsAccessError,
                    activities: getActivityRecords(exhibitions, posts),
                };

                if (mounted) {
                    setData(nextData);
                }

                if (contactsAccessError) {
                    console.warn(
                        "Some contact collections could not be loaded:",
                        contactResult.error || registrationResult.error
                    );
                }
            } catch (err) {
                console.error("Dashboard loading error:", err);

                if (mounted) {
                    setError(
                        "تعذر تحميل بعض بيانات لوحة التحكم. تحقق من صلاحيات Firestore واتصال الإنترنت."
                    );
                }
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        }

        loadDashboard();

        return () => {
            mounted = false;
        };
    }, []);

    const stats = [
        {
            title: "إجمالي المعارض",
            value: data.exhibitions.length,
            icon: <HiOutlineCollection size={28} />,
            color: "bg-orange-500",
        },
        {
            title: "المعارض القادمة",
            value: data.upcomingExhibitions,
            icon: <HiOutlineCalendar size={28} />,
            color: "bg-blue-500",
        },
        {
            title: "المقالات",
            value: data.articles,
            icon: <HiOutlineDocumentText size={28} />,
            color: "bg-green-500",
        },
        {
            title: "الجلسات الحوارية",
            value: data.sessions,
            icon: <HiOutlineUsers size={28} />,
            color: "bg-purple-500",
        },
    ];

    const latestActivities = data.activities;

    return (
        <div className="space-y-6 p-4 md:p-6" dir="rtl">

            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
                {stats.map((item) => (
                    <div
                        key={item.title}
                        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6"
                    >
                        <div className="flex items-center justify-between gap-4">
                            <div className="min-w-0">
                                <p className="text-[17px] font-semibold text-slate-500 md:text-sm">
                                    {item.title}
                                </p>

                                <h2 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
                                    {loading ? "..." : item.value}
                                </h2>
                            </div>

                            <div
                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white md:h-14 md:w-14 ${item.color}`}
                            >
                                {item.icon}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3 md:gap-6">

                {/* Activity */}
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm xl:col-span-2 md:p-6">
                    <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <h2 className="text-lg font-bold md:text-xl">
                            آخر النشاطات
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {loading ? (
                            <p className="py-4 text-sm text-slate-500">
                                جاري تحميل النشاطات...
                            </p>
                        ) : latestActivities.length > 0 ? (
                            latestActivities.map((activity, index) => (
                                <div
                                    key={activity.id}
                                    className={`flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between ${
                                        index !== latestActivities.length - 1
                                            ? "border-b border-slate-200 pb-4"
                                            : ""
                                    }`}
                                >
                                    <div>
                                        <h3 className="font-semibold text-orange-500">
                                            {activity.title}
                                        </h3>

                                        <p className="text-sm text-slate-500">
                                            {activity.description}
                                        </p>
                                    </div>

                                    <span className="text-xs text-slate-400 md:text-sm">
                                        {formatTimeAgo(activity.date)}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <p className="py-4 text-sm text-slate-500">
                                لا توجد نشاطات مؤرخة لعرضها حاليًا.
                            </p>
                        )}
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
                    <h2 className="mb-6 text-lg font-bold md:text-xl">
                        نظرة سريعة
                    </h2>

                    <div className="space-y-5">

                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <HiOutlineMail size={20} className="text-orange-500" />
                                <span className="text-sm md:text-base">
                                    طلبات التواصل
                                </span>
                            </div>

                            <span className="font-bold text-slate-900">
                                {loading
                                    ? "..."
                                    : data.contactsAccessError &&
                                        data.contactSubmissions.length === 0
                                        ? "—"
                                        : data.contactSubmissions.length}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <HiOutlineChatAlt2 size={20} className="text-blue-500" />
                                <span className="text-sm md:text-base">
                                    تسجيلات المعارض
                                </span>
                            </div>

                            <span className="font-bold text-slate-900">
                                {loading
                                    ? "..."
                                    : data.contactsAccessError &&
                                        data.exhibitionRegistrations.length === 0
                                        ? "—"
                                        : data.exhibitionRegistrations.length}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <BiCategory size={20} className="text-purple-500" />
                                <span className="text-sm md:text-base">
                                    تصنيفات المعارض والمقالات
                                </span>
                            </div>

                            <span className="font-bold text-slate-900">
                                {loading
                                    ? "..."
                                    : data.blogCategories +
                                      data.exhibitionCategories}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <LuUsers size={20} className="text-green-500" />
                                <span className="text-sm md:text-base">
                                    شركاء النجاح
                                </span>
                            </div>

                            <span className="font-bold text-slate-900">
                                {loading ? "..." : data.partners}
                            </span>
                        </div>
                    </div>

                    {data.contactsAccessError && !loading && (
                        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-6 text-amber-800">
                            تعذر تحميل بعض بيانات الاتصالات. تأكد من صلاحية
                            contacts لحساب المدير.
                        </div>
                    )}
                </div>
            </div>

            {/* Latest Requests */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="flex flex-col justify-between gap-2 p-4 md:flex-row md:items-center md:p-6">
                    <div>
                        <h2 className="text-lg font-bold md:text-xl">
                            آخر الطلبات
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            أحدث طلبات التواصل وتسجيلات المعارض
                        </p>
                    </div>

                    {!loading && (
                        <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                            {data.contactSubmissions.length +
                                data.exhibitionRegistrations.length}{" "}
                            طلب
                        </span>
                    )}
                </div>

                <div className="mx-3 mb-3 overflow-x-auto rounded-2xl border border-slate-200 md:mx-4">
                    <table className="w-full min-w-[850px]">
                        <thead className="bg-slate-900 text-white">
                            <tr>
                                <th className="p-4 text-center font-semibold">
                                    الاسم
                                </th>

                                <th className="p-4 text-center font-semibold">
                                    البريد الإلكتروني
                                </th>

                                <th className="p-4 text-center font-semibold">
                                    الهاتف
                                </th>

                                <th className="p-4 text-center font-semibold">
                                    نوع الطلب
                                </th>

                                <th className="p-4 text-center font-semibold">
                                    المعرض
                                </th>

                                <th className="p-4 text-center font-semibold">
                                    تاريخ الإرسال
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="p-8 text-center text-sm text-slate-500"
                                    >
                                        جاري تحميل الطلبات...
                                    </td>
                                </tr>
                            ) : data.latestRequests.length > 0 ? (
                                data.latestRequests.map((request) => (
                                    <tr
                                        key={`${request.type}-${request.id}`}
                                        className="border-b border-slate-100 transition hover:bg-slate-50 last:border-0"
                                    >
                                        <td className="p-4 text-center text-sm font-semibold text-slate-800">
                                            {request.name}
                                        </td>

                                        <td className="p-4 text-center text-sm text-slate-600">
                                            <a
                                                href={`mailto:${request.email}`}
                                                className="hover:text-orange-500"
                                            >
                                                {request.email}
                                            </a>
                                        </td>

                                        <td className="p-4 text-center text-sm text-slate-600">
                                            <a
                                                href={`tel:${request.phone}`}
                                                className="inline-flex items-center justify-center gap-1 hover:text-orange-500"
                                            >
                                                <HiOutlinePhone size={16} />
                                                {request.phone}
                                            </a>
                                        </td>

                                        <td className="p-4 text-center">
                                            <span
                                                className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getTypeStyle(
                                                    request.type
                                                )}`}
                                            >
                                                {request.typeLabel}
                                            </span>
                                        </td>

                                        <td className="p-4 text-center text-sm text-slate-600">
                                            {request.exhibitionTitle || "—"}
                                        </td>

                                        <td className="p-4 text-center text-sm text-slate-500">
                                            {formatDate(request.date)}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="p-8 text-center text-sm text-slate-500"
                                    >
                                        {data.contactsAccessError
                                            ? "لا تتوفر صلاحية قراءة طلبات التواصل والتسجيلات."
                                            : "لا توجد طلبات تواصل أو تسجيلات حتى الآن."}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
