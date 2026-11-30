
import { useMemo } from "react";
import {
    HiOutlineCollection,
    HiOutlineDocumentAdd,
    HiOutlinePhotograph,
    HiOutlineSearch,
    HiOutlinePencilAlt,
    HiOutlineTag,
} from "react-icons/hi";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import BlogTable from "../components/tables/BlogTable";
import { useAllBlog } from "../context/Blog/allBlogContext";
import { handleEdit, handleDelete } from "../components/Blog/componentsForm/helper";

export default function Blog() {
    const navigate = useNavigate();

    const {
        articles = [],
        loading,
        error,
        refreshBlog,
    } = useAllBlog();

    const publishedArticlesCount = useMemo(
        () => articles.filter((article) => article.status === "published").length,
        [articles]
    );

    const draftArticlesCount = useMemo(
        () => articles.filter((article) => article.status === "draft").length,
        [articles]
    );

    const latestArticles = useMemo(() => {
        return [...articles]
            .sort((a, b) => {
                const dateA = a.created_at?.toDate
                    ? a.created_at.toDate().getTime()
                    : new Date(a.created_at || 0).getTime();

                const dateB = b.created_at?.toDate
                    ? b.created_at.toDate().getTime()
                    : new Date(b.created_at || 0).getTime();

                return dateB - dateA;
            })
            .slice(0, 5);
    }, [articles]);

    const handleArticleDelete = async (id) => {
        try {
            await handleDelete(id, refreshBlog);
        } catch (error) {
            console.error("Error deleting blog article:", error);
            toast.error("حدث خطأ أثناء حذف المقال", {
                position: "top-center",
                duration: 3000,
            });
        }
    };

    return (
        <div className="space-y-6 p-4 md:p-6">
            <div className="space-y-8">
                {/* Header */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-500 to-slate-900 p-6 text-white md:p-8">
                    <div className="absolute left-0 top-0 size-72 rounded-full bg-white/5 blur-3xl" />
                    <div className="absolute bottom-0 right-0 size-72 rounded-full bg-white/5 blur-3xl" />

                    <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm">
                                إدارة المدونة
                            </span>

                            <h1 className="mt-4 text-2xl font-bold md:text-4xl">
                                مركز إدارة المدونة
                            </h1>

                            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
                                إضافة وتعديل المقالات وإدارة واجهة المدونة وبيانات
                                تحسين محركات البحث الخاصة بها.
                            </p>
                        </div>

                        <Link
                            to="/adminPanel/blog/add"
                            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 font-bold text-slate-900 transition-all duration-300 hover:scale-105 md:px-6 md:py-4"
                        >
                            <HiOutlineDocumentAdd size={22} />
                            إضافة مقالة جديدة
                        </Link>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    <Link
                        to="/adminPanel/blog/hero"
                        className="group rounded-3xl bg-gradient-to-br from-slate-500 to-slate-900 p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                    >
                        <HiOutlinePhotograph
                            size={40}
                            className="transition-all duration-500 group-hover:scale-110"
                        />
                        <h3 className="mt-5 text-xl font-bold">Hero</h3>
                        <p className="mt-2 text-sm text-slate-300">
                            إدارة واجهة صفحة المدونة
                        </p>
                    </Link>

                    <Link
                        to="/adminPanel/blog/add"
                        className="group rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                    >
                        <HiOutlineDocumentAdd
                            size={40}
                            className="text-slate-900 transition-all duration-500 group-hover:scale-110"
                        />
                        <h3 className="mt-5 text-xl font-bold text-slate-900">
                            إضافة مقالة
                        </h3>
                        <p className="mt-2 text-sm text-slate-500">
                            إنشاء مقالة جديدة للمدونة
                        </p>
                    </Link>

                    <Link
                        to="/adminPanel/blog/manage"
                        className="group rounded-3xl bg-gradient-to-br from-slate-500 to-slate-900 p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                    >
                        <HiOutlineCollection
                            size={40}
                            className="transition-all duration-500 group-hover:scale-110"
                        />
                        <h3 className="mt-5 text-xl font-bold">جميع المقالات</h3>
                        <p className="mt-2 text-sm text-slate-300">
                            عرض وتعديل جميع المقالات
                        </p>
                    </Link>

                    <Link
                        to="/adminPanel/blog/categories"
                        className="group rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                    >
                        <HiOutlineTag
                            size={40}
                            className="text-slate-900 transition-all duration-500 group-hover:scale-110"
                        />
                        <h3 className="mt-5 text-xl font-bold text-slate-900">
                            التصنيفات
                        </h3>
                        <p className="mt-2 text-sm text-slate-500">
                            إدارة تصنيفات المقالات
                        </p>
                    </Link>

                    <Link
                        to="/adminPanel/blog/seo"
                        className="group rounded-3xl bg-gradient-to-br from-slate-500 to-slate-900 p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                    >
                        <HiOutlineSearch
                            size={40}
                            className="transition-all duration-500 group-hover:scale-110"
                        />
                        <h3 className="mt-5 text-xl font-bold">SEO</h3>
                        <p className="mt-2 text-sm text-slate-200">
                            إدارة بيانات تحسين محركات البحث
                        </p>
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:shadow-xl">
                        <p className="text-slate-500">إجمالي المقالات</p>
                        <div className="mt-3 flex size-14 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-950 text-2xl font-bold text-white">
                            {loading ? "..." : articles.length}
                        </div>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:shadow-xl">
                        <p className="text-slate-500">المقالات المنشورة</p>
                        <div className="mt-3 flex size-14 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-green-950 text-2xl font-bold text-white">
                            {loading ? "..." : publishedArticlesCount}
                        </div>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:shadow-xl">
                        <p className="text-slate-500">المسودات</p>
                        <div className="mt-3 flex size-14 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-purple-950 text-2xl font-bold text-white">
                            {loading ? "..." : draftArticlesCount}
                        </div>
                    </div>
                </div>

                {/* Latest Articles */}
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex flex-col gap-4 border-b border-slate-200 p-6 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900">
                                أحدث المقالات
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                آخر المقالات المضافة مؤخراً
                            </p>
                        </div>

                        <Link
                            to="/adminPanel/blog/manage"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:bg-slate-900 hover:text-white"
                        >
                            <HiOutlinePencilAlt size={18} />
                            إدارة المقالات
                        </Link>
                    </div>

                    <div className="m-3 overflow-hidden rounded-2xl border border-slate-200">
                        {error ? (
                            <div className="p-8 text-center">
                                <p className="mb-4 text-red-600">
                                    حدث خطأ أثناء تحميل المقالات من Firebase.
                                </p>
                                <button
                                    onClick={refreshBlog}
                                    className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
                                >
                                    إعادة المحاولة
                                </button>
                            </div>
                        ) : (
                            <div className="max-h-[400px] overflow-x-auto">
                                <BlogTable
                                    articles={latestArticles}
                                    loading={loading}
                                    onEdit={(article) => handleEdit(article, navigate)}
                                    onDelete={handleArticleDelete}
                                />
                            </div>
                        )}

                        <div className="flex justify-center border-t border-slate-200 bg-white p-4">
                            <Link
                                to="/adminPanel/blog/manage"
                                className="min-w-55 rounded-xl bg-gradient-to-br from-slate-500 to-slate-950 px-5 py-3 text-center text-sm font-semibold text-white transition-all duration-500 hover:opacity-90"
                            >
                                عرض جميع المقالات
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
