export default function MetaSection({ register, errors, }) {
    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6" >

            <h2 className="font-bold text-xl mb-2">
                Meta Description
            </h2>

            <div className="grid md:grid-cols-2 gap-5">
                <div className="w-full">
                    <label className="block mb-2 font-medium">
                        عربي
                    </label>
                    <textarea rows={1} {...register("meta.ar")} className="w-full border border-slate-300 rounded-xl p-4" />

                    {errors.meta?.ar && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.meta.ar.message}
                        </p>
                    )}
                </div>

                <div className="w-full">
                    <label className="block mb-2 font-medium">
                        انجليزي
                    </label>
                    <textarea rows={1} {...register("meta.en")} className="w-full border border-slate-300 rounded-xl p-4" dir="ltr" />

                    {errors.meta?.en && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.meta.en.message}
                        </p>
                    )}
                </div>
            </div>

        </div>
    )
}
