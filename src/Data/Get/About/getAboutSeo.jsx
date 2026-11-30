import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getAboutSeo() {
    try {
        const aboutRef = doc(db, "site_content", "about");
        const aboutSnap = await getDoc(aboutRef);

        if (!aboutSnap.exists()) {
            return null;
        }

        const data = aboutSnap.data();

        return data.seo || null;

    } catch (error) {
        console.error("Error fetching About SEO:", error);
        throw error;
    }
}