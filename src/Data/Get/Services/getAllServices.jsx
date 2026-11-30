import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getAllServices() {
    try {
        const servicesRef = doc(db, "site_content", "services");
        const servicesSnap = await getDoc(servicesRef);

        if (!servicesSnap.exists()) {
            return null;
        }

        const data = servicesSnap.data();

        return {
            hero: data.hero || {},
            content: data.content || {},
            seo: data.seo || {},
            whyUs: data.whyUs || {},
            services: data.services || [],
        };

    } catch (error) {
        console.error("Error fetching Services data:", error);
        throw error;
    }

}