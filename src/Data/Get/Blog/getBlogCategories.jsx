import { collection, getDocs } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function getBlogCategories() {
    try {
        const categoriesRef = collection(db, "blog_categories");
        const categoriesSnap = await getDocs(categoriesRef);
        const categories = categoriesSnap.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));

        return categories;
    } catch (error) {
        console.error("Error fetching blog categories:", error);
        throw error;
    }
}
