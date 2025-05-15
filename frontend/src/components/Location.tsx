import React, { useState, useEffect, useTransition } from "react";
import { ApiEndPointURL } from "../main";
const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
interface LocationType {
    locationId: string;
    locationName: string;
    locationAddress: string;
    locationMap: string;
}

const Location: React.FC = () => {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [locations, setLocations] = useState<LocationType[]>([]);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        startTransition(() => {
            fetch(`${ApiEndPointURL}/home/locations`)
                .then((res) => res.json())
                .then((data) => {
                    console.log("API Response:", data);
                    if (data.content) {
                        console.log("Setting locations:", data.content);
                        setLocations(data.content);
                    } else {
                        console.log("Data structure not as expected:", data);
                    }
                })
                .catch((err) => {
                    console.error("Failed to fetch locations:", err);
                });
        });
    }, []);

    console.log("Current locations state:", locations);
    const selectedloc = locations[selectedIndex];
    console.log("Selected location:", selectedloc);

    return (
        <div>
            <div className="text-gray-600 text-[1.3rem] md:text-[1.5rem] px-4 md:px-0">OUR LOCATIONS</div>
            <div className="flex flex-col border border-gray-300 rounded-2xl shadow md:flex-row h-[600px] md:h-[500px] mt-4">
                {/* Map Section - Shows first on mobile */}
                <div className="order-1 md:order-2 w-full md:w-2/3 h-[300px] md:h-full">
                    {isPending ? (
                        <div className="flex items-center justify-center h-full">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                        </div>
                    ) : selectedloc ? (
                        <iframe
                            title="Hotel Location"
                            className="w-full h-full"
                            loading="lazy"
                            allowFullScreen
                            src={`https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${selectedloc.locationMap}`}
                        ></iframe>
                    ) : (
                        <div className="flex items-center justify-center h-full">
                            <p>Select a location</p>
                        </div>
                    )}
                </div>

                {/* Locations List - Shows second on mobile */}
                <div className="order-2 md:order-1 w-full md:w-1/3 h-[300px] md:h-full overflow-y-auto p-4 space-y-2">
                    {isPending ? (
                        <div className="flex justify-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                        </div>
                    ) : locations.length === 0 ? (
                        <p>Loading Locations...</p>
                    ) : (
                        locations.map((l, index) => (
                            <div
                                key={l.locationId}
                                onClick={() => setSelectedIndex(index)}
                                className={`cursor-pointer p-4 rounded-md transition ${
                                    selectedIndex === index
                                        ? "bg-black text-white"
                                        : "hover:bg-gray-200"
                                }`}
                            >
                                <h3 className="font-semibold">
                                    {l.locationName}
                                </h3>
                                <p
                                    className={`text-sm text-gray-600 transition ${
                                        selectedIndex === index
                                            ? "text-white"
                                            : "hover:bg-gray-200"
                                    }`}
                                >
                                    {l.locationAddress}
                                </p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Location;
