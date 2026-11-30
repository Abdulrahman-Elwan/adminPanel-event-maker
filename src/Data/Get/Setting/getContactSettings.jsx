
import { doc, getDoc } from "firebase/firestore";

import { db } from "../../../firebase/firebase";

import {
    CONTACT_SETTINGS_DEFAULTS,
    normalizeContactSettings,
} from "../../../schema/Setting/contactSettings.schema";

export default async function getContactSettings() {
    try {
        const settingsRef = doc(
            db,
            "site_settings",
            "settings_contact"
        );

        const settingsSnap = await getDoc(settingsRef);

        if (!settingsSnap.exists()) {
            return normalizeContactSettings(
                CONTACT_SETTINGS_DEFAULTS
            );
        }

        return normalizeContactSettings(settingsSnap.data());
    } catch (error) {
        console.error("Error fetching contact settings:", error);
        throw error;
    }
}
