
import {
    Navigate,
    useLocation,
    useNavigate,
} from "react-router-dom";

import {
    HiOutlineShieldCheck,
    HiOutlineLockClosed,
    HiOutlineExclamationCircle,
    HiOutlineArrowRight,
    HiOutlineRefresh,
    HiOutlineHome,
} from "react-icons/hi";

import { useAdmin } from "../context/AdminContext";

const SECTION_PERMISSIONS = {
    exhibitions: "exhibitions",
    about: "about",
    services: "services",
    blog: "blog",
    sessions: "sessions",
    setting: "setting",
    contacts: "contacts",
};

function getRequiredPermission(pathname) {
    const parts = pathname.split("/").filter(Boolean);

    if (parts[0] === "adminPanel") {
        parts.shift();
    }

    if (!parts.length) return null;

    if (parts[0] === "admins") {
        return "admins";
    }

    if (parts[0] === "setting") {
        if (
            parts[1] === "theme" ||
            parts[1] === "homepage"
        ) {
            return "settingsTheme";
        }

        return "setting";
    }

    return SECTION_PERMISSIONS[parts[0]] || null;
}

export default function ProtectedRoute({ children }) {
    const {
        user,
        permissions,
        isSuperAdmin,
        loading,
        error,
    } = useAdmin();

    const location = useLocation();
    const navigate = useNavigate();

    const goToDashboard = () => {
        navigate("/adminPanel", { replace: true });
    };

    const goToLogIn = () => {
        navigate("/adminPanel/login", { replace: true });
    };

    // انتظار انتهاء التحقق من المستخدم والصلاحيات.
    if (loading) {
        return <LoadingScreen />;
    }

    // المستخدم غير مسجل الدخول.
    if (!user) {
        return (
            <Navigate
                to="/adminPanel/login"
                replace
                state={{ from: location }}
            />
        );
    }

    // حدث خطأ أثناء التحقق أو الحساب غير موجود / غير مفعّل.
    if (error) {
        return (
            <AccessState
                type="error"
                title="تعذّر التحقق من الحساب"
                description="لم نتمكن من التحقق من صلاحيات حسابك، أو أن الحساب غير مفعّل. تأكد من حالة الحساب واتصال الإنترنت ثم حاول مرة أخرى."
                onHome={goToLogIn}
                onRetry={() => window.location.reload()}
            />
        );
    }

    // تحديد الصلاحية المطلوبة حسب مسار الصفحة.
    const requiredPermission = getRequiredPermission(
        location.pathname
    );

    const allowed =
        isSuperAdmin ||
        !requiredPermission ||
        permissions[requiredPermission] === true;

    // المستخدم لا يمتلك الصلاحية المطلوبة.
    if (!allowed) {
        return (
            <AccessState
                type="forbidden"
                title="عذرًا، ليس لديك صلاحية الوصول"
                description="هذا القسم غير متاح لحسابك الحالي. تواصل مع المدير الرئيسي إذا كنت تحتاج إلى صلاحية إدارة هذا القسم."
                onHome={goToDashboard}
            />
        );
    }

    // المستخدم مسجل الدخول ويمتلك الصلاحية.
    return (
        <div className="protected-route-enter min-h-full">
            {children}
        </div>
    );
}

function LoadingScreen() {
    return (
        <div
            dir="rtl"
            className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-slate-50 px-4 py-12"
        >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="protected-loading-pulse absolute -right-20 -top-20 size-72 rounded-full bg-slate-200/60 blur-3xl" />

                <div className="protected-loading-pulse absolute -bottom-24 -left-16 size-80 rounded-full bg-blue-100/70 blur-3xl [animation-delay:0.8s]" />
            </div>

            <div className="protected-loading-card relative w-full max-w-md rounded-[2rem] border border-white bg-white/90 p-8 text-center shadow-[0_20px_80px_-25px_rgba(15,23,42,0.16)] backdrop-blur-xl sm:p-10">
                <div className="mx-auto flex size-20 items-center justify-center rounded-[1.75rem] bg-slate-900 text-white shadow-xl shadow-slate-900/15">
                    <HiOutlineShieldCheck size={39} />
                </div>

                <h2 className="mt-7 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    جاري تأمين جلسة الدخول
                </h2>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-slate-500">
                    نتحقق من هوية حسابك وصلاحيات الوصول قبل فتح لوحة التحكم.
                </p>

                <div className="mx-auto mt-8 flex size-11 items-center justify-center rounded-full border-2 border-slate-200">
                    <div className="protected-loading-spinner size-7 rounded-full border-[3px] border-slate-200 border-t-slate-800" />
                </div>

                <div className="mt-7 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div className="protected-loading-progress h-full w-1/2 rounded-full bg-linear-to-r from-slate-400 via-slate-800 to-slate-400" />
                </div>

                <p className="mt-4 text-xs font-medium tracking-wide text-slate-400">
                    AUTHENTICATION · ACCESS CONTROL
                </p>
            </div>
        </div>
    );
}

