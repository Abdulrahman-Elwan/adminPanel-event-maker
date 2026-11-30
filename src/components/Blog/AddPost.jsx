import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import AddPostForm from "../forms/Blog/addPostForm";
import putBlogPosts from "../../Data/Put/Blog/putBlogPosts";

export default function AddPost() {
    const navigate = useNavigate();

    const handleSavePost = async (data, postId = null) => {
        try {
            await putBlogPosts(data, postId);

            toast.success("تم إضافة المقال بنجاح", {
                position: "top-center",
                duration: 3000,
            });

            navigate("/adminPanel/blog/manage");
        } catch (error) {
            console.error("Error adding blog post:", error);

            toast.error("حدث خطأ أثناء إضافة المقال، حاول مرة أخرى", {
                position: "top-center",
                duration: 4000,
            });

            throw error;
        }
    };

    return (
        <div className="p-4 md:p-6">
            <div className="space-y-6 mt-5 md:mt-0">
                <div className="flex flex-col items-start md:flex-row md:items-center justify-between bg-linear-to-br from-slate-500 to-slate-900 border border-slate-200 text-white rounded-2xl p-6 gap-4">
                    <div className="w-full">
                        <div className="flex items-start gap-3">
                            <div className="w-1.5 h-12 rounded-full bg-orange-500 shrink-0"></div>

                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold">
                                    إضافة مقال جديد
                                </h1>

                                <p className="text-slate-300 mt-2 text-sm md:text-base leading-7 max-w-3xl">
                                    إضافة مقال جديد إلى المدونة مع إدارة المحتوى والتصنيفات وتحسين محركات البحث.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-sm mt-5">
                            <Link
                                to="/adminPanel/blog"
                                className="text-[15px] text-orange-500 hover:text-orange-400 font-medium transition-colors duration-300"
                            >
                                Blog
                            </Link>

                            <span className="text-slate-400">/</span>

                            <span className="text-[15px] text-slate-300">
                                إضافة مقال
                            </span>
                        </div>
                    </div>
                </div>

                <div className="w-full">
                    <AddPostForm saveData={handleSavePost} />
                </div>
            </div>
        </div>
    );
}