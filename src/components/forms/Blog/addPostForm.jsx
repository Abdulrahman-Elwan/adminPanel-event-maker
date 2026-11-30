import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { PostSchema } from "../../../schema/Blog/Post.schema";
import { uploadToCloudinary } from "../../../utils/cloudinary";
import ReactQuill from "react-quill-new";
import getBlogCategories from "../../../Data/Get/Blog/getBlogCategories";

export default function AddPostForm({ post = null, saveData, onSuccess, onCancel, }) {
    const [categories, setCategories] = useState([]);
    const [categoriesLoading, setCategoriesLoading] = useState(true);
    const [coverImagePreview, setCoverImagePreview] = useState(post?.coverImage?.url || "");
    const [uploadingImage, setUploadingImage] = useState(false);

    const { register, handleSubmit, reset, setValue, watch, formState: { errors, isSubmitting, }, } = useForm({
        defaultValues: PostSchema.defaultValues,
        resolver: PostSchema.resolver,
    });

    const selectedCategories = watch("categories") || [];
    const status = watch("status");
    const coverImage = watch("coverImage");

    useEffect(() => {
        async function getCategories() {
            try {
                setCategoriesLoading(true);
                const data = await getBlogCategories();
                setCategories(data);
            } catch (error) {
                toast.error(`حدث خطأ أثناء تحميل تصنيفات المقالات: ${error}`, { position: "top-center", duration: 3000, });
            } finally {
                setCategoriesLoading(false);
            }
        }

        getCategories();
    }, []);

    useEffect(() => {
        if (post) {
            reset({
                title: {
                    ar: post.title?.ar || "",
                    en: post.title?.en || "",
                },

                content: {
                    ar: post.content?.ar || "",
                    en: post.content?.en || "",
                },

                coverImage: {
                    url: post.coverImage?.url || "",
                    public_id: post.coverImage?.public_id || "",

                    alt: {
                        ar: post.coverImage?.alt?.ar || "",
                        en: post.coverImage?.alt?.en || "",
                    },
                },

                categories: Array.isArray(post.categories)
                    ? post.categories
                    : [],

                status: post.status || "draft",

                scheduledAt: post.scheduledAt || "",

                seo: {

                    slug: post.seo?.slug || "",

                    metaTitle: {
                        ar: post.seo?.metaTitle?.ar || "",
                        en: post.seo?.metaTitle?.en || "",
                    },

                    metaDescription: {
                        ar: post.seo?.metaDescription?.ar || "",
                        en: post.seo?.metaDescription?.en || "",
                    },

                },

            });

            setCoverImagePreview(post.coverImage?.url || "");
        } else {
            reset(PostSchema.defaultValues);
            setCoverImagePreview("");
        }
    }, [post, reset]);

    const handleCoverImageChange = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        try {
            setUploadingImage(true);
            const imageData = await uploadToCloudinary(file, "event-maker/blog/posts");

            setValue(
                "coverImage",
                {
                    url: imageData.url,
                    public_id: imageData.public_id || "",
                    alt: {
                        ar: coverImage?.alt?.ar || "",
                        en: coverImage?.alt?.en || "",
                    },
                },
                {
                    shouldValidate: true,
                }
            );

            setCoverImagePreview(imageData.url);

            toast.success("تم رفع صورة المقال بنجاح", { position: "top-center", duration: 3000, });

        } catch (error) {
            toast.error(`حدث خطأ أثناء رفع صورة المقال: ${error}`, { position: "top-center", duration: 3000, });
        } finally {
            setUploadingImage(false);
        }
    };

    const handleCategoryChange = (categoryId) => {
        const currentCategories = [...(selectedCategories || []),];

        if (currentCategories.includes(categoryId)) {
            setValue(
                "categories",
                currentCategories.filter((id) => id !== categoryId),
                { shouldValidate: true, }
            );

        } else {
            setValue(
                "categories",
                [...currentCategories, categoryId,],
                { shouldValidate: true, }
            );
        }
    };

    const handleEditorChange = (language, value) => {
        setValue(
            `content.${language}`,
            value,
            {
                shouldValidate: true,
                shouldDirty: true,
            }
        );
    };

    const editorModules = useMemo(() => ({
        toolbar: [
            [
                {
                    header: [3, 4, 5, 6, false],
                },
            ],

            [
                "bold",
                "italic",
                "underline",
                "strike",
            ],

            [
                {
                    color: [],
                },
                {
                    background: [],
                },
            ],

            [
                {
                    list: "ordered",
                },
                {
                    list: "bullet",
                },
            ],

            [
                {
                    align: [],
                },
            ],

            [
                "blockquote",
                "link",
                "image",
            ],

            [
                "clean",
            ],
        ],

    }), []);

    const editorFormats = [
        "header",
        "bold",
        "italic",
        "underline",
        "strike",
        "color",
        "background",
        "list",
        "bullet",
        "align",
        "blockquote",
        "link",
        "image",
    ];

    const onSubmit = async (data) => {
        try {
            if (saveData) {

                await saveData(
                    data,
                    post?.id || null
                );

            } else {

                console.log(
                    "Blog Post Data:",
                    data
                );

            }

            toast.success(post ? "تم تعديل المقال بنجاح" : "تم إضافة المقال بنجاح",
                {
                    position: "top-center",
                    duration: 3000,
                }
            );

            if (onSuccess) {
                await onSuccess();
            }

        } catch (error) {
            toast.error(post ? `حدث خطأ أثناء تعديل المقال: ${error}` : "حدث خطأ أثناء إضافة المقال",
                {
                    position: "top-center",
                    duration: 3000,
                }
            );
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Article Titles */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 md:px-6 md:py-5 border-b border-slate-100">
                    <div className="flex items-start gap-3">
                        <div className="w-1.5 h-10 rounded-full bg-orange-500 shrink-0"></div>
                        <div>
                            <h2 className="text-lg md:text-xl font-bold text-slate-900">
                                بيانات المقال
                            </h2>
                            <p className="text-slate-500 text-sm mt-1">
                                أدخل عنوان المقال باللغتين العربية والإنجليزية.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="p-5 md:p-6">
                    <div className="grid md:grid-cols-2 gap-5">
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-slate-700">
                                عنوان المقال بالعربية
                            </label>
                            <input
                                {...register("title.ar")}
                                type="text"
                                placeholder="أدخل عنوان المقال بالعربية"
                                dir="rtl"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 outline-none transition focus:bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-100 placeholder:text-slate-400"
                            />
                            {errors.title?.ar && <p className="text-red-600 text-sm mt-1.5">{errors.title.ar.message}</p>}
                        </div>
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-slate-700">
                                عنوان المقال بالإنجليزية
                            </label>
                            <input
                                {...register("title.en")}
                                type="text"
                                placeholder="Enter article title"
                                dir="ltr"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 outline-none transition focus:bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-100 placeholder:text-slate-400"
                            />
                            {errors.title?.en && <p className="text-red-600 text-sm mt-1.5">{errors.title.en.message}</p>}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 md:px-6 md:py-5 border-b border-slate-100">
                    <div className="flex items-start gap-3">
                        <div className="w-1.5 h-10 rounded-full bg-orange-500 shrink-0"></div>
                        <div>
                            <h2 className="text-lg md:text-xl font-bold text-slate-900">
                                محتوى المقال
                            </h2>
                            <p className="text-slate-500 text-sm mt-1">
                                أضف محتوى المقال باللغتين مع إمكانية إضافة الصور والقوائم والعناوين.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="p-5 md:p-6 space-y-6">
                    <div className="description-ar">
                        <label className="block mb-2 text-sm font-semibold text-slate-700">
                            محتوى المقال بالعربية
                        </label>
                        <div className="rounded-xl overflow-hidden border border-slate-200 focus-within:border-slate-400 transition bg-white">
                            <ReactQuill
                                theme="snow"
                                value={watch("content.ar")}
                                onChange={(value) => handleEditorChange("ar", value)}
                                modules={editorModules}
                                formats={editorFormats}
                                placeholder="اكتب محتوى المقال بالعربية..."
                                className="blog-editor"
                            />
                        </div>
                        {errors.content?.ar && <p className="text-red-600 text-sm mt-2">{errors.content.ar.message}</p>}
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-semibold text-slate-700">
                            محتوى المقال بالإنجليزية
                        </label>
                        <div className="rounded-xl overflow-hidden border border-slate-200 focus-within:border-slate-400 transition bg-white">
                            <ReactQuill
                                theme="snow"
                                value={watch("content.en")}
                                onChange={(value) => handleEditorChange("en", value)}
                                modules={editorModules}
                                formats={editorFormats}
                                placeholder="Write article content..."
                                className="blog-editor"
                            />
                        </div>
                        {errors.content?.en && <p className="text-red-600 text-sm mt-2">{errors.content.en.message}</p>}
                    </div>
                </div>
            </div>

            {/* Cover Image */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 md:px-6 md:py-5 border-b border-slate-100">
                    <div className="flex items-start gap-3">
                        <div className="w-1.5 h-10 rounded-full bg-orange-500 shrink-0"></div>
                        <div>
                            <h2 className="text-lg md:text-xl font-bold text-slate-900">
                                صورة المقال
                            </h2>
                            <p className="text-slate-500 text-sm mt-1">
                                اختر الصورة الرئيسية للمقال وأضف النص البديل لتحسين الوصول وSEO.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="p-5 md:p-6">
                    <div className="grid lg:grid-cols-2 gap-6">
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-slate-700">
                                الصورة الرئيسية
                            </label>
                            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-4 bg-slate-50 hover:border-slate-300 transition">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleCoverImageChange}
                                    disabled={uploadingImage}
                                    className="w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-slate-800 file:text-white hover:file:bg-slate-950 file:cursor-pointer cursor-pointer"
                                />
                                {uploadingImage && <p className="text-sm text-slate-500 mt-3">جاري رفع الصورة...</p>}
                            </div>
                            {errors.coverImage?.url && <p className="text-red-600 text-sm mt-2">{errors.coverImage.url.message}</p>}
                            {coverImagePreview && (
                                <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                                    <img
                                        src={coverImagePreview}
                                        alt="Blog cover preview"
                                        className="w-full h-52 md:h-64 object-cover"
                                    />
                                </div>
                            )}
                        </div>
                        <div className="space-y-5">
                            <div>
                                <label className="block mb-2 text-sm font-semibold text-slate-700">
                                    Alt للصورة بالعربية
                                </label>
                                <input
                                    {...register("coverImage.alt.ar")}
                                    type="text"
                                    placeholder="وصف الصورة بالعربية"
                                    dir="rtl"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 outline-none transition focus:bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-100 placeholder:text-slate-400"
                                />
                                {errors.coverImage?.alt?.ar && <p className="text-red-600 text-sm mt-1.5">{errors.coverImage.alt.ar.message}</p>}
                            </div>
                            <div>
                                <label className="block mb-2 text-sm font-semibold text-slate-700">
                                    Alt للصورة بالإنجليزية
                                </label>
                                <input
                                    {...register("coverImage.alt.en")}
                                    type="text"
                                    placeholder="Describe the image"
                                    dir="ltr"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 outline-none transition focus:bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-100 placeholder:text-slate-400"
                                />
                                {errors.coverImage?.alt?.en && <p className="text-red-600 text-sm mt-1.5">{errors.coverImage.alt.en.message}</p>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 md:px-6 md:py-5 border-b border-slate-100">
                    <div className="flex items-start gap-3">
                        <div className="w-1.5 h-10 rounded-full bg-orange-500 shrink-0"></div>
                        <div>
                            <h2 className="text-lg md:text-xl font-bold text-slate-900">
                                تصنيفات المقال
                            </h2>
                            <p className="text-slate-500 text-sm mt-1">
                                يمكنك اختيار أكثر من تصنيف للمقال الواحد.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="p-5 md:p-6">
                    {categoriesLoading ?
                        <div className="flex items-center justify-center py-8 text-slate-500 text-sm">
                            جاري تحميل التصنيفات...
                        </div>
                        : categories.length === 0 ?
                            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center text-slate-500 text-sm">
                                لا توجد تصنيفات للمقالات حتى الآن.
                            </div>
                            :
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                {categories.map((category) => {
                                    const isSelected = selectedCategories.includes(category.id);
                                    return (
                                        <label
                                            key={category.id}
                                            className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all duration-200 ${isSelected ? "border-slate-400 bg-slate-50 shadow-sm" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"}`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={isSelected}
                                                onChange={() => handleCategoryChange(category.id)}
                                                className="w-4 h-4 accent-slate-700 cursor-pointer shrink-0"
                                            />
                                            <div className="min-w-0">
                                                <p className="font-semibold text-slate-900 truncate">
                                                    {category.title?.ar || category.title?.en || "بدون اسم"}
                                                </p>
                                                {category.title?.en && (
                                                    <p className="text-xs text-slate-500 truncate mt-0.5">
                                                        {category.title.en}
                                                    </p>
                                                )}
                                            </div>
                                        </label>
                                    );
                                })}
                            </div>
                    }
                    {errors.categories && <p className="text-red-600 text-sm mt-2">{errors.categories.message}</p>}
                </div>
            </div>

            {/* Publishing */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 md:px-6 md:py-5 border-b border-slate-100">
                    <div className="flex items-start gap-3">
                        <div className="w-1.5 h-10 rounded-full bg-orange-500 shrink-0"></div>
                        <div>
                            <h2 className="text-lg md:text-xl font-bold text-slate-900">
                                النشر والجدولة
                            </h2>
                            <p className="text-slate-500 text-sm mt-1">
                                حدد حالة المقال وموعد النشر إذا كنت تريد جدولة المقال.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="p-5 md:p-6">
                    <div className="grid md:grid-cols-2 gap-5">
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-slate-700">
                                حالة النشر
                            </label>
                            <select
                                {...register("status")}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 outline-none transition focus:bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-100 cursor-pointer"
                            >
                                <option value="published">منشور</option>
                                <option value="draft">مسودة</option>
                                <option value="private">خاص</option>
                            </select>
                            {errors.status && <p className="text-red-600 text-sm mt-1.5">{errors.status.message}</p>}
                        </div>
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-slate-700">
                                جدولة النشر
                            </label>
                            <input
                                {...register("scheduledAt")}
                                type="datetime-local"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 outline-none transition focus:bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                            />
                            <p className="text-xs text-slate-500 mt-2">
                                يمكنك تحديد اليوم والتاريخ والساعة والدقيقة للنشر.
                            </p>
                            {status === "published" && !watch("scheduledAt") && (
                                <p className="text-xs text-orange-500 mt-2">
                                    إذا لم تحدد موعدًا، سيتم اعتبار المقال جاهزًا للنشر مباشرة.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* SEO */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 md:px-6 md:py-5 border-b border-slate-100">
                    <div className="flex items-start gap-3">
                        <div className="w-1.5 h-10 rounded-full bg-orange-500 shrink-0"></div>
                        <div>
                            <h2 className="text-lg md:text-xl font-bold text-slate-900">
                                تحسين محركات البحث SEO
                            </h2>
                            <p className="text-slate-500 text-sm mt-1">
                                أدخل بيانات SEO الخاصة بالمقال باللغتين.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="p-5 md:p-6 space-y-6">
                    <div>
                        <label className="block mb-2 text-sm font-semibold text-slate-700">
                            Slug
                        </label>
                        <input
                            {...register("seo.slug")}
                            type="text"
                            placeholder="how-to-design-exhibition-booth"
                            dir="ltr"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 outline-none transition focus:bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-100 placeholder:text-slate-400"
                        />
                        {errors.seo?.slug && <p className="text-red-600 text-sm mt-1.5">{errors.seo.slug.message}</p>}
                        <p className="text-xs text-slate-500 mt-2">
                            يجب أن يكون باللغة الإنجليزية الصغيرة ويمكن أن يحتوي على أرقام وشرطات.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-5">
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-slate-700">
                                Meta Title بالعربية
                            </label>
                            <input
                                {...register("seo.metaTitle.ar")}
                                type="text"
                                placeholder="عنوان SEO للمقال"
                                dir="rtl"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 outline-none transition focus:bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-100 placeholder:text-slate-400"
                            />
                            {errors.seo?.metaTitle?.ar && <p className="text-red-600 text-sm mt-1.5">{errors.seo.metaTitle.ar.message}</p>}
                        </div>
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-slate-700">
                                Meta Title بالإنجليزية
                            </label>
                            <input
                                {...register("seo.metaTitle.en")}
                                type="text"
                                placeholder="SEO article title"
                                dir="ltr"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 outline-none transition focus:bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-100 placeholder:text-slate-400"
                            />
                            {errors.seo?.metaTitle?.en && <p className="text-red-600 text-sm mt-1.5">{errors.seo.metaTitle.en.message}</p>}
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-5">
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-slate-700">
                                Meta Description بالعربية
                            </label>
                            <textarea
                                {...register("seo.metaDescription.ar")}
                                rows={5}
                                placeholder="وصف المقال لمحركات البحث..."
                                dir="rtl"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 outline-none transition focus:bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-100 placeholder:text-slate-400 resize-none"
                            />
                            {errors.seo?.metaDescription?.ar && <p className="text-red-600 text-sm mt-1.5">{errors.seo.metaDescription.ar.message}</p>}
                        </div>
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-slate-700">
                                Meta Description بالإنجليزية
                            </label>
                            <textarea
                                {...register("seo.metaDescription.en")}
                                rows={5}
                                placeholder="Article description for search engines..."
                                dir="ltr"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 outline-none transition focus:bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-100 placeholder:text-slate-400 resize-none"
                            />
                            {errors.seo?.metaDescription?.en && <p className="text-red-600 text-sm mt-1.5">{errors.seo.metaDescription.en.message}</p>}
                        </div>
                    </div>
                </div>
            </div>

            {/* Buttons */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 md:p-6">
                <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
                    {onCancel && (
                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={isSubmitting || uploadingImage}
                            className="cursor-pointer w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            إلغاء
                        </button>
                    )}
                    <button
                        type="submit"
                        disabled={isSubmitting || uploadingImage}
                        className="cursor-pointer w-full sm:w-auto px-7 py-3 rounded-xl text-white font-medium bg-linear-to-br from-slate-500 to-slate-900 hover:from-slate-600 hover:to-slate-950 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                    >
                        {isSubmitting ? "جاري الحفظ..." : post ? "حفظ تعديلات المقال" : "نشر المقال"}
                    </button>
                </div>
            </div>
        </form>
    );
}