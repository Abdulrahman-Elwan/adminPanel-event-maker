// src/Data/Put/About/putPartners.jsx

import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putPartners(data) {

    try {

        const aboutRef = doc(db, "site_content", "about");

        const partnersData = {

            title: {
                ar: data.title?.ar || "",
                en: data.title?.en || "",
            },

            description: {
                ar: data.description?.ar || "",
                en: data.description?.en || "",
            },

            // الجهات الحكومية والرسمية
            official: Array.isArray(data.official)
                ? data.official
                : [],

            // شركاء النجاح والجهات الأخرى
            others: Array.isArray(data.others)
                ? data.others
                : [],

            updated_at: serverTimestamp(),

        };


        await setDoc(
            aboutRef,
            {
                partners: partnersData,
            },
            {
                merge: true,
            }
        );


        return partnersData;

    } catch (error) {

        console.error(
            "Error saving Partners data:",
            error
        );

        throw error;

    }

}