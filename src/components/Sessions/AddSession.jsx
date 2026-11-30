import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { HiOutlineArrowRight } from "react-icons/hi";
import AddSessionForm from "../forms/Sessions/AddSessionForm";
import putSessions from "../../Data/Put/Sessions/putSessions";

export default function AddSession() {
    const navigate = useNavigate();
    const [saving, setSaving] = useState(false);

    const handleAddSession = async (data) => {
        try {
            setSaving(true);
            await putSessions(data);
            toast.success("تمت إضافة الجلسة الحوارية بنجاح");
            navigate("/adminPanel/sessions");
        } catch (error) {
            console.error("Error adding session:", error);
            toast.error(error.message || "حدث خطأ أثناء إضافة الجلسة الحوارية");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-6 p-4 md:p-6" dir="rtl">
            {/* Header */}
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-8 text-white">
                <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
                <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

                <div className="relative z-10">
                    <button
                        type="button"
                        onClick={() => navigate("/adminPanel/sessions")}
                        className="mb-5 inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm transition hover:bg-white/20"
                    >
                        <HiOutlineArrowRight size={18} />
                        العودة إلى الجلسات
                    </button>

                    <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm">
                        إدارة الجلسات الحوارية
                    </span>

                    <h1 className="mt-4 text-3xl font-bold md:text-4xl">
                        إضافة جلسة حوارية جديدة
                    </h1>

                    <p className="mt-3 max-w-2xl text-slate-300">
                        أضف عنوان الجلسة باللغتين، ورابط الفيديو، والبوستر
                        الذي سيظهر في القسم المخصص للجلسات في الصفحة الرئيسية.
                    </p>
                </div>
            </div>

            {/* Form */}
            <AddSessionForm
                onSubmit={handleAddSession}
                saving={saving}
            />
        </div>
    );
}