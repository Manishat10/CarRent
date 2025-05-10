export default function CarCardSkeleton() {
    return (
        <div className="rounded-lg bg-gray-soft p-4 space-y-3 h-full flex flex-col justify-between animate-pulse">
            <div className="relative">
                <div className="w-full aspect-[3/2] bg-gray-300 rounded-[6px]" />
                <div className="absolute top-0 left-0 bg-white text-xs font-normal px-2 py-1 rounded w-16 h-5" />
            </div>
            <div className="space-y-1">
                <div className="flex justify-between items-center">
                    <div className="h-4 w-1/2 bg-gray-300 rounded" />
                    <div className="h-4 w-6 bg-gray-300 rounded" />
                </div>
                <div className="h-3 w-1/3 bg-gray-300 rounded" />
            </div>
            <div className="mt-auto space-y-2">
                <div className="h-10 bg-gray-300 rounded" />
                <div className="h-4 w-1/2 bg-gray-300 mx-auto rounded" />
            </div>
        </div>
    );
}