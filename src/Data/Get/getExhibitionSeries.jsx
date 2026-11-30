import {
    collection,
    getDocs,
    orderBy,
    query,
} from "firebase/firestore";

import { db } from "../../firebase/firebase";

export default async function getExhibitionSeries() {
    const seriesRef = collection(db, "exhibition_series");

    const seriesQuery = query(
        seriesRef,
        orderBy("created_at", "desc")
    );

    const snapshot = await getDocs(seriesQuery);

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    }));
}