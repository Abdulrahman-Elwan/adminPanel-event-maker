import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/firebase";

export default async function getExhibitionsHero() {
    try {
        const exhibitionsRef = doc(db, "site_content", "exhibitions");
        const snapshot = await getDoc(exhibitionsRef);

        if (!snapshot.exists()) {
            return null;
        }

        return snapshot.data();
    } catch (error) {
        console.error("Error fetching Exhibitions Hero:", error);
        throw error;
    }
}