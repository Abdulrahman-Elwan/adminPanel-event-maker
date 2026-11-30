export function inputClass(error) {
    return `w-full rounded-xl border bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 dark:bg-gray-700 dark:text-white ${error
        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
        : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600"
        }`;
}

export function textareaClass(error) {
    return `w-full resize-y rounded-xl border bg-gray-50 px-4 py-3 text-sm leading-7 text-gray-900 outline-none transition-all placeholder:text-gray-400 dark:bg-gray-700 dark:text-white ${error
        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 dark:border-red-500"
        : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600"
        }`;
}