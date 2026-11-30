
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";
import { MainHeroSchema } from "../../../schema/Home/mainHero.schema";

export default async function putHomeHero(slides) {
    try {
        const validatedData = MainHeroSchema.parse({ slides });

        const homeRef = doc(db, "site_content", "home");

        await setDoc(
            homeRef,
            {
                hero: {
                    slides: validatedData.slides,
                },
            },
            { merge: true }
        );

        return validatedData.slides;
    } catch (error) {
        console.error("Error saving Home Hero:", error);
        throw error;
    }
}
