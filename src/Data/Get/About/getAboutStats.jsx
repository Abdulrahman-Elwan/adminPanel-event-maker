// src/Data/Get/About/getAboutStats.jsx

import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getAboutStats() {
    const aboutRef = doc(db, "site_content", "about");
    const snapshot = await getDoc(aboutRef);

    if (!snapshot.exists()) return null;

    const data = snapshot.data();
    return {
        id: snapshot.id,
        stats: data?.stats || null,
    };

}