import { useState } from "react";

export default function PersonalInfo() {
    const [isChanging, setIsChanging] = useState(false);
    const [pickupLocation, setPickupLocation] = useState("Kyiv Hayatt Hotel");
    const [dropoffLocation, setDropoffLocation] = useState("Kyiv Hayatt Hotel");

    const locationOptions = [
        "Kyiv Hayatt Hotel",
        "Lviv Grand Hotel",
        "Odessa Sea Port",
        "Dnipro Center Plaza"
    ];

    const handleSave = () => {
        // Add save logic here if needed
        setIsChanging(false);
    };

    return (
        <div className="flex flex-col gap-6">
            {/* Personal Info Section 1 */}
            <div className="flex flex-col gap-4" id="personal-info">
                <h1 className="text-2xl">Personal Info</h1>
                <div className="flex flex-col gap-2 border-2 rounded-lg p-4">
                    <span>Anastasiya Dobrota</span>
                    <span className="text-gray-medium">dobrota@gmail.com</span>
                    <span className="text-gray-medium">+38 111 111 11 11</span>
                </div>
            </div>

            {/* Location Section */}
            <div className="flex flex-col gap-4" id="location">
                <h1 className="text-2xl">Location</h1>
                <div className="flex flex-row justify-between border-2 rounded-lg p-4">
                    <div className="flex flex-col gap-y-2">
                        {/* Pick-up Location */}
                        <div className="flex flex-col">
                            <span className="text-gray-medium font-normal text-[12px]">Pick-up Location</span>
                            <div className="w-full">
                                {isChanging ? (
                                    <select
                                        className="w-full border border-gray-300 rounded text-lg min-h-[42px]"
                                        value={pickupLocation}
                                        onChange={(e) => setPickupLocation(e.target.value)}
                                    >
                                        {locationOptions.map((loc, i) => (
                                            <option key={i} value={loc}>
                                                {loc}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <span className="block w-full border border-transparent p-2 rounded text-lg min-h-[42px]">
                                        {pickupLocation}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Drop-off Location */}
                        <div className="flex flex-col">
                            <span className="text-gray-medium font-normal text-[12px]">Drop-off Location</span>
                            <div className="w-full">
                                {isChanging ? (
                                    <select
                                        className="w-full border border-gray-300 p-2 rounded text-lg min-h-[42px]"
                                        value={dropoffLocation}
                                        onChange={(e) => setDropoffLocation(e.target.value)}
                                    >
                                        {locationOptions.map((loc, i) => (
                                            <option key={i} value={loc}>
                                                {loc}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <span className="block w-full border border-transparent p-2 rounded text-lg min-h-[42px]">
                                        {dropoffLocation}
                                    </span>
                                )}
                            </div>
                        </div>

                    </div>
                    <div>
                        <button
                            className="text-primary text-lg cursor-pointer"
                            onClick={() => {
                                if (isChanging) handleSave();
                                else setIsChanging(true);
                            }}
                        >
                            {isChanging ? "Save" : "Change"}
                        </button>
                    </div>
                </div>
            </div>

            {/* Personal Info Section 2 (the duplicate) */}
            <div className="flex flex-col gap-4" id="personal-info-duplicate">
                <h1 className="text-2xl">Personal Info</h1>
                <div className="flex flex-col gap-2 border-2 rounded-lg p-4">
                    <span>Anastasiya Dobrota</span>
                    <span className="text-gray-medium">dobrota@gmail.com</span>
                    <span className="text-gray-medium">+38 111 111 11 11</span>
                </div>
            </div>
        </div>
    );
}