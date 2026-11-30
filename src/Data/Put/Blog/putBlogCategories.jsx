// src\Data\Put\Blog\putBlogCategories.jsx

import {addDoc,collection,doc,serverTimestamp,updateDoc,} from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putBlogCategories(data, categoryId = null) {
    try {
        const categoriesRef = collection(db, "blog_categories");
        if (categoryId) {
            const categoryRef = doc(db, "blog_categories", categoryId);

            await updateDoc(categoryRef, {
                ...data,
                updated_at: serverTimestamp(),
            });

            return {
                id: categoryId,
                ...data,
            };
        }

        const categoryDoc = await addDoc(categoriesRef, {
            ...data,
            is_active: true,
            created_at: serverTimestamp(),
            updated_at: serverTimestamp(),
        });

        return {
            id: categoryDoc.id,
            ...data,
        };
    } catch (error) {
        console.error("Error saving blog category:", error);
        throw error;
    }
}
