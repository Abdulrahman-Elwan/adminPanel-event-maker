export default function BasicInfoSection({register, errors}) {
    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold text-xl mb-6">
                المعلومات الأساسية
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

                <div>
                    <label className="block mb-2 font-medium">
                        اسم المعرض عربي *
                    </label>

                    <input {...register("title.ar")} className="w-full border border-slate-300 rounded-xl px-4 py-3" />

                    {errors.title?.ar && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.title.ar.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        اسم المعرض إنجليزي *
                    </label>

                    <input {...register("title.en")} className="w-full border border-slate-300 rounded-xl px-4 py-3" dir="ltr" />

                    {errors.title?.en && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.title.en.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Slug *
                    </label>

                    <input {...register("slug")} placeholder="future-scape-2026" className="w-full border border-slate-300 rounded-xl px-4 py-3" />

                    {errors.slug && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.slug.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        نسخة المعرض
                    </label>

                    <input {...register("version")} placeholder="6" className="w-full border border-slate-300 rounded-xl px-4 py-3" />

                    {errors.version && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.version.message}
                        </p>
                    )}
                </div>

            </div>
        </div>
    )
}
