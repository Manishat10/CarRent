import { Menu } from "@headlessui/react";
import { DownloadIcon } from "lucide-react";

const DownloadDropdown = () => {
    const handleExport = (type: string) => {
        console.log(`Exporting as ${type}`);
        // Add export logic here
    };

    return (
        <Menu as="div" className="relative inline-block text-left">
            <Menu.Button className="inline-flex items-center px-4 py-2 bg-[#FFFBF3] text-black rounded-md border border-gray-300 hover:bg-[#f2e7cf] focus:outline-none">
                Download
                <DownloadIcon className="ml-2 h-5 w-5" />
            </Menu.Button>

            <Menu.Items className="absolute right-0 mt-2 w-40 origin-top-right bg-[#FFFBF3] border border-gray-200 rounded-md shadow-lg focus:outline-none z-10">
                <div className="py-1">
                    {["PDF", "CSV", "XLS"].map((type) => (
                        <Menu.Item key={type}>
                            {({ active }) => (
                                <button
                                    onClick={() => handleExport(type)}
                                    className={`${
                                        active ? "bg-black text-white" : "text-black"
                                    } block w-full text-left px-4 py-2 text-sm`}
                                >
                                    Export {type}
                                </button>
                            )}
                        </Menu.Item>
                    ))}
                </div>
            </Menu.Items>
        </Menu>
    );
};

export default DownloadDropdown;
