import {
    doc,
    setDoc,
    serverTimestamp,
} from "firebase/firestore";

import { db } from "../../firebase/firebase";

export default async function putExhibitionsHero(heroData) {
    try {
        const exhibitionsRef = doc(db, "site_content", "exhibitions");

        await setDoc(
            exhibitionsRef,
            {
                hero: {
                    ...heroData,
                    updated_at: serverTimestamp(),
                },
            },
            { merge: true }
        );

        return true;
    } catch (error) {
        console.error("Error saving Exhibitions Hero:", error);
        throw error;
    }
}