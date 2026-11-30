import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../../firebase/firebase";

export default async function getSectors() {

    const sectorsRef = collection(db, "exhibition_sectors");

    const sectorsQuery = query(
        sectorsRef,
        orderBy("created_at", "desc")
    );

    const snapshot = await getDocs(sectorsQuery);

    const sectors = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    }));

    return sectors;
}