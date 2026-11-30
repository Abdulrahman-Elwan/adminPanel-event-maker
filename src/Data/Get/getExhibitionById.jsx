// src/Data/Get/getExhibitionById.jsx

import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/firebase";

export default async function getExhibitionById(id) {
    const docRef = doc(db, "exhibitions", id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        throw new Error("Exhibition not found");
    }

    return { id: docSnap.id, ...docSnap.data() };
}