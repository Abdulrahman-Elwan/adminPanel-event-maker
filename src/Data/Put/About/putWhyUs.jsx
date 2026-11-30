// src/Data/Put/About/putWhyUs.jsx

import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putWhyUs(data) {
    const aboutRef = doc(db, "site_content", "about");

    const whyUsData = {
        title: data.title,
        description: data.description,
        features: data.features || [],
        updated_at: serverTimestamp(),
    };

    await setDoc(aboutRef,
        { whyUs: whyUsData, },
        { merge: true, }
    );
    return whyUsData;
}