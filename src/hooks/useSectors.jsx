// src\hooks\useSectors.jsx

import { useEffect, useState } from "react";
import getSectors from "../Data/Get/getSectors";

export default function useSectors() {
    const [sectors, setSectors] = useState([]);
    const [loadingSectors, setLoadingSectors] = useState(true);

    useEffect(() => {
        async function loadSectors() {
            try {
                const data = await getSectors();
                setSectors(data);
            } catch (error) {
                console.error( "Error loading sectors:", error);
            } finally {
                setLoadingSectors(false);
            }
        }

        loadSectors();
    }, []);

    return { sectors, loadingSectors };
}