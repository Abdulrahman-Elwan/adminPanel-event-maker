
import { useState } from "react";
import {
    EmailAuthProvider,
    reauthenticateWithCredential,
    updatePassword,
} from "firebase/auth";
import { auth } from "../../firebase/firebase";
import {
    HiOutlineUserCircle,
    HiOutlineLockClosed,
    HiOutlineEye,
    HiOutlineEyeOff,
    HiOutlineRefresh,
    HiOutlineCheckCircle,
    HiOutlineExclamationCircle,
    HiOutlineMail,
} from "react-icons/hi";

export default function AccountSecurity() {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPasswords, setShowPasswords] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({
        type: "",
        text: "",
    });

    const user = auth.currentUser;

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setMessage({ type: "", text: "" });

        const currentUser = auth.currentUser;

        if (!currentUser || !currentUser.email) {
            setMessage({
                type: "error",
                text: "لم يتم العثور على الحساب الحالي. سجّل الدخول مرة أخرى.",
            });
            return;
        }

        if (!currentPassword || !newPassword || !confirmPassword) {
            setMessage({
                type: "error",
                text: "يرجى ملء جميع الحقول.",
            });
            return;
        }

        if (newPassword.length < 8) {
            setMessage({
                type: "error",
                text: "كلمة المرور الجديدة يجب ألا تقل عن 8 أحرف.",
            });
            return;
        }

        if (newPassword !== confirmPassword) {
            setMessage({
                type: "error",
                text: "كلمتا المرور الجديدتان غير متطابقتين.",
            });
            return;
        }

        if (currentPassword === newPassword) {
            setMessage({
                type: "error",
                text: "كلمة المرور الجديدة يجب أن تختلف عن الحالية.",
            });
            return;
        }

        setLoading(true);

        try {
            const credential = EmailAuthProvider.credential(
                currentUser.email,
                currentPassword
            );

            await reauthenticateWithCredential(
                currentUser,
                credential
            );

            await updatePassword(currentUser, newPassword);

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setShowPasswords(false);

            setMessage({
                type: "success",
                text: "تم تغيير كلمة المرور بنجاح.",
            });
        } catch (error) {
            let errorMessage =
                "حدث خطأ أثناء تغيير كلمة المرور. حاول مرة أخرى.";

            switch (error.code) {
                case "auth/invalid-credential":
                case "auth/wrong-password":
                case "auth/invalid-login-credentials":
                    errorMessage = "كلمة المرور الحالية غير صحيحة.";
                    break;

                case "auth/weak-password":
                    errorMessage =
                        "كلمة المرور الجديدة ضعيفة. اختر كلمة مرور أقوى.";
                    break;

                case "auth/requires-recent-login":
                    errorMessage =
                        "انتهت صلاحية التحقق الأمني. سجّل الدخول مجددًا ثم حاول مرة أخرى.";
                    break;

                case "auth/too-many-requests":
                    errorMessage =
                        "تم إجراء محاولات كثيرة. انتظر قليلًا ثم حاول مرة أخرى.";
                    break;

                case "auth/network-request-failed":
                    errorMessage =
                        "تعذر الاتصال بالخادم. تحقق من اتصال الإنترنت.";
                    break;

                default:
                    break;
            }

            setMessage({
                type: "error",
                text: errorMessage,
            });
        } finally {
            setLoading(false);
        }
    };

    const passwordFields = [
        {
            id: "currentPassword",
            label: "كلمة المرور الحالية",
            value: currentPassword,
            setter: setCurrentPassword,
            placeholder: "أدخل كلمة المرور الحالية",
            autoComplete: "current-password",
            minLength: undefined,
        },
        {
            id: "newPassword",
            label: "كلمة المرور الجديدة",
            value: newPassword,
            setter: setNewPassword,
            placeholder: "8 أحرف على الأقل",
            autoComplete: "new-password",
            minLength: 8,
        },
        {
            id: "confirmPassword",
            label: "تأكيد كلمة المرور الجديدة",
            value: confirmPassword,
            setter: setConfirmPassword,
            placeholder: "أعد كتابة كلمة المرور الجديدة",
            autoComplete: "new-password",
            minLength: 8,
        },
    ];

    return (
        <div className="space-y-6">
            {/* Account Information */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <HiOutlineUserCircle size={25} />
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-800">
                            بيانات الحساب
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                            معلومات الحساب المستخدم حاليًا في لوحة التحكم.
                        </p>
                    </div>
                </div>

                <label
                    htmlFor="accountEmail"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                >
                    البريد الإلكتروني
                </label>

                <div className="relative">
                    <input
                        id="accountEmail"
                        type="email"
                        value={user?.email || ""}
                        readOnly
                        dir="ltr"
                        className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 pl-11 text-left text-gray-600 outline-none"
                        placeholder="البريد الإلكتروني غير متاح"
                    />

                    <HiOutlineMail
                        size={20}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                </div>

                <p className="mt-2 text-xs leading-5 text-gray-500">
                    البريد الإلكتروني للعرض فقط ولا يمكن تغييره من هذه الصفحة.
                </p>
            </div>

            {/* Change Password */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
                <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                        <HiOutlineLockClosed size={24} />
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-800">
                            تغيير كلمة المرور
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                            استخدم كلمة مرور قوية لحماية حسابك.
                        </p>
                    </div>
                </div>

                <form
                    onSubmit={handleChangePassword}
                    className="space-y-5"
                >
                    {passwordFields.map((field) => (
                        <div key={field.id}>
                            <label
                                htmlFor={field.id}
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                {field.label}
                            </label>

                            <div className="relative">
                                <input
                                    id={field.id}
                                    type={
                                        showPasswords
                                            ? "text"
                                            : "password"
                                    }
                                    value={field.value}
                                    onChange={(e) => {
                                        field.setter(e.target.value);

                                        if (message.text) {
                                            setMessage({
                                                type: "",
                                                text: "",
                                            });
                                        }
                                    }}
                                    placeholder={field.placeholder}
                                    autoComplete={field.autoComplete}
                                    minLength={field.minLength}
                                    disabled={loading}
                                    required
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 pl-12 text-right outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:opacity-70"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPasswords((prev) => !prev)
                                    }
                                    disabled={loading}
                                    aria-label={
                                        showPasswords
                                            ? "إخفاء كلمات المرور"
                                            : "إظهار كلمات المرور"
                                    }
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700 disabled:opacity-50"
                                >
                                    {showPasswords ? (
                                        <HiOutlineEyeOff size={20} />
                                    ) : (
                                        <HiOutlineEye size={20} />
                                    )}
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Feedback */}
                    {message.text && (
                        <div
                            role="alert"
                            aria-live="polite"
                            className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
                                message.type === "success"
                                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                    : "border-red-200 bg-red-50 text-red-700"
                            }`}
                        >
                            {message.type === "success" ? (
                                <HiOutlineCheckCircle
                                    size={21}
                                    className="mt-0.5 shrink-0"
                                />
                            ) : (
                                <HiOutlineExclamationCircle
                                    size={21}
                                    className="mt-0.5 shrink-0"
                                />
                            )}

                            <span>{message.text}</span>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 pt-5">
                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 focus:outline-none focus:ring-4 focus:ring-slate-900/10 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <HiOutlineRefresh
                                    size={19}
                                    className="animate-spin"
                                />
                            ) : (
                                <HiOutlineLockClosed size={19} />
                            )}

                            {loading
                                ? "جارٍ تغيير كلمة المرور..."
                                : "حفظ كلمة المرور الجديدة"}
                        </button>

                        <button
                            type="button"
                            disabled={loading}
                            onClick={() => {
                                setCurrentPassword("");
                                setNewPassword("");
                                setConfirmPassword("");
                                setShowPasswords(false);
                                setMessage({
                                    type: "",
                                    text: "",
                                });
                            }}
                            className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            إلغاء
                        </button>
                    </div>
                </form>
            </div>

        </div>
    );
}