function AccessState({
    type,
    title,
    description,
    onHome,
    onRetry,
}) {
    const forbidden = type === "forbidden";

    return (
        <div
            dir="rtl"
            className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-slate-50 px-4 py-12"
        >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                    className={`absolute -right-24 -top-24 size-80 rounded-full blur-3xl ${
                        forbidden
                            ? "bg-orange-100/70"
                            : "bg-red-100/70"
                    }`}
                />

                <div className="absolute -bottom-28 -left-20 size-96 rounded-full bg-slate-200/50 blur-3xl" />
            </div>

            <div className="access-card-enter relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-white bg-white/95 shadow-[0_25px_90px_-30px_rgba(15,23,42,0.2)] backdrop-blur-xl">
                <div
                    className={`h-1.5 w-full ${
                        forbidden
                            ? "bg-linear-to-l from-orange-300 via-orange-500 to-orange-700"
                            : "bg-linear-to-l from-red-300 via-red-500 to-red-700"
                    }`}
                />

                <div className="px-6 py-10 text-center sm:px-12 sm:py-14">
                    <div
                        className={`access-icon-enter mx-auto flex size-24 items-center justify-center rounded-[2rem] ${
                            forbidden
                                ? "bg-orange-50 text-orange-600 ring-1 ring-orange-100"
                                : "bg-red-50 text-red-600 ring-1 ring-red-100"
                        }`}
                    >
                        {forbidden ? (
                            <HiOutlineLockClosed size={45} />
                        ) : (
                            <HiOutlineExclamationCircle size={45} />
                        )}
                    </div>

                    <span
                        className={`mt-7 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${
                            forbidden
                                ? "bg-orange-50 text-orange-700"
                                : "bg-red-50 text-red-700"
                        }`}
                    >
                        <span
                            className={`size-2 rounded-full ${
                                forbidden
                                    ? "bg-orange-500"
                                    : "bg-red-500"
                            }`}
                        />

                        {forbidden
                            ? "ACCESS RESTRICTED"
                            : "ACCOUNT VERIFICATION"}
                    </span>

                    <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        {title}
                    </h2>

                    <p className="mx-auto mt-4 max-w-md text-sm leading-8 text-slate-500 sm:text-base">
                        {description}
                    </p>

                    <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                        <button
                            type="button"
                            onClick={onHome}
                            className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/10 transition duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-slate-200"
                        >
                            {onRetry ? (
                                <>
                                    العودة لصفحة تسجيل الدخول

                                    <HiOutlineArrowRight
                                        size={17}
                                        className="transition-transform duration-300 group-hover:-translate-x-1"
                                    />
                                </>
                            ) : (
                                <>
                                    <HiOutlineHome size={20} />

                                    العودة للوحة التحكم

                                    <HiOutlineArrowRight
                                        size={17}
                                        className="transition-transform duration-300 group-hover:-translate-x-1"
                                    />
                                </>
                            )}
                        </button>

                        {onRetry && (
                            <button
                                type="button"
                                onClick={onRetry}
                                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
                            >
                                <HiOutlineRefresh size={19} />
                                إعادة المحاولة
                            </button>
                        )}
                    </div>

                    <div className="mt-9 border-t border-slate-100 pt-5">
                        <p className="text-xs leading-6 text-slate-400">
                            إذا كنت تعتقد أن هذا حدث بالخطأ، تواصل مع المدير الرئيسي.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
