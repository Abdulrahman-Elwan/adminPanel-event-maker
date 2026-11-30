// src\Data\Put\putExhibitionsSEO.jsx
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/firebase";

export default async function putExhibitionsSEO(data) {
    try {
        const exhibitionsRef = doc(db, "site_content", "exhibitions");

        const seoData = {
            title: data.title,
            description: data.description,
            keywords: data.keywords,
            updated_at: serverTimestamp(),
        };

        await setDoc(
            exhibitionsRef,
            {
                seo: seoData,
            },
            {
                merge: true,
            }
        );

        return seoData;

    } catch (error) {
        console.error("Error saving Exhibitions SEO:", error);
        throw error;
    }

}