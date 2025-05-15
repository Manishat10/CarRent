import React, { useState } from "react";
import { Menu } from "@headlessui/react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const PeriodDropdown: React.FC = () => {
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    return (
        <div className="relative inline-block text-left w-72">
            {/* <label className="block text-sm font-medium text-gray-700 mb-1">Period</label> */}

            <Menu as="div" className="relative">
                <Menu.Button className="w-full px-4 py-2 text-left bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:border-gray-400">
         Period
                </Menu.Button>

                <Menu.Items className="absolute z-10 mt-2 w-auto bg-white border border-gray-200 rounded-md shadow-lg focus:outline-none p-4 flex gap-6">
                    <div>
                        <label className="block text-xs text-gray-500 mb-1">Start Date</label>
                        <DatePicker
                            selected={startDate}
                            onChange={(date) => setStartDate(date)}
                            selectsStart
                            startDate={startDate}
                            endDate={endDate}
                            inline
                        />
                    </div>

                    <div>
                        <label className="block text-xs text-gray-500 mb-1">End Date</label>
                        <DatePicker
                            selected={endDate}
                            onChange={(date) => setEndDate(date)}
                            selectsEnd
                            startDate={startDate}
                            endDate={endDate}
                            minDate={startDate || undefined}
                            inline
                        />
                    </div>
                </Menu.Items>
            </Menu>
        </div>
    );
};

export default PeriodDropdown;
