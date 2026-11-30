import { Controller, useFormContext,} from "react-hook-form";
import ReactQuill from "react-quill-new";
import { HiOutlineInformationCircle } from "react-icons/hi";
import SectionHeader from "../ServicesUI/SectionHeader"
import { inputClass, textareaClass } from "../ServicesUI/formStyles";
import FieldError from "../ServicesUI/FieldError"

const quillModules = {
    toolbar: [
        [{ header: [2, 3, 4, 5, 6, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ list: "ordered" }, { list: "bullet" }],
        [{ color: [] }, { background: [] }],
        [{ align: [] }],
        ["blockquote"],
        ["link"],
        ["clean"],
    ],
};
const quillFormats = ["header", "bold", "italic", "underline", "strike", "list", "background", "color", "align", "blockquote", "link",];

export default function ServiceBasicInfo() {
    const { register, control, formState: { errors }, } = useFormContext();

    return (
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">

            <SectionHeader
                icon={<HiOutlineInformationCircle className="h-5 w-5" />}
                iconClass="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                title="المعلومات الأساسية"
                description="البيانات الأساسية الخاصة بالخدمة"
            />

            <div className="space-y-5 p-5 sm:p-6">

                {/* Service Name */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    {/* Arabic */}
                    <div>
                        <label className="field-label">
                            اسم الخدمة بالعربية{" "}
                            <span className="text-red-500">*</span>
                        </label>

                        <input type="text" {...register("title.ar")} placeholder="مثال: تصميم وتنفيذ الأجنحة" className={inputClass(errors?.title?.ar)} />

                        <FieldError message={errors?.title?.ar?.message} />
                    </div>

                    {/* English */}
                    <div>
                        <label className="field-label">
                            اسم الخدمة بالإنجليزية{" "}
                            <span className="text-red-500">*</span>
                        </label>

                        <input type="text" dir="ltr" {...register("title.en")} placeholder="Example: Booth Design & Execution" className={inputClass(errors?.title?.en)} />

                        <FieldError message={errors?.title?.en?.message} />
                    </div>
                </div>

                {/* Slug */}
                <div>
                    <label className="field-label">
                        Slug{" "}
                        <span className="text-red-500">*</span>
                    </label>

                    <input type="text" dir="ltr" {...register("slug")} placeholder="booth-design-execution" className={inputClass(errors?.slug)} />

                    <p className="field-hint">
                        يستخدم في رابط صفحة الخدمة.
                    </p>

                    <FieldError message={errors?.slug?.message} />
                </div>

                {/* Short Description */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    {/* Arabic */}
                    <div>
                        <label className="field-label">
                            الوصف المختصر بالعربية{" "}
                            <span className="text-red-500">*</span>
                        </label>

                        <textarea rows="1" {...register("shortDescription.ar")} placeholder="اكتب وصفًا مختصرًا للخدمة..." className={textareaClass(errors?.shortDescription?.ar)} />

                        <FieldError message={errors?.shortDescription?.ar?.message} />
                    </div>

                    {/* English */}
                    <div>
                        <label className="field-label">
                            الوصف المختصر بالإنجليزية{" "}
                            <span className="text-red-500">*</span>
                        </label>

                        <textarea rows="1" dir="ltr" {...register("shortDescription.en")} placeholder="Write a short description..." className={textareaClass(errors?.shortDescription?.en)} />

                        <FieldError message={errors?.shortDescription?.en?.message} />
                    </div>
                </div>

                {/* Main Description */}
                <div className="grid grid-cols-1 gap-6">
                    {/* Arabic */}
                    <div>
                        <label className="field-label">
                            الوصف الرئيسي بالعربية{" "}
                            <span className="text-red-500">*</span>
                        </label>

                        <div className="about-quill description-ar">
                            <Controller
                                name="mainDescription.ar"
                                control={control}
                                render={({ field }) => (
                                    <ReactQuill theme="snow" value={field.value || ""} onChange={field.onChange} modules={quillModules} formats={quillFormats} placeholder="اكتب الوصف الرئيسي للخدمة..." />
                                )}
                            />

                            <FieldError message={errors?.mainDescription?.ar?.message} />
                        </div>
                    </div>

                    {/* English */}
                    <div>
                        <label className="field-label">
                            الوصف الرئيسي بالإنجليزية{" "}
                            <span className="text-red-500">*</span>
                        </label>

                        <div dir="ltr" className="about-quill" >
                            <Controller
                                name="mainDescription.en"
                                control={control}
                                render={({ field }) => (
                                    <ReactQuill theme="snow" value={field.value || ""} onChange={field.onChange} modules={quillModules} formats={quillFormats} placeholder="Write the main service description..." />
                                )}
                            />

                            <FieldError message={errors?.mainDescription?.en?.message} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}