import { useState } from "react";
import Select from "react-select";
import { Controller } from "react-hook-form";

export default function DatesCategoriesSection(child) {
    const {
        register,
        control,
        errors,
        categoryOptions,
        sectorOptions,
        loadingCategories,
        loadingSectors,
        seriesOptions,
        loadingSeries,
        onCreateSeries,
    } = child;

    const [showCreateSeries, setShowCreateSeries] = useState(false);
    const [seriesTitleAr, setSeriesTitleAr] = useState("");
    const [seriesTitleEn, setSeriesTitleEn] = useState("");
    const [creatingSeries, setCreatingSeries] = useState(false);

    async function handleCreateSeries() {
        const title = {
            ar: seriesTitleAr.trim(),
            en: seriesTitleEn.trim(),
        };

        if (!title.ar || !title.en) {
            return;
        }

        try {
            setCreatingSeries(true);

            await onCreateSeries(title);

            setSeriesTitleAr("");
            setSeriesTitleEn("");
            setShowCreateSeries(false);
        } finally {
            setCreatingSeries(false);
        }
    }

    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold text-xl mb-6">
                تفاصيل المعرض
            </h2>

            <div className="grid md:grid-cols-2 gap-5">
                {/* Exhibition Dates */}
                <div>
                    <label className="block mb-2">
                        تاريخ البداية
                    </label>

                    <input
                        type="date"
                        {...register("start_date")}
                        className="cursor-pointer w-full border border-slate-300 rounded-xl px-4 py-3"
                    />

                    {errors.start_date && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.start_date.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className="block mb-2">
                        تاريخ النهاية
                    </label>

                    <input
                        type="date"
                        {...register("end_date")}
                        className="cursor-pointer w-full border border-slate-300 rounded-xl px-4 py-3"
                    />

                    {errors.end_date && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.end_date.message}
                        </p>
                    )}
                </div>

                {/* Exhibition Series */}
                <div className="md:col-span-2">
                    <div className="flex items-center justify-between gap-3 mb-2">
                        <label className="font-medium">
                            سلاسل المعرض
                        </label>

                        <button
                            type="button"
                            onClick={() => setShowCreateSeries((prev) => !prev)}
                            className="text-sm font-semibold text-blue-700 hover:text-blue-900 transition"
                        >
                            {showCreateSeries
                                ? "إلغاء إنشاء سلسلة"
                                : "+ إنشاء سلسلة جديدة"}
                        </button>
                    </div>

                    <Controller
                        name="series_ids"
                        control={control}
                        render={({ field }) => (
                            <Select
                                name={field.name}
                                ref={field.ref}
                                onBlur={field.onBlur}
                                isMulti
                                options={seriesOptions}
                                isLoading={loadingSeries}
                                isClearable
                                placeholder="اختر سلسلة أو أكثر للمعرض"
                                noOptionsMessage={() =>
                                    "لا توجد سلاسل معارض مسجلة"
                                }
                                value={seriesOptions?.filter((option) =>
                                    field.value?.includes(option.value)
                                )}
                                onChange={(selected) =>
                                    field.onChange(
                                        selected?.map((option) => option.value) || []
                                    )
                                }
                            />
                        )}
                    />

                    {errors.series_ids && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.series_ids.message}
                        </p>
                    )}

                    <p className="text-slate-500 text-xs mt-2 leading-6">
                        يمكنك ربط المعرض بأكثر من سلسلة، وستظهر جميع السلاسل المرتبطة به.
                    </p>

                    {/* Create New Series */}
                    {showCreateSeries && (
                        <div className="mt-4 border border-slate-200 rounded-xl p-4 bg-slate-50">
                            <h3 className="font-semibold mb-4">
                                إنشاء سلسلة معرض جديدة
                            </h3>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block mb-2 text-sm">
                                        اسم السلسلة بالعربي
                                    </label>

                                    <input
                                        type="text"
                                        value={seriesTitleAr}
                                        onChange={(event) =>
                                            setSeriesTitleAr(event.target.value)
                                        }
                                        placeholder="معرض فرص الامتياز التجاري"
                                        className="w-full border border-slate-300 rounded-xl px-4 py-3 bg-white"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 text-sm">
                                        اسم السلسلة بالإنجليزي
                                    </label>

                                    <input
                                        type="text"
                                        dir="ltr"
                                        value={seriesTitleEn}
                                        onChange={(event) =>
                                            setSeriesTitleEn(event.target.value)
                                        }
                                        placeholder="Franchise Opportunities Exhibition"
                                        className="w-full border border-slate-300 rounded-xl px-4 py-3 bg-white text-left"
                                    />
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleCreateSeries}
                                disabled={
                                    creatingSeries ||
                                    !seriesTitleAr.trim() ||
                                    !seriesTitleEn.trim()
                                }
                                className="mt-4 px-5 py-2.5 rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {creatingSeries
                                    ? "جاري إنشاء السلسلة..."
                                    : "إنشاء واختيار السلسلة"}
                            </button>
                        </div>
                    )}
                </div>

                {/* Arabic Address */}
                <div>
                    <label className="block mb-2">
                        عنوان المعرض (عربي)
                    </label>

                    <input
                        type="text"
                        {...register("location.address.ar")}
                        className="w-full border border-slate-300 rounded-xl px-4 py-3"
                        placeholder="مركز الرياض الدولي للمؤتمرات والمعارض"
                    />

                    {errors.location?.address?.ar && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.location.address.ar.message}
                        </p>
                    )}
                </div>

                {/* English Address */}
                <div>
                    <label className="block mb-2">
                        Exhibition Address (English)
                    </label>

                    <input
                        type="text"
                        {...register("location.address.en")}
                        className="w-full border border-slate-300 rounded-xl px-4 py-3"
                        placeholder="Riyadh International Convention & Exhibition Center"
                    />

                    {errors.location?.address?.en && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.location.address.en.message}
                        </p>
                    )}
                </div>

                {/* Google Maps */}
                <div className="md:col-span-2">
                    <label className="block mb-2">
                        رابط Google Maps
                    </label>

                    <input
                        type="url"
                        {...register("location.google_map")}
                        className="w-full border border-slate-300 rounded-xl px-4 py-3"
                        placeholder="https://maps.google.com/..."
                    />

                    {errors.location?.google_map && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.location.google_map.message}
                        </p>
                    )}
                </div>

                {/* Categories */}
                <div className="md:col-span-2">
                    <label className="block mb-2">
                        التصنيفات
                    </label>

                    <Controller
                        name="category_ids"
                        control={control}
                        render={({ field }) => (
                            <Select
                                isMulti
                                options={categoryOptions}
                                isLoading={loadingCategories}
                                placeholder="اختر تصنيفات المعرض"
                                value={categoryOptions?.filter(
                                    (option) =>
                                        field.value?.includes(option.value)
                                )}
                                onChange={(selected) =>
                                    field.onChange(
                                        selected?.map(
                                            (option) => option.value
                                        ) || []
                                    )
                                }
                            />
                        )}
                    />

                    {errors.category_ids && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.category_ids.message}
                        </p>
                    )}
                </div>

                {/* Sectors */}
                <div className="md:col-span-2">
                    <label className="block mb-2">
                        القطاعات المشاركة
                    </label>

                    <Controller
                        name="sector_ids"
                        control={control}
                        render={({ field }) => (
                            <Select
                                isMulti
                                options={sectorOptions}
                                isLoading={loadingSectors}
                                placeholder="اختر قطاعات المعرض"
                                value={sectorOptions?.filter(
                                    (option) =>
                                        field.value?.includes(option.value)
                                )}
                                onChange={(selected) =>
                                    field.onChange(
                                        selected?.map(
                                            (option) => option.value
                                        ) || []
                                    )
                                }
                            />
                        )}
                    />

                    {errors.sector_ids && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.sector_ids.message}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}