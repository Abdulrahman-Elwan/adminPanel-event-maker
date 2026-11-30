import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiOutlineArrowRight, HiOutlinePlus } from "react-icons/hi";
import { toast } from "sonner";
import ServiceForm from "../forms/Services/ServiceForm";
import putServices from "../../Data/Put/Services/putServices";

export default function AddServices() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (data) => {
        try {
            setLoading(true);
            await putServices(data);
            toast.success("تم إضافة الخدمة بنجاح", { position: "top-center", duration: 3000,});
            navigate("/adminPanel/services/lists");
        } catch (error) {
            toast.error(`حدث خطأ أثناء إضافة الخدمة : ${error}`, { position: "top-center", duration: 3000,});
        } finally {
            setLoading(false);
        }
    };

    return (
        <section dir="rtl" className="p-4 md:p-6 space-y-6">
            {/* PAGE HEADER */}
            <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 p-6 shadow-sm sm:p-8">
                {/* Decorative Elements */}
                <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-white/3" />
                <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-white/3" />

                <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    {/* Header Content */}
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                                <HiOutlinePlus className="h-5 w-5" />
                            </div>

                            <div>
                                <h1 className="text-2xl font-bold text-white sm:text-3xl">
                                    إضافة خدمة جديدة
                                </h1>

                                <p className="mt-1 text-sm text-gray-300 sm:text-base">
                                    أضف خدمة جديدة إلى خدمات الموقع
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
                                إضافة خدمة
                            </span>
                        </div>
                    </div>

                    {/* Back Button */}
                    <Link
                        to="/adminPanel/services/lists"
                        className="cursor-pointer inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-200 hover:bg-gray-100 active:scale-[0.98] sm:w-auto"
                    >
                        <HiOutlineArrowRight className="h-5 w-5" />
                        العودة للخدمات
                    </Link>
                </div>
            </div>

            {/* SERVICE FORM */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
                <ServiceForm onSubmit={handleSubmit} loading={loading} />
            </div>
        </section>
    );
}