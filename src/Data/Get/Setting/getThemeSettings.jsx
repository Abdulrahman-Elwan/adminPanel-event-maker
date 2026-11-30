
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";
import { DEFAULT_THEME, normalizeTheme } from "../../../schema/Setting/themeSettings.schema";

export default async function getThemeSettings() {
    const ref = doc(db, "site_settings", "settings_themes");
    const snapshot = await getDoc(ref);

    if (!snapshot.exists()) {
        return {
            company: { ...DEFAULT_THEME },
            exhibitions: {},
        };
    }

    const data = snapshot.data();

    return {
        company: normalizeTheme(data.company),
        exhibitions: Object.fromEntries(
            Object.entries(data.exhibitions || {}).map(([id, theme]) => [
                id,
                normalizeTheme(theme),
            ])
        ),
    };
}
