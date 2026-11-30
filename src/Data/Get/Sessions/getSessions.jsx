// src\Data\Get\Sessions\getSessions.jsx
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getSessions() {
    try {
        const sessionsRef = doc(db, "site_content", "sessions");
        const snapshot = await getDoc(sessionsRef);

        if (!snapshot.exists()) return [];

        const data = snapshot.data();
        const sessions = Array.isArray(data.sessions) ? data.sessions : [];

        return [...sessions].sort((a, b) => {
            const dateA = new Date(a.created_at || 0).getTime();
            const dateB = new Date(b.created_at || 0).getTime();
            return dateB - dateA;
        });
    } catch (error) {
        console.error("Error fetching sessions:", error);
        throw error;
    }
}