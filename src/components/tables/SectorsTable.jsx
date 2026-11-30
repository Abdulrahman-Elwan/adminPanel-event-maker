import Procedures from "../modals/Procedures";

export default function SectorsTable({ sectors, loading, onEdit, onDelete }) {

    return (

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">

            <div className="overflow-x-auto">

                <table className="w-full">

                    <thead className="bg-slate-200 border-b">

                        <tr className="text-center">

                            {/* Arabic Name */}
                            <th className="p-4">
                                الاسم عربي
                            </th>


                            {/* English Name */}
                            <th className="p-4 hidden sm:table-cell">
                                الاسم إنجليزي
                            </th>


                            {/* Slug */}
                            <th className="p-4 hidden sm:table-cell">
                                Slug
                            </th>


                            {/* Actions */}
                            <th className="p-4">
                                الإجراءات
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {loading ? (

                            <tr>

                                <td
                                    colSpan="4"
                                    className="text-center p-8 text-slate-500"
                                >
                                    جاري تحميل القطاعات...
                                </td>

                            </tr>

                        ) : sectors.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="4"
                                    className="text-center p-8 text-slate-500"
                                >
                                    لا توجد قطاعات حتى الآن
                                </td>

                            </tr>

                        ) : (

                            sectors.map((sector) => (

                                <tr
                                    key={sector.id}
                                    className="border-b last:border-b-0 hover:bg-slate-50 transition text-center"
                                >

                                    {/* Arabic Name */}

                                    <td className="p-4 font-medium text-slate-700">
                                        {sector.title?.ar}
                                    </td>


                                    {/* English Name */}

                                    <td className="p-4 hidden sm:table-cell">
                                        {sector.title?.en}
                                    </td>


                                    {/* Slug */}

                                    <td className="p-4 hidden sm:table-cell">
                                        {sector.slug}
                                    </td>


                                    {/* Actions */}

                                    <td className="p-4">

                                        <Procedures item={sector} onEdit={onEdit} onDelete={onDelete}/>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );
}