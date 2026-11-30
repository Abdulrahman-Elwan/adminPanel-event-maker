
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";
import {
    COMPANY_PROFILE_DEFAULTS,
    normalizeCompanyProfile,
} from "../../../schema/Setting/companyProfile.schema";

export default async function getCompanyProfile() {
    try {
        const profileRef = doc(
            db,
            "site_settings",
            "settings_company_profile"
        );

        const profileSnap = await getDoc(profileRef);

        if (!profileSnap.exists()) {
            return { ...COMPANY_PROFILE_DEFAULTS };
        }

        return normalizeCompanyProfile(profileSnap.data());
    } catch (error) {
        console.error("Error fetching company profile:", error);
        throw error;
    }
}
