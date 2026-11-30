import { useState } from "react";
import { HiEye, HiEyeOff } from "react-icons/hi";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";

export default function Login() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [firebaseError, setFirebaseError] = useState("");

    const schema = z.object({
        email: z
            .string()
            .email("Please enter a valid email address"),

        password: z
            .string()
            .min(8, "Password must be at least 8 characters"),
    });

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            email: "",
            password: "",
        },
        resolver: zodResolver(schema),
    });

    async function handleLoginForm(data) {
        try {

            const userCredential =
                await signInWithEmailAndPassword(
                    auth,
                    data.email,
                    data.password
                );

            navigate("/adminPanel");

        } catch (error) {
            switch (error.code) {

                case "auth/invalid-credential":
                    setFirebaseError(
                        "البريد الإلكتروني أو كلمة المرور غير صحيحة"
                    );
                    break;

                case "auth/user-not-found":
                    setFirebaseError(
                        "هذا الحساب غير موجود"
                    );
                    break;

                case "auth/wrong-password":
                    setFirebaseError(
                        "كلمة المرور غير صحيحة"
                    );
                    break;

                case "auth/too-many-requests":
                    setFirebaseError(
                        "تم حظر المحاولات مؤقتاً، حاول مرة أخرى لاحقاً"
                    );
                    break;

                case "auth/network-request-failed":
                    setFirebaseError(
                        "تحقق من اتصال الإنترنت"
                    );
                    break;

                default:
                    setFirebaseError(
                        "حدث خطأ أثناء تسجيل الدخول"
                    );
            }
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">

                <div className="grid md:grid-cols-2">

                    {/* Left Side */}
                    <div className="hidden md:flex flex-col justify-between bg-slate-900 p-10 text-white">
                        <div></div>

                        <div>
                            <h1 className="text-5xl font-bold leading-tight">
                                Event Maker
                            </h1>

                            <p className="mt-4 text-slate-300 text-lg">
                                Manage exhibitions, blogs, services, speakers and company
                                content from one place.
                            </p>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="p-8 md:p-12">

                        <div className="mb-10">
                            <h2 className="text-3xl font-bold text-slate-900">
                                Welcome Back
                            </h2>

                            <p className="mt-2 text-slate-500">
                                Sign in to your dashboard account
                            </p>
                        </div>

                        <form onSubmit={handleSubmit(handleLoginForm)} className="space-y-6">
                            {firebaseError && (
                                <div className="rounded-xl text-center border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                                    {firebaseError}
                                </div>
                            )}

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                                    Email Address
                                </label>

                                <input id="email" type="email" placeholder="admin@event-maker.sa" {...register("email")}
                                    className=" w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100" />

                                {errors.email && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.email.message}
                                    </p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
                                    Password
                                </label>

                                <div className="relative">
                                    <input id="password" type={showPassword ? "text" : "password"} placeholder="********" {...register("password")}
                                        className=" w-full rounded-xl border border-slate-300 px-4 py-3 pr-12 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100" />

                                    <button type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className=" absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
                                        {showPassword ? (
                                            <HiEyeOff size={22} />
                                        ) : (
                                            <HiEye size={22} />
                                        )}
                                    </button>
                                </div>

                                {errors.password && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.password.message}
                                    </p>
                                )}
                            </div>

                            {/* Remember */}
                            <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 text-sm text-slate-600">
                                    <input type="checkbox" />
                                    Remember me
                                </label>

                                <button type="button"
                                    className="text-sm text-orange-600 hover:text-orange-700">
                                    Forgot Password?
                                </button>
                            </div>

                            {/* Submit */}
                            <button type="submit" disabled={isSubmitting}
                                className="cursor-pointer w-full rounded-xl bg-slate-900 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50">
                                {isSubmitting ? "Signing In..." : "Sign In"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}