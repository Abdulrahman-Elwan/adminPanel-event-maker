import { useEffect, useState } from "react";
import { deleteDoc, doc } from "firebase/firestore";
import { toast } from "sonner";
import { Link } from "react-router-dom";

import { db } from "../../firebase/firebase";
import getSectorsData from "../../Data/Get/getSectors";
import SectorsTable from "../tables/SectorsTable";
import SectorsForm from "../forms/SectorsForm";

export default function ExhibitionSectors() {

    const [showForm, setShowForm] = useState(false);
    const [sectors, setSectors] = useState([]);
    const [loading, setLoading] = useState(true);

    // القطاع الذي سيتم تعديله
    const [selectedSector, setSelectedSector] = useState(null);


    // =========================
    // تحميل القطاعات
    // =========================
    async function getSectors() {

        try {

            setLoading(true);

            const data = await getSectorsData();

            setSectors(data);

        } catch (error) {

            console.error("Error Loading Sectors:", error);

            toast.error("حدث خطأ أثناء تحميل القطاعات", {
                position: "top-center",
                duration: 3000
            });

        } finally {

            setLoading(false);

        }
    }

    useEffect(() => {
        getSectors();
    }, []);


    // =========================
    // فتح فورم الإضافة
    // =========================

    function handleAdd() {

        setSelectedSector(null);

        setShowForm(true);

    }


    // =========================
    // فتح فورم التعديل
    // =========================

    function handleEdit(sector) {

        setSelectedSector(sector);

        setShowForm(true);

    }


    // =========================
    // بعد الحفظ
    // =========================

    async function handleFormSuccess() {

        setShowForm(false);

        setSelectedSector(null);

        await getSectors();

    }


    // =========================
    // حذف القطاع
    // =========================

    async function handleDelete(id) {

        const confirmed = window.confirm(
            "هل أنت متأكد من حذف هذا القطاع؟"
        );

        if (!confirmed) return;


        try {

            await deleteDoc(
                doc(db, "exhibition_sectors", id)
            );


            // تحديث الـ state مباشرة
            setSectors((prevSectors) =>
                prevSectors.filter(
                    (sector) => sector.id !== id
                )
            );


            toast.success("تم حذف القطاع بنجاح", {
                position: "top-center",
                duration: 3000
            });


        } catch (error) {

            console.error("Error Deleting Sector:", error);

            toast.error("حدث خطأ أثناء حذف القطاع", {
                position: "top-center",
                duration: 3000
            });

        }

    }


    return (

        <div className="p-4 md:p-6">

            <div className="space-y-6 mt-5 md:mt-0">


                {/* =========================
                    Header
                ========================= */}

                <div className="flex flex-col items-start md:flex-row md:items-center justify-between bg-linear-to-br from-slate-500 to-slate-900 border border-slate-200 text-white rounded-2xl p-6 mb-6 gap-4">

                    <div>
                        <h1 className="text-2xl font-bold">
                            قطاعات المعارض
                        </h1>

                        <p className="text-slate-300 mt-1">
                            إضافة وتعديل وحذف قطاعات المعارض
                        </p>

                        {/* Breadcrumb */}
                        <div className="flex items-center mt-3 gap-2 text-sm">
                            <Link to="/adminPanel/exhibitions" className="text-[15px] text-orange-500 hover:text-orange-500 font-medium">
                                المعارض
                            </Link>
                            <span className="text-gray-300">
                                /
                            </span>
                            <span className="text-[15px] text-gray-300">
                                قطاعات المعارض
                            </span>
                        </div>
                    </div>

                    {/* Add Button */}
                    <button type="button" onClick={handleAdd} className="cursor-pointer w-full md:w-40 text-white px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-950 transition-colors duration-500 ease-in-out">
                        + إضافة قطاع
                    </button>

                </div>


                {/* =========================
                    Form
                ========================= */}

                {showForm && (

                    <SectorsForm
                        sector={selectedSector}
                        onSuccess={handleFormSuccess}
                        onCancel={() => {
                            setShowForm(false);
                            setSelectedSector(null);
                        }}
                    />

                )}


                {/* =========================
                    Table
                ========================= */}

                <SectorsTable
                    sectors={sectors}
                    loading={loading}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />


            </div>

        </div>

    );

}