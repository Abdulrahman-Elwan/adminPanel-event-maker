export default function PartnersSection({ watch, errors, setValue }) {
    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6">

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">

                <div>
                    <h2 className="font-bold text-xl">
                        شركاء النجاح
                    </h2>

                    <p className="text-slate-500 text-sm mt-1">
                        أضف شعارات شركاء المعرض
                    </p>
                </div>

                <label className="cursor-pointer bg-linear-to-br from-slate-500 to-slate-900 text-white px-4 py-2 rounded-xl text-center">

                    + إضافة شركاء

                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => {

                            const files = Array.from(
                                e.target.files || []
                            );

                            if (!files.length) return;

                            setValue(
                                "partners",
                                [
                                    ...(watch("partners") || []),
                                    ...files,
                                ],
                                {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                }
                            );

                            // السماح باختيار نفس الملف مرة أخرى
                            e.target.value = "";
                        }}
                    />

                </label>

            </div>


            {/* Partners Preview */}
            {watch("partners")?.length > 0 ? (

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

                    {watch("partners").map((partner, index) => {

                        const isFile = partner instanceof File;

                        const previewUrl = isFile
                            ? URL.createObjectURL(partner)
                            : partner?.url || partner;

                        const fileName = isFile
                            ? partner.name
                            : partner?.public_id?.split("/").pop() ||
                            `logo-${index}`;

                        return (

                            <div
                                key={
                                    isFile
                                        ? `${partner.name}-${partner.lastModified}-${index}`
                                        : `${partner?.public_id || previewUrl}-${index}`
                                }
                                className="relative group border border-slate-200 rounded-xl overflow-hidden bg-slate-50"
                            >

                                <img
                                    src={previewUrl}
                                    alt={fileName}
                                    className="w-full h-32 object-contain p-3"
                                />

                                <button
                                    type="button"
                                    onClick={() => {

                                        const currentPartners =
                                            watch("partners") || [];

                                        const updatedPartners =
                                            currentPartners.filter(
                                                (_, i) => i !== index
                                            );

                                        setValue(
                                            "partners",
                                            updatedPartners,
                                            {
                                                shouldValidate: true,
                                                shouldDirty: true,
                                            }
                                        );

                                    }}
                                    className="absolute top-2 right-2 bg-red-600 text-white size-8 rounded-full flex items-center justify-center transition hover:bg-red-700 cursor-pointer"
                                >
                                    ×
                                </button>

                                <div className="p-2">
                                    <p className="text-xs text-slate-600 truncate">
                                        {fileName}
                                    </p>
                                </div>

                            </div>

                        );

                    })}

                </div>

            ) : (

                <div className="border border-dashed border-slate-300 rounded-xl p-8 text-center text-slate-500">

                    لم تتم إضافة أي شركاء حتى الآن

                </div>

            )}


            {/* Validation */}
            {errors.partners && (
                <p className="text-red-600 text-sm mt-2">
                    {errors.partners.message}
                </p>
            )}

        </div>
    )
}
