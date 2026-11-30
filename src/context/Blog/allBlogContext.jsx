// src/context/AllBlogContext.jsx
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";
import getAllBlog from "../../Data/Get/Blog/getAllBlog";

const AllBlogContext = createContext(null);

export function AllBlogProvider({ children }) {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchBlog = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const data = await getAllBlog();
            setArticles(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Error fetching blog articles:", error);
            setError(error);
            setArticles([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchBlog();
    }, [fetchBlog]);

    return (
        <AllBlogContext.Provider
            value={{
                articles,
                loading,
                error,
                setArticles,
                refreshBlog: fetchBlog,
            }}
        >
            {children}
        </AllBlogContext.Provider>
    );
}

export function useAllBlog() {
    const context = useContext(AllBlogContext);

    if (!context) {
        throw new Error("useAllBlog must be used inside AllBlogProvider");
    }

    return context;
}