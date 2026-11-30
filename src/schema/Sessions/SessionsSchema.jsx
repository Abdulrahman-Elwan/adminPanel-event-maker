
import { z } from "zod";

const youtubeUrlSchema = z
    .string()
    .trim()
    .min(1, "رابط فيديو YouTube مطلوب")
    .url("يرجى إدخال رابط صحيح")
    .refine((value) => {
        try {
            const url = new URL(value);
            const host = url.hostname.toLowerCase().replace(/^www\./, "");

            return (
                ["youtube.com", "m.youtube.com", "youtu.be", "youtube-nocookie.com"].includes(host) &&
                (
                    host === "youtu.be"
                        ? url.pathname.length > 1
                        : host === "youtube-nocookie.com"
                            ? url.pathname.startsWith("/embed/") && url.pathname.length > 7
                            : url.pathname === "/watch"
                                ? Boolean(url.searchParams.get("v"))
                                : /^\/(embed|shorts|live)\/[^/]+/.test(url.pathname)
                )
            );
        } catch {
            return false;
        }
    }, "يرجى إدخال رابط فيديو YouTube صحيح");

const SessionsSchema = z.object({
    title: z.object({
        ar: z.string().trim().min(1, "العنوان بالعربية مطلوب"),
        en: z.string().trim().min(1, "العنوان بالإنجليزية مطلوب"),
    }),
    youtubeUrl: youtubeUrlSchema,
    poster: z.object({
        url: z.string().url("يرجى رفع بوستر الجلسة"),
        public_id: z.string().min(1, "بيانات البوستر غير مكتملة"),
    }),
});

export { SessionsSchema };
export default SessionsSchema;
