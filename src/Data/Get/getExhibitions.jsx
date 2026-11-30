// src\Data\Get\getExhibitions.jsx

import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/firebase";

export default async function getExhibitions() {
    const querySnapshot = await getDocs(collection(db, "exhibitions"));
    const exhibitionsData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    }));
    return exhibitionsData;

}