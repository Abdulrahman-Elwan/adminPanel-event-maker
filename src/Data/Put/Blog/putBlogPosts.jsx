// src\Data\Put\Blog\putBlogPosts.jsx
import {
    addDoc,
    collection,
    doc,
    serverTimestamp,
    updateDoc,
} from "firebase/firestore";

import { db } from "../../../firebase/firebase";

export default async function putBlogPosts(data, postId = null) {
    try {
        const postsRef = collection(db, "blog_posts");

        if (postId) {
            const postRef = doc(db, "blog_posts", postId);

            await updateDoc(postRef, {
                ...data,
                updated_at: serverTimestamp(),
            });

            return {
                id: postId,
                ...data,
            };
        }

        const postDoc = await addDoc(postsRef, {
            ...data,
            created_at: data.created_at || serverTimestamp(),
            updated_at: serverTimestamp(),
        });

        return {
            id: postDoc.id,
            ...data,
        };

    } catch (error) {
        console.error("Error saving blog post:", error);
        throw error;
    }
}