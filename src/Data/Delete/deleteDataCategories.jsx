import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase/firebase";

export default async function deleteDataCategories(collectionName, documentId) {
    await deleteDoc(doc(db, collectionName, documentId));
    return true;
}