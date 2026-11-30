// src/Data/Put/About/putTeam.jsx

import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putTeam(data) {
    const aboutRef = doc(db, "site_content", "about");
    const teamData = {
        title: {
            ar: data.title?.ar || "",
            en: data.title?.en || "",
        },
        description: {
            ar: data.description?.ar || "",
            en: data.description?.en || "",
        },
        members: data.members || [],
        updated_at: serverTimestamp(),
    };

    await setDoc(aboutRef,
        { team: teamData, },
        { merge: true, }
    );

    return teamData;
}