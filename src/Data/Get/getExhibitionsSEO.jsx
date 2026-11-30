import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/firebase";

export default async function getExhibitionsSEO() {
    try {
        const exhibitionsRef = doc(db, "site_content", "exhibitions");
        const exhibitionsSnap = await getDoc(exhibitionsRef);

        if (!exhibitionsSnap.exists()) {
            return null;
        }

        const data = exhibitionsSnap.data();

        return data.seo || null;

    } catch (error) {
        console.error("Error fetching Exhibitions SEO:", error);
        throw error;
    }

}