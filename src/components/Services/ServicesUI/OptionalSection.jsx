import { HiOutlinePlus, HiOutlineTrash } from "react-icons/hi";

export default function OptionalSection({ title, description, active, onToggle, children }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between gap-4 bg-gray-50 p-4 dark:bg-gray-700/30">
                <div>
                    <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{title}</h3>
                    <p className="mt-1 text-xs text-gray-400">{description}</p>
                </div>

                <button
                    type="button"
                    onClick={onToggle}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${active
                        ? "bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                        }`}
                >
                    {active ? (
                        <>
                            <HiOutlineTrash className="h-4 w-4" />
                            إزالة القسم
                        </>
                    ) : (
                        <>
                            <HiOutlinePlus className="h-4 w-4" />
                            إضافة القسم
                        </>
                    )}
                </button>
            </div>

            {active && (
                <div className="border-t border-gray-200 p-5 dark:border-gray-700">
                    {children}
                </div>
            )}
        </div>
    );
}