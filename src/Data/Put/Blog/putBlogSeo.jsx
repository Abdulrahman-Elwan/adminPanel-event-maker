// src\Data\Put\Blog\putBlogSeo.jsx
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putBlogSeo(data) {
    const blogRef = doc(db, "site_content", "blog");
    const seoData = {
        title: data.title,
        description: data.description,
        keywords: data.keywords,
        updated_at: serverTimestamp(),
    };

    await setDoc(
        blogRef,
        { seo: seoData, },
        { merge: true, }
    );
    return seoData;
}
