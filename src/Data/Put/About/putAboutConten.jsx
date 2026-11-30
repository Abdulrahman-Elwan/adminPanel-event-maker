// src\Data\Put\About\putAboutConten.jsx
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putAboutContent(contentData) {
    const aboutRef = doc(db, "site_content", "about");
    await updateDoc(aboutRef, {
        content: {
            content_ar: contentData.content_ar,
            content_en: contentData.content_en,
            main_image: contentData.main_image,
            secondary_image_1: contentData.secondary_image_1,
            secondary_image_2: contentData.secondary_image_2,
        },
    });

    return true;
}