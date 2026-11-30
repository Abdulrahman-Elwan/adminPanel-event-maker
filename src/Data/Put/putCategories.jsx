// src\Data\Put\putCategories.jsx
import {
    addDoc,
    collection,
    doc,
    serverTimestamp,
    updateDoc,
} from "firebase/firestore";

import { db } from "../../firebase/firebase";

export default async function putCategories(data, categoryId = null) {

    try {

        const categoriesRef = collection(
            db,
            "exhibition_categories"
        );

        // تعديل تصنيف موجود
        if (categoryId) {

            const categoryRef = doc(
                db,
                "exhibition_categories",
                categoryId
            );

            await updateDoc(categoryRef, {
                ...data,
                updated_at: serverTimestamp(),
            });

            return {
                id: categoryId,
                ...data,
            };
        }

        // إضافة تصنيف جديد
        const categoryDoc = await addDoc(
            categoriesRef,
            {
                ...data,
                is_active: true,
                created_at: serverTimestamp(),
                updated_at: serverTimestamp(),
            }
        );

        return {
            id: categoryDoc.id,
            ...data,
        };

    } catch (error) {

        console.error(
            "Error saving exhibition category:",
            error
        );

        throw error;
    }

}
