export default function SectionHeader({ icon, iconClass, title, description }) {
    return (
        <div className="border-b border-gray-200 bg-gray-50 px-5 py-4 dark:border-gray-700 dark:bg-gray-700/30 sm:px-6">
            <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconClass}`}>
                    {icon}
                </div>
                <div>
                    <h2 className="font-semibold text-gray-900 dark:text-white">{title}</h2>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{description}</p>
                </div>
            </div>
        </div>
    );
}