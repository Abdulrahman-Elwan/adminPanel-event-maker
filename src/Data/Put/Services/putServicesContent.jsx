
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putServicesContent(contentData) {
    const docRef = doc(db, "site_content", "services");

    await setDoc(
        docRef,
        {
            content: {
                content_ar: contentData.content_ar,
                content_en: contentData.content_en,
                main_image: contentData.main_image,
                secondary_image_1: contentData.secondary_image_1,
                secondary_image_2: contentData.secondary_image_2,
            },
        },
        { merge: true }
    );

    return contentData;
}
