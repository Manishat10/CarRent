
import React, { useState } from "react";
import locations from "../assets/JSON/locations.json";
const Location: React.FC = () => {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const selectedloc = locations.loc[selectedIndex];
    return (
        <div>
            <div className="text-gray-600 text-[1.5rem]">OUR LOCATIONS</div>
            <div className="flex h-screen">
                <div className="w-1/3 overflow-y-auto p-4 space-y-2">
                    {locations.loc.map((l, index) => (
                        <div
                            key={index}
                            onClick={() => setSelectedIndex(index)}
                            className={`cursor-pointer p-4 rounded-md transition ${selectedIndex ===index
                                ? "bg-black text-white"
                                : "hover:bg-gray-200"
                            }`}
                        >
                            <h3 className="font-semibold">{l.locationName}</h3>
                            <p className={`text-sm text-gray-600 transition ${selectedIndex ===index
                                ?  "text-white"
                                : "hover:bg-gray-200"
                            }`}>{l.locationAddress}</p>
                        </div>
                    ))}
                </div>

                {/* Map Section */}
                <div className="w-2/3">
                    <iframe
                        title="Hotel Location"
                        className="w-full h-full"
                        loading="lazy"
                        allowFullScreen
                        src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyCGB8r6HGmOvS1gv7jS3SUsvU7jiG-MmdE&q=${selectedloc.locationMapQuery}`}
                    ></iframe>
                </div>
            </div>
        </div>

    );
};

export default Location;

