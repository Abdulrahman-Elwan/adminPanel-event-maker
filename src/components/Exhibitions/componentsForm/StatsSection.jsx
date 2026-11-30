import { statSchema } from '../../../schema/exhibition.schema';
import { useFieldArray } from 'react-hook-form';

export default function StatsSection({ control, register }) {
    const { fields: statsFields, append: addStat, remove: removeStat, } = useFieldArray({
        control,
        name: "stats",
    });

    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6">

            <div className="flex justify-between items-center mb-6">
                <h2 className="font-bold text-xl">
                    الأرقام والإحصائيات
                </h2>

                <button type="button" onClick={() => addStat(structuredClone(statSchema))} className="cursor-pointer bg-linear-to-br from-slate-500 to-slate-900 text-white px-4 py-2 rounded-xl">
                    + إضافة رقم
                </button>

            </div>

            {statsFields.map((field, index) => (
                <div key={field.id} className="border rounded-xl p-5 px-1 md:px-5 mb-4">
                    <div className="grid md:grid-cols-3 px-0 gap-4">
                        <input
                            {...register(`stats.${index}.title.ar`)}
                            placeholder="العنوان عربي"
                            className="border rounded-xl px-4 py-3"
                            min={10}
                            required
                        />

                        <input
                            {...register(`stats.${index}.title.en`)}
                            placeholder="Title English"
                            className="border rounded-xl px-4 py-3"
                            min={10}
                            required
                        />

                        <input
                            {...register(`stats.${index}.value`)}
                            placeholder="500+"
                            className="border rounded-xl px-4 py-3"
                            min={10}
                            required
                        />

                    </div>
                    <button type="button" onClick={() => removeStat(index)} className="mt-4 text-red-600 bg-red-100 py-2 px-4 rounded-4xl cursor-pointer  hover:text-red-700 hover:bg-red-200 transition-colors duration-500">
                        حذف
                    </button>
                </div>
            ))}
        </div>
    )
}
