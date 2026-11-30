import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getBlogHero() {

    const blogRef = doc(db, "site_content", "blog");
    const blogSnap = await getDoc(blogRef);
    if (!blogSnap.exists()) {
        return null;
    }

    const data = blogSnap.data();
    return {
        hero: data.hero || null,
    };

}
