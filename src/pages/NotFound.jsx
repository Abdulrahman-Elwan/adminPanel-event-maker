export default function NotFound() {
    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6">
            <div className="max-w-2xl w-full">

                <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-8 md:p-12 text-center">

                    {/* 404 */}
                    <div className="mb-6">
                        <span className="inline-flex items-center justify-center rounded-full text-orange-500 text-5xl font-bold">
                            404
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
                        الصفحة غير موجودة
                    </h1>

                    {/* Description */}
                    <p className="mt-4 text-slate-500 leading-relaxed">
                        يبدو أن الصفحة التي تحاول الوصول إليها غير موجودة
                        أو تم نقلها إلى مكان آخر.
                    </p>

                </div>

            </div>
        </div>
    );
}