// src\Data\Put\Setting\putCompanyProfile.jsx
import {
    doc,
    serverTimestamp,
    setDoc,
} from "firebase/firestore";
import { db } from "../../../firebase/firebase";
import {
    normalizeCompanyProfile,
    validateCompanyProfile,
} from "../../../schema/Setting/companyProfile.schema";

export default async function putCompanyProfile(profileData) {
    const validationError = validateCompanyProfile(profileData);

    if (validationError) {
        throw new Error(validationError);
    }

    try {
        const profileRef = doc(
            db,
            "site_settings",
            "settings_company_profile"
        );

        const normalizedData = normalizeCompanyProfile(profileData);

        await setDoc(profileRef, {
            ...normalizedData,
            updatedAt: serverTimestamp(),
        });

        return normalizedData;
    } catch (error) {
        console.error("Error saving company profile:", error);
        throw error;
    }
}
