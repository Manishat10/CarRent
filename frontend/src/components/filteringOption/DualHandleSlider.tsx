import React, { useEffect, useState } from "react";

interface DualHandleSliderProps {
    label: string; // The label for the slider
    sliderMin?: number; // The minimum value for the slider (optional, default = 0)
    sliderMax?: number; // The maximum value for the slider (optional, default = 100)
    currMinValue: number; // The current minimum value of the slider
    currMaxValue: number; // The current maximum value of the slider
    onchange: (value: number[]) => void; // Callback function for value changes
}

const DualHandleSlider: React.FC<DualHandleSliderProps> = ({
    label,
    sliderMin = 0,
    sliderMax = 100,
    currMinValue,
    currMaxValue,
    onchange,
}) => {
    const [minValue, setMinValue] = useState(currMinValue); // Minimum pointer value
    const [maxValue, setMaxValue] = useState(currMaxValue); // Maximum pointer value


    useEffect(() => {

        setMinValue(currMinValue);
        setMaxValue(currMaxValue);
    }, [currMaxValue, currMinValue]);
    // Helper function to convert a value to a percentage for positioning
    const valueToPercentage = (value: number) =>
        ((value - sliderMin) / (sliderMax - sliderMin)) * 100;

    // Handle pointer movement for the left (min) handle
    const handleMinPointerMove = (event: MouseEvent | TouchEvent) => {
        const clientX =
            "touches" in event ? event.touches[0].clientX : (event as MouseEvent).clientX;

        const slider = document.getElementById("slider");
        if (!slider) return;

        const sliderRect = slider.getBoundingClientRect();
        const percent =
            Math.max(
                0,
                Math.min((clientX - sliderRect.left) / sliderRect.width, 1)
            ) * 100;
        const newValue = Math.round((percent / 100) * (sliderMax - sliderMin));

        if (newValue < maxValue) {
            setMinValue(newValue);
            onchange([newValue, maxValue]); // Call the onchange function with new min and current max values
        }
    };

    // Handle pointer movement for the right (max) handle
    const handleMaxPointerMove = (event: MouseEvent | TouchEvent) => {
        const clientX =
            "touches" in event ? event.touches[0].clientX : (event as MouseEvent).clientX;

        const slider = document.getElementById("slider");
        if (!slider) return;

        const sliderRect = slider.getBoundingClientRect();
        const percent =
            Math.max(
                0,
                Math.min((clientX - sliderRect.left) / sliderRect.width, 1)
            ) * 100;
        const newValue = Math.round((percent / 100) * (sliderMax - sliderMin));

        if (newValue > minValue) {
            setMaxValue(newValue);
            onchange([minValue, newValue]); // Call the onchange function with current min and new max values
        }
    };

    // Attach global event listeners for dragging
    const startDragging = (
        event: React.MouseEvent | React.TouchEvent,
        moveHandler: (e: MouseEvent | TouchEvent) => void
    ) => {
        event.preventDefault(); // Prevent default dragging behavior
        document.addEventListener("mousemove", moveHandler);
        document.addEventListener("touchmove", moveHandler);
        document.addEventListener("mouseup", stopDragging);
        document.addEventListener("touchend", stopDragging);
    };

    const stopDragging = () => {
        document.removeEventListener("mousemove", handleMinPointerMove);
        document.removeEventListener("mousemove", handleMaxPointerMove);
        document.removeEventListener("touchmove", handleMinPointerMove);
        document.removeEventListener("touchmove", handleMaxPointerMove);
        document.removeEventListener("mouseup", stopDragging);
        document.removeEventListener("touchend", stopDragging);
    };

    return (
        <div className="w-full max-w-lg mx-auto">
            <div className="flex justify-between mt-1 mb-3">
                <p className="text-gray-medium text-[0.9rem]">
                    {label}
                </p>
                {/* Value Display */}
                <span className="text-gray-medium text-sm">${minValue} - ${maxValue}</span>
            </div>
            <div
                id="slider"
                className="relative bg-gray-light h-1 rounded w-full flex items-center"
            >
                {/* Active range track */}
                <div
                    className="absolute bg-red-primary h-1 rounded"
                    style={{
                        left: `${valueToPercentage(minValue)}%`,
                        width: `${valueToPercentage(maxValue) - valueToPercentage(minValue)}%`,
                    }}
                ></div>

                {/* Left Pointer (min handle) */}
                <span
                    className="absolute h-[0.7rem] w-[0.5rem] bg-red-primary rounded cursor-pointer  transform -translate-x-1/2 flex items-center justify-center"
                    style={{
                        left: `${valueToPercentage(minValue)}%`,
                    }}
                    onMouseDown={(e) => startDragging(e, handleMinPointerMove)}
                    onTouchStart={(e) => startDragging(e, handleMinPointerMove)}
                >

                </span>

                {/* Right Pointer (max handle) */}
                <span
                    className="absolute h-[0.7rem] w-[0.5rem] bg-red-primary  rounded cursor-pointer  transform -translate-x-1/2 flex items-center justify-center"
                    style={{
                        left: `${valueToPercentage(maxValue)}%`,
                    }}
                    onMouseDown={(e) => startDragging(e, handleMaxPointerMove)}
                    onTouchStart={(e) => startDragging(e, handleMaxPointerMove)}
                >

                </span>
            </div>

        </div>
    );
};

export default DualHandleSlider;
