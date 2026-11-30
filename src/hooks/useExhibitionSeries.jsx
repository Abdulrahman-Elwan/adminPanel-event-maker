import { useCallback, useEffect, useState } from "react";

import getExhibitionSeries from "../Data/Get/getExhibitionSeries";

export default function useExhibitionSeries() {
    const [series, setSeries] = useState([]);
    const [loadingSeries, setLoadingSeries] = useState(true);

    const loadSeries = useCallback(async () => {
        try {
            setLoadingSeries(true);

            const data = await getExhibitionSeries();

            setSeries(data);
        } catch (error) {
            console.error("Error loading exhibition series:", error);
        } finally {
            setLoadingSeries(false);
        }
    }, []);

    useEffect(() => {
        loadSeries();
    }, [loadSeries]);

    return {
        series,
        loadingSeries,
        refreshSeries: loadSeries,
    };
}