// src/context/Exhibitions/allExhibitionsContext.jsx

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import getExhibitions from "../../Data/Get/getExhibitions";

const AllExhibitionsContext = createContext(null);

export function AllExhibitionsProvider({ children }) {
    const [exhibitions, setExhibitions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const isMounted = useRef(false);

    const fetchExhibitions = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const data = await getExhibitions();

            if (isMounted.current) {
                setExhibitions(data || []);
            }

            return data || [];
        } catch (err) {
            console.error("Error fetching exhibitions:", err);

            if (isMounted.current) {
                setError(err);
            }

            return [];
        } finally {
            if (isMounted.current) {
                setLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        isMounted.current = true;

        fetchExhibitions();

        return () => {
            isMounted.current = false;
        };
    }, [fetchExhibitions]);

    const value = useMemo(
        () => ({
            exhibitions,
            loading,
            error,
            fetchExhibitions,
            setExhibitions,
        }),
        [exhibitions, loading, error, fetchExhibitions]
    );

    return (
        <AllExhibitionsContext.Provider value={value}>
            {children}
        </AllExhibitionsContext.Provider>
    );
}

export function useAllExhibitions() {
    const context = useContext(AllExhibitionsContext);

    if (!context) {
        throw new Error(
            "useAllExhibitions must be used within AllExhibitionsProvider"
        );
    }

    return context;
}
