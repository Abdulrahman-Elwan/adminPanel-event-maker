// src\Data\Get\Contacts\getContactSubmissions.jsx
import {
    collection,
    getDocs,
    orderBy,
    query,
} from "firebase/firestore";

import { db } from "../../../firebase/firebase";

export default async function getContactSubmissions() {
    const submissionsRef = collection(db, "contact_submissions");

    try {
        const submissionsQuery = query(
            submissionsRef,
            orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(submissionsQuery);

        return snapshot.docs.map((document) => ({
            id: document.id,
            ...document.data(),
            contactType: "general",
            registrationType: null,
            exhibition: null,
        }));
    } catch (error) {
        console.error("Error fetching contact submissions:", error);
        throw error;
    }
}
