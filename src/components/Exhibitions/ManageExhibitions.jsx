// src/pages/ManageExhibitions.jsx

import { useMemo, useState } from "react";
import ExhibitionsTable from "../tables/ExhibitionsTable";
import { Link, useNavigate } from "react-router-dom";
import { useAllExhibitions } from "../../context/Exhibitions/allExhibitionsContext";
import { handleDelete, handleEdit } from "./componentsForm/helper";

export default function ManageExhibitions() {
  const navigate = useNavigate();
  const { exhibitions, loading, setExhibitions } = useAllExhibitions();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredExhibitions = useMemo(() => {
    const today = new Date();

    return exhibitions.filter((exhibition) => {

      const matchesSearch =
        exhibition.title?.ar
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        exhibition.title?.en
          ?.toLowerCase()
          .includes(search.toLowerCase());

      if (!matchesSearch) return false;

      if (statusFilter === "all") return true;

      const endDate = new Date(exhibition.end_date);
      const isFinished = endDate < today;

      if (statusFilter === "active") {
        return !isFinished;
      }

      if (statusFilter === "finished") {
        return isFinished;
      }

      return true;
    });
  }, [search, statusFilter, exhibitions]);

  return (
    <div className="p-4 md:p-6">

      <div className="space-y-6">

        {/* Header */}
        <div className="bg-linear-to-br from-slate-500 to-slate-900 text-white rounded-2xl p-6">

          <h1 className="text-2xl font-bold">
            إدارة المعارض
          </h1>

          <p className="text-slate-300 mt-1">
            عرض وتعديل وحذف المعارض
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
              إدارة المعارض
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <div className="flex flex-col md:flex-row gap-4">

            <input type="text" placeholder="ابحث باسم المعرض..." value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 border border-slate-300 rounded-xl px-4 py-3" />

            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="border border-slate-300 rounded-xl px-4 py-3">
              <option value="all">
                جميع المعارض
              </option>

              <option value="active">
                المعارض القائمة
              </option>

              <option value="finished">
                المعارض المنتهية
              </option>
            </select>

          </div>
        </div>

        <ExhibitionsTable exhibitions={filteredExhibitions} loading={loading} onEdit={(exhibition) => handleEdit(exhibition, navigate)} onDelete={(id) => handleDelete(id, setExhibitions)}/>

      </div>
    </div>
  );
}