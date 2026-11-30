// src\components\Abouts\WhyUs.jsx
import PageWhyUs from "../common/pageWhyUs";
import WhyUsForm from "../forms/FormCommon/WhyUsForm";
import getWhyUs from "../../Data/Get/About/getWhyUs";
import putWhyUs from "../../Data/Put/About/putWhyUs";

export default function WhyUs() {
  return (
    <PageWhyUs
      getData={getWhyUs}
      saveData={putWhyUs}
      FormComponent={WhyUsForm}
      breadcrumbTitle="من نحن"
      breadcrumbLink="/adminPanel/about"
      pageTitle="إدارة لماذا إيفنت ميكر؟"
      pageDescription="إدارة الأسباب والمميزات التي توضح لماذا يختار العملاء إيفنت ميكر لتنظيم فعالياتهم."
      sectionTitle="محتوى لماذا إيفنت ميكر؟"
      emptyDescription="لم تتم إضافة بيانات قسم لماذا إيفنت ميكر بعد."
      arabicFallbackTitle="لماذا إيفنت ميكر؟"
      englishFallbackTitle="Why Event Maker?"
    />
  );
}