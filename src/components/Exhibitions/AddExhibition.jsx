import ExhibitionForm from "../forms/ExhibitionForm";
import { Link } from "react-router-dom";

export default function AddExhibition() {

    return (
        <div className="p-4 md:p-6 space-y-6">
            {/* Header */}
            <div className="bg-linear-to-br from-slate-500 to-slate-900 border border-slate-200 rounded-2xl p-6 mb-6">
                <div className="flex flex-col gap-3">

                    <h1 className="text-3xl font-bold text-white">
                        إضافة معرض جديد
                    </h1>

                    <p className="text-gray-300">
                        قم بإدخال بيانات المعرض بشكل كامل ثم حفظ التغييرات.
                    </p>

                    <div className="flex items-center gap-2 text-sm">
                        <Link
                            to="/adminPanel/exhibitions"
                            className="text-[15px] text-orange-500 hover:text-orange-500 font-medium"
                        >
                            المعارض
                        </Link>

                        <span className="text-gray-300">/</span>

                        <span className="text-[15px] text-gray-300">
                            إضافة معرض
                        </span>
                    </div>

                </div>
            </div>

            <ExhibitionForm />
        </div>
    );
}