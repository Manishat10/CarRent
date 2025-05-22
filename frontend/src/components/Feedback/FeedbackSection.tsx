// components/Feedback/FeedbackSection.tsx
import React, { useState, useEffect } from "react";
import FeedbackItem from "./FeedbackItem";
import { FeedbackItem as FeedbackItemType } from "../../types/Feedback/feedback";
import Pagination from "../Selection/Pagination";
import DropdownComponent from "../../components/filteringOption/DropdownComponent"; // Import your dropdown component

// Sample data directly included in the component
const sampleFeedbackData = [
    {
        "_id": {
            "$oid": "682df1d4800817b0e4797398"
        },
        "userid": "USER_ID_HERE",
        "carImageUrl": "https://media.ed.edmunds-media.com/honda/civic/2023/oem/2023_honda_civic_4dr-hatchback_type-r_fq_oem_5_1280x855.jpg",
        "carModel": "Honda Civic",
        "date": "Invalid Date",
        "feedbackId": "6826fbc9e7e437d4b4855523",
        "feedbackText": "Great car rental experience. The vehicle was clean and performed well.",
        "orderid": "#6826fbc9e7e437d4b4855523",
        "rating": 5,
        "createdAt": {
            "$date": "2025-05-21T15:31:32.065Z"
        }
    },
    {
        "_id": {
            "$oid": "682df1d4800817b0e4797399"
        },
        "userid": "john.doe@example.com",
        "carImageUrl": "https://media.ed.edmunds-media.com/honda/civic/2023/oem/2023_honda_civic_4dr-hatchback_type-r_fq_oem_5_1280x855.jpg",
        "carModel": "Honda Civic",
        "date": "Invalid Date",
        "feedbackId": "6826fbc9e7e437d4b4855524",
        "feedbackText": "The car was in excellent condition. Pickup and drop-off were smooth.",
        "orderid": "#6826fbc9e7e437d4b4855524",
        "rating": 4,
        "createdAt": {
            "$date": "2025-05-20T10:15:22.065Z"
        }
    },
    {
        "_id": {
            "$oid": "682df1d4800817b0e4797400"
        },
        "userid": "sarah.smith@example.com",
        "carImageUrl": "https://media.ed.edmunds-media.com/honda/civic/2023/oem/2023_honda_civic_4dr-hatchback_type-r_fq_oem_5_1280x855.jpg",
        "carModel": "Honda Civic",
        "date": "Invalid Date",
        "feedbackId": "6826fbc9e7e437d4b4855525",
        "feedbackText": "Loved the fuel efficiency and comfort of this car. Would rent again!",
        "orderid": "#6826fbc9e7e437d4b4855525",
        "rating": 5,
        "createdAt": {
            "$date": "2025-05-18T08:45:12.065Z"
        }
    },
    {
        "_id": {
            "$oid": "682df1d4800817b0e4797401"
        },
        "userid": "mike.johnson@example.com",
        "carImageUrl": "https://media.ed.edmunds-media.com/honda/civic/2023/oem/2023_honda_civic_4dr-hatchback_type-r_fq_oem_5_1280x855.jpg",
        "carModel": "Honda Civic",
        "date": "Invalid Date",
        "feedbackId": "6826fbc9e7e437d4b4855526",
        "feedbackText": "Good car but the pickup process took longer than expected.",
        "orderid": "#6826fbc9e7e437d4b4855526",
        "rating": 3,
        "createdAt": {
            "$date": "2025-05-15T14:22:45.065Z"
        }
    }
];

// Transformer function included directly in the component
const transformFeedbackFromAPI = (apiData: any[]): FeedbackItemType[] => {
    if (!apiData || !Array.isArray(apiData) || apiData.length === 0) {
        return [];
    }

    return apiData.map(item => ({
        id: item._id?.$oid || item.feedbackId || String(Math.random()),
        name: extractUsername(item.userid || "User"),
        rating: Number(item.rating) || 0,
        date: formatDate(item.createdAt?.$date || item.date),
        comment: item.feedbackText || "",
        carModel: item.carModel,
        carImageUrl: item.carImageUrl,
        orderId: item.orderid
    }));
};

// Helper to extract username from userid
const extractUsername = (userid: string): string => {
    // Remove "USER_ID_HERE" placeholder with something more user-friendly
    if (userid === "USER_ID_HERE") return "User";

    // If it's an email, extract the part before @
    if (userid.includes("@")) {
        return userid.split("@")[0];
    }

    return userid;
};

// Helper to format dates consistently
const formatDate = (dateString: string): string => {
    try {
        const date = new Date(dateString);
        if (isNaN(date.getTime())) {
            return new Date().toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
            }).replace(/\//g, ".");
        }
        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }).replace(/\//g, ".");
    } catch (e) {
    // Return today's date as fallback
        return new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }).replace(/\//g, ".");
    }
};

type SortOption = "newest" | "lowToHigh" | "highToLow";

// Define dropdown options
const sortOptions = [
    { value: "newest", label: "The newest" },
    { value: "lowToHigh", label: "Rating: low to high" },
    { value: "highToLow", label: "Rating: high to low" }
];

interface FeedbackSectionProps {
  feedbackItems?: FeedbackItemType[];
  itemsPerPage?: number;
  className?: string;
  useSampleData?: boolean;
}

const FeedbackSection: React.FC<FeedbackSectionProps> = ({
    feedbackItems = [],
    itemsPerPage = 3,
    className = "",
    useSampleData = false
}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [sortOption, setSortOption] = useState<SortOption>("newest");
    const [sortedItems, setSortedItems] = useState<FeedbackItemType[]>([]);

    // Use sample data or provided data
    useEffect(() => {
    // If useSampleData is true or no feedbackItems are provided, use sample data
        const dataToUse = useSampleData || feedbackItems.length === 0
            ? transformFeedbackFromAPI(sampleFeedbackData)
            : feedbackItems;

        let sorted = [...dataToUse];

        // Apply sorting
        switch (sortOption) {
        case "newest":
            sorted = sorted.sort((a, b) => {
                const dateA = a.date ? new Date(a.date).getTime() : 0;
                const dateB = b.date ? new Date(b.date).getTime() : 0;
                return dateB - dateA;
            });
            break;
        case "lowToHigh":
            sorted = sorted.sort((a, b) => (a.rating || 0) - (b.rating || 0));
            break;
        case "highToLow":
            sorted = sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
            break;
        }

        setSortedItems(sorted);
    }, [feedbackItems, sortOption, useSampleData]);

    // Calculate total pages
    const totalPages = Math.max(1, Math.ceil(sortedItems.length / itemsPerPage));

    // Get current page items
    const getCurrentItems = () => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return sortedItems.slice(startIndex, endIndex);
    };

    // Handle page change
    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    // Handle sort change - modified to work with DropdownComponent
    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement> | { target: { name: string; value: string } }) => {
        setSortOption(e.target.value as SortOption);
        setCurrentPage(1); // Reset to first page when sorting changes
    };

    return (
        <div className={`mt-8 bg-[#F0F0F0] px-4 py-3 rounded-[8px] ${className}`}>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">Feedback</h3>
                <div className="w-52"> {/* Set width for dropdown */}
                    <DropdownComponent
                        name="feedbackSort"
                        id="feedbackSort"
                        value={sortOption}
                        onChange={handleSortChange}
                        options={sortOptions}
                        label=""
                    />
                </div>
            </div>

            <div className="space-y-1">
                {sortedItems && sortedItems.length > 0 ? (
                    getCurrentItems().map((item) => (
                        <FeedbackItem key={item.id} item={item} />
                    ))
                ) : (
                    <div className="py-6 text-center text-gray-500 bg-gray-50 rounded italic">
            No feedback available for this car yet.
                    </div>
                )}
            </div>

            {totalPages > 1 && sortedItems.length > 0 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            )}
        </div>
    );
};

export default FeedbackSection;