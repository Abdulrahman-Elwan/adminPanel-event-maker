import { useCallback, useEffect, useState } from "react";
import {
    HiOutlineVideoCamera,
    HiOutlinePhotograph,
    HiOutlinePlus,
    HiOutlineRefresh,
} from "react-icons/hi";
import { Link } from "react-router-dom";
import { doc, runTransaction, serverTimestamp } from "firebase/firestore";
import { toast } from "sonner";
import { db } from "../firebase/firebase";
import getSessions from "../Data/Get/Sessions/getSessions";
import SessionsTable from "../components/tables/SessionsTable";

export default function Sessions() {
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const fetchSessions = useCallback(async () => {
        try {
            setLoading(true);
            setError(false);

            const data = await getSessions();
            setSessions(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Error fetching sessions:", err);
            setError(true);
            toast.error("حدث خطأ أثناء تحميل الجلسات الحوارية");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchSessions();
    }, [fetchSessions]);

    const handleDeleteSession = async (session) => {
        const confirmed = window.confirm(
            `هل أنت متأكد من حذف الجلسة "${session.title?.ar || "بدون عنوان"}"؟`
        );

        if (!confirmed) return;

        try {
            setDeletingId(session.id);

            const sessionsRef = doc(db, "site_content", "sessions");

            await runTransaction(db, async (transaction) => {
                const snapshot = await transaction.get(sessionsRef);

                if (!snapshot.exists()) {
                    throw new Error("مستند الجلسات غير موجود.");
                }

                const currentSessions = snapshot.data().sessions;

                if (!Array.isArray(currentSessions)) {
                    throw new Error("بيانات الجلسات غير صحيحة.");
                }

                const exists = currentSessions.some(
                    (item) => item.id === session.id
                );

                if (!exists) {
                    throw new Error("الجلسة غير موجودة أو تم حذفها بالفعل.");
                }

                transaction.update(sessionsRef, {
                    sessions: currentSessions.filter(
                        (item) => item.id !== session.id
                    ),
                    updated_at: serverTimestamp(),
                });
            });

            setSessions((current) =>
                current.filter((item) => item.id !== session.id)
            );

            toast.success("تم حذف الجلسة الحوارية بنجاح");
        } catch (err) {
            console.error("Error deleting session:", err);
            toast.error(err.message || "تعذر حذف الجلسة الحوارية");
        } finally {
            setDeletingId(null);
        }
    };

    const postersCount = sessions.filter(
        (session) => Boolean(session.poster?.url)
    ).length;

    return (
        <div className="space-y-6 p-4 md:p-6" dir="rtl">
            {/* Header */}
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-8 text-white">
                <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
                <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

                <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm">
                            إدارة الجلسات الحوارية
                        </span>

                        <h1 className="mt-4 text-3xl font-bold md:text-4xl">
                            مركز إدارة الجلسات الحوارية
                        </h1>

                        <p className="mt-3 max-w-2xl text-slate-300">
                            إضافة وتعديل الجلسات الحوارية وإدارة عناوين الفيديوهات
                            والبوسترات وروابط YouTube الخاصة بمحتوى الصفحة الرئيسية.
                        </p>
                    </div>

                    <Link
                        to="/adminPanel/sessions/add"
                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 font-bold text-slate-900 transition-all duration-300 hover:scale-105"
                    >
                        <HiOutlinePlus size={22} />
                        إضافة جلسة حوارية
                    </Link>
                </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                            <HiOutlineVideoCamera size={26} />
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                إجمالي الجلسات
                            </p>
                            <h2 className="mt-1 text-2xl font-bold text-gray-800">
                                {loading ? "..." : sessions.length}
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                            <HiOutlinePhotograph size={26} />
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                الجلسات المرفقة ببوستر
                            </p>
                            <h2 className="mt-1 text-2xl font-bold text-gray-800">
                                {loading ? "..." : postersCount}
                            </h2>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sessions Table */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-gray-800">
                            قائمة الجلسات الحوارية
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            إدارة عناوين الجلسات والبوسترات وروابط الفيديوهات.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={fetchSessions}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50 sm:self-auto"
                    >
                        <HiOutlineRefresh
                            size={18}
                            className={loading ? "animate-spin" : ""}
                        />
                        تحديث البيانات
                    </button>
                </div>

                {loading ? (
                    <div className="flex min-h-56 items-center justify-center">
                        <div className="text-center">
                            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                            <p className="mt-4 text-sm text-gray-500">
                                جارٍ تحميل الجلسات الحوارية...
                            </p>
                        </div>
                    </div>
                ) : error ? (
                    <div className="flex min-h-48 flex-col items-center justify-center text-center">
                        <p className="text-sm text-red-600">
                            تعذر تحميل الجلسات الحوارية.
                        </p>
                        <button
                            type="button"
                            onClick={fetchSessions}
                            className="mt-4 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                        >
                            إعادة المحاولة
                        </button>
                    </div>
                ) : (
                    <SessionsTable
                        sessions={sessions}
                        onDelete={handleDeleteSession}
                        deletingId={deletingId}
                    />
                )}
            </div>
        </div>
    );
}