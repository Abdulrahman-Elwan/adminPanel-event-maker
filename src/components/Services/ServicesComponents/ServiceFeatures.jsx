import { useFormContext, useFieldArray, } from "react-hook-form";
import {
    HiOutlinePlus, HiOutlineTrash,
} from "react-icons/hi";
import OptionalSection from "../ServicesUI/OptionalSection";
import FieldError from "../ServicesUI/FieldError";
import { inputClass, textareaClass, } from "../ServicesUI/formStyles";

/* Features Content */
function ServiceFeaturesContent() {
    const { register, control, formState: { errors }, } = useFormContext();
    const { fields: featureFields, append: appendFeature, remove: removeFeature, } = useFieldArray({
        control,
        name: "content.main.features.items",
    });
    const featuresErrors = errors?.content?.main?.features;

    return (
        <div className="space-y-5">
            {/* Section Titles */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {/* Arabic Title */}
                <div>
                    <label className="field-label">
                        عنوان القسم بالعربية
                    </label>

                    <input type="text" {...register("content.main.features.title.ar")} placeholder="مميزات الخدمة" className={inputClass(featuresErrors?.title?.ar)} />

                    <FieldError message={featuresErrors?.title?.ar?.message} />
                </div>

                {/* English Title */}
                <div>
                    <label className="field-label">
                        عنوان القسم بالإنجليزية
                    </label>

                    <input type="text" dir="ltr" {...register("content.main.features.title.en")} placeholder="Service Features" className={inputClass(featuresErrors?.title?.en)} />

                    <FieldError message={featuresErrors?.title?.en?.message} />
                </div>
            </div>

            {/* Section Descriptions*/}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {/* Arabic Description*/}
                <div>
                    <label className="field-label">
                        وصف القسم بالعربية
                    </label>

                    <textarea rows="4" {...register("content.main.features.description.ar")} placeholder="وصف مميزات الخدمة..." className={textareaClass(featuresErrors?.description?.ar)} />

                    <FieldError message={featuresErrors?.description?.ar?.message} />
                </div>

                {/* English Description */}
                <div>
                    <label className="field-label">
                        وصف القسم بالإنجليزية
                    </label>

                    <textarea rows="4" dir="ltr"  {...register("content.main.features.description.en")} placeholder="Description of service features..." className={textareaClass(featuresErrors?.description?.en)} />

                    <FieldError message={featuresErrors?.description?.en?.message} />
                </div>
            </div>

            {/* Feature Cards */}
            <div className="space-y-4">
                {featureFields.map((field, index) => {
                    const itemError = featuresErrors?.items?.[index];

                    return (
                        <div key={field.id} className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-700/30" >

                            {/* Card Header */}
                            <div className="mb-4 flex items-center justify-between">
                                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                                    الكارت #{index + 1}
                                </h4>

                                <button type="button" className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                                    onClick={() =>
                                        removeFeature(index)
                                    }
                                >
                                    <HiOutlineTrash className="h-5 w-5" />
                                </button>
                            </div>

                            {/* Card Content */}
                            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                                {/* Arabic*/}
                                <div>
                                    <label className="field-label">
                                        النص بالعربية
                                    </label>

                                    <textarea
                                        rows="1"
                                        {...register(`content.main.features.items.${index}.ar`)}
                                        placeholder="نص الكارت بالعربية..."
                                        className={textareaClass(itemError?.ar)}
                                    />

                                    <FieldError message={itemError?.ar?.message} />
                                </div>

                                {/* English*/}
                                <div>
                                    <label className="field-label">
                                        النص بالإنجليزية
                                    </label>

                                    <textarea
                                        rows="1"
                                        dir="ltr"
                                        {...register(`content.main.features.items.${index}.en`)}
                                        placeholder="Feature text..."
                                        className={textareaClass(itemError?.en)}
                                    />

                                    <FieldError message={itemError?.en?.message} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Add Feature*/}
            <button type="button" className="add-button"
                onClick={() =>
                    appendFeature({
                        ar: "",
                        en: "",
                    })
                }
            >
                <HiOutlinePlus className="h-5 w-5" />
                إضافة كارت
            </button>

            {/* Array Error */}
            <FieldError message={featuresErrors?.items?.message} />
        </div>
    );
}

/* Service Features */
export default function ServiceFeatures({ active, onToggle, }) {
    return (
        <OptionalSection title="Features" description="مميزات الخدمة والكروت" active={active} onToggle={onToggle} >

            {active && (
                <ServiceFeaturesContent />
            )}

        </OptionalSection>
    );
}