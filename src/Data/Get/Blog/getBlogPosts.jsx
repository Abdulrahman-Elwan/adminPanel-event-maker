import {
    collection,
    getDocs,
    orderBy,
    query,
} from "firebase/firestore";

import { db } from "../../../firebase/firebase";

export default async function getBlogPosts() {
    try {
        const postsRef = collection(db, "blog_posts");

        const postsQuery = query(
            postsRef,
            orderBy("created_at", "desc")
        );

        const snapshot = await getDocs(postsQuery);

        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));

    } catch (error) {
        console.error("Error fetching blog posts:", error);
        throw error;
    }
}