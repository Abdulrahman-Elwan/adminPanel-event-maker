
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";
import { DEFAULT_HOMEPAGE_SETTINGS } from "../../../schema/Setting/homepageSettings.schema";

export default async function getHomepageSettings() {
    const ref = doc(db, "site_settings", "settings_homepage");
    const snapshot = await getDoc(ref);

    if (!snapshot.exists()) {
        return { ...DEFAULT_HOMEPAGE_SETTINGS };
    }

    const data = snapshot.data();

    return {
        mode: data.mode === "exhibition" ? "exhibition" : "company",
        exhibition_id: data.exhibition_id || "",
        landing_start_date: data.landing_start_date || "",
    };
}
