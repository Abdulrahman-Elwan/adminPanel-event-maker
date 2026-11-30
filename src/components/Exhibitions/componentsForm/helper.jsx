// src/components/Exhibitions/componentsForm/helper.jsx

import deleteExhibition from "../../../Data/Delete/DeleteExhibitions";
import { toast } from "sonner";

export async function handleDelete(id, setExhibitions) {
    const confirmed = window.confirm("هل أنت متأكد من حذف المعرض؟");

    if (!confirmed) return;

    try {
        await deleteExhibition(id);

        setExhibitions((prev) =>
            prev.filter((exhibition) => exhibition.id !== id)
        );

        toast.success("تم حذف المعرض بنجاح", {
            position: "top-center",
            duration: 3000,
        });

    } catch (error) {
        console.error(error);

        toast.error("حدث خطأ أثناء حذف المعرض", {
            position: "top-center",
            duration: 3000,
        });
    }
}

export function handleEdit(exhibition, navigate) {
    navigate(`/adminPanel/exhibitions/edit/${exhibition.id}`);
}