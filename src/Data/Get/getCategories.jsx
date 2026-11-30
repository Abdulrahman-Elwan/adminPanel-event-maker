import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/firebase";

export default async function getCategoriesData() {
        const querySnapshot = await getDocs(
            collection(db, "exhibition_categories")
        );
        const categoriesData = querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));
        return categoriesData;
}