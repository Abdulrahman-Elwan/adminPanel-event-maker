// src/Data/Put/About/PutHero.jsx

import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putAboutHero(heroData) {
    try {
        const aboutRef = doc(db, "site_content", "about");

        await setDoc(
            aboutRef,
            {
                hero: {
                    ...heroData,
                    updated_at: serverTimestamp(),
                },
            },
            {
                merge: true,
            }
        );

        return true;

    } catch (error) {
        console.error("Error saving Hero:", error);
        throw error;
    }
}