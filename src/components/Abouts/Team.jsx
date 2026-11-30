// src/components/About/Team.jsx

import { useEffect, useState } from "react";
import { HiOutlineUsers, HiOutlineArrowRight, HiOutlinePencilAlt, HiOutlinePlus, HiOutlineUserGroup, } from "react-icons/hi";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import TeamForm from "../forms/About/TeamForm";
import getTeam from "../../Data/Get/About/getTeam";

export default function Team() {

    const [teamData, setTeamData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    function handleEdit() {
        setIsEditing(true);
    }

    function handleCancel() {
        setIsEditing(false);
    }

    function handleSaved(updatedData) {
        setTeamData(updatedData);
        setIsEditing(false);
    }

    useEffect(() => {
        let isMounted = true;

        async function fetchTeam() {
            try {
                const data = await getTeam();

                if (!isMounted) return;

                setTeamData(data || null);
            } catch (error) {
                if (!isMounted) return;

                console.error("Error fetching Team:", error);

                toast.error("حدث خطأ أثناء تحميل بيانات فريق العمل", {
                    position: "top-center",
                    duration: 3000,
                });
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        fetchTeam();

        return () => {
            isMounted = false;
        };
    }, []);

    return (

        <div className="p-4 md:p-6 space-y-6">

            <div className="space-y-8">

                {/* Header */}

                <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-8 text-white">

                    {/* Decorative Circles */}

                    <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />

                    <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />

                    <div className="relative z-10">

                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">

                            <HiOutlineUsers size={18} />

                            Team

                        </span>

                        <h1 className="mt-4 text-3xl md:text-4xl font-bold">

                            إدارة فريق العمل

                        </h1>

                        <p className="mt-3 text-slate-300 max-w-2xl">

                            إدارة أعضاء فريق إيفنت ميكر وإضافة الصور والأسماء
                            والمسميات الوظيفية باللغتين العربية والإنجليزية.

                        </p>

                        <div className="flex items-center gap-2 text-sm text-slate-300 mt-4">

                            <Link
                                to="/adminPanel/about"
                                className="hover:text-white transition text-orange-500 text-[16px]"
                            >
                                من نحن
                            </Link>

                            <HiOutlineArrowRight />

                            <span className="text-white">

                                Team

                            </span>

                        </div>

                    </div>

                </div>


                {/* Content */}

                {!isEditing ? (

                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

                        {/* Card Header */}

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 border-b">

                            <div>

                                <h2 className="text-xl font-bold text-slate-900">

                                    فريق العمل

                                </h2>

                                <p className="text-sm text-slate-500 mt-1">

                                    {teamData
                                        ? `معاينة فريق العمل الحالي - ${teamData.members?.length || 0} أعضاء`
                                        : "لم تتم إضافة أعضاء فريق العمل بعد"
                                    }

                                </p>

                            </div>


                            <button
                                type="button"
                                onClick={handleEdit}
                                disabled={loading}
                                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-br from-slate-500 to-slate-950 text-white px-6 py-3 text-sm font-semibold hover:opacity-90 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            >

                                {teamData ? (

                                    <HiOutlinePencilAlt size={19} />

                                ) : (

                                    <HiOutlinePlus size={19} />

                                )}

                                {loading
                                    ? "جاري التحميل..."
                                    : teamData
                                        ? "تعديل فريق العمل"
                                        : "إضافة فريق العمل"
                                }

                            </button>

                        </div>


                        {/* Loading */}

                        {loading ? (

                            <div className="p-12 text-center">

                                <div className="mx-auto w-10 h-10 rounded-full border-4 border-slate-200 border-t-slate-700 animate-spin" />

                                <p className="mt-4 text-sm text-slate-400">

                                    جاري تحميل بيانات فريق العمل...

                                </p>

                            </div>

                        ) : teamData ? (

                            <div className="p-6 md:p-8 space-y-8">


                                {/* ================= Arabic Preview ================= */}

                                <div
                                    dir="rtl"
                                    className="relative overflow-hidden rounded-2xl bg-[#f8fafc] border border-slate-100"
                                >

                                    <div className="px-8 py-10 md:px-12 md:py-12">

                                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">

                                            Arabic Preview

                                        </span>


                                        {/* Section Content */}

                                        <div className="mt-4 max-w-3xl">

                                            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">

                                                {teamData.title?.ar ||
                                                    "فريق العمل"
                                                }

                                            </h3>

                                            <p className="mt-4 text-sm md:text-base leading-7 text-slate-500">

                                                {teamData.description?.ar ||
                                                    "تعرف على فريق العمل"
                                                }

                                            </p>

                                        </div>


                                        {/* Members */}

                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">

                                            {(teamData.members || []).map(
                                                (member, index) => (

                                                    <div
                                                        key={index}
                                                        className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md hover:border-slate-300 transition-all duration-300"
                                                    >

                                                        {/* Image */}

                                                        <div className="aspect-6/5 bg-slate-100 overflow-hidden">

                                                            {member.image ? (

                                                                <img
                                                                    src={member.image}
                                                                    alt={
                                                                        member.name?.ar ||
                                                                        "عضو الفريق"
                                                                    }
                                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                                />

                                                            ) : (

                                                                <div className="w-full h-full flex items-center justify-center">

                                                                    <HiOutlineUserGroup
                                                                        size={55}
                                                                        className="text-slate-300"
                                                                    />

                                                                </div>

                                                            )}

                                                        </div>


                                                        {/* Info */}

                                                        <div className="p-5">

                                                            <h4 className="font-bold text-lg text-slate-900">

                                                                {member.name?.ar ||
                                                                    "اسم العضو"
                                                                }

                                                            </h4>

                                                            <p className="mt-1 text-sm text-slate-500">

                                                                {member.position?.ar ||
                                                                    "المسمى الوظيفي"
                                                                }

                                                            </p>

                                                        </div>

                                                    </div>

                                                )
                                            )}

                                        </div>

                                    </div>

                                </div>


                                {/* ================= English Preview ================= */}

                                <div
                                    dir="ltr"
                                    className="relative overflow-hidden rounded-2xl bg-[#f8fafc] border border-slate-100"
                                >

                                    <div className="px-8 py-10 md:px-12 md:py-12">

                                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">

                                            English Preview

                                        </span>


                                        {/* Section Content */}

                                        <div className="mt-4 max-w-3xl">

                                            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">

                                                {teamData.title?.en ||
                                                    "Our Team"
                                                }

                                            </h3>

                                            <p className="mt-4 text-sm md:text-base leading-7 text-slate-500">

                                                {teamData.description?.en ||
                                                    "Meet the professionals behind Event Maker."
                                                }

                                            </p>

                                        </div>


                                        {/* Members */}

                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">

                                            {(teamData.members || []).map(
                                                (member, index) => (

                                                    <div
                                                        key={index}
                                                        className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md hover:border-slate-300 transition-all duration-300"
                                                    >

                                                        {/* Image */}

                                                        <div className="aspect-6/5 bg-slate-100 overflow-hidden">

                                                            {member.image ? (

                                                                <img
                                                                    src={member.image}
                                                                    alt={
                                                                        member.name?.en ||
                                                                        "Team member"
                                                                    }
                                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                                />

                                                            ) : (

                                                                <div className="w-full h-full flex items-center justify-center">

                                                                    <HiOutlineUserGroup
                                                                        size={55}
                                                                        className="text-slate-300"
                                                                    />

                                                                </div>

                                                            )}

                                                        </div>


                                                        {/* Info */}

                                                        <div className="p-5">

                                                            <h4 className="font-bold text-lg text-slate-900">

                                                                {member.name?.en ||
                                                                    "Team Member"
                                                                }

                                                            </h4>

                                                            <p className="mt-1 text-sm text-slate-500">

                                                                {member.position?.en ||
                                                                    "Position"
                                                                }

                                                            </p>

                                                        </div>

                                                    </div>

                                                )
                                            )}

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ) : (

                            /* ================= Empty State ================= */

                            <div className="p-12 text-center">

                                <HiOutlineUsers
                                    size={55}
                                    className="mx-auto text-slate-300"
                                />

                                <h3 className="mt-4 font-bold text-slate-700">

                                    لا يوجد فريق عمل

                                </h3>

                                <p className="mt-2 text-sm text-slate-400">

                                    لم تتم إضافة أعضاء فريق العمل بعد.

                                </p>

                            </div>

                        )}

                    </div>

                ) : (

                    /* ================= Form ================= */

                    <TeamForm
                        initialData={teamData}
                        onCancel={handleCancel}
                        onSaved={handleSaved}
                    />

                )}

            </div>

        </div>

    );

}