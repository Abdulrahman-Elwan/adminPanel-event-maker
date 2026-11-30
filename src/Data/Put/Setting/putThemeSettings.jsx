
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";
import { normalizeTheme, validateTheme } from "../../../schema/Setting/themeSettings.schema";

export default async function putThemeSettings({ scope, exhibitionId, theme }) {
    if (!["company", "exhibition"].includes(scope)) {
        throw new Error("نوع الثيم غير صحيح");
    }

    if (scope === "exhibition" && !exhibitionId) {
        throw new Error("يجب اختيار المعرض أولًا");
    }

    const normalizedTheme = normalizeTheme(theme);
    const errors = validateTheme(normalizedTheme);

    if (Object.keys(errors).length) {
        throw new Error(Object.values(errors)[0]);
    }

    const ref = doc(db, "site_settings", "settings_themes");
    const snapshot = await getDoc(ref);
    const currentData = snapshot.exists() ? snapshot.data() : {};

    const updatedData = {
        company: normalizeTheme(currentData.company),
        exhibitions: { ...(currentData.exhibitions || {}) },
        updated_at: serverTimestamp(),
    };

    if (scope === "company") {
        updatedData.company = normalizedTheme;
    } else {
        updatedData.exhibitions[exhibitionId] = normalizedTheme;
    }

    await setDoc(ref, updatedData, { merge: false });

    return updatedData;
}
