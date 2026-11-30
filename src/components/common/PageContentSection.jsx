import { Link } from "react-router-dom";
import { HiOutlineDocumentText, HiOutlineArrowRight, HiOutlinePencilAlt, HiOutlinePhotograph, HiOutlinePlus, } from "react-icons/hi";
import FormComponentContent from "../forms/FormCommon/FormComponentContent";

export default function PageContentSection({ data, onEdit, pageTitle = "", onCancel, onSaved, breadcrumbPath = "", formProps = {}, pageDescription = "", contentDescription = "", breadcrumbLabel = "",
    sectionBadge = "Content Section",
    contentTitle = "محتوى القسم",
    emptyTitle = "لا يوجد محتوى",
    emptyDescription = "لم تتم إضافة محتوى بعد.",
    imageLabels = [
        "الصورة الرئيسية",
        "الصورة الفرعية الأولى",
        "الصورة الفرعية الثانية",
    ],
    isEditing = false,
    loading = false,
}) {
    return (
        <div className="p-4 md:p-6 space-y-6">
            <div className="space-y-8">

                {/* Header */}
                <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-8 text-white">
                    <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />

                    <div className="relative z-10">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                            <HiOutlineDocumentText size={18} />
                            {sectionBadge}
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
                                Content
                            </span>
                        </div>
                    </div>
                </div>

                {/* Content */}
                {!isEditing ? (
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

                        {/* Top Bar */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 border-b">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900">
                                    {contentTitle}
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    {data ? contentDescription : "لم تتم إضافة محتوى بعد"}
                                </p>
                            </div>

                            <button type="button" onClick={onEdit} disabled={loading}
                                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-br from-slate-500 to-slate-950 text-white px-6 py-3 text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition"
                            >
                                {data ? <HiOutlinePencilAlt size={19} /> : <HiOutlinePlus size={19} />}

                                {loading
                                    ? "جاري التحميل..."
                                    : data ? "تعديل المحتوى" : "إضافة محتوى"
                                }
                            </button>
                        </div>

                        {/* Loading */}
                        {loading ? (
                            <div className="p-12 text-center">
                                <div className="mx-auto w-10 h-10 rounded-full border-4 border-slate-200 border-t-slate-700 animate-spin" />

                                <p className="mt-4 text-sm text-slate-400">
                                    جاري تحميل المحتوى...
                                </p>
                            </div>
                        ) : data ? (
                            <div className="p-6 space-y-8">

                                {/* Images */}
                                <div>
                                    <h3 className="font-bold text-slate-900 mb-4">
                                        الصور
                                    </h3>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                                        {[
                                            {
                                                image: data.main_image,
                                                label: imageLabels[0],
                                            },
                                            {
                                                image: data.secondary_image_1,
                                                label: imageLabels[1],
                                            },
                                            {
                                                image: data.secondary_image_2,
                                                label: imageLabels[2],
                                            },
                                        ].map((item, index) => (
                                            <div key={index}>
                                                <p className="text-sm font-semibold text-slate-700 mb-2">
                                                    {item.label}
                                                </p>

                                                <div className="aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                                                    {item.image?.url ?
                                                        (
                                                            <img src={item.image.url} alt={item.label} className="w-full h-full object-cover" />
                                                        ) :
                                                        (
                                                            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                                                                <HiOutlinePhotograph size={40} />
                                                                <span className="mt-2 text-sm">
                                                                    لا توجد صورة
                                                                </span>
                                                            </div>
                                                        )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Arabic Content */}
                                <ContentPreview title="المحتوى العربي" subtitle="معاينة المحتوى كما سيظهر في الموقع" language="العربية" direction="rtl" content={data.content_ar}
                                />

                                {/* English Content */}
                                <ContentPreview title="English Content" subtitle="Preview of the content as it appears on the website" language="English" direction="ltr" content={data.content_en}
                                />

                            </div>
                        ) : (
                            <div className="p-12 text-center">
                                <HiOutlineDocumentText size={55} className="mx-auto text-slate-300" />
                                <h3 className="mt-4 font-bold text-slate-700">
                                    {emptyTitle}
                                </h3>
                                <p className="mt-2 text-sm text-slate-400">
                                    {emptyDescription}
                                </p>
                            </div>
                        )}
                    </div>
                ) :
                    (
                        <FormComponentContent initialData={data} onCancel={onCancel} onSaved={onSaved} {...formProps} />
                    )}
            </div>
        </div>
    );
}

function ContentPreview({ title, subtitle, language, direction, content, }) {
    return (
        <div>
            <div className="flex items-center justify-between mb-4" dir={direction}>
                <div>
                    <h3 className="font-bold text-slate-900">
                        {title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                        {subtitle}
                    </p>
                </div>
                <span className="text-xs font-medium text-slate-400 bg-slate-100 px-3 py-1.5 rounded-full">
                    {language}
                </span>
            </div>

            <div dir={direction} className="content" dangerouslySetInnerHTML={{ __html: content || "", }} />
        </div>
    );
}