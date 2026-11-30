
import { useEffect, useRef, useState } from "react";
import {
    HiOutlineDocumentText,
    HiOutlineUpload,
    HiOutlineTrash,
    HiOutlineExternalLink,
    HiOutlineDownload,
    HiOutlineRefresh,
    HiOutlineCheckCircle,
    HiOutlineExclamationCircle,
} from "react-icons/hi";

import getCompanyProfile from "../../Data/Get/Setting/getCompanyProfile";
import putCompanyProfile from "../../Data/Put/Setting/putCompanyProfile";
import { uploadToCloudinary } from "../../utils/cloudinary";

import {
    COMPANY_PROFILE_FOLDER,
    validateCompanyProfileFile,
} from "../../schema/Setting/companyProfile.schema";

function formatFileSize(bytes = 0) {
    if (!bytes) return "غير معروف";

    return bytes < 1024 * 1024
        ? `${(bytes / 1024).toFixed(1)} كيلوبايت`
        : `${(bytes / (1024 * 1024)).toFixed(2)} ميجابايت`;
}

export default function CompanyProfile() {
    const inputRef = useRef(null);

    const [profile, setProfile] = useState({ file: null });
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    const busy = loading || uploading;

    const loadProfile = async () => {
        setLoading(true);
        setError("");

        try {
            const result = await getCompanyProfile();
            setProfile(result);
        } catch (err) {
            console.error("Company profile load error:", err);
            setError("تعذر تحميل الملف التعريفي. حاول مرة أخرى.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProfile();
    }, []);

    const handleUpload = async (event) => {
        const file = event.target.files?.[0];

        // يسمح باختيار نفس الملف مرة أخرى.
        event.target.value = "";

        if (!file) return;

        const validationError = validateCompanyProfileFile(file);

        if (validationError) {
            setError(validationError);
            setNotice("");
            return;
        }

        const replacing = Boolean(profile.file);

        if (
            replacing &&
            !window.confirm(
                "هل تريد استبدال الملف التعريفي الحالي بالملف الجديد؟"
            )
        ) {
            return;
        }

        setUploading(true);
        setError("");
        setNotice("");

        try {
            // رفع الملف الجديد أولًا، دون المساس بالملف الحالي.
            const uploadedFile = await uploadToCloudinary(
                file,
                COMPANY_PROFILE_FOLDER
            );

            if (
                !uploadedFile?.url ||
                !uploadedFile?.public_id
            ) {
                throw new Error("لم يتم استلام بيانات الملف من Cloudinary.");
            }

            const nextProfile = {
                file: {
                    ...uploadedFile,
                    original_filename: file.name,
                },
            };

            // تحديث Firestore بعد نجاح الرفع.
            const savedProfile = await putCompanyProfile(nextProfile);

            setProfile(savedProfile);
            setNotice(
                replacing
                    ? "تم استبدال الملف التعريفي بنجاح."
                    : "تم رفع الملف التعريفي وحفظه بنجاح."
            );
        } catch (err) {
            console.error("Company profile upload error:", err);

            setError(
                err.message ||
                "تعذر رفع الملف أو حفظ بياناته. حاول مرة أخرى."
            );
        } finally {
            setUploading(false);
        }
    };

    const handleRemove = async () => {
        if (!profile.file || busy) return;

        const confirmed = window.confirm(
            "هل تريد إزالة الملف التعريفي من إعدادات الموقع؟"
        );

        if (!confirmed) return;

        setUploading(true);
        setError("");
        setNotice("");

        try {
            await putCompanyProfile({ file: null });

            setProfile({ file: null });
            setNotice(
                "تمت إزالة الملف من إعدادات Firestore. " +
                "ملف Cloudinary الأصلي لم يُحذف."
            );
        } catch (err) {
            console.error("Company profile removal error:", err);

            setError(
                err.message || "تعذرت إزالة الملف. حاول مرة أخرى."
            );
        } finally {
            setUploading(false);
        }
    };

    return (
        <div dir="rtl" className="space-y-6">
            <section className="rounded-2xl border border-gray-200 bg-white p-5">
                <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <HiOutlineDocumentText size={26} />
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-800">
                            الملف التعريفي للشركة
                        </h2>

                        <p className="mt-1 text-sm leading-6 text-gray-500">
                            ارفع ملف PDF الخاص بالشركة لإتاحته للعرض
                            والتنزيل من الموقع.
                        </p>
                    </div>
                </div>

                <div className="mt-5 rounded-xl bg-gray-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                        <span className="text-sm text-gray-500">
                            حالة الملف
                        </span>

                        <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                profile.file
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-gray-200 text-gray-600"
                            }`}
                        >
                            {profile.file ? "ملف مرفوع" : "لا يوجد ملف"}
                        </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                        <span className="text-sm text-gray-500">
                            الحد الأقصى
                        </span>
                        <span className="text-sm font-semibold text-gray-800">
                            10 ميجابايت
                        </span>
                    </div>
                </div>
            </section>

            {error && (
                <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm leading-6 text-red-700"
                >
                    <HiOutlineExclamationCircle
                        size={20}
                        className="mt-0.5 shrink-0"
                    />
                    <span>{error}</span>
                </div>
            )}

            {notice && (
                <div
                    role="status"
                    className="flex items-start gap-2 rounded-xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-800"
                >
                    <HiOutlineCheckCircle
                        size={20}
                        className="mt-0.5 shrink-0"
                    />
                    <span>{notice}</span>
                </div>
            )}

            <section className="rounded-2xl border border-gray-200 bg-white p-5">
                {loading ? (
                    <div className="flex items-center justify-center gap-3 py-10 text-gray-500">
                        <HiOutlineRefresh
                            size={22}
                            className="animate-spin"
                        />
                        جاري تحميل بيانات الملف...
                    </div>
                ) : (
                    <>
                        {profile.file ? (
                            <div className="rounded-xl border border-gray-200 p-4">
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                                        <HiOutlineDocumentText size={30} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="break-words font-bold text-gray-800">
                                            {profile.file.original_filename}
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            PDF · {formatFileSize(profile.file.bytes)}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        <a
                                            href={profile.file.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                        >
                                            <HiOutlineExternalLink size={17} />
                                            فتح
                                        </a>

                                        <a
                                            href={profile.file.url}
                                            download
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                        >
                                            <HiOutlineDownload size={17} />
                                            تنزيل
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-10 text-center">
                                <HiOutlineDocumentText
                                    size={42}
                                    className="mx-auto text-gray-400"
                                />

                                <h3 className="mt-3 font-bold text-gray-700">
                                    لم يتم رفع الملف التعريفي بعد
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    اختر ملف PDF من جهازك للبدء.
                                </p>
                            </div>
                        )}

                        <input
                            ref={inputRef}
                            type="file"
                            accept=".pdf,application/pdf"
                            onChange={handleUpload}
                            disabled={busy}
                            className="hidden"
                        />

                        <div className="mt-5 flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={() => inputRef.current?.click()}
                                disabled={busy}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {busy ? (
                                    <HiOutlineRefresh
                                        size={19}
                                        className="animate-spin"
                                    />
                                ) : profile.file ? (
                                    <HiOutlineRefresh size={19} />
                                ) : (
                                    <HiOutlineUpload size={19} />
                                )}

                                {uploading
                                    ? "جاري الرفع والحفظ..."
                                    : profile.file
                                        ? "استبدال الملف"
                                        : "رفع ملف PDF"}
                            </button>

                            {profile.file && (
                                <button
                                    type="button"
                                    onClick={handleRemove}
                                    disabled={busy}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                                >
                                    <HiOutlineTrash size={19} />
                                    إزالة الملف
                                </button>
                            )}

                            <button
                                type="button"
                                onClick={loadProfile}
                                disabled={busy}
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-60"
                            >
                                <HiOutlineRefresh size={18} />
                                تحديث البيانات
                            </button>
                        </div>
                    </>
                )}
            </section>
        </div>
    );
}
