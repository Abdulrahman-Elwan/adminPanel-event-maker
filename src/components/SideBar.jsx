import { signOut } from "firebase/auth";
import { useState } from "react";
import {
    HiMenuAlt3,
    HiX,
    HiHome,
    HiCollection,
    HiDocumentText,
    HiUsers,
    HiCog,
    HiChatAlt2,
    HiInformationCircle,
    HiShieldCheck,
} from "react-icons/hi";
import { LuLogOut } from "react-icons/lu";
import { NavLink } from "react-router-dom";
import { auth } from "../firebase/firebase";
import { useAdmin } from "../context/AdminContext";
import { FaTachometerAlt } from "react-icons/fa";

export default function SideBar() {
    const [open, setOpen] = useState(false);
    const { isSuperAdmin, adminData } = useAdmin();

    async function logout() {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Logout failed:", error);
        }
    }

    const links = [
        {
            title: "لوحة التحكم",
            path: "/adminPanel",
            icon: <FaTachometerAlt size={22} />,
        },
        {
            title: "الرئيسية",
            path: "/adminPanel/home",
            icon: <HiHome size={22} />,
        },
        {
            title: "المعارض",
            path: "/adminPanel/exhibitions",
            icon: <HiCollection size={22} />,
        },
        {
            title: "من نحن",
            path: "/adminPanel/about",
            icon: <HiInformationCircle size={22} />,
        },
        {
            title: "الخدمات",
            path: "/adminPanel/services",
            icon: <HiCollection size={22} />,
        },
        {
            title: "المدونة",
            path: "/adminPanel/blog",
            icon: <HiDocumentText size={22} />,
        },
        {
            title: "الجلسات الحوارية",
            path: "/adminPanel/sessions",
            icon: <HiUsers size={22} />,
        },
        {
            title: "الاتصالات",
            path: "/adminPanel/contacts",
            icon: <HiChatAlt2 size={22} />,
        },
        {
            title: "الإعدادات",
            path: "/adminPanel/setting",
            icon: <HiCog size={22} />,
        },
        ...(isSuperAdmin
            ? [
                {
                    title: "إدارة المديرين",
                    path: "/adminPanel/admins",
                    icon: <HiShieldCheck size={22} />,
                },
            ]
            : []),
    ];

    return (
        <>
            {/* Mobile Button */}
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="lg:hidden fixed top-4 right-4 z-50 bg-white shadow-xl p-3 rounded-xl text-orange-500"
                aria-label="فتح القائمة"
            >
                <HiMenuAlt3 size={24} />
            </button>

            {/* Overlay */}
            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-0 right-0 sm:left-170 lg:left-0 z-50 h-screen w-70 bg-white border-l border-slate-200 transition-all duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="border-b p-6">
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            className="lg:hidden absolute top-5 left-5 size-8 rounded-full bg-slate-500 flex items-center justify-center text-white font-bold"
                            aria-label="إغلاق القائمة"
                        >
                            <HiX size={22} />
                        </button>

                        <h1 className="text-2xl font-bold text-slate-900">
                            Event Maker
                        </h1>

                        <p className="text-sm text-slate-500 mt-1">
                            Admin Dashboard
                        </p>
                    </div>

                    {/* User */}
                    <div className="p-5 border-b">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold">
                                {(adminData?.email || auth.currentUser?.email || "A")
                                    .charAt(0)
                                    .toUpperCase()}
                            </div>

                            <div className="min-w-0">
                                <h3 className="font-semibold text-slate-900">
                                    {(adminData?.email || auth.currentUser?.email || "").split("@")[0]}
                                </h3>

                                <p className="text-xs text-slate-500 truncate">
                                    {adminData?.email ||
                                        auth.currentUser?.email ||
                                        ""}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex-1 overflow-y-auto p-4">
                        <ul className="space-y-2">
                            {links.map((link) => (
                                <li key={link.path}>
                                    <NavLink
                                        to={link.path}
                                        end
                                        onClick={() => setOpen(false)}
                                        className={({ isActive }) =>
                                            `flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                                                ? "bg-slate-900 text-white shadow-md"
                                                : "text-slate-600 hover:bg-slate-100"
                                            }`
                                        }
                                    >
                                        <span className="font-medium">
                                            {link.title}
                                        </span>

                                        {link.icon}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Logout */}
                    <div className="p-4 border-t">
                        <button
                            type="button"
                            onClick={logout}
                            className="w-full flex items-center justify-center gap-3 rounded-xl bg-red-50 text-red-600 py-3 font-semibold hover:bg-red-100 transition cursor-pointer"
                        >
                            <LuLogOut size={20} />
                            تسجيل الخروج
                        </button>
                    </div>
                </div>
            </aside>

            {/* Desktop Spacer */}
            <div className="hidden lg:block w-70 shrink-0" />
        </>
    );
}