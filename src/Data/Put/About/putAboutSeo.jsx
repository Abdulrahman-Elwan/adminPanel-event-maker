// src\Data\Put\About\putAboutSeo.jsx
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putAboutSeo(data) {
    try {
        const aboutRef = doc(db, "site_content", "about");
        const seoData = {
            title: data.title,
            description: data.description,
            keywords: data.keywords,
            updated_at: serverTimestamp(),
        };

        await setDoc(
            aboutRef,
            {seo: seoData,},
            {merge: true,}
        );

        return seoData;

    } catch (error) {
        console.error("Error saving About SEO:", error);
        throw error;
    }
}