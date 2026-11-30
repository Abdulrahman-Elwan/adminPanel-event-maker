import { initializeApp, getApps } from "firebase/app";
import { collection, getDocs, getFirestore } from "firebase/firestore";

const oldFirebaseConfig = {
    apiKey: "AIzaSyCBDNu8iMWRKi1SHDQGFpmT3NjiuOwEOzs",
    authDomain: "eventmaker-68fae.firebaseapp.com",
    projectId: "eventmaker-68fae",
    storageBucket: "eventmaker-68fae.firebasestorage.app",
    messagingSenderId: "217322319997",
    appId: "1:217322319997:web:4ed32006a93057d445c114",
};

const oldApp =
    getApps().find((app) => app.name === "old-event-maker") ||
    initializeApp(oldFirebaseConfig, "old-event-maker");

const oldDb = getFirestore(oldApp);

export default async function getBlogOldPosts() {
    try {
        const postsRef = collection(oldDb, "blog_posts");

        const snapshot = await getDocs(postsRef);

        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));
    } catch (error) {
        console.error("Error fetching old blog posts:", error);
        throw error;
    }
}

export async function getBlogOldCategories() {
    try {
        const categoriesRef = collection(oldDb, "blog_categories");

        const snapshot = await getDocs(categoriesRef);

        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));
    } catch (error) {
        console.error("Error fetching old blog categories:", error);
        throw error;
    }
}