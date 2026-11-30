import SpeakerImageField from '../../modals/SpeakerImageField'
import { useFieldArray } from 'react-hook-form';
import { speakerSchema } from '../../../schema/exhibition.schema';

export default function SpeakersSection({ control, register }) {

    const { fields: speakerFields, append: addSpeaker, remove: removeSpeaker, } = useFieldArray({
        control,
        name: "speakers",
    });

    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6">

            <div className="flex justify-between items-center mb-6">

                <h2 className="font-bold text-xl">
                    المتحدثون
                </h2>

                <button type="button" onClick={() => addSpeaker(structuredClone(speakerSchema))} className="cursor-pointer bg-linear-to-br from-slate-500 to-slate-900 text-white px-4 py-2 rounded-xl">
                    + إضافة متحدث
                </button>

            </div>

            {speakerFields.map((field, index) => (
                <div key={field.id} className="border rounded-xl p-5 mb-4">

                    <div className="grid md:grid-cols-2 gap-4">

                        {/* Speaker Name Arabic */}
                        <div>
                            <label className="block mb-2 font-medium">
                                اسم المتحدث بالعربي
                            </label>

                            <input
                                {...register(`speakers.${index}.name.ar`)}
                                placeholder="أحمد محمد"
                                className="w-full border rounded-xl px-4 py-3"
                            />
                        </div>


                        {/* Speaker Name English */}
                        <div>
                            <label className="block mb-2 font-medium">
                                اسم المتحدث بالإنجليزية
                            </label>

                            <input
                                {...register(`speakers.${index}.name.en`)}
                                placeholder="Ahmed Mohamed"
                                dir="ltr"
                                className="w-full border rounded-xl px-4 py-3"
                            />
                        </div>


                        {/* Speaker Title Arabic */}
                        <div>
                            <label className="block mb-2 font-medium">
                                المسمى الوظيفي بالعربي
                            </label>

                            <input
                                {...register(`speakers.${index}.title.ar`)}
                                placeholder="الرئيس التنفيذي"
                                className="w-full border rounded-xl px-4 py-3"
                            />
                        </div>


                        {/* Speaker Title English */}
                        <div>
                            <label className="block mb-2 font-medium">
                                المسمى الوظيفي بالإنجليزية
                            </label>

                            <input
                                {...register(`speakers.${index}.title.en`)}
                                placeholder="Chief Executive Officer"
                                dir="ltr"
                                className="w-full border rounded-xl px-4 py-3"
                            />
                        </div>


                        {/* Speaker Image */}
                        <div className="md:col-span-2">

                            <label className="block mb-2 font-medium">
                                صورة المتحدث
                            </label>

                            <SpeakerImageField
                                control={control}
                                name={`speakers.${index}.image`}
                            />

                        </div>

                    </div>

                    {/* Remove Speaker */}
                    <button type="button" onClick={() => removeSpeaker(index)} className="mt-4 text-red-600 bg-red-100 py-2 px-4 rounded-4xl cursor-pointer  hover:text-red-700 hover:bg-red-200 transition-colors duration-500">
                        حذف المتحدث
                    </button>
                </div>
            ))}
        </div>
    )
}
