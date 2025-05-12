import React, { useState } from "react";
import { Menu } from "@headlessui/react";

const locations = ["Rome", "Italy", "New York", "Los Angeles"];

const LocationDropdown: React.FC = () => {
    const [selected, setSelected] = useState<string>("Location");

    return (
        <div className="relative inline-block text-left">
            {/* <label className="block text-sm font-medium text-gray-700 mb-1">Location</label> */}
            <Menu as="div" className="relative inline-block w-64">
                <div>
                    <Menu.Button className="w-full px-4 py-2 text-left bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
                        {selected}
                    </Menu.Button>
                </div>

                <Menu.Items className="absolute z-10 mt-2 w-full bg-white border border-gray-200 rounded-md shadow-lg focus:outline-none">
                    <div className="py-1">
                        {locations.map((location) => (
                            <Menu.Item key={location}>
                                {({ active }) => (
                                    <button
                                        onClick={() => setSelected(location)}
                                        className={`${
                                            active ? "bg-gray-100 text-gray-900" : "text-gray-700"
                                        } block w-full text-left px-4 py-2 text-sm`}
                                    >
                                        {location}
                                    </button>
                                )}
                            </Menu.Item>
                        ))}
                    </div>
                </Menu.Items>
            </Menu>
        </div>
    );
};

export default LocationDropdown;
