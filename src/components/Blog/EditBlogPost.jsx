import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    HiOutlineArrowRight,
    HiOutlinePencil,
    HiOutlineExclamationCircle,
} from "react-icons/hi";
import { toast } from "sonner";

import AddPostForm from "../forms/Blog/addPostForm";
import getBlogPosts from "../../Data/Get/Blog/getBlogPosts";
import putBlogPosts from "../../Data/Put/Blog/putBlogPosts";


export default function EditBlogPost() {

    /* =========================================================
       ROUTE
    ========================================================= */

    const { id } = useParams();

    const navigate = useNavigate();


    /* =========================================================
       STATE
    ========================================================= */
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving , setSaving] = useState(false);
    const [notFound, setNotFound] = useState(false);

    /* =========================================================
       GET BLOG POST
    ========================================================= */


    useEffect(() => {
        if (!id) return;

        let isMounted = true;

        const fetchPost = async () => {
            try {
                const posts = await getBlogPosts();
                if (!isMounted) return;

                const foundPost = posts.find((item) => item?.id === id);

                if (!foundPost) {
                    setPost(null);
                    setNotFound(true);
                    return;
                }

                setPost(foundPost);
                setNotFound(false);
            } catch (error) {
                if (!isMounted) return;

                console.error("Error loading blog post:", error);
                setPost(null);
                setNotFound(true);

                toast.error("حدث خطأ أثناء تحميل بيانات المقال", {
                    position: "top-center",
                    duration: 3000,
                });
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchPost();

        return () => {
            isMounted = false;
        };
    }, [id]);



    /* =========================================================
       SAVE / UPDATE BLOG POST
    ========================================================= */

    const handleSubmit = async (data) => {

        try {

            setSaving(true);


            /*
                Keep original post ID
            */

            const updatedPost = {
                ...data,
                id: post.id,
            };


            /*
                Update post in Firebase
            */

            await putBlogPosts(updatedPost, post.id);

            /*
                Return to blog posts list
            */

            navigate("/adminPanel/blog/manage");

        } catch (error) {

            console.error(
                "Update blog post error:",
                error
            );

            toast.error(
                "حدث خطأ أثناء تعديل المقال",
                {
                    position: "top-center",
                    duration: 3000,
                }
            );

        } finally {

            setSaving(false);

        }
    };


    /* =========================================================
       LOADING
    ========================================================= */

    if (loading) {

        return (

            <section
                dir="rtl"
                className="space-y-6 p-4 md:p-6"
            >

                {/* Header */}

                <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 p-6 shadow-sm sm:p-8">

                    <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-white/3" />

                    <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-white/3" />


                    <div className="relative z-10">

                        <div className="flex items-center gap-3">

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">

                                <HiOutlinePencil className="h-5 w-5" />

                            </div>


                            <div>

                                <h1 className="text-2xl font-bold text-white sm:text-3xl">
                                    تعديل المقال
                                </h1>

                                <p className="mt-1 text-sm text-gray-300 sm:text-base">
                                    جاري تحميل بيانات المقال...
                                </p>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Loading */}

                <div className="flex min-h-80 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">

                    <div className="flex flex-col items-center justify-center text-center">

                        <div className="mb-4 h-10 w-10 animate-spin rounded-full border-2 border-gray-200 border-t-gray-700 dark:border-gray-600 dark:border-t-gray-200" />

                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            جاري تحميل بيانات المقال...
                        </p>

                    </div>

                </div>

            </section>

        );
    }


    /* =========================================================
       NOT FOUND
    ========================================================= */

    if (notFound || !post) {

        return (

            <section
                dir="rtl"
                className="space-y-6 p-4 md:p-6"
            >

                {/* Header */}

                <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 p-6 shadow-sm sm:p-8">

                    <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-white/3" />

                    <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-white/3" />


                    <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                        <div>

                            <div className="flex items-center gap-3">

                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">

                                    <HiOutlineExclamationCircle className="h-5 w-5" />

                                </div>


                                <div>

                                    <h1 className="text-2xl font-bold text-white sm:text-3xl">
                                        المقال غير موجود
                                    </h1>

                                    <p className="mt-1 text-sm text-gray-300 sm:text-base">
                                        لم نتمكن من العثور على المقال المطلوب.
                                    </p>

                                </div>

                            </div>


                            {/* Breadcrumb */}

                            <div className="mt-4 flex items-center gap-2 text-sm text-slate-300">

                                <Link
                                    to="/adminPanel/blog"
                                    className="text-[16px] text-orange-500 transition hover:text-white"
                                >
                                    Blog
                                </Link>

                                <HiOutlineArrowRight className="h-4 w-4" />

                                <Link
                                    to="/adminPanel/blog/manage"
                                    className="transition hover:text-white"
                                >
                                    إدارة المقالات
                                </Link>

                                <HiOutlineArrowRight className="h-4 w-4" />

                                <span className="text-white">
                                    تعديل المقال
                                </span>

                            </div>

                        </div>


                        <Link
                            to="/adminPanel/blog/manage"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-200 hover:bg-gray-100 active:scale-[0.98] sm:w-auto"
                        >

                            <HiOutlineArrowRight className="h-5 w-5" />

                            العودة للمقالات

                        </Link>

                    </div>

                </div>


                {/* Not Found */}

                <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800">

                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500 dark:bg-red-900/20 dark:text-red-400">

                        <HiOutlineExclamationCircle className="h-8 w-8" />

                    </div>


                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                        لم يتم العثور على المقال
                    </h2>


                    <p className="mt-2 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
                        قد يكون المقال قد تم حذفه أو أن الرابط غير صحيح.
                    </p>


                    <Link
                        to="/adminPanel/blog/manage"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
                    >

                        <HiOutlineArrowRight className="h-5 w-5" />

                        العودة إلى قائمة المقالات

                    </Link>

                </div>

            </section>

        );
    }


    /* =========================================================
       EDIT PAGE
    ========================================================= */

    return (

        <section
            dir="rtl"
            className="space-y-6 p-4 md:p-6"
        >

            {/* =================================================
                PAGE HEADER
            ================================================= */}

            <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 p-6 shadow-sm sm:p-8">

                {/* Decorative Elements */}

                <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-white/3" />

                <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-white/3" />


                <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                    {/* Header Content */}

                    <div>

                        <div className="flex items-center gap-3">

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">

                                <HiOutlinePencil className="h-5 w-5" />

                            </div>


                            <div>

                                <h1 className="text-2xl font-bold text-white sm:text-3xl">
                                    تعديل المقال
                                </h1>

                                <p className="mt-1 text-sm text-gray-300 sm:text-base">
                                    قم بتعديل بيانات ومحتوى المقال الحالي.
                                </p>

                            </div>

                        </div>


                        {/* Breadcrumb */}

                        <div className="mt-4 flex items-center gap-2 text-sm text-slate-300">

                            <Link
                                to="/adminPanel/blog"
                                className="text-[16px] text-orange-500 transition hover:text-white"
                            >
                                Blog
                            </Link>

                            <HiOutlineArrowRight className="h-4 w-4" />

                            <Link
                                to="/adminPanel/blog/manage"
                                className="transition hover:text-white"
                            >
                                إدارة المقالات
                            </Link>

                            <HiOutlineArrowRight className="h-4 w-4" />

                            <span className="text-white">
                                تعديل المقال
                            </span>

                        </div>

                    </div>


                    {/* Back Button */}

                    <Link
                        to="/adminPanel/blog/manage"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-200 hover:bg-gray-100 active:scale-[0.98] sm:w-auto"
                    >

                        <HiOutlineArrowRight className="h-5 w-5" />

                        العودة للمقالات

                    </Link>

                </div>

            </div>


            {/* =================================================
                BLOG POST FORM
            ================================================= */}

            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 md:p-6">

                <AddPostForm
                    post={post}
                    saveData={handleSubmit}
                    onCancel={() =>
                        navigate("/adminPanel/blog/manage")
                    }
                    saving={saving}
                />

            </div>

        </section>

    );
}