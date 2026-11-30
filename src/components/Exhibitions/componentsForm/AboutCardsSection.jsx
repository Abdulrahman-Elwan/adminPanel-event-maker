import { Controller, useFieldArray } from "react-hook-form";
import { aboutCardSchema } from '../../../schema/exhibition.schema';
import IconPicker from '../../modals/IconPicker';

export default function AboutCardsSection({ control, register, errors }) {

    const { fields: aboutCardFields, append: addAboutCard, remove: removeAboutCard } = useFieldArray({
        control,
        name: "about_section.cards",
    });

    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6">

            <h2 className="font-bold text-xl mb-2">
                عن المعرض
            </h2>

            <div className="flex justify-between items-center mb-4">

                <h3 className="font-semibold">
                    البطاقات
                </h3>

                <button type="button" onClick={() => addAboutCard(structuredClone(aboutCardSchema))} className="bg-linear-to-br from-slate-500 to-slate-900 text-white px-4 py-2 rounded-xl cursor-pointer">
                    + إضافة بطاقة
                </button>

            </div>

            {aboutCardFields.map((field, index) => (
                <div key={field.id} className="border rounded-xl p-5 mb-4">
                    <div className="flex flex-col w-full items-center gap-4">

                        {/* Icon */}
                        <div className="w-full">

                            <label className="block mb-2 font-medium">
                                أيقونة البطاقة
                            </label>

                            <Controller
                                name={`about_section.cards.${index}.icon`}
                                control={control}
                                render={({ field }) => (
                                    <IconPicker
                                        value={field.value}
                                        onChange={field.onChange}
                                    />
                                )}
                            />

                            {errors.about_section?.cards?.[index]?.icon && (
                                <p className="text-red-600 text-sm mt-1">
                                    {errors.about_section.cards[index].icon.message}
                                </p>
                            )}

                        </div>


                        {/* Titles */}
                        <div className="w-full flex flex-col md:flex-row gap-4">

                            {/* Arabic Title */}
                            <div className="w-full md:w-1/2">

                                <label className="block mb-2 font-medium">
                                    عنوان البطاقة بالعربي
                                </label>

                                <input
                                    {...register(
                                        `about_section.cards.${index}.title.ar`
                                    )}
                                    placeholder="نبذة عن المعرض"
                                    className="w-full border rounded-xl px-4 py-3"
                                />

                                {errors.about_section?.cards?.[index]?.title?.ar && (
                                    <p className="text-red-600 text-sm mt-1">
                                        {errors.about_section.cards[index].title.ar.message}
                                    </p>
                                )}

                            </div>


                            {/* English Title */}
                            <div className="w-full md:w-1/2">

                                <label className="block mb-2 font-medium">
                                    عنوان البطاقة بالإنجليزية
                                </label>

                                <input
                                    {...register(
                                        `about_section.cards.${index}.title.en`
                                    )}
                                    placeholder="About the Exhibition"
                                    dir="ltr"
                                    className="w-full border rounded-xl px-4 py-3"
                                />

                                {errors.about_section?.cards?.[index]?.title?.en && (
                                    <p className="text-red-600 text-sm mt-1">
                                        {errors.about_section.cards[index].title.en.message}
                                    </p>
                                )}

                            </div>

                        </div>


                        {/* Descriptions */}
                        <div className="w-full flex flex-col md:flex-row gap-4">

                            {/* Arabic Description */}
                            <div className="w-full md:w-1/2">

                                <label className="block mb-2 font-medium">
                                    وصف البطاقة بالعربي
                                </label>

                                <textarea
                                    {...register(
                                        `about_section.cards.${index}.description.ar`
                                    )}
                                    rows={4}
                                    placeholder="اكتب وصف البطاقة بالعربي..."
                                    className="w-full border rounded-xl px-4 py-3 resize-none"
                                />

                                {errors.about_section?.cards?.[index]?.description?.ar && (
                                    <p className="text-red-600 text-sm mt-1">
                                        {errors.about_section.cards[index].description.ar.message}
                                    </p>
                                )}

                            </div>


                            {/* English Description */}
                            <div className="w-full md:w-1/2">

                                <label className="block mb-2 font-medium">
                                    وصف البطاقة بالإنجليزية
                                </label>

                                <textarea
                                    {...register(
                                        `about_section.cards.${index}.description.en`
                                    )}
                                    rows={4}
                                    placeholder="Write the card description..."
                                    dir="ltr"
                                    className="w-full border rounded-xl px-4 py-3 resize-none"
                                />

                                {errors.about_section?.cards?.[index]?.description?.en && (
                                    <p className="text-red-600 text-sm mt-1">
                                        {errors.about_section.cards[index].description.en.message}
                                    </p>
                                )}

                            </div>

                        </div>

                    </div>

                    <button type="button" onClick={() => removeAboutCard(index)} className="mt-4 text-red-600 bg-red-100 px-4 py-2 rounded-full cursor-pointer hover:bg-red-200 hover:text-red-800 transition-colors duration-500">
                        حذف البطاقة
                    </button>

                </div>

            ))}

        </div>
    )
}
