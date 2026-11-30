import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getWhyUsServices() {
    try {
        const servicesRef = doc(db, "site_content", "services");
        const servicesSnap = await getDoc(servicesRef);

        if (!servicesSnap.exists()) {
            return null;
        }

        const data = servicesSnap.data();

        return data.whyUs || null;

    } catch (error) {
        console.error("Error fetching Services Why Us:", error);
        throw error;
    }
}