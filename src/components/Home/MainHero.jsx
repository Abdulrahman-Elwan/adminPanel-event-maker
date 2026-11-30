
import { useCallback, useEffect, useState } from "react";
import {
    HiOutlinePlusCircle,
    HiOutlinePencilAlt,
    HiOutlineTrash,
    HiOutlinePhotograph,
    HiOutlineRefresh,
} from "react-icons/hi";
import { toast } from "sonner";
import MainHeroForm from "../forms/Home/mainHeroForm";
import getHomeHero from "../../Data/Get/Home/getHomeHero";
import putHomeHero from "../../Data/Put/Home/putHomeHero";

export default function MainHero() {
    const [slides, setSlides] = useState([]);
    const [editingSlide, setEditingSlide] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const fetchSlides = useCallback(async () => {
        setLoading(true);

        try {
            const data = await getHomeHero();
            setSlides(data);
        } catch (error) {
            console.error("Error loading Home Hero:", error);
            toast.error("تعذر تحميل شرائح الصفحة الرئيسية");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchSlides();
    }, [fetchSlides]);

    const handleAdd = () => {
        setEditingSlide(null);
        setShowForm(true);
    };

    const handleEdit = (slide) => {
        setEditingSlide(slide);
        setShowForm(true);
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingSlide(null);
    };

    const handleSave = async (formData) => {
        setSaving(true);

        try {
            let updatedSlides;

            if (editingSlide) {
                updatedSlides = slides.map((slide) =>
                    slide.id === editingSlide.id
                        ? { ...formData, id: editingSlide.id }
                        : slide
                );
            } else {
                const nextId = slides.reduce(
                    (maxId, slide) => Math.max(maxId, Number(slide.id) || 0),
                    0
                ) + 1;

                updatedSlides = [
                    ...slides,
                    {
                        ...formData,
                        id: nextId,
                    },
                ];
            }

            const savedSlides = await putHomeHero(updatedSlides);

            setSlides(savedSlides);
            setShowForm(false);
            setEditingSlide(null);

            toast.success(
                editingSlide
                    ? "تم تعديل الشريحة بنجاح"
                    : "تمت إضافة الشريحة بنجاح"
            );
        } catch (error) {
            console.error("Error saving Hero slide:", error);
            toast.error("تعذر حفظ الشريحة، حاول مرة أخرى");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (slide) => {
        const confirmed = window.confirm(
            `هل أنت متأكد من حذف الشريحة رقم ${slide.id}؟`
        );

        if (!confirmed) return;

        setSaving(true);

        try {
            const updatedSlides = slides.filter(
                (item) => item.id !== slide.id
            );

            const savedSlides = await putHomeHero(updatedSlides);

            setSlides(savedSlides);

            if (editingSlide?.id === slide.id) {
                setShowForm(false);
                setEditingSlide(null);
            }

            toast.success("تم حذف الشريحة بنجاح");
        } catch (error) {
            console.error("Error deleting Hero slide:", error);
            toast.error("تعذر حذف الشريحة، حاول مرة أخرى");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-8 p-4 md:p-6" dir="rtl">
            {/* Header */}
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-500 to-slate-900 p-8 text-white">
                <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
                <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

                <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm">
                            إدارة الصفحة الرئيسية
                        </span>

                        <h1 className="mt-4 text-3xl font-bold md:text-4xl">
                            إدارة Hero Slides
                        </h1>

                        <p className="mt-3 max-w-2xl leading-7 text-blue-100">
                            إدارة الشرائح الرئيسية باللغتين العربية والإنجليزية،
                            وتعديل الصور والعناوين والأوصاف وأزرار الدعوة إلى الإجراء.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleAdd}
                        disabled={saving}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 font-bold text-slate-900 transition duration-300 hover:scale-105 disabled:opacity-50"
                    >
                        <HiOutlinePlusCircle size={22} />
                        إضافة شريحة
                    </button>
                </div>
            </div>

            {/* Form */}
            {showForm && (
                <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
                    <MainHeroForm
                        key={editingSlide?.id ?? "new-slide"}
                        initialData={editingSlide}
                        onSubmit={handleSave}
                        onCancel={handleCancel}
                        saving={saving}
                    />
                </div>
            )}

            {/* Slides List */}
            <section className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            شرائح الصفحة الرئيسية
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            عدد الشرائح: {slides.length}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={fetchSlides}
                        disabled={loading || saving}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                    >
                        <HiOutlineRefresh size={18} />
                        تحديث البيانات
                    </button>
                </div>

                {loading ? (
                    <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center text-gray-500">
                        جارٍ تحميل الشرائح...
                    </div>
                ) : slides.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
                        <HiOutlinePhotograph
                            size={42}
                            className="mx-auto text-gray-400"
                        />

                        <h3 className="mt-4 font-bold text-gray-900">
                            لا توجد شرائح حتى الآن
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            أضف أول شريحة لتبدأ في إعداد الـ Hero.
                        </p>

                        <button
                            type="button"
                            onClick={handleAdd}
                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-600 px-5 py-3 font-bold text-white hover:bg-slate-700"
                        >
                            <HiOutlinePlusCircle size={20} />
                            إضافة أول شريحة
                        </button>
                    </div>
                ) : (
                    <div className="grid gap-6 xl:grid-cols-2">
                        {slides.map((slide, index) => (
                            <article
                                key={slide.id}
                                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                            >
                                <div className="relative aspect-video bg-gray-100">
                                    {slide.image ? (
                                        <img
                                            src={slide.image}
                                            alt={slide.ar?.title || `Hero ${slide.id}`}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-gray-400">
                                            <HiOutlinePhotograph size={42} />
                                        </div>
                                    )}

                                    <span className="absolute right-3 top-3 rounded-lg bg-slate-900/80 px-3 py-1.5 text-sm font-bold text-white">
                                        الشريحة {index + 1} · ID: {slide.id}
                                    </span>
                                </div>

                                <div className="space-y-4 p-5">
                                    <div>
                                        <p className="text-xs font-bold text-blue-600">
                                            المحتوى العربي
                                        </p>

                                        <h3 className="mt-1 text-lg font-bold text-gray-900">
                                            {slide.ar?.title || "بدون عنوان"}
                                        </h3>

                                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                                            {slide.ar?.description}
                                        </p>
                                    </div>

                                    <div dir="ltr" className="text-left">
                                        <p className="text-xs font-bold text-blue-600">
                                            English Content
                                        </p>

                                        <h4 className="mt-1 font-bold text-gray-900">
                                            {slide.en?.title || "Untitled"}
                                        </h4>

                                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                                            {slide.en?.description}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-4">
                                        <button
                                            type="button"
                                            onClick={() => handleEdit(slide)}
                                            disabled={saving}
                                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700 hover:bg-blue-100 disabled:opacity-50"
                                        >
                                            <HiOutlinePencilAlt size={18} />
                                            تعديل
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDelete(slide)}
                                            disabled={saving}
                                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-100 disabled:opacity-50"
                                        >
                                            <HiOutlineTrash size={18} />
                                            حذف
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
