
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";
import {
    SOCIAL_SETTINGS_DEFAULTS,
    normalizeSocialSettings,
} from "../../../schema/Setting/socialSettings.schema";

export default async function getSocialSettings() {
    try {
        const settingsRef = doc(
            db,
            "site_settings",
            "settings_social"
        );

        const settingsSnap = await getDoc(settingsRef);

        if (!settingsSnap.exists()) {
            return { ...SOCIAL_SETTINGS_DEFAULTS };
        }

        return normalizeSocialSettings(settingsSnap.data());
    } catch (error) {
        console.error("Error fetching social settings:", error);
        throw error;
    }
}
