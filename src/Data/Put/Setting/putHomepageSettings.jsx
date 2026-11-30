
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";
import { validateHomepageSettings } from "../../../schema/Setting/homepageSettings.schema";

export default async function putHomepageSettings(settings, exhibitions = []) {
    const normalized = {
        mode: settings.mode,
        exhibition_id: settings.mode === "exhibition" ? settings.exhibition_id : "",
        landing_start_date: settings.mode === "exhibition" ? settings.landing_start_date : "",
    };

    const errors = validateHomepageSettings(normalized, exhibitions);

    if (Object.keys(errors).length) {
        throw new Error(Object.values(errors)[0]);
    }

    const ref = doc(db, "site_settings", "settings_homepage");

    await setDoc(ref, {
        ...normalized,
        updated_at: serverTimestamp(),
    });

    return normalized;
}
