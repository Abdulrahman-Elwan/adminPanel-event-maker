import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getServicesContent() {
    const servicesRef = doc(db, "site_content", "services");
    const snapshot = await getDoc(servicesRef);
    if (!snapshot.exists()) return null;
    const data = snapshot.data();

    if (!data.content) return null;

    return {
        id: snapshot.id,
        ...data.content,
    };
}