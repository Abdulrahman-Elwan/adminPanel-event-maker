// src/Data/Get/About/getPartners.jsx

import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getPartners() {

    try {

        const aboutRef = doc(
            db,
            "site_content",
            "about"
        );

        const snapshot = await getDoc(aboutRef);


        // لا توجد بيانات
        if (!snapshot.exists()) {
            return null;
        }


        const data = snapshot.data();


        return data?.partners || null;

    } catch (error) {

        console.error(
            "Error fetching Partners data:",
            error
        );

        throw error;

    }

}