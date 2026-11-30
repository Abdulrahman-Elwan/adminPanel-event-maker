// src/Data/Put/About/putAboutStats.jsx

import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putAboutStats(data) {
    const aboutRef = doc(db, "site_content", "about");
    const statsData = {
        title: data.title,
        description: data.description,
        stats: data.stats || [],
        updated_at: serverTimestamp(),
    };
    await setDoc(aboutRef,
        { stats: statsData, },
        { merge: true, }
    );

    return statsData;
}