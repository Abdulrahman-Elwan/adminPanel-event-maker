// src\Data\Put\Sessions\putSessions.jsx
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putSessions(data, sessionId = null) {
    const sessionsRef = doc(db, "site_content", "sessions");
    const snapshot = await getDoc(sessionsRef);

    const existingSessions = snapshot.exists()
        ? snapshot.data().sessions || []
        : [];

    const sessionData = {
        title: {
            ar: data.title.ar.trim(),
            en: data.title.en.trim(),
        },
        youtubeUrl: data.youtubeUrl.trim(),
        poster: {
            url: data.poster.url,
            public_id: data.poster.public_id,
        },
        updated_at: new Date().toISOString(),
    };

    let updatedSessions;

    if (sessionId) {
        const sessionExists = existingSessions.some(
            (session) => session.id === sessionId
        );

        if (!sessionExists) {
            throw new Error("الجلسة المطلوب تعديلها غير موجودة.");
        }

        updatedSessions = existingSessions.map((session) =>
            session.id === sessionId
                ? { ...session, ...sessionData }
                : session
        );
    } else {
        const newSession = {
            ...sessionData,
            id: crypto.randomUUID(),
            created_at: new Date().toISOString(),
        };

        updatedSessions = [...existingSessions, newSession];
    }

    await setDoc(
        sessionsRef,
        {
            sessions: updatedSessions,
            updated_at: serverTimestamp(),
        },
        { merge: true }
    );

    return sessionId
        ? updatedSessions.find((session) => session.id === sessionId)
        : updatedSessions[updatedSessions.length - 1];
}