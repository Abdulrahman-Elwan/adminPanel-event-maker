
import { useCallback, useEffect, useState } from "react";
import { getApp, initializeApp } from "firebase/app";
import {
    createUserWithEmailAndPassword,
    getAuth,
} from "firebase/auth";
import {
    collection,
    doc,
    getDocs,
    serverTimestamp,
    setDoc,
} from "firebase/firestore";
import {
    HiOutlineShieldCheck,
    HiOutlineUsers,
    HiOutlineUserAdd,
    HiOutlinePencilAlt,
    HiOutlineRefresh,
    HiOutlineCheckCircle,
    HiOutlineXCircle,
    HiOutlineMail,
    HiOutlineLockClosed,
    HiOutlineClipboardCheck,
    HiOutlineUserGroup,
} from "react-icons/hi";
import { db } from "../../firebase/firebase";
import { useAdmin } from "../../context/AdminContext";

// إنشاء Firebase App ثانوي حتى لا يتغير تسجيل دخول المدير الرئيسي.
const secondaryAppName = "AdminCreationApp";

const secondaryApp =
    (() => {
        try {
            return getApp(secondaryAppName);
        } catch {
            return initializeApp(getApp().options, secondaryAppName);
        }
    })();

const secondaryAuth = getAuth(secondaryApp);

const SUPER_ADMIN_UIDS = new Set([
    "LEZL50X9HGPB9MtmD1b9vrptQkD3",
    "wzi6t0VRsCYh5fB1o10nhmfXd9C2",
]);

const SECTIONS = [
    {
        key: "exhibitions",
        label: "المعارض",
        description: "المعارض والتصنيفات والقطاعات وSEO",
    },
    {
        key: "about",
        label: "من نحن",
        description: "المحتوى والإحصائيات والفريق والشركاء وSEO",
    },
    {
        key: "services",
        label: "الخدمات",
        description: "الخدمات والمحتوى وSEO",
    },
    {
        key: "blog",
        label: "المدونة",
        description: "المقالات والتصنيفات وSEO",
    },
    {
        key: "sessions",
        label: "الجلسات الحوارية",
        description: "إضافة وتعديل وإدارة الجلسات",
    },
    {
        key: "setting",
        label: "صفحة الإعدادات",
        description: "السماح بالدخول إلى صفحة الإعدادات",
    },
    {
        key: "settingsAccount",
        label: "الحساب والأمان",
        description: "تغيير كلمة مرور الحساب الحالي",
    },
    {
        key: "settingsContact",
        label: "بيانات التواصل",
        description: "إدارة أرقام الهواتف والبريد الإلكتروني",
    },
    {
        key: "settingsSocial",
        label: "السوشيال ميديا",
        description: "إدارة روابط حسابات التواصل الاجتماعي",
    },
    {
        key: "settingsProfile",
        label: "ملف الشركة",
        description: "رفع ملف الشركة واستبداله وحذفه",
    },
    {
        key: "settingsTheme",
        label: "المظهر والصفحة الرئيسية",
        description: "إدارة ألوان الموقع ووضع الصفحة الرئيسية",
    },
    {
        key: "contacts",
        label: "الاتصالات",
        description: "إدارة جهات الاتصال",
    },
];

const EMPTY_PERMISSIONS = Object.fromEntries(
    SECTIONS.map(section => [section.key, false])
);

const EMPTY_FORM = {
    email: "",
    password: "",
    active: true,
    permissions: { ...EMPTY_PERMISSIONS },
};

function getFirebaseErrorMessage(error) {
    switch (error?.code) {
        case "auth/email-already-in-use":
            return "هذا البريد الإلكتروني مستخدم بالفعل في Firebase Authentication.";

        case "auth/invalid-email":
            return "البريد الإلكتروني غير صحيح.";

        case "auth/weak-password":
            return "كلمة المرور ضعيفة. استخدم كلمة مرور لا تقل عن 6 أحرف.";

        case "auth/network-request-failed":
            return "تعذر الاتصال بالإنترنت. تحقق من الاتصال وحاول مرة أخرى.";

        case "auth/operation-not-allowed":
            return "تسجيل الدخول بالبريد الإلكتروني وكلمة المرور غير مفعّل في Firebase Authentication.";

        case "permission-denied":
        case "firestore/permission-denied":
            return "تم إنشاء حساب الدخول، لكن تعذر حفظ صلاحياته. راجع قواعد Firestore قبل إعادة المحاولة.";

        default:
            return error?.message || "حدث خطأ غير متوقع. حاول مرة أخرى.";
    }
}

export default function ManageAdmins() {
    const { isSuperAdmin, loading: adminLoading } = useAdmin();
    const [admins, setAdmins] = useState([]);
    const [form, setForm] = useState({
        ...EMPTY_FORM,
        permissions: { ...EMPTY_PERMISSIONS },
    });
    const [editingUid, setEditingUid] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const loadAdmins = useCallback(async () => {
        setError("");

        try {
            const snapshot = await getDocs(collection(db, "admins"));

            setAdmins(
                snapshot.docs
                    .map(item => ({
                        uid: item.id,
                        ...item.data(),
                    }))
                    .filter(admin => !SUPER_ADMIN_UIDS.has(admin.uid))
            );
        } catch (err) {
            console.error("Failed to load admins:", err);

            setError(
                "تعذر تحميل المديرين. تحقق من اتصال Firebase وقواعد Firestore."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (adminLoading) return;

        if (isSuperAdmin) {
            loadAdmins();
        } else {
            setLoading(false);
        }
    }, [isSuperAdmin, adminLoading, loadAdmins]);

    const SETTINGS_PERMISSIONS = [
        "settingsAccount",
        "settingsContact",
        "settingsSocial",
        "settingsProfile",
        "settingsTheme",
    ];

    const updatePermission = (key, checked) => {
        setForm(previous => {
            const permissions = {
                ...previous.permissions,
                [key]: checked,
                admins: false,
            };

            // أي صلاحية فرعية تتطلب السماح بدخول صفحة الإعدادات.
            if (SETTINGS_PERMISSIONS.includes(key) && checked) {
                permissions.setting = true;
            }

            // إلغاء صلاحية صفحة الإعدادات يلغي صلاحيات أقسامها.
            if (key === "setting" && !checked) {
                SETTINGS_PERMISSIONS.forEach(permission => {
                    permissions[permission] = false;
                });
            }

            return {
                ...previous,
                permissions,
            };
        });
    };

    const resetForm = () => {
        setForm({
            ...EMPTY_FORM,
            permissions: { ...EMPTY_PERMISSIONS },
        });

        setEditingUid(null);
        setMessage("");
        setError("");
    };

    const editAdmin = admin => {
        setForm({
            email: admin.email || "",
            password: "",
            active: admin.active === true,
            permissions: {
                ...EMPTY_PERMISSIONS,
                ...(admin.permissions || {}),
                admins: false,
            },
        });

        setEditingUid(admin.uid);
        setMessage("");
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const saveAdmin = async event => {
        event.preventDefault();
        setMessage("");
        setError("");

        const email = form.email.trim().toLowerCase();
        const password = form.password;

        if (!email) {
            setError("أدخل البريد الإلكتروني للمدير.");
            return;
        }

        if (!editingUid && password.length < 6) {
            setError("كلمة المرور مطلوبة، ويجب ألا تقل عن 6 أحرف.");
            return;
        }

        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {
            setError("أدخل بريدًا إلكترونيًا صحيحًا.");
            return;
        }

        setSaving(true);

        try {
            let uid = editingUid;

            if (!editingUid) {
                // إنشاء الحساب باستخدام تطبيق Firebase الثانوي.
                // هذا لا يسجل خروج المدير الرئيسي.
                const credential = await createUserWithEmailAndPassword(
                    secondaryAuth,
                    email,
                    password
                );

                uid = credential.user.uid;

                try {
                    await setDoc(doc(db, "admins", uid), {
                        email,
                        active: form.active,
                        permissions: {
                            ...EMPTY_PERMISSIONS,
                            ...form.permissions,
                            admins: false,
                        },
                        createdAt: serverTimestamp(),
                        updatedAt: serverTimestamp(),
                    });
                } catch (saveError) {
                    console.error(
                        "Account created but permissions were not saved:",
                        saveError
                    );

                    setError(
                        `تم إنشاء حساب تسجيل الدخول للبريد ${email}، لكن تعذر حفظ صلاحياته. لا تحاول إنشاء الحساب مرة أخرى بنفس البريد. راجع قواعد Firestore، ثم أكمل ربط الحساب ذي UID: ${uid}.`
                    );

                    return;
                }

                setMessage("تم إنشاء حساب المدير وحفظ صلاحياته بنجاح.");
            } else {
                // التعديل يغيّر بيانات الصلاحيات فقط، ولا ينشئ حسابًا جديدًا.
                await setDoc(
                    doc(db, "admins", uid),
                    {
                        email,
                        active: form.active,
                        permissions: {
                            ...EMPTY_PERMISSIONS,
                            ...form.permissions,
                            admins: false,
                        },
                        updatedAt: serverTimestamp(),
                    },
                    { merge: true }
                );

                setMessage("تم تحديث بيانات المدير وصلاحياته بنجاح.");
            }

            setForm({
                ...EMPTY_FORM,
                permissions: { ...EMPTY_PERMISSIONS },
            });

            setEditingUid(null);
            await loadAdmins();
        } catch (err) {
            console.error("Failed to save admin:", err);
            setError(getFirebaseErrorMessage(err));
        } finally {
            setSaving(false);
        }
    };

    const toggleActive = async admin => {
        if (!admin?.uid || SUPER_ADMIN_UIDS.has(admin.uid)) {
            return;
        }

        const nextActive = admin.active !== true;

        const confirmed = window.confirm(
            nextActive
                ? `هل تريد إعادة تفعيل حساب ${admin.email || "المدير"}؟`
                : `هل تريد تعطيل حساب ${admin.email || "المدير"}؟`
        );

        if (!confirmed) return;

        setError("");
        setMessage("");

        try {
            await setDoc(
                doc(db, "admins", admin.uid),
                {
                    active: nextActive,
                    updatedAt: serverTimestamp(),
                },
                { merge: true }
            );

            setMessage(
                nextActive
                    ? "تم تفعيل المدير بنجاح."
                    : "تم تعطيل المدير بنجاح."
            );

            await loadAdmins();
        } catch (err) {
            console.error("Failed to change admin status:", err);
            setError(getFirebaseErrorMessage(err));
        }
    };

    const activeAdmins = admins.filter(
        admin => admin.active === true
    ).length;

    const inactiveAdmins = admins.length - activeAdmins;

    const assignedPermissions = SECTIONS.filter(
        section => form.permissions[section.key]
    ).length;

    if (adminLoading) {
        return (
            <div className="p-4 md:p-6" dir="rtl">
                <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center">
                    <div className="mx-auto size-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-700" />
                    <p className="mt-4 text-sm text-slate-500">
                        جاري التحقق من صلاحيات الحساب...
                    </p>
                </div>
            </div>
        );
    }

    if (!isSuperAdmin) {
        return (
            <div className="p-4 md:p-6" dir="rtl">
                <div className="rounded-3xl border border-red-200 bg-white p-10 text-center">
                    <HiOutlineLockClosed
                        className="mx-auto text-red-500"
                        size={48}
                    />
                    <h2 className="mt-4 text-xl font-bold text-slate-900">
                        غير مسموح بالوصول
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                        إدارة المديرين متاحة للمدير الرئيسي فقط.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 p-4 md:p-6" dir="rtl">
            {/* Header */}
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-6 text-white md:p-8">
                <div className="absolute -left-10 -top-10 size-64 rounded-full bg-white/5 blur-3xl" />
                <div className="absolute -bottom-20 -right-10 size-72 rounded-full bg-white/5 blur-3xl" />

                <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                            <HiOutlineShieldCheck size={19} />
                            الإدارة والصلاحيات
                        </span>

                        <h1 className="mt-4 text-3xl font-bold md:text-4xl">
                            إدارة المديرين
                        </h1>

                        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
                            أنشئ حسابات المديرين باستخدام البريد الإلكتروني
                            وكلمة المرور، وحدد صلاحيات كل مدير من مكان واحد.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={loadAdmins}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 font-bold text-slate-900 transition hover:scale-105 disabled:opacity-60"
                    >
                        <HiOutlineRefresh
                            size={21}
                            className={loading ? "animate-spin" : ""}
                        />
                        تحديث البيانات
                    </button>
                </div>
            </div>

            {/* Alerts */}
            {message && (
                <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-700">
                    <HiOutlineCheckCircle
                        size={23}
                        className="mt-0.5 shrink-0"
                    />
                    <p className="text-sm font-medium leading-6">
                        {message}
                    </p>
                </div>
            )}

            {error && (
                <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
                    <HiOutlineXCircle
                        size={23}
                        className="mt-0.5 shrink-0"
                    />
                    <p className="break-words text-sm font-medium leading-6">
                        {error}
                    </p>
                </div>
            )}

            {/* Statistics */}
            <section>
                <div className="mb-5">
                    <h2 className="text-2xl font-bold text-slate-900">
                        ملخص المديرين
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        نظرة سريعة على حسابات الإدارة وحالتها.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    <SummaryCard
                        title="إجمالي المديرين"
                        count={admins.length}
                        icon={HiOutlineUserGroup}
                        gradient="from-slate-500 to-slate-900"
                    />
                    <SummaryCard
                        title="الحسابات المفعّلة"
                        count={activeAdmins}
                        icon={HiOutlineCheckCircle}
                        gradient="from-emerald-500 to-emerald-900"
                    />
                    <SummaryCard
                        title="الحسابات المعطّلة"
                        count={inactiveAdmins}
                        icon={HiOutlineLockClosed}
                        gradient="from-orange-500 to-orange-950"
                    />
                </div>
            </section>

            {/* Admin form */}
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 p-6 md:p-8">
                    <div className="flex items-center gap-3">
                        <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
                            {editingUid ? (
                                <HiOutlinePencilAlt size={25} />
                            ) : (
                                <HiOutlineUserAdd size={25} />
                            )}
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-slate-900">
                                {editingUid
                                    ? "تعديل بيانات المدير"
                                    : "إضافة مدير جديد"}
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                {editingUid
                                    ? "عدّل البريد والصلاحيات وحالة الحساب."
                                    : "أدخل البريد وكلمة المرور، ثم حدد الصلاحيات المطلوبة."}
                            </p>
                        </div>
                    </div>
                </div>

                <form
                    onSubmit={saveAdmin}
                    className="space-y-7 p-6 md:p-8"
                >
                    {/* Account information */}
                    <div>
                        <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-800">
                            <HiOutlineMail size={21} />
                            بيانات الحساب
                        </h3>

                        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    البريد الإلكتروني
                                </label>

                                <div className="relative">
                                    <HiOutlineMail
                                        size={20}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="email"
                                        autoComplete="email"
                                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-11 pl-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:bg-white focus:ring-4 focus:ring-slate-100"
                                        value={form.email}
                                        onChange={event =>
                                            setForm(previous => ({
                                                ...previous,
                                                email: event.target.value,
                                            }))
                                        }
                                        required
                                        dir="ltr"
                                        placeholder="admin@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    {editingUid
                                        ? "كلمة المرور"
                                        : "كلمة المرور"}
                                </label>

                                <div className="relative">
                                    <HiOutlineLockClosed
                                        size={20}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="password"
                                        autoComplete="new-password"
                                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-11 pl-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:bg-white focus:ring-4 focus:ring-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                                        value={form.password}
                                        onChange={event =>
                                            setForm(previous => ({
                                                ...previous,
                                                password: event.target.value,
                                            }))
                                        }
                                        required={!editingUid}
                                        minLength={6}
                                        disabled={Boolean(editingUid)}
                                        dir="ltr"
                                        placeholder={
                                            editingUid
                                                ? "لا يمكن تغييرها من هنا"
                                                : "6 أحرف على الأقل"
                                        }
                                    />
                                </div>

                                <p className="mt-2 text-xs leading-5 text-slate-400">
                                    {editingUid
                                        ? "تعديل كلمة المرور يحتاج إجراءً منفصلًا."
                                        : "كلمة المرور لا تُحفظ في Firestore."}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-slate-100" />

                    {/* Permissions */}
                    <div>
                        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h3 className="flex items-center gap-2 font-bold text-slate-800">
                                    <HiOutlineClipboardCheck size={22} />
                                    صلاحيات الأقسام
                                </h3>
                                <p className="mt-1 text-sm text-slate-500">
                                    حدد الأقسام التي يستطيع المدير إدارتها.
                                </p>
                            </div>

                            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                                <HiOutlineShieldCheck size={17} />
                                {assignedPermissions} من {SECTIONS.length} أقسام
                            </span>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {SECTIONS.map(section => {
                                const checked = Boolean(
                                    form.permissions[section.key]
                                );

                                return (
                                    <label
                                        key={section.key}
                                        className={`group flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${checked
                                            ? "border-slate-800 bg-slate-50 ring-1 ring-slate-800"
                                            : "border-slate-200 bg-white hover:border-slate-400"
                                            }`}
                                    >
                                        <input
                                            type="checkbox"
                                            className="mt-1 size-4 shrink-0 accent-slate-900"
                                            checked={checked}
                                            onChange={event =>
                                                updatePermission(
                                                    section.key,
                                                    event.target.checked
                                                )
                                            }
                                        />

                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="font-bold text-slate-800">
                                                    {section.label}
                                                </span>

                                                {checked && (
                                                    <HiOutlineCheckCircle
                                                        size={19}
                                                        className="shrink-0 text-emerald-600"
                                                    />
                                                )}
                                            </div>

                                            <p className="mt-1 text-xs leading-6 text-slate-500">
                                                {section.description}
                                            </p>
                                        </div>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    <div className="border-t border-slate-100" />

                    {/* Account status */}
                    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-slate-200 p-4 transition hover:bg-slate-50">
                        <div className="flex items-center gap-3">
                            <div
                                className={`flex size-11 items-center justify-center rounded-xl ${form.active
                                    ? "bg-emerald-50 text-emerald-600"
                                    : "bg-slate-100 text-slate-500"
                                    }`}
                            >
                                {form.active ? (
                                    <HiOutlineCheckCircle size={24} />
                                ) : (
                                    <HiOutlineLockClosed size={24} />
                                )}
                            </div>

                            <div>
                                <span className="block font-bold text-slate-800">
                                    حالة حساب المدير
                                </span>
                                <span className="mt-1 block text-xs text-slate-500">
                                    {form.active
                                        ? "الحساب مفعّل ويمكنه الوصول للأقسام المسموح بها."
                                        : "الحساب معطّل ويجب منعه من الوصول للوحة التحكم."}
                                </span>
                            </div>
                        </div>

                        <input
                            type="checkbox"
                            className="size-5 shrink-0 accent-slate-900"
                            checked={form.active}
                            onChange={event =>
                                setForm(previous => ({
                                    ...previous,
                                    active: event.target.checked,
                                }))
                            }
                        />
                    </label>

                    {/* Form actions */}
                    <div className="flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row">
                        <button
                            type="submit"
                            disabled={saving}
                            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-linear-to-br from-slate-700 to-slate-950 px-6 py-3.5 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {saving ? (
                                <>
                                    <span className="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                    جاري الحفظ...
                                </>
                            ) : editingUid ? (
                                <>
                                    <HiOutlineCheckCircle size={21} />
                                    حفظ التعديلات
                                </>
                            ) : (
                                <>
                                    <HiOutlineUserAdd size={21} />
                                    إنشاء حساب المدير
                                </>
                            )}
                        </button>

                        {editingUid && (
                            <button
                                type="button"
                                onClick={resetForm}
                                disabled={saving}
                                className="rounded-2xl border border-slate-200 px-6 py-3.5 font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
                            >
                                إلغاء التعديل
                            </button>
                        )}
                    </div>
                </form>
            </section>

            {/* Admin list */}
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="flex flex-col gap-4 border-b border-slate-100 p-6 md:flex-row md:items-center md:justify-between md:p-8">
                    <div>
                        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                            <HiOutlineUsers size={25} />
                            المديرون المسجلون
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            عرض الحسابات الحالية وصلاحيات كل مدير.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={loadAdmins}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                    >
                        <HiOutlineRefresh
                            size={19}
                            className={loading ? "animate-spin" : ""}
                        />
                        تحديث القائمة
                    </button>
                </div>

                <div className="p-4 md:p-6">
                    {loading ? (
                        <div className="py-12 text-center">
                            <div className="mx-auto size-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-700" />
                            <p className="mt-4 text-sm text-slate-500">
                                جاري تحميل المديرين...
                            </p>
                        </div>
                    ) : admins.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-300 px-4 py-12 text-center">
                            <HiOutlineUsers
                                size={42}
                                className="mx-auto text-slate-300"
                            />
                            <h3 className="mt-3 font-bold text-slate-800">
                                لا يوجد مديرون فرعيون
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                                أضف أول مدير من النموذج الموجود بالأعلى.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                            {admins.map(admin => {
                                const assigned = SECTIONS.filter(
                                    section =>
                                        admin.permissions?.[section.key] === true
                                );

                                const isActive = admin.active === true;

                                return (
                                    <article
                                        key={admin.uid}
                                        className="overflow-hidden rounded-2xl border border-slate-200 transition duration-300 hover:border-slate-300 hover:shadow-lg"
                                    >
                                        <div className="flex items-start justify-between gap-3 border-b border-slate-100 bg-slate-50/70 p-5">
                                            <div className="flex min-w-0 items-center gap-3">
                                                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-slate-500 to-slate-900 text-white">
                                                    <HiOutlineUsers size={25} />
                                                </div>

                                                <div className="min-w-0">
                                                    <h3 className="truncate font-bold text-slate-900">
                                                        {admin.name ||
                                                            admin.email ||
                                                            "مدير"}
                                                    </h3>
                                                    <p
                                                        className="mt-1 break-all text-xs text-slate-500"
                                                        dir="ltr"
                                                    >
                                                        {admin.email ||
                                                            "بدون بريد إلكتروني"}
                                                    </p>
                                                </div>
                                            </div>

                                            <span
                                                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${isActive
                                                    ? "bg-emerald-50 text-emerald-700"
                                                    : "bg-slate-200 text-slate-600"
                                                    }`}
                                            >
                                                {isActive ? "مفعّل" : "معطّل"}
                                            </span>
                                        </div>

                                        <div className="space-y-4 p-5">
                                            <div>
                                                <div className="mb-3 flex items-center justify-between gap-2">
                                                    <p className="text-sm font-bold text-slate-800">
                                                        الصلاحيات الممنوحة
                                                    </p>
                                                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                                                        {assigned.length} قسم
                                                    </span>
                                                </div>

                                                {assigned.length ? (
                                                    <div className="flex flex-wrap gap-2">
                                                        {assigned.map(section => (
                                                            <span
                                                                key={section.key}
                                                                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700"
                                                            >
                                                                {section.label}
                                                            </span>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <p className="rounded-xl bg-orange-50 p-3 text-sm text-orange-700">
                                                        لا توجد صلاحيات ممنوحة لهذا المدير.
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row">
                                                <button
                                                    type="button"
                                                    onClick={() => editAdmin(admin)}
                                                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                                                >
                                                    <HiOutlinePencilAlt size={19} />
                                                    تعديل الصلاحيات
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => toggleActive(admin)}
                                                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${isActive
                                                        ? "border-red-200 text-red-600 hover:bg-red-50"
                                                        : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                                                        }`}
                                                >
                                                    {isActive ? (
                                                        <HiOutlineLockClosed size={19} />
                                                    ) : (
                                                        <HiOutlineCheckCircle size={19} />
                                                    )}
                                                    {isActive
                                                        ? "تعطيل الحساب"
                                                        : "تفعيل الحساب"}
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}

function SummaryCard({ title, count, icon: Icon, gradient }) {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-slate-500">
                        {title}
                    </p>
                    <h3 className="mt-3 text-3xl font-bold text-slate-900">
                        {count}
                    </h3>
                </div>

                <div
                    className={`flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${gradient} text-white shadow-lg`}
                >
                    <Icon size={28} />
                </div>
            </div>
        </div>
    );
}
