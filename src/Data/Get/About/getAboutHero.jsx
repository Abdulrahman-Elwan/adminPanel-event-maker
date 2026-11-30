// src\Data\Get\About\getAboutHero.jsx

import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getAboutHero() {
    try {
        const aboutRef = doc(db, "site_content", "about");

        const snapshot = await getDoc(aboutRef);

        if (!snapshot.exists()) {
            return null;
        }

        return {
            id: snapshot.id,
            ...snapshot.data(),
        };

    } catch (error) {

        console.error("Error fetching about data:", error);

        throw error;
    }
}