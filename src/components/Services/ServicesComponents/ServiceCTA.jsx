import { useFormContext } from "react-hook-form";
import OptionalSection from "../ServicesUI/OptionalSection";
import FieldError from "../ServicesUI/FieldError";
import { textareaClass } from "../ServicesUI/formStyles";

/* CTA Content */
function ServiceCTAContent() {
    const { register, formState: { errors }, } = useFormContext();
    const ctaErrors = errors?.content?.main?.cta;

    return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Arabic */}
            <div>
                <label className="field-label">
                    النص بالعربية
                </label>

                <textarea rows="1"  {...register("content.main.cta.ar")} placeholder="تواصل معنا لمعرفة المزيد..." className={textareaClass(ctaErrors?.ar)} />

                <FieldError message={ctaErrors?.ar?.message} />
            </div>

            {/* English */}
            <div>
                <label className="field-label">
                    النص بالإنجليزية
                </label>

                <textarea rows="1" dir="ltr"  {...register("content.main.cta.en")} placeholder="Contact us to learn more..." className={textareaClass(ctaErrors?.en)} />

                <FieldError message={ctaErrors?.en?.message} />
            </div>
        </div>
    );
}

/* Service CTA */
export default function ServiceCTA({ active, onToggle, }) {
    return (
        <OptionalSection title="CTA" description="النص الخاص بالدعوة لاتخاذ إجراء" active={active} onToggle={onToggle} >
            {active && (
                <ServiceCTAContent />
            )}
        </OptionalSection>
    );
}