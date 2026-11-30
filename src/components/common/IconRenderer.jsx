// src/components/common/IconRenderer.jsx
import { useEffect, useState } from "react";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi";

const iconLoaders = {
    Fa: () => import("react-icons/fa"),
    Md: () => import("react-icons/md"),
    Hi: () => import("react-icons/hi"),
    Bs: () => import("react-icons/bs"),
    Ai: () => import("react-icons/ai"),
    Fi: () => import("react-icons/fi"),
    Lu: () => import("react-icons/lu"),
};

export default function IconRenderer({
    name,
    size = 24,
    strokeWidth,
    className,
}) {
    const [Icon, setIcon] = useState(null);

    useEffect(() => {
        let cancelled = false;

        async function loadIcon() {
            setIcon(null);

            if (!name) return;

            const prefix = Object.keys(iconLoaders).find(
                (key) => name.startsWith(key)
            );

            if (!prefix) return;

            try {
                const library = await iconLoaders[prefix]();

                if (!cancelled) {
                    setIcon(() => library[name] || null);
                }
            } catch (error) {
                console.error("Icon loading error:", error);
            }
        }

        loadIcon();

        return () => {
            cancelled = true;
        };
    }, [name]);

    if (!Icon) {
        return (
            <HiOutlineQuestionMarkCircle
                size={size}
                strokeWidth={strokeWidth}
                className={className}
            />
        );
    }

    return (
        <Icon
            size={size}
            strokeWidth={strokeWidth}
            className={className}
        />
    );
}
