import React, { useState, useEffect, useRef } from "react";
import feedbacks from "../assets/JSON/feedbacks.json";

// Define TypeScript interface
interface Feedback {
  id: number;
  carModel: string;
  image: string;
  orderHistory: string;
  rating: number;
  comment: string;
  user: string;
  date: string;
}

// Responsive hook to determine cards per page based on container width
function useDynamicFeedbacksPerPage(cardMinWidth = 420, cardGap = 32, containerPadding = 32) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [perPage, setPerPage] = useState(3);

    useEffect(() => {
        function updatePerPage() {
            let width = window.innerWidth;
            if (containerRef.current) {
                width = containerRef.current.offsetWidth - containerPadding * 2;
            }
            if (width < 640) setPerPage(1);
            else if (width < 1024) setPerPage(2);
            else {
                // For large screens, fit as many as possible
                const cards = Math.max(1, Math.floor((width + cardGap) / (cardMinWidth + cardGap)));
                setPerPage(cards);
            }
        }
        updatePerPage();
        window.addEventListener("resize", updatePerPage);
        return () => window.removeEventListener("resize", updatePerPage);
    }, [cardMinWidth, cardGap, containerPadding]);
    return { perPage, containerRef };
}

const FeedbackSection: React.FC = () => {
    const { perPage: feedbacksPerPage, containerRef } = useDynamicFeedbacksPerPage(420, 32, 32);
    const typedFeedbacks: Feedback[] = feedbacks;
    const [currentPage, setCurrentPage] = useState(1);
    const [fade, setFade] = useState(false);
    const totalPages = Math.ceil(typedFeedbacks.length / feedbacksPerPage);

    useEffect(() => {
        if ((currentPage - 1) * feedbacksPerPage >= typedFeedbacks.length) {
            setCurrentPage(1);
        }
    }, [feedbacksPerPage, typedFeedbacks.length]);

    const startIdx = (currentPage - 1) * feedbacksPerPage;
    const currentFeedbacks = typedFeedbacks.slice(startIdx, startIdx + feedbacksPerPage);

    // Custom pagination controls with animation
    const handlePageChange = (page: number) => {
        if (page !== currentPage && typeof page === "number") {
            setFade(true);
            setTimeout(() => {
                setCurrentPage(page);
                setFade(false);
            }, 250);
        }
    };

    const handlePrev = () => {
        if (currentPage > 1) handlePageChange(currentPage - 1);
    };
    const handleNext = () => {
        if (currentPage < totalPages) handlePageChange(currentPage + 1);
    };

    // Responsive flex classes
    const flexContainerClass =
        "w-full transition-opacity duration-300 " +
        (fade ? "opacity-0 " : "opacity-100 ") +
        "gap-6 " +
        "justify-center items-stretch " +
        "flex " +
        "flex-nowrap overflow-x-hidden";

    return (
        <div className="w-full py-6 md:py-8">
            <div className="md:w-[35%] flex-shrink-0 mb-2 md:mb-0">
                <h2 className="text-[1.5rem] uppercase text-[#666666]">Recent Feedback</h2>
            </div>
            <div className="mt-4 md:mt-6">
                <div
                    ref={containerRef}
                    className={flexContainerClass}
                >
                    {currentFeedbacks.map((fb) => (
                        <div
                            key={fb.id}
                            className={`flex flex-col sm:flex-row ${feedbacksPerPage === 1 ? "w-full" : feedbacksPerPage === 2 ? "w-[90%] sm:w-[48%]" : "w-[483px]"} h-auto min-h-[253px] border border-black rounded-xl shadow flex-shrink-0`}
                        >
                            <img
                                src={fb.image}
                                alt={fb.carModel}
                                className="w-full sm:w-[120px] h-[120px] sm:h-full object-cover rounded-t-xl sm:rounded-l-xl sm:rounded-tr-none"
                            />
                            <div className="pl-4 py-3 pr-3 flex flex-col justify-between w-full items-start">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">{fb.carModel}</h3>
                                    <p className="text-sm text-gray-600">
                    Order history: {" "}
                                        <span className="text-gray-800">{fb.orderHistory}</span>
                                    </p>
                                    <div className="text-yellow-500 mt-1">
                                        {"★".repeat(fb.rating)}{"☆".repeat(5 - fb.rating)}
                                    </div>
                                    {fb.comment && (
                                        <p className="text-sm italic text-gray-700 mt-2">"{fb.comment}"</p>
                                    )}
                                </div>
                                <div className="w-full flex justify-between items-end mt-auto">
                                    <p className="text-sm text-gray-800">{fb.user}</p>
                                    <p className="text-xs text-gray-500">{fb.date}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {/* Custom Pagination Controls */}
                <div className="flex justify-center items-center gap-4 mt-8">
                    <button
                        onClick={handlePrev}
                        disabled={currentPage === 1}
                        className={`w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"}`}
                        aria-label="Previous page"
                    >
            &larr;
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={currentPage === totalPages}
                        className={`w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"}`}
                        aria-label="Next page"
                    >
            &rarr;
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FeedbackSection;
