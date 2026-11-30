import { createContext, useCallback, useContext, useEffect, useMemo, useState, } from "react";
import getAbout from "../../Data/Get/About/getAbout";

const AboutContext = createContext(null);

export function AboutProvider({ children }) {
    const [aboutData, setAboutData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchAbout = useCallback(async () => {
        try {
            setError(null);

            const data = await getAbout();

            setAboutData(data || {});
        } catch (error) {
            console.error("Error loading About data:", error);
            setError(error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let isMounted = true;

        const loadAbout = async () => {
            try {
                setError(null);

                const data = await getAbout();

                if (!isMounted) return;

                setAboutData(data || {});
            } catch (error) {
                if (!isMounted) return;

                console.error("Error loading About data:", error);
                setError(error);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadAbout();

        return () => {
            isMounted = false;
        };
    }, []);

    const summary = useMemo(() => {
        const stats = aboutData?.stats;
        const whyUs = aboutData?.whyUs;
        const team = aboutData?.team;
        const partners = aboutData?.partners;
        const officialPartners = partners?.official || [];
        const otherPartners = partners?.others || [];

        return {
            statsCount: Array.isArray(stats)
                ? stats.length
                : stats ? Object.keys(stats).length : 0,

            whyUsCount: Array.isArray(whyUs)
                ? whyUs.length
                : whyUs?.features?.length || 0,

            teamCount: Array.isArray(team?.members)
                ? team.members.length : 0,

            partnersCount: officialPartners.length + otherPartners.length,
            officialPartnersCount: officialPartners.length,
            otherPartnersCount: otherPartners.length,
        };
    }, [aboutData]);

    const status = useMemo(() => {
        const sections = {
            hero: Boolean(aboutData?.hero && (aboutData.hero.title?.ar || aboutData.hero.title?.en)),
            content: Boolean(aboutData?.content && (aboutData.content?.content_ar || aboutData.content?.content_en)),
            stats: summary.statsCount > 0,
            whyUs: summary.whyUsCount > 0,
            team: summary.teamCount > 0,
            partners: summary.partnersCount > 0,
            seo: Boolean(
                aboutData?.seo &&
                (
                    aboutData.seo.title?.ar ||
                    aboutData.seo.title?.en ||
                    aboutData.seo.description?.ar ||
                    aboutData.seo.description?.en ||
                    aboutData.seo.keywords?.ar ||
                    aboutData.seo.keywords?.en
                )
            ),
        };

        return sections;
    }, [aboutData, summary]);


    const value = useMemo(() => ({ aboutData, loading, error, summary, status, refreshAbout: fetchAbout, }),
        [aboutData, loading, error, summary, status, fetchAbout,]);

    return (
        <AboutContext.Provider value={value}>
            {children}
        </AboutContext.Provider>
    );
}

export function useAbout() {
    const context = useContext(AboutContext);
    if (!context) throw new Error("useAbout must be used inside AboutProvider");
    return context;
}