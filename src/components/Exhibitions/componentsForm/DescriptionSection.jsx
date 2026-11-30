import { useMemo } from "react";
import { Controller } from "react-hook-form";
import ReactQuill from "react-quill-new";

export default function DescriptionSection({ control, errors }) {

    const modules = useMemo(
        () => ({
            toolbar: [
                [{ header: [3, 4, 5, 6, false] }],
                ["bold", "italic", "underline"],
                [{ color: [] }, { background: [] }],
                [{ align: [] }],
                [{ list: "ordered" }, { list: "bullet" }],
                ["link", "image"],
                ["clean"],
            ],
        }),
        []
    );

    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6">

                    <h2 className="font-bold text-xl mb-6">
                        وصف المعرض
                    </h2>

                    <div className="grid md:grid-cols-2 gap-5">

                        <div>
                            <label className="block mb-2 font-medium">
                                الوصف العربي
                            </label>

                            <Controller
                                name="description.ar"
                                control={control}
                                render={({ field }) => (
                                    <ReactQuill
                                        theme="snow"
                                        value={field.value}
                                        onChange={field.onChange}
                                        modules={modules}
                                        className="bg-white description-ar"
                                    />
                                )}
                            />

                            {errors.description?.ar && (
                                <p className="text-red-600 text-sm mt-1">
                                    {errors.description.ar.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block mb-2 font-medium">
                                English Description
                            </label>

                            <Controller
                                name="description.en"
                                control={control}
                                render={({ field }) => (
                                    <ReactQuill
                                        theme="snow"
                                        value={field.value}
                                        onChange={field.onChange}
                                        modules={modules}
                                        className="bg-white"
                                    />
                                )}
                            />

                            {errors.description?.en && (
                                <p className="text-red-600 text-sm mt-1">
                                    {errors.description.en.message}
                                </p>
                            )}
                        </div>

                    </div>

                </div>
    );
}