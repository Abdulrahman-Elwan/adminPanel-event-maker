import { useEffect, useMemo, useState } from "react";
import {
    HiOutlineCollection,
    HiOutlinePlusCircle,
    HiOutlineTag,
    HiOutlineSearch,
    HiOutlinePhotograph,
} from "react-icons/hi";
import { MdOutlineViewCompactAlt } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import ExhibitionsTable from "../components/tables/ExhibitionsTable";
import { useAllExhibitions } from "../context/Exhibitions/allExhibitionsContext";
import { handleDelete, handleEdit } from "../components/Exhibitions/componentsForm/helper";
import getCategoriesData from "../Data/Get/getCategories";
import getSectors from "../Data/Get/getSectors";

export default function Exhibitions() {

    const navigate = useNavigate();
    const { exhibitions, loading, setExhibitions } = useAllExhibitions();
    const [categoriesCount, setCategoriesCount] = useState(0);
    const [sectorsCount, setSectorsCount] = useState(0);
    const [countsLoading, setCountsLoading] = useState(true);

    const activeExhibitionsCount = useMemo(() => {
        const today = new Date();

        return exhibitions.filter((exhibition) => {
            const endDate = new Date(exhibition.end_date);
            return endDate >= today;
        }).length;
    }, [exhibitions]);

    useEffect(() => {
        async function getExhibitionsData() {
            try {
                setCountsLoading(true);

                const [categories, sectors] = await Promise.all([
                    getCategoriesData(),
                    getSectors(),
                ]);

                setCategoriesCount(categories?.length || 0);
                setSectorsCount(sectors?.length || 0);

            } catch (error) {
                console.error("Error loading categories and sectors:", error);

                setCategoriesCount(0);
                setSectorsCount(0);

            } finally {
                setCountsLoading(false);
            }
        }

        getExhibitionsData();
    }, []);

    return (
        <div className="p-4 md:p-6 space-y-6">
            <div className="space-y-8">

                {/* Header */}
                <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-8 text-white">

                    <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                        <div>
                            <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm">
                                إدارة المعارض
                            </span>

                            <h1 className="mt-4 text-3xl md:text-4xl font-bold">
                                مركز إدارة المعارض
                            </h1>

                            <p className="mt-3 text-slate-300 max-w-2xl">
                                إضافة وتعديل المعارض والتصنيفات ومتابعة الإحصائيات
                                الخاصة بمنصة Event Maker، بالإضافة إلى إدارة بيانات SEO.
                            </p>
                        </div>

                        <Link
                            to="/adminPanel/exhibitions/add"
                            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white text-slate-900 px-6 py-4 font-bold hover:scale-105 transition-all duration-300"
                        >
                            <HiOutlinePlusCircle size={22} />
                            إضافة معرض جديد
                        </Link>

                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">

                    <Link
                        to="/adminPanel/exhibitions/add"
                        className="group bg-linear-to-br from-slate-500 to-slate-900 text-white rounded-3xl p-6 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
                    >
                        <HiOutlinePlusCircle
                            size={40}
                            className="group-hover:rotate-12 transition-all duration-500 ease-in-out"
                        />

                        <h3 className="mt-5 font-bold text-xl">
                            إضافة معرض
                        </h3>

                        <p className="text-slate-300 mt-2 text-sm">
                            إنشاء معرض جديد بالكامل
                        </p>
                    </Link>

                    <Link
                        to="/adminPanel/exhibitions/hero"
                        className="group bg-linear-to-br from-slate-500 to-slate-900 text-white rounded-3xl p-6 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
                    >
                        <HiOutlinePhotograph
                            size={40}
                            className="group-hover:scale-110 transition-all duration-500 ease-in-out"
                        />

                        <h3 className="mt-5 font-bold text-xl">
                            Hero المعارض
                        </h3>

                        <p className="text-slate-300 mt-2 text-sm">
                            إدارة القسم الرئيسي لصفحة المعارض
                        </p>
                    </Link>

                    <Link
                        to="/adminPanel/exhibitions/categories"
                        className="group bg-white border border-slate-200 rounded-3xl p-6 hover:-translate-y-2 hover:shadow-xl transition-all duration-500 ease-in-out"
                    >
                        <HiOutlineTag
                            size={40}
                            className="text-slate-900 group-hover:scale-110 transition-all duration-500 ease-in-out"
                        />

                        <h3 className="mt-5 font-bold text-xl text-slate-900">
                            التصنيفات
                        </h3>

                        <p className="text-slate-500 mt-2 text-sm">
                            إدارة تصنيفات المعارض
                        </p>
                    </Link>

                    <Link
                        to="/adminPanel/exhibitions/sectors"
                        className="text-white group bg-linear-to-br from-slate-500 to-slate-900 rounded-3xl p-6 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
                    >
                        <MdOutlineViewCompactAlt
                            size={40}
                            className="text-white group-hover:scale-110 transition-all duration-500 ease-in-out"
                        />

                        <h3 className="mt-5 font-bold text-xl">
                            القطاعات المشاركة
                        </h3>

                        <p className="text-slate-300 mt-2 text-sm">
                            إدارة القطاعات المشاركة في المعارض
                        </p>
                    </Link>

                    <Link
                        to="/adminPanel/exhibitions/manage"
                        className="group bg-white border border-slate-200 rounded-3xl p-6 hover:-translate-y-2 hover:shadow-xl transition-all duration-500 ease-in-out"
                    >
                        <HiOutlineCollection
                            size={40}
                            className="text-slate-900 group-hover:scale-110 transition-all duration-500 ease-in-out"
                        />

                        <h3 className="mt-5 font-bold text-xl text-slate-900">
                            جميع المعارض
                        </h3>

                        <p className="text-slate-500 mt-2 text-sm">
                            عرض وتعديل المعارض
                        </p>
                    </Link>

                    <Link
                        to="/adminPanel/exhibitions/seo"
                        className="group bg-linear-to-br from-slate-500 to-slate-900 text-white rounded-3xl p-6 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
                    >
                        <HiOutlineSearch
                            size={40}
                            className="text-white group-hover:scale-110 transition-all duration-500 ease-in-out"
                        />

                        <h3 className="mt-5 font-bold text-xl">
                            SEO
                        </h3>

                        <p className="text-slate-300 mt-2 text-sm">
                            إدارة بيانات تحسين محركات البحث
                        </p>
                    </Link>

                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                    <div className="bg-white rounded-3xl border border-slate-200 p-6 hover:shadow-xl transition-all duration-500 ease-in-out">
                        <p className="text-slate-500">
                            إجمالي المعارض
                        </p>

                        <div className="size-12 mt-3 md:w-14 md:h-14 shrink-0 rounded-xl flex items-center justify-center text-white bg-linear-to-br from-orange-500 to-orange-950">
                            <h2 className="text-2xl font-bold text-white">
                                {countsLoading ? "..." : exhibitions?.length}
                            </h2>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl border border-slate-200 p-6 hover:shadow-xl transition-all duration-500 ease-in-out">
                        <p className="text-slate-500">
                            المعارض القائمة
                        </p>

                        <div className="size-12 mt-3 md:w-14 md:h-14 shrink-0 rounded-xl flex items-center justify-center text-white bg-linear-to-br from-purple-500 to-purple-950">
                            <h2 className="text-2xl font-bold text-white">
                                {countsLoading ? "..." : activeExhibitionsCount}
                            </h2>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl border border-slate-200 p-6 hover:shadow-xl transition-all duration-500 ease-in-out">
                        <p className="text-slate-500">
                            التصنيفات
                        </p>

                        <div className="size-12 mt-3 md:w-14 md:h-14 shrink-0 rounded-xl flex items-center justify-center text-white bg-linear-to-br from-blue-500 to-blue-950">
                            <h2 className="text-2xl font-bold text-white">
                                {countsLoading ? "..." : categoriesCount}
                            </h2>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl border border-slate-200 p-6 hover:shadow-xl transition-all duration-500 ease-in-out">
                        <p className="text-slate-500">
                            القطاعات
                        </p>

                        <div className="size-12 mt-3 md:w-14 md:h-14 shrink-0 rounded-xl flex items-center justify-center text-white bg-linear-to-br from-green-500 to-green-950">
                            <h2 className="text-2xl font-bold text-white">
                                {countsLoading ? "..." : sectorsCount}
                            </h2>
                        </div>
                    </div>

                </div>

                {/* Latest Exhibitions */}
                <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 border-b">

                        <div>
                            <h2 className="font-bold text-2xl text-slate-900">
                                أحدث المعارض
                            </h2>

                            <p className="text-slate-500 text-sm mt-1">
                                آخر المعارض المضافة مؤخراً
                            </p>
                        </div>

                    </div>

                    <div className="m-3 border border-slate-200 rounded-2xl overflow-hidden">
                        <div className="overflow-hidden max-h-70">
                            <ExhibitionsTable
                                exhibitions={exhibitions}
                                loading={loading}
                                onEdit={(exhibition) => handleEdit(exhibition, navigate)}
                                onDelete={(id) => handleDelete(id, setExhibitions)}
                            />
                        </div>

                        <div className="flex justify-center p-4 border-t border-slate-200 bg-white">
                            <Link
                                to="/adminPanel/exhibitions/manage"
                                className="rounded-xl bg-linear-to-br from-slate-500 min-w-55 text-center to-slate-950 text-white px-5 py-3 text-sm font-semibold hover:opacity-90 transition-all duration-500 ease-in-out"
                            >
                                عرض الكل
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );

}