
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getHomeSeo() {
    try {
        const homeRef = doc(db, "site_content", "home");
        const homeSnap = await getDoc(homeRef);

        if (!homeSnap.exists()) {
            return null;
        }

        const data = homeSnap.data();

        return data.seo || null;
    } catch (error) {
        console.error("Error fetching Home SEO:", error);
        throw error;
    }
}
