
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";
import {
    normalizeSocialSettings,
    validateSocialSettings,
} from "../../../schema/Setting/socialSettings.schema";

export default async function putSocialSettings(socialData) {
    const validationError = validateSocialSettings(socialData);

    if (validationError) {
        throw new Error(validationError);
    }

    try {
        const settingsRef = doc(
            db,
            "site_settings",
            "settings_social"
        );

        const normalizedData = normalizeSocialSettings(socialData);

        await setDoc(
            settingsRef,
            {
                ...normalizedData,
                updatedAt: serverTimestamp(),
            },
            { merge: true }
        );

        return normalizedData;
    } catch (error) {
        console.error("Error saving social settings:", error);
        throw error;
    }
}
