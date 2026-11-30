// src/pages/exhibitions/EditExhibition.jsx

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import getExhibitionById from "../../Data/Get/getExhibitionById";
import ExhibitionForm from "../forms/ExhibitionForm";

export default function EditExhibition() {
    const { id } = useParams();
    const [exhibition, setExhibition] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        async function loadExhibition() {
            try {
                const data = await getExhibitionById(id);

                if (!isMounted) return;

                setExhibition(data);
            } catch (error) {
                if (!isMounted) return;

                console.error("Error loading exhibition:", error);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        if (id) {
            loadExhibition();
        } else {
            setExhibition(null);
            setLoading(false);
        }

        return () => {
            isMounted = false;
        };
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-75">
                <div className="w-10 h-10 border-4 border-slate-300 border-t-slate-900 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!exhibition) {
        return (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
                لم يتم العثور على المعرض
            </div>
        );
    }

    return (
        <div className="p-4 md:p-6 space-y-6 ">
            <div className="bg-linear-to-br from-slate-500 to-slate-900 border border-slate-200 rounded-2xl p-6 mb-6">
                <h1 className="text-2xl font-bold text-white">
                    تعديل المعرض
                </h1>

                <p className="text-slate-200 mt-2">
                    تعديل بيانات المعرض وحفظ التغييرات
                </p>

                <div className="flex items-center gap-2 text-sm mt-4">
                    <Link to="/adminPanel/exhibitions/manage" className="text-[15px] text-orange-500 hover:text-orange-500 font-medium">
                        المعارض
                    </Link>

                    <span className="text-slate-200">/</span>

                    <span className="text-[15px] text-slate-200">
                        تعديل معرض
                    </span>
                </div>
            </div>

            <ExhibitionForm exhibitionData={exhibition} />
        </div>
    );
}