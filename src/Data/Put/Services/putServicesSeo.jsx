// src\Data\Put\Services\putServicesSeo.jsx
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putServicesSeo(data) {
    const servicesRef = doc(db, "site_content", "services");
    const seoData = {
        title: data.title,
        description: data.description,
        keywords: data.keywords,
        updated_at: serverTimestamp(),
    };

    await setDoc(
        servicesRef,
        { seo: seoData, },
        { merge: true, }
    );
    return seoData;

}