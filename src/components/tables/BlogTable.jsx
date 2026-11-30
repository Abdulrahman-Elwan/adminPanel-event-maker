import {
    HiOutlinePencilAlt,
    HiOutlineTrash,
    HiOutlineDocumentText,
} from "react-icons/hi";

export default function BlogTable({
    articles = [],
    loading = false,
    onEdit,
    onDelete,
}) {


    const getTitle = (article) => {
        return (
            article?.title?.ar ||
            article?.title?.en ||
            article?.title ||
            "بدون عنوان"
        );
    };


    const getEnglishTitle = (article) => {
        return (
            article?.title?.en ||
            article?.title?.ar ||
            article?.title ||
            "بدون عنوان"
        );
    };


    const getImage = (article) => {

        if (typeof article?.coverImage === "string") {
            return article.coverImage;
        }

        return (
            article?.coverImage?.url ||
            article?.image?.url ||
            article?.image ||
            ""
        );
    };


    const getStatus = (article) => {

        const status = article?.status;

        if (status === "published") {
            return {
                label: "منشورة",
                className: "bg-green-100 text-green-700",
            };
        }

        if (status === "draft") {
            return {
                label: "مسودة",
                className: "bg-yellow-100 text-yellow-700",
            };
        }

        return {
            label: status || "غير محدد",
            className: "bg-slate-100 text-slate-600",
        };
    };


    const formatDate = (date) => {

        if (!date) {
            return "—";
        }

        try {

            const parsedDate =
                typeof date?.toDate === "function"
                    ? date.toDate()
                    : new Date(date);

            if (Number.isNaN(parsedDate.getTime())) {
                return "—";
            }

            return parsedDate.toLocaleDateString("ar-SA", {
                year: "numeric",
                month: "short",
                day: "numeric",
            });

        } catch {
            return "—";
        }
    };


    if (loading) {

        return (
            <div className="flex min-h-60 items-center justify-center p-6">

                <div className="flex flex-col items-center gap-3">

                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-700"></div>

                    <p className="text-sm text-slate-500">
                        جاري تحميل المقالات...
                    </p>

                </div>

            </div>
        );
    }


    if (!articles?.length) {

        return (
            <div className="flex min-h-60 flex-col items-center justify-center p-6 text-center">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">

                    <HiOutlineDocumentText className="h-8 w-8" />

                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900">
                    لا توجد مقالات
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                    لم تتم إضافة أي مقالات إلى المدونة حتى الآن.
                </p>

            </div>
        );
    }


    return (
        <div className="w-full">

            <table className="w-full min-w-245 text-sm">

                <thead className="bg-slate-50 text-slate-600">

                    <tr>

                        <th className="px-5 py-4 text-right font-semibold">
                            المقالة
                        </th>

                        <th className="px-5 py-4 text-right font-semibold hidden md:table-cell">
                            العنوان بالإنجليزية
                        </th>

                        <th className="px-5 py-4 text-center font-semibold">
                            الحالة
                        </th>

                        <th className="px-5 py-4 text-center font-semibold hidden lg:table-cell">
                            تاريخ الإضافة
                        </th>

                        <th className="px-5 py-4 text-center font-semibold">
                            الإجراءات
                        </th>

                    </tr>

                </thead>


                <tbody className="divide-y divide-slate-200 bg-white">

                    {articles.map((article, index) => {

                        const title = getTitle(article);
                        const englishTitle = getEnglishTitle(article);
                        const image = getImage(article);
                        const status = getStatus(article);

                        return (
                            <tr
                                key={article?.id || article?.slug || index}
                                className="transition hover:bg-slate-50"
                            >

                                {/* Article */}
                                <td className="px-5 py-4">

                                    <div className="flex min-w-45 items-center gap-3">

                                        {image ? (

                                            <img
                                                src={image}
                                                alt={title}
                                                className="h-12 w-16 shrink-0 rounded-xl object-cover border border-slate-200"
                                            />

                                        ) : (

                                            <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">

                                                <HiOutlineDocumentText className="h-6 w-6" />

                                            </div>

                                        )}

                                        <div className="min-w-0">

                                            <p className="truncate font-bold text-slate-900">
                                                {title}
                                            </p>

                                            <p className="mt-1 truncate text-xs text-slate-400 md:hidden">
                                                {englishTitle}
                                            </p>

                                        </div>

                                    </div>

                                </td>


                                {/* English Title */}
                                <td className="px-5 py-4 hidden md:table-cell">

                                    <p
                                        dir="ltr"
                                        className="max-w-60 truncate text-slate-600"
                                    >
                                        {englishTitle}
                                    </p>

                                </td>


                                {/* Status */}
                                <td className="px-5 py-4 text-center">

                                    <span
                                        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${status.className}`}
                                    >
                                        {status.label}
                                    </span>

                                </td>


                                {/* Date */}
                                <td className="px-5 py-4 text-center hidden lg:table-cell">

                                    <span className="text-slate-500">
                                        {formatDate(
                                            article?.createdAt ||
                                            article?.created_at ||
                                            article?.date
                                        )}
                                    </span>

                                </td>


                                {/* Actions */}
                                <td className="px-5 py-4">

                                    <div className="flex items-center justify-center gap-2">

                                        <button
                                            type="button"
                                            onClick={() => onEdit?.(article)}
                                            className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                                            title="تعديل المقالة"
                                        >
                                            <HiOutlinePencilAlt className="h-5 w-5" />
                                        </button>


                                        <button
                                            type="button"
                                            onClick={() => onDelete?.(article?.id)}
                                            className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white"
                                            title="حذف المقالة"
                                        >
                                            <HiOutlineTrash className="h-5 w-5" />
                                        </button>

                                    </div>

                                </td>

                            </tr>
                        );
                    })}

                </tbody>

            </table>

        </div>
    );


}
