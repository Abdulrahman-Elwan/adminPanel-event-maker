// src\Data\Put\Blog\putBlogHero.jsx
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putBlogHero(data) {
    const blogRef = doc(db, "site_content", "blog");
    const heroData = {
        title: data.title,
        description: data.description,
        image: data.image,
        updated_at: serverTimestamp(),
    };

    await setDoc(
        blogRef,
        { hero: heroData, },
        { merge: true, }
    );

    return {
        hero: heroData,
    };
}
