import {useFormContext,Controller,} from "react-hook-form";
import ReactQuill from "react-quill-new";
import OptionalSection from "../ServicesUI/OptionalSection";
import FieldError from "../ServicesUI/FieldError";
import { inputClass } from "../ServicesUI/formStyles";
import ImageUploader from "../ServicesUI/ImageUploader";

{/* Quill Configuration */}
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
const quillFormats = ["header","bold","italic","underline","strike","list","background","color","align","blockquote","link"];

{/* Introduction Content */}
function ServiceIntroductionContent() {
    const {register,control,setValue,watch,formState: { errors },} = useFormContext();
    const introductionImages =watch("content.main.introduction.images") || [];
    const introductionErrors =errors?.content?.main?.introduction;

    return (
        <div className="space-y-5">

            {/* Introduction Titles */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {/* Arabic*/}
                <div>
                    <label className="field-label">
                        العنوان بالعربية
                    </label>

                    <input
                        type="text"
                        {...register("content.main.introduction.title.ar")}
                        placeholder="عنوان المقدمة بالعربية"
                        className={inputClass(introductionErrors?.title?.ar)}
                    />

                    <FieldError message={introductionErrors?.title?.ar?.message}/>
                </div>

                {/* English */}
                <div>
                    <label className="field-label">
                        العنوان بالإنجليزية
                    </label>

                    <input
                        type="text"
                        dir="ltr"
                        {...register("content.main.introduction.title.en")}
                        placeholder="Introduction title"
                        className={inputClass(introductionErrors?.title?.en)}
                    />

                    <FieldError message={introductionErrors?.title?.en?.message}/>
                </div>
            </div>

            {/* Introduction Description */}
            <div className="grid grid-cols-1 gap-6">
                {/* Arabic Description */}
                <div>
                    <label className="field-label">
                        الوصف بالعربية
                    </label>

                    <div className="about-quill description-ar">

                        <Controller
                            name="content.main.introduction.description.ar"
                            control={control}
                            render={({ field }) => (
                                <ReactQuill
                                    theme="snow"
                                    value={field.value || ""}
                                    onChange={field.onChange}
                                    modules={quillModules}
                                    formats={quillFormats}
                                    placeholder="وصف المقدمة بالعربية..."
                                />
                            )}
                        />

                        <FieldError message={introductionErrors?.description?.ar?.message}/>
                    </div>
                </div>


                {/* =================================================
                    English Description
                ================================================= */}

                <div>

                    <label className="field-label">
                        الوصف بالإنجليزية
                    </label>

                    <div
                        dir="ltr"
                        className="about-quill"
                    >

                        <Controller
                            name="content.main.introduction.description.en"
                            control={control}
                            render={({ field }) => (
                                <ReactQuill
                                    theme="snow"
                                    value={field.value || ""}
                                    onChange={field.onChange}
                                    modules={quillModules}
                                    formats={quillFormats}
                                    placeholder="Introduction description..."
                                />
                            )}
                        />

                        <FieldError
                            message={
                                introductionErrors
                                    ?.description
                                    ?.en
                                    ?.message
                            }
                        />

                    </div>

                </div>

            </div>

            {/* Introduction Images */}

            <ImageUploader
                title="صور المقدمة"
                images={introductionImages}
                maxImages={2}
                folder="event-maker/services/introduction"
                onChange={(images) =>
                    setValue(
                        "content.main.introduction.images",
                        images,
                        {
                            shouldValidate: true,
                            shouldDirty: true,
                        }
                    )
                }
            />

            <FieldError message={introductionErrors?.images?.message}/>
        </div>
    );
}

{/*Service Introduction*/}
export default function ServiceIntroduction({active,onToggle,}) {
    return (
        <OptionalSection title="Introduction" description="عنوان ووصف وصور المقدمة" active={active} onToggle={onToggle} >

            {active && (
                <ServiceIntroductionContent />
            )}

        </OptionalSection>
    );
}