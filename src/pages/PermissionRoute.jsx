// src/pages/PermissionRoute.jsx
import { useNavigate } from "react-router-dom";
import { useAdmin } from "../context/AdminContext";

export default function PermissionRoute({ permission, children }) {
    const { loading, hasPermission } = useAdmin();
    const navigate = useNavigate();

    if (loading) {
        return <div className="p-4 text-center">جاري التحقق من الصلاحيات...</div>;
    }

    if (!hasPermission(permission)) {
        return (
            <div className="container py-5 text-center" dir="rtl">
                <h4 className="mb-3">ليس لديك صلاحية الوصول إلى هذا القسم</h4>
                <p>تواصل مع المدير الرئيسي لمنحك الصلاحية المطلوبة.</p>
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => navigate("/adminPanel")}
                >
                    العودة للوحة التحكم
                </button>
            </div>
        );
    }

    return children;
}
