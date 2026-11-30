import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getBlogSeo() {

    const blogRef = doc(db, "site_content", "blog");
    const blogSnap = await getDoc(blogRef);
    if (!blogSnap.exists()) {
        return null;
    }
    const data = blogSnap.data();

    return data.seo || null;

}
