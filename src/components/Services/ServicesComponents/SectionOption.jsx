import { HiOutlineCollection } from "react-icons/hi";
import SectionHeader from "../ServicesUI/SectionHeader";
import ServiceIntroduction from "./ServiceIntroduction";
import ServiceGallery from "./ServiceGallery";
import ServiceFeatures from "./ServiceFeatures";
import ServiceUsageFields from "./ServiceUsageFields";
import ServiceCTA from "./ServiceCTA";

export default function ServiceSections({ activeSections, toggleSection,}) {
    return (
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <SectionHeader
                icon={<HiOutlineCollection className="h-5 w-5" />}
                iconClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400"
                title="محتوى الخدمة"
                description="يمكنك إضافة الأقسام التي تحتاجها فقط"
            />

            <div className="space-y-4 p-5 sm:p-6">

                <ServiceIntroduction
                    active={activeSections.introduction}
                    onToggle={() => toggleSection("introduction")}
                />

                <ServiceGallery
                    active={activeSections.gallery}
                    onToggle={() => toggleSection("gallery")}
                />

                <ServiceFeatures
                    active={activeSections.features}
                    onToggle={() => toggleSection("features")}
                />

                <ServiceUsageFields
                    active={activeSections.usageFields}
                    onToggle={() => toggleSection("usageFields")}
                />

                <ServiceCTA
                    active={activeSections.cta}
                    onToggle={() => toggleSection("cta")}
                />

            </div>
        </section>
    );
}