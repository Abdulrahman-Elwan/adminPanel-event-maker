import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getServicesHero() {

    const docRef = doc(db, "site_content", "services");
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) return null;
    const data = docSnap.data();

    return data.hero || null;

}