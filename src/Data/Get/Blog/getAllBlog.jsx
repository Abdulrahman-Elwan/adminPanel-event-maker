// src/Data/Get/Blog/getAllBlog.jsx

import {
    collection,
    getDocs,
    orderBy,
    query,
} from "firebase/firestore";

import { db } from "../../../firebase/firebase";

export default async function getAllBlog() {
    const postsRef = collection(db, "blog_posts");
    const postsQuery = query(postsRef, orderBy("created_at", "desc"));
    const snapshot = await getDocs(postsQuery);

    return snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
    }));
}