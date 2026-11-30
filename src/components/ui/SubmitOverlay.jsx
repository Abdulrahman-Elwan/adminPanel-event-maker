// SubmitOverlay.jsx

export default function SubmitOverlay({ isOpen }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
            <div className="bg-white p-8 rounded-2xl">
                <div className="w-12 h-12 border-4 border-slate-300 border-t-slate-900 rounded-full mx-auto animate-spin" />
                <h3 className="font-bold mt-4">
                    جاري رفع البيانات يرجي عدم غلق الصفحه
                </h3>
            </div>
        </div>
    );
}