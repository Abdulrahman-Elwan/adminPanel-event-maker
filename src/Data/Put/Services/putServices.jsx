// src\Data\Put\Services\putServices.jsx
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebase";

export default async function putServices(service) {
    if (!service) {
        throw new Error("بيانات الخدمة مطلوبة");
    }

    const docRef = doc(db, "site_content", "services");

    try {
        const snapshot = await getDoc(docRef);
        const existingServices = snapshot.exists()
            ? snapshot.data()?.services || []
            : [];

        const serviceId = service.id || crypto.randomUUID();

        const serviceData = {
            ...service,
            id: serviceId,
        };

        const existingIndex = existingServices.findIndex(
            (item) => item.id === serviceId
        );

        let services;

        if (existingIndex !== -1) {
            services = [...existingServices];
            services[existingIndex] = serviceData;
        } else {
            services = [...existingServices, serviceData];
        }

        await setDoc(
            docRef,
            { services },
            { merge: true }
        );

        return serviceData;
    } catch (error) {
        console.error("Error saving service:", error);
        throw error;
    }
}