import { deleteDoc, doc } from "firebase/firestore";
import { toast } from "sonner";
import { db } from "../../../firebase/firebase";

export function handleEdit(article, navigate) {


    if (!article?.id) {
        toast.error("لا يمكن تعديل المقالة بدون معرف.");
        return;
    }

    navigate(`/adminPanel/blog/edit/${article.id}`);


}

export async function handleDelete(id, setArticles) {


    if (!id) {
        toast.error("معرف المقالة غير موجود.");
        return;
    }

    const confirmed = window.confirm(
        "هل أنت متأكد من حذف هذه المقالة؟"
    );

    if (!confirmed) {
        return;
    }

    try {

        await deleteDoc(
            doc(db, "blog", id)
        );

        setArticles((prev) =>
            prev.filter((article) => article.id !== id)
        );

        toast.success("تم حذف المقالة بنجاح.");

    } catch (error) {

        console.error("Error deleting blog article:", error);

        toast.error("حدث خطأ أثناء حذف المقالة.");

    }


}
