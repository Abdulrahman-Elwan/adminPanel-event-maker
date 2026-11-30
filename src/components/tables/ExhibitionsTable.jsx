// src/components/tables/ExhibitionsTable.jsx
import Procedures from "../modals/Procedures";

export default function ExhibitionsTable({ exhibitions, loading, onEdit, onDelete }) {

    if (loading) {
        return (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
                جاري تحميل المعارض...
            </div>
        );
    }

    if (!exhibitions.length) {
        return (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
                لا توجد معارض
            </div>
        );
    }

    return (
        <>
            {/* Desktop */}
            <div className="hidden md:block bg-white rounded-2xl border border-slate-200 overflow-hidden">

                <table className="w-full">

                    <thead className="bg-slate-100">

                        <tr>

                            <th className="p-4">
                                الصورة
                            </th>

                            <th className="p-4">
                                الاسم عربي
                            </th>

                            <th className="p-4">
                                الاسم إنجليزي
                            </th>

                            <th className="p-4">
                                الحالة
                            </th>

                            <th className="p-4">
                                الإجراءات
                            </th>

                        </tr>

                    </thead>

                    <tbody>
                        {exhibitions.map((exhibition) => {
                            const isFinished = new Date(exhibition.end_date) < new Date();

                            return (
                                <tr key={exhibition.id} className="border-t text-center">

                                    <td className="p-4">
                                        <img src={exhibition.main_image?.url} alt={exhibition.title?.ar} className="w-20 h-14 object-cover rounded-lg mx-auto"/>
                                    </td>

                                    <td className="p-4">
                                        {exhibition.title?.ar}
                                    </td>

                                    <td className="p-4">
                                        {exhibition.title?.en}
                                    </td>

                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-sm ${ isFinished ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                                            {isFinished ? "منتهي" : "قائم"}
                                        </span>
                                    </td>

                                    <td className="p-4">
                                        <Procedures item={exhibition} onEdit={onEdit} onDelete={onDelete}/>
                                    </td>

                                </tr>
                            );
                        })}
                    </tbody>

                </table>

            </div>

            {/* Mobile */}
            <div className="grid gap-4 md:hidden">
                {exhibitions.map((exhibition) => (

                    <div key={exhibition.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                        <img src={exhibition.main_image?.url} alt={exhibition.title?.ar} className="w-full h-44 object-cover"/>
                        <div className="p-4">
                            <h3 className="font-bold text-center">
                                {exhibition.title?.ar}
                            </h3>

                            <hr className="my-2" />

                            <Procedures item={exhibition} onEdit={onEdit} onDelete={onDelete}/>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}