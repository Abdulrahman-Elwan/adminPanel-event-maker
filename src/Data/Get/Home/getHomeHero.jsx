
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getHomeHero() {
    try {
        const homeRef = doc(db, "site_content", "home");
        const homeSnap = await getDoc(homeRef);

        if (!homeSnap.exists()) {
            return [];
        }

        const data = homeSnap.data();
        return Array.isArray(data.hero?.slides) ? data.hero.slides : [];
    } catch (error) {
        console.error("Error fetching Home Hero:", error);
        throw error;
    }
}
