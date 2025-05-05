
import React, { useState } from "react";
import MainPg from "../assets/JSON/MainPg.json";
const HotelMap: React.FC = () => {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const selectedloc = MainPg.Locations[selectedIndex];
    return (
        <div>
            <div className="text-gray-600 text-[1.5rem]">OUR LOCATIONS</div>
            <div className="flex h-screen">
                <div className="w-1/3 overflow-y-auto p-4 space-y-2">
                    {MainPg.Locations.map((loc, index) => (
                        <div
                            key={index}
                            onClick={() => setSelectedIndex(index)}
                            className={`cursor-pointer p-4 rounded-md transition ${selectedIndex ===index
                                ? "bg-black text-white"
                                : "hover:bg-gray-200"
                            }`}
                        >
                            <h3 className="font-semibold">{loc.name}</h3>
                            <p className={`text-sm text-gray-600 transition ${selectedIndex ===index
                                ?  "text-white"
                                : "hover:bg-gray-200"
                            }`}>{loc.address}</p>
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
                        src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyCGB8r6HGmOvS1gv7jS3SUsvU7jiG-MmdE&q=${selectedloc.mapQuery}`}
                    ></iframe>
                </div>
            </div>
        </div>

    );
};

export default HotelMap;

