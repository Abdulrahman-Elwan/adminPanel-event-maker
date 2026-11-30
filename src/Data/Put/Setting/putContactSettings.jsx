
import {
    doc,
    serverTimestamp,
    setDoc,
} from "firebase/firestore";

import { db } from "../../../firebase/firebase";

import {
    validateContactSettings,
    normalizeContactSettings,
} from "../../../schema/Setting/contactSettings.schema";

export default async function putContactSettings(contactData) {
    const validationError = validateContactSettings(contactData);

    if (validationError) {
        throw new Error(validationError);
    }

    try {
        const settingsRef = doc(
            db,
            "site_settings",
            "settings_contact"
        );

        const normalizedData = normalizeContactSettings(contactData);

        await setDoc(
            settingsRef,
            {
                ...normalizedData,
                updatedAt: serverTimestamp(),
            },
            {
                merge: true,
            }
        );

        return normalizedData;
    } catch (error) {
        console.error("Error saving contact settings:", error);
        throw error;
    }
}
