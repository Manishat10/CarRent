import React from "react";
 
interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}
 
const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
    return (
        <div className="flex items-center justify-center gap-4 pt-6">
            <button
                onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`w-8 h-8 flex items-center justify-center rounded-full ${currentPage === 1 ? "hidden opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
                    }`}
                aria-label="Previous page"
            >
                &larr;
            </button>
 
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`w-8 h-8 flex items-center justify-center ${currentPage === page
                        ? "bg-black text-white rounded-full"
                        : "hover:bg-gray-100 text-gray-700 hover:bg-gray-200 hover:rounded-full"
                        }`}
                    aria-label={`Page ${page}`}
                >
                    {page}
                </button>
            ))}
 
            <button
                onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`w-8 h-8 flex items-center justify-center rounded-full ${currentPage === totalPages ? "hidden opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
                    }`}
                aria-label="Next page"
            >
                &rarr;
            </button>
        </div>
    );
};
 
export default Pagination;