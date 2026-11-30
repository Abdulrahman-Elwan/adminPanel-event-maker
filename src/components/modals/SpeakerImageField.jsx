import { useRef } from "react";
import { Controller } from "react-hook-form";

export default function SpeakerImageField({ control, name }) {
    const inputRef = useRef(null);

    return (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <>
                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            const file = e.target.files?.[0] || null;
                            field.onChange(file);
                        }}
                        className="w-full border rounded-xl border-slate-900 cursor-pointer py-2 px-4"
                    />

                    {field.value && (
                        <div className="relative mt-4 w-40">
                            <img
                                src={
                                    field.value instanceof File
                                        ? URL.createObjectURL(field.value)
                                        : field.value
                                }
                                alt=""
                            />

                            <button
                                type="button"
                                onClick={() => {
                                    field.onChange(null);

                                    if (inputRef.current) {
                                        inputRef.current.value = "";
                                    }
                                }}
                                className="cursor-pointer absolute top-2 right-2 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-700 transition"
                            >
                                ×
                            </button>
                        </div>
                    )}
                </>
            )}
        />
    );
}