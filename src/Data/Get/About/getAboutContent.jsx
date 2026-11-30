import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getAboutContent() {
    const aboutRef = doc(db, "site_content", "about");
    const snapshot = await getDoc(aboutRef);
    if (!snapshot.exists()) return null;

    const data = snapshot.data();
    if (!data.content) return null;

    return {
        id: snapshot.id,
        ...data.content,
    };
}