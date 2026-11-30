import { Link } from "react-router-dom";
import {
    HiOutlinePencilAlt,
    HiOutlineTrash,
    HiOutlineExternalLink,
    HiOutlineVideoCamera,
    HiOutlinePhotograph,
} from "react-icons/hi";

export default function SessionsTable({
    sessions = [],
    onDelete,
    deletingId = null,
}) {
    if (!sessions.length) {
        return (
            <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 px-4 py-10 text-center">
                <HiOutlineVideoCamera
                    size={42}
                    className="mb-3 text-gray-400"
                />

                <h3 className="text-base font-bold text-gray-700">
                    لا توجد جلسات حوارية
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                    أضف أول جلسة لتظهر هنا وفي القسم المخصص لها بالموقع.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-right">
                    <thead className="bg-gray-50 text-sm text-gray-600">
                        <tr>
                            <th className="px-5 py-4 font-semibold">
                                البوستر
                            </th>
                            <th className="px-5 py-4 font-semibold">
                                اسم الجلسة بالعربية
                            </th>
                            <th className="px-5 py-4 font-semibold">
                                اسم الجلسة بالإنجليزية
                            </th>
                            <th className="px-5 py-4 text-center font-semibold">
                                الإجراءات
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100 bg-white">
                        {sessions.map((session) => (
                            <tr
                                key={session.id}
                                className="transition hover:bg-gray-50/70"
                            >
                                {/* Poster */}
                                <td className="px-5 py-4">
                                    {session.poster?.url ? (
                                        <img
                                            src={session.poster.url}
                                            alt={session.title?.ar || "بوستر الجلسة"}
                                            loading="lazy"
                                            className="h-16 w-24 rounded-xl border border-gray-100 object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-16 w-24 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                                            <HiOutlinePhotograph size={26} />
                                        </div>
                                    )}
                                </td>

                                {/* Arabic title */}
                                <td className="px-5 py-4">
                                    <p className="max-w-64 font-semibold text-gray-800">
                                        {session.title?.ar || "بدون عنوان"}
                                    </p>
                                </td>

                                {/* English title */}
                                <td className="px-5 py-4">
                                    <p
                                        dir="ltr"
                                        className="max-w-64 text-left font-medium text-gray-600"
                                    >
                                        {session.title?.en || "No title"}
                                    </p>
                                </td>

                                {/* Actions */}
                                <td className="px-5 py-4">
                                    <div className="flex items-center justify-center gap-2">
                                        <Link
                                            to={`/adminPanel/sessions/edit/${session.id}`}
                                            title="تعديل الجلسة"
                                            aria-label="تعديل الجلسة"
                                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition hover:bg-blue-100"
                                        >
                                            <HiOutlinePencilAlt size={19} />
                                        </Link>

                                        {session.youtubeUrl && (
                                            <a
                                                href={session.youtubeUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                title="مشاهدة فيديو YouTube"
                                                aria-label="مشاهدة فيديو YouTube"
                                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600 transition hover:bg-green-100"
                                            >
                                                <HiOutlineExternalLink size={19} />
                                            </a>
                                        )}

                                        <button
                                            type="button"
                                            onClick={() => onDelete(session)}
                                            disabled={deletingId === session.id}
                                            title="حذف الجلسة"
                                            aria-label="حذف الجلسة"
                                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {deletingId === session.id ? (
                                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-red-600 border-t-transparent" />
                                            ) : (
                                                <HiOutlineTrash size={19} />
                                            )}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile cards: poster and actions only */}
            <div className="divide-y divide-gray-100 md:hidden">
                {sessions.map((session) => (
                    <div
                        key={`mobile-${session.id}`}
                        className="flex items-center justify-between gap-4 bg-white p-4"
                    >
                        {session.poster?.url ? (
                            <img
                                src={session.poster.url}
                                alt={session.title?.ar || "بوستر الجلسة"}
                                loading="lazy"
                                className="h-20 w-28 shrink-0 rounded-xl border border-gray-100 object-cover"
                            />
                        ) : (
                            <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                                <HiOutlinePhotograph size={28} />
                            </div>
                        )}

                        <div className="flex items-center gap-2">
                            <Link
                                to={`/adminPanel/sessions/edit/${session.id}`}
                                title="تعديل الجلسة"
                                aria-label="تعديل الجلسة"
                                className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600"
                            >
                                <HiOutlinePencilAlt size={19} />
                            </Link>

                            {session.youtubeUrl && (
                                <a
                                    href={session.youtubeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title="مشاهدة الفيديو"
                                    aria-label="مشاهدة الفيديو"
                                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600"
                                >
                                    <HiOutlineExternalLink size={19} />
                                </a>
                            )}

                            <button
                                type="button"
                                onClick={() => onDelete(session)}
                                disabled={deletingId === session.id}
                                title="حذف الجلسة"
                                aria-label="حذف الجلسة"
                                className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 disabled:opacity-50"
                            >
                                {deletingId === session.id ? (
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-red-600 border-t-transparent" />
                                ) : (
                                    <HiOutlineTrash size={19} />
                                )}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}