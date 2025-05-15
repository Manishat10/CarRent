// import React, { useState } from "react";

// type ReportType = "Staff Performance" | "Sales Report";

// type Props = {
//   onSelect: (reportType: ReportType) => void;
// };

// const ReportTypeDropdown: React.FC<Props> = ({ onSelect }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [selected, setSelected] = useState<ReportType | null>(null);

//   const handleSelect = (type: ReportType) => {
//     setSelected(type);
//     onSelect(type);
//     setIsOpen(false);
//   };

//   return (
//     <div className="w-64 relative">
//       <label className="block mb-1 text-sm font-medium text-gray-700">Report Type</label>
//       <div
//         className="bg-white border border-gray-300 rounded-md px-4 py-2 cursor-pointer hover:border-gray-400"
//         onClick={() => setIsOpen(!isOpen)}
//       >
//         {selected || "Select report type"}
//       </div>
//       {isOpen && (
//         <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-md">
//           <div
//             className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//             onClick={() => handleSelect("Staff Performance")}
//           >
//             Staff Performance
//           </div>
//           <div
//             className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//             onClick={() => handleSelect("Sales Report")}
//           >
//             Sales Report
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ReportTypeDropdown;

import React, { useState } from "react";
import { Menu } from "@headlessui/react";

type ReportType = "Staff Performance" | "Sales Report";

type Props = {
  onSelect: (reportType: ReportType) => void;
};

const reportTypes: ReportType[] = ["Staff Performance", "Sales Report"];

const ReportTypeDropdown: React.FC<Props> = ({ onSelect }) => {
    const [selected, setSelected] = useState<ReportType | null>(null);

    const handleSelect = (type: ReportType) => {
        setSelected(type);
        onSelect(type);
    };

    return (
        <div className="w-64">
            {/* <label className="block mb-1 text-sm font-medium text-gray-700">Report Type</label> */}
            <Menu as="div" className="relative">
                <Menu.Button className="w-full bg-white border border-gray-300 rounded-md px-4 py-2 text-left text-sm text-gray-700 shadow-sm hover:border-gray-400">
                    {selected || "Report Type"}
                </Menu.Button>

                <Menu.Items className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg focus:outline-none">
                    {reportTypes.map((type) => (
                        <Menu.Item key={type}>
                            {({ active }) => (
                                <button
                                    onClick={() => handleSelect(type)}
                                    className={`${
                                        active ? "bg-gray-100" : ""
                                    } block w-full text-left px-4 py-2 text-sm cursor-pointer`}
                                >
                                    {type}
                                </button>
                            )}
                        </Menu.Item>
                    ))}
                </Menu.Items>
            </Menu>
        </div>
    );
};

export default ReportTypeDropdown;
