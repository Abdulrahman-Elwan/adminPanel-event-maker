import {
    addDoc,
    collection,
    serverTimestamp,
} from "firebase/firestore";

import { db } from "../../firebase/firebase";

export default async function putExhibitionSeries(data) {
    try {
        const seriesRef = collection(db, "exhibition_series");

        const seriesData = {
            title: {
                ar: data.title.ar.trim(),
                en: data.title.en.trim(),
            },

            is_active: true,

            created_at: serverTimestamp(),
            updated_at: serverTimestamp(),
        };

        const docRef = await addDoc(seriesRef, seriesData);

        return {
            id: docRef.id,
            ...seriesData,
        };
    } catch (error) {
        console.error("Error creating exhibition series:", error);
        throw error;
    }
}