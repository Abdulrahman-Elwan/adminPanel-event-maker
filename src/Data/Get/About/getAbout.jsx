import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getAbout() {

    try {

        const aboutRef = doc(
            db,
            "site_content",
            "about"
        );

        const snapshot = await getDoc(aboutRef);

        if (!snapshot.exists()) {

            return null;

        }

        return snapshot.data();

    } catch (error) {

        console.error(
            "Error fetching About data:",
            error
        );

        throw error;

    }

}