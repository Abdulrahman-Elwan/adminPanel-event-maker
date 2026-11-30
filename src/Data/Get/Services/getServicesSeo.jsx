import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getServicesSeo() {
    try {
        const servicesRef = doc(db, "site_content", "services");
        const servicesSnap = await getDoc(servicesRef);

        if (!servicesSnap.exists()) {
            return null;
        }

        const data = servicesSnap.data();

        return data.seo || null;

    } catch (error) {
        console.error("Error fetching Services SEO:", error);
        throw error;
    }
}