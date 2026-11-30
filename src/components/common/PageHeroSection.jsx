import { Link } from "react-router-dom";
import { HiOutlinePhotograph, HiOutlineArrowRight, HiOutlinePencilAlt, } from "react-icons/hi";

export default function PageHeroSection({ data, loading = false, isEditing = false, onEdit, onCancel, onSaved, FormComponent, formProps = {}, pageTitle = "", pageDescription = "", breadcrumbPath = "", breadcrumbLabel = "", previewLabelAr = "", previewLabelEn = "", contentTitle = "محتوى Hero", contentDescription = "", }) {
    return (
        <div className="p-4 md:p-6 space-y-6">
            <div className="space-y-8">
                {/* Header */}
                <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-8 text-white">
                    <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />

                    <div className="relative z-10">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                            <HiOutlinePhotograph size={18} />
                            Hero Section
                        </span>

                        <h1 className="mt-4 text-3xl md:text-4xl font-bold">
                            {pageTitle}
                        </h1>

                        <p className="mt-3 text-slate-300 max-w-2xl">
                            {pageDescription}
                        </p>

                        {/* Breadcrumb */}
                        <div className="flex items-center gap-2 text-sm text-slate-300 mt-4">
                            <Link to={breadcrumbPath} className="hover:text-white transition text-orange-500 text-[16px]">
                                {breadcrumbLabel}
                            </Link>
                            <HiOutlineArrowRight />
                            <span className="text-white">
                                Hero Section
                            </span>
                        </div>
                    </div>
                </div>

                {/* Content */}
                {!isEditing ?
                    (
                        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                            {/* Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 border-b">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-900">
                                        {contentTitle}
                                    </h2>

                                    <p className="text-sm text-slate-500 mt-1">
                                        {contentDescription}
                                    </p>
                                </div>

                                <button type="button" onClick={onEdit} disabled={loading}
                                    className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-br from-slate-500 to-slate-950 text-white px-6 py-3 text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition"
                                >
                                    <HiOutlinePencilAlt size={19} />
                                    {loading ? "جاري التحميل..." : "تعديل Hero"}
                                </button>
                            </div>

                            {/* Preview */}
                            {data ?
                                (
                                    <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                                        {/* Arabic */}
                                        <HeroPreview data={data} direction="rtl" language="ar" label={previewLabelAr} />

                                        {/* English */}
                                        <HeroPreview data={data} direction="ltr" language="en" label={previewLabelEn} />
                                    </div>
                                )
                                :
                                (
                                    <div className="p-12 text-center">
                                        <HiOutlinePhotograph size={55} className="mx-auto text-slate-300" />

                                        <h3 className="mt-4 font-bold text-slate-700">
                                            لم يتم تحميل بيانات Hero
                                        </h3>

                                        <p className="mt-2 text-sm text-slate-400">
                                            اضغط على "تعديل Hero" لتحميل البيانات الحالية.
                                        </p>
                                    </div>
                                )}
                        </div>
                    )
                    :
                    (
                        <FormComponent initialData={data} onCancel={onCancel} onSaved={onSaved} {...formProps} />
                    )}
            </div>
        </div>
    );
}

function HeroPreview({ data, direction, language, label, }) {
    const isArabic = language === "ar";

    return (
        <div dir={direction}>
            <p className="text-sm font-semibold text-slate-700 mb-3">
                {label}
            </p>

            <div className="relative min-h-105 rounded-3xl overflow-hidden bg-slate-900">

                {/* Background */}
                {data?.image?.url ?
                    (
                        <img src={data.image.url} alt="Hero Preview" className="absolute inset-0 w-full h-full object-cover" />
                    ) :
                    (
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                            <div className="text-center text-slate-400">
                                <HiOutlinePhotograph size={55} className="mx-auto" />

                                <p className="mt-3 text-sm">
                                    {isArabic ? "لا توجد صورة Hero" : "No Hero Image"}
                                </p>
                            </div>
                        </div>
                    )
                }

                {/* Overlay */}
                <div className="absolute inset-0 bg-slate-950/60" />

                {/* Content */}
                <div className="relative z-10 min-h-105 flex items-center">
                    <div className="w-full px-8 md:px-14 py-12">
                        <div className="max-w-3xl">

                            <span className="inline-flex items-center rounded-full bg-white/10 border border-white/10 backdrop-blur-sm px-4 py-2 text-sm text-slate-200">
                                {label}
                            </span>

                            <h2 className="mt-5 text-3xl md:text-5xl font-bold text-white leading-tight">
                                {data?.title?.[language] || (isArabic ? "عنوان Hero" : "Hero Title")}
                            </h2>

                            <p className="mt-5 text-base md:text-lg text-slate-200 leading-8 max-w-2xl">
                                {data?.description?.[language] || (isArabic ? "وصف Hero سيظهر هنا..." : "Hero description will appear here...")}
                            </p>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}