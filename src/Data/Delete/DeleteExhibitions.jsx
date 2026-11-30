// src\Data\Delete\DeleteExhibitions.jsx

import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase/firebase";

export default async function deleteExhibition(id) {
    await deleteDoc(doc(db, "exhibitions", id));
    return true;
}