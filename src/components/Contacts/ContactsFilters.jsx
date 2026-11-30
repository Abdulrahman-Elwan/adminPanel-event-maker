
import {
    HiOutlineSearch,
    HiOutlineFilter,
    HiOutlineX,
} from "react-icons/hi";

export default function ContactsFilters({
    filters,
    setFilters,
    exhibitions,
}) {
    const updateFilter = (key, value) => {
        setFilters((previous) => ({
            ...previous,
            [key]: value,
        }));
    };

    const clearFilters = () => {
        setFilters({
            contactType: "all",
            registrationType: "all",
            exhibitionId: "all",
            search: "",
            dateFrom: "",
            dateTo: "",
        });
    };

    return (
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 p-5 md:p-6">
                <div className="flex items-center gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                        <HiOutlineFilter size={23} />
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-slate-900">
                            تصفية الاتصالات
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            استخدم الفلاتر للوصول إلى الطلبات المطلوبة
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                >
                    <HiOutlineX size={17} />
                    مسح الفلاتر
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 xl:grid-cols-3">
                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        نوع الاتصال
                    </label>

                    <select
                        value={filters.contactType}
                        onChange={(event) =>
                            updateFilter("contactType", event.target.value)
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                    >
                        <option value="all">الكل</option>
                        <option value="general">اتصال عام</option>
                        <option value="registration">حجز معرض</option>
                    </select>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        نوع الحجز
                    </label>

                    <select
                        value={filters.registrationType}
                        onChange={(event) =>
                            updateFilter("registrationType", event.target.value)
                        }
                        disabled={filters.contactType === "general"}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                    >
                        <option value="all">الكل</option>
                        <option value="visitor">زائر</option>
                        <option value="exhibitor">عارض</option>
                    </select>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        المعرض
                    </label>

                    <select
                        value={filters.exhibitionId}
                        onChange={(event) =>
                            updateFilter("exhibitionId", event.target.value)
                        }
                        disabled={filters.contactType === "general"}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                    >
                        <option value="all">جميع المعارض</option>

                        {exhibitions.map((exhibition) => (
                            <option
                                key={exhibition.id}
                                value={exhibition.id}
                            >
                                {exhibition.title?.ar ||
                                    exhibition.title?.en ||
                                    exhibition.name ||
                                    exhibition.slug ||
                                    exhibition.id}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="md:col-span-2 xl:col-span-3">
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        البحث
                    </label>

                    <div className="relative">
                        <HiOutlineSearch
                            size={20}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            value={filters.search}
                            onChange={(event) =>
                                updateFilter("search", event.target.value)
                            }
                            placeholder="الاسم أو البريد الإلكتروني أو رقم الهاتف..."
                            className="w-full rounded-xl border border-slate-200 bg-white py-3 pr-12 pl-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        من تاريخ
                    </label>

                    <input
                        type="date"
                        value={filters.dateFrom}
                        onChange={(event) =>
                            updateFilter("dateFrom", event.target.value)
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        إلى تاريخ
                    </label>

                    <input
                        type="date"
                        value={filters.dateTo}
                        min={filters.dateFrom || undefined}
                        onChange={(event) =>
                            updateFilter("dateTo", event.target.value)
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                    />
                </div>
            </div>
        </section>
    );
}
