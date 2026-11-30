import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getServices() {
    const docRef = doc(db, "site_content", "services");

    try {
        const snapshot = await getDoc(docRef);
        if (!snapshot.exists()) {
            return [];
        }

        const data = snapshot.data();
        if (!Array.isArray(data?.services)) {
            return [];
        }

        return data.services;
    } catch (error) {
        console.error("Error fetching services:", error);
        throw error;
    }
}