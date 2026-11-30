import { useEffect } from "react";
import { useFormContext, useFieldArray, } from "react-hook-form";
import { HiOutlinePlus, HiOutlineTrash, } from "react-icons/hi";
import OptionalSection from "../ServicesUI/OptionalSection";
import FieldError from "../ServicesUI/FieldError";
import ImageUploader from "../ServicesUI/ImageUploader";
import { inputClass } from "../ServicesUI/formStyles";

export default function ServiceUsageFields({ active, onToggle, }) {
    const { register, control, setValue, watch, getValues, formState: { errors } } = useFormContext();

    const usageImages = watch("content.main.usageFields.images") || [];
    const usageFieldsErrors = errors?.content?.main?.usageFields;

    const { fields: usageItemFields, append: appendUsageItem, remove: removeUsageItem, replace, } = useFieldArray({
        control,
        name: active ? "content.main.usageFields.items" : "__disabled_usageFields",
    });

    useEffect(() => {
        if (!active) return;

        replace(getValues("content.main.usageFields.items") || []);
    }, [active, getValues, replace]);

    return (
        <OptionalSection
            title="Usage Fields"
            description="مجالات الاستخدام والصور والنقاط"
            active={active}
            onToggle={onToggle}
        >
            <div className="space-y-5">

                <ImageUploader
                    title="صور مجالات الاستخدام"
                    images={usageImages}
                    maxImages={2}
                    folder="event-maker/services/usage-fields"
                    onChange={(images) =>
                        setValue(
                            "content.main.usageFields.images",
                            images,
                            {
                                shouldValidate: true,
                                shouldDirty: true,
                            }
                        )
                    }
                />

                <FieldError message={usageFieldsErrors?.images?.message} />

                <div className="space-y-4">

                    {usageItemFields.map((field, index) => {
                        const itemError = usageFieldsErrors?.items?.[index];
                        return (
                            <div key={field.id} className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-700/30">
                                <div className="mb-4 flex items-center justify-between">

                                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                                        النقطة #{index + 1}
                                    </h4>

                                    <button
                                        type="button"
                                        onClick={() => removeUsageItem(index)}
                                        className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                                    >
                                        <HiOutlineTrash className="h-5 w-5" />
                                    </button>

                                </div>

                                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

                                    <div>
                                        <label className="field-label">
                                            النقطة بالعربية
                                        </label>

                                        <input
                                            type="text"
                                            {...register(`content.main.usageFields.items.${index}.ar`)}
                                            placeholder="النقطة بالعربية"
                                            className={inputClass(itemError?.ar)}
                                        />

                                        <FieldError message={itemError?.ar?.message} />
                                    </div>

                                    <div>
                                        <label className="field-label">
                                            النقطة بالإنجليزية
                                        </label>

                                        <input
                                            type="text"
                                            dir="ltr"
                                            {...register(`content.main.usageFields.items.${index}.en`)}
                                            placeholder="Point in English"
                                            className={inputClass(itemError?.en)}
                                        />

                                        <FieldError message={itemError?.en?.message} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                </div>

                <button
                    type="button"
                    onClick={() =>
                        appendUsageItem({
                            ar: "",
                            en: "",
                        })
                    }
                    className="add-button"
                >
                    <HiOutlinePlus className="h-5 w-5" />
                    إضافة نقطة
                </button>

                <FieldError message={usageFieldsErrors?.items?.message} />
            </div>
        </OptionalSection>
    );
}