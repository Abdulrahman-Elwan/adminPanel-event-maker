// src\hooks\useCategories.jsx

import { useEffect, useState } from "react";
import getCategoriesData from "../Data/Get/getCategories";

export default function useCategories() {
    const [categories, setCategories] = useState([]);
    const [loadingCategories, setLoadingCategories] = useState(true);

    useEffect(() => {
        async function load() {
            try {
                const data = await getCategoriesData();
                setCategories(data);
            } finally {
                setLoadingCategories(false);
            }
        }

        load();
    }, []);

    return { categories, loadingCategories };
}