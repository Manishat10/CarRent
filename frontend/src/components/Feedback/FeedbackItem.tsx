// components/Feedback/FeedbackItem.tsx
import React from "react";
import { FeedbackItem as FeedbackItemType } from "../../types/Feedback/feedback";

interface FeedbackItemProps {
  item: FeedbackItemType;
}

const FeedbackItem: React.FC<FeedbackItemProps> = ({ item }) => {
    // Get first letter of user ID or use a default avatar letter
    const avatarLetter = (item.name || "U").charAt(0).toUpperCase();

    // Render stars based on rating
    const renderStars = () => {
        return (
            <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                    <span
                        key={star}
                        className={`text-lg ${star <= item.rating ? "text-yellow-400" : "text-gray-300"}`}
                    >
            ★
                    </span>
                ))}
            </div>
        );
    };

    return (
        <div className="flex gap-4 py-4 border-b border-gray-200">
            {/* Fixed width user section (40px) */}
            <div className="flex flex-col items-center gap-1.5 w-20 flex-shrink-0">
                <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center font-medium text-gray-600">
                    {avatarLetter}
                </div>
                <div className="text-xs font-medium text-center truncate w-full">
                    {item.name || "User"}
                </div>
            </div>

            {/* Flexible width feedback content */}
            <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1.5">
                    {renderStars()}
                    <div className="text-sm text-gray-500">{item.date}</div>
                </div>
                <p className="text-sm leading-relaxed text-gray-700">{item.comment}</p>
            </div>
        </div>
    );
};

export default FeedbackItem;