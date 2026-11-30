// src\Data\Put\Services\putServicesHero.jsx
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putServicesHero(heroData) {
    const docRef = doc(db, "site_content", "services");
    await setDoc(
        docRef,
        { hero: heroData, },
        { merge: true }
    );

    return heroData;
}