// src/Data/Get/About/getWhyUs.jsx

import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getWhyUs() {
    const aboutRef = doc(db, "site_content", "about");
    const aboutSnap = await getDoc(aboutRef);

    if (!aboutSnap.exists()) {
        return null;
    }

    const data = aboutSnap.data();
    return data?.whyUs || null;
}