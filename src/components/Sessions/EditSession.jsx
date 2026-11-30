import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { HiOutlineArrowRight, HiOutlineVideoCamera } from "react-icons/hi";
import { toast } from "sonner";
import getSessions from "../../Data/Get/Sessions/getSessions";
import putSessions from "../../Data/Put/Sessions/putSessions";
import AddSessionForm from "../forms/Sessions/AddSessionForm";

export default function EditSession() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(false);

    const fetchSession = useCallback(async (isMounted) => {
        try {
            const sessions = await getSessions();

            if (!isMounted()) return;

            const currentSession = sessions.find(
                (item) => item.id === id
            );

            if (!currentSession) {
                setSession(null);
                setError(true);
                return;
            }

            setSession(currentSession);
            setError(false);
        } catch (err) {
            if (!isMounted()) return;

            console.error("Error fetching session:", err);
            setError(true);

            toast.error("حدث خطأ أثناء تحميل بيانات الجلسة");
        } finally {
            if (isMounted()) {
                setLoading(false);
            }
        }
    }, [id]);

    useEffect(() => {
        let active = true;

        setSession(null);
        setError(false);

        fetchSession(() => active);

        return () => {
            active = false;
        };
    }, [fetchSession]);


    const handleUpdateSession = async (data) => {
        if (!session) return;

        try {
            setSaving(true);

            await putSessions(
                {
                    ...data,
                    order: session.order ?? 0,
                },
                session.id
            );

            toast.success("تم تحديث الجلسة الحوارية بنجاح");
            navigate("/adminPanel/sessions");
        } catch (err) {
            console.error("Error updating session:", err);
            toast.error(
                err.message || "حدث خطأ أثناء تحديث الجلسة الحوارية"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div
                dir="rtl"
                className="flex min-h-96 items-center justify-center"
            >
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                    <p className="mt-4 text-sm text-gray-500">
                        جارٍ تحميل بيانات الجلسة...
                    </p>
                </div>
            </div>
        );
    }

    if (error || !session) {
        return (
            <div
                dir="rtl"
                className="mx-auto max-w-3xl p-6"
            >
                <div className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
                    <HiOutlineVideoCamera
                        size={42}
                        className="mx-auto mb-4 text-red-400"
                    />
                    <h1 className="text-xl font-bold text-gray-800">
                        تعذر العثور على الجلسة الحوارية
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        قد تكون الجلسة غير موجودة أو تم حذفها بالفعل.
                    </p>
                    <button
                        type="button"
                        onClick={() => navigate("/adminPanel/sessions")}
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-800 px-5 py-3 font-semibold text-white transition hover:bg-slate-700"
                    >
                        <HiOutlineArrowRight size={18} />
                        العودة إلى الجلسات
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div dir="rtl" className="space-y-6 p-4 md:p-6">
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-6 text-white md:p-8">
                <div className="relative z-10">
                    <button
                        type="button"
                        onClick={() => navigate("/adminPanel/sessions")}
                        className="mb-5 inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm transition hover:bg-white/20"
                    >
                        <HiOutlineArrowRight size={18} />
                        العودة إلى الجلسات
                    </button>

                    <h1 className="text-2xl font-bold md:text-3xl">
                        تعديل الجلسة الحوارية
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
                        يمكنك تعديل عنوان الجلسة باللغتين ورابط YouTube
                        والبوستر، ثم حفظ التغييرات.
                    </p>
                </div>
            </div>

            <AddSessionForm
                key={session.id}
                initialData={session}
                onSubmit={handleUpdateSession}
                saving={saving}
            />
        </div>
    );
}