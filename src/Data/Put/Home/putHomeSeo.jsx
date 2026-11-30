
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putHomeSeo(data) {
    try {
        const homeRef = doc(db, "site_content", "home");

        const seoData = {
            title: data.title,
            description: data.description,
            keywords: data.keywords,
            updated_at: serverTimestamp(),
        };

        await setDoc(
            homeRef,
            {
                seo: seoData,
            },
            {
                merge: true,
            }
        );

        return seoData;
    } catch (error) {
        console.error("Error saving Home SEO:", error);
        throw error;
    }
}
