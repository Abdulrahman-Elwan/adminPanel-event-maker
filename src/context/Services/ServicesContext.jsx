import { createContext, useCallback, useContext, useEffect, useMemo, useState, } from "react";
import getAllServices from "../../Data/Get/Services/getAllServices";

const ServicesContext = createContext(null);

export function ServicesProvider({ children }) {
    const [servicesData, setServicesData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchServices = useCallback(async (isMounted) => {
        try {
            const data = await getAllServices();

            if (!isMounted()) return;

            setServicesData(data || {});
            setError(null);
        } catch (error) {
            if (!isMounted()) return;

            console.error("Error loading services:", error);
            setError(error);
        } finally {
            if (isMounted()) {
                setLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        let mounted = true;

        fetchServices(() => mounted);

        return () => {
            mounted = false;
        };
    }, [fetchServices]);

    const summary = useMemo(() => {
        const services = servicesData?.services;
        const whyUs = servicesData?.whyUs;

        return {
            servicesCount: Array.isArray(services)
                ? services.length
                : services ? Object.keys(services).length : 0,

            whyUsCount: Array.isArray(whyUs)
                ? whyUs.length
                : whyUs?.features?.length || 0,
        };
    }, [servicesData]);

    const status = useMemo(() => {
        const sections = {
            hero: Boolean(
                servicesData?.hero &&
                (
                    servicesData.hero.title?.ar ||
                    servicesData.hero.title?.en
                )
            ),

            content: Boolean(
                servicesData?.content
            ),

            seo: Boolean(
                servicesData?.seo &&
                (
                    servicesData.seo.title?.ar ||
                    servicesData.seo.title?.en ||
                    servicesData.seo.description?.ar ||
                    servicesData.seo.description?.en ||
                    servicesData.seo.keywords?.ar ||
                    servicesData.seo.keywords?.en
                )
            ),

            whyUs: summary.whyUsCount > 0,

            services: summary.servicesCount > 0,
        };

        return sections;
    }, [servicesData, summary]);


    const value = useMemo(() => ({ servicesData, loading, error, summary, status, refreshServices: fetchServices, }),
        [servicesData, loading, error, summary, status, fetchServices,]);

    return (
        <ServicesContext.Provider value={value}>
            {children}
        </ServicesContext.Provider>
    );

}

export function useServices() {
    const context = useContext(ServicesContext);
    if (!context) throw new Error("useServices must be used inside ServicesProvider");
    return context;
}