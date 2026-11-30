// src\Data\Get\Contacts\getExhibitionRegistrations.jsx
import {
    collection,
    getDocs,
    orderBy,
    query,
} from "firebase/firestore";

import { db } from "../../../firebase/firebase";

export default async function getExhibitionRegistrations() {
    const registrationsRef = collection(db, "exhibition_registrations");

    try {
        const registrationsQuery = query(
            registrationsRef,
            orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(registrationsQuery);

        return snapshot.docs.map((document) => ({
            id: document.id,
            ...document.data(),
            contactType: "registration",
        }));
    } catch (error) {
        console.error("Error fetching exhibition registrations:", error);
        throw error;
    }
}
