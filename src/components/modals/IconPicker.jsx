
import { useEffect, useMemo, useState } from "react";
import IconRenderer from "../common/IconRenderer";

const iconLoaders = [
    () => import("react-icons/fa"),
    () => import("react-icons/md"),
    () => import("react-icons/hi"),
    () => import("react-icons/bs"),
    () => import("react-icons/ai"),
    () => import("react-icons/fi"),
    () => import("react-icons/lu"),
];

let cachedLibraries = null;
let librariesPromise = null;

async function loadIconLibraries() {
    if (cachedLibraries) return cachedLibraries;

    if (!librariesPromise) {
        librariesPromise = Promise.all(
            iconLoaders.map((loader) => loader())
        )
            .then((libraries) => {
                cachedLibraries = Object.assign({}, ...libraries);
                return cachedLibraries;
            })
            .catch((error) => {
                librariesPromise = null;
                throw error;
            });
    }

    return librariesPromise;
}

export default function IconPicker({ value, onChange }) {
    const [search, setSearch] = useState("");
    const [open, setOpen] = useState(false);
    const [iconLibraries, setIconLibraries] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!open || iconLibraries) return;

        let cancelled = false;

        async function loadIcons() {
            setLoading(true);

            try {
                const libraries = await loadIconLibraries();

                if (!cancelled) {
                    setIconLibraries(libraries);
                }
            } catch (error) {
                console.error("Icon picker loading error:", error);
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadIcons();

        return () => {
            cancelled = true;
        };
    }, [open, iconLibraries]);

    const icons = useMemo(() => {
        if (!iconLibraries) return [];

        const entries = Object.entries(iconLibraries);

        if (!search.trim()) {
            return entries.slice(0, 150);
        }

        return entries
            .filter(([name]) =>
                name.toLowerCase().includes(search.toLowerCase())
            )
            .slice(0, 150);
    }, [iconLibraries, search]);

    const SelectedIcon = iconLibraries?.[value];

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen((previous) => !previous)}
                className="w-full border border-slate-300 rounded-xl px-4 py-3 flex items-center justify-between bg-white hover:bg-slate-50 transition"
            >
                <div className="flex items-center gap-3">
                    {SelectedIcon ? (
                        <SelectedIcon className="text-2xl text-slate-700" />
                    ) : value ? (
                        <IconRenderer name={value} size={24} />
                    ) : (
                        <span className="text-slate-400">
                            اختر أيقونة
                        </span>
                    )}

                    {value && (
                        <span className="text-sm text-slate-600">
                            {value}
                        </span>
                    )}
                </div>

                <span className="text-slate-400">▼</span>
            </button>

            {open && (
                <div className="absolute z-50 mt-2 w-full bg-white border border-slate-200 rounded-xl shadow-xl p-4">
                    <input
                        type="text"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="ابحث عن أيقونة..."
                        className="w-full border border-slate-300 rounded-xl px-4 py-3 mb-4"
                    />

                    {loading ? (
                        <div className="py-8 text-center text-slate-500">
                            جاري تحميل الأيقونات...
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2 max-h-64 overflow-y-auto">
                                {icons.map(([name, Icon]) => (
                                    <button
                                        key={name}
                                        type="button"
                                        title={name}
                                        onClick={() => {
                                            onChange(name);
                                            setOpen(false);
                                        }}
                                        className={`flex items-center justify-center p-3 rounded-lg hover:bg-slate-100 transition ${
                                            value === name
                                                ? "bg-slate-200 ring-2 ring-slate-500"
                                                : ""
                                        }`}
                                    >
                                        <Icon className="text-xl" />
                                    </button>
                                ))}
                            </div>

                            {icons.length === 0 && (
                                <p className="text-center text-slate-500 py-6">
                                    لا توجد أيقونات مطابقة للبحث
                                </p>
                            )}
                        </>
                    )}
                </div>
            )}
        </div>
    );
}
