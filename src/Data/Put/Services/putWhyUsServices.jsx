// src\Data\Put\Services\putWhyUsServices.jsx
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putWhyUsServices(data) {
    const servicesRef = doc(db, "site_content", "services");

    const whyUsData = {
        title: data.title,
        description: data.description,
        features: data.features || [],
        updated_at: serverTimestamp(),
    };

    await setDoc(
        servicesRef,
        {
            whyUs: whyUsData,
        },
        {
            merge: true,
        }
    );

    return whyUsData;
}