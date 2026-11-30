// src/components/common/Procedures.jsx

export default function Procedures({ item, onEdit, onDelete, }) {
    return (
        <div className="flex items-center justify-center gap-2">
            <button type="button" onClick={() => onEdit(item)} className="cursor-pointer px-3 sm:px-4 py-2 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 transition">
                تعديل
            </button>

            <button type="button" onClick={() => onDelete(item.id)} className="cursor-pointer px-3 sm:px-4 py-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition">
                حذف
            </button>
        </div>
    );
}