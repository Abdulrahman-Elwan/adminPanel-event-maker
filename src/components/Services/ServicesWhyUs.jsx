import PageWhyUs from "../common/pageWhyUs";
import WhyUsForm from "../forms/FormCommon/WhyUsForm";
import getWhyUsServices from "../../Data/Get/Services/getWhyUsServices";
import putWhyUsServices from "../../Data/Put/Services/putWhyUsServices";

export default function ServicesWhyUs() {
    return (
        <PageWhyUs
            getData={getWhyUsServices}
            saveData={putWhyUsServices}
            FormComponent={WhyUsForm}
            breadcrumbTitle="الخدمات"
            breadcrumbLink="/adminPanel/services"
            pageTitle="إدارة لماذا نحن؟"
            pageDescription="إدارة الأسباب والمميزات التي توضح لماذا يختار العملاء خدمات إيفنت ميكر."
            sectionTitle="محتوى لماذا نحن؟"
            emptyDescription="لم تتم إضافة بيانات قسم لماذا نحن بعد."
            arabicFallbackTitle="لماذا نحن؟"
            englishFallbackTitle="Why Us?"
        />
    );
}