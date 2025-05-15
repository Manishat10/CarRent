interface PersonalInfoMenuProps {
  activeTab: string;
  setActiveTab: (tabId: string) => void;
}

const PersonalInfoMenu = ({
    activeTab,
    setActiveTab,
}: PersonalInfoMenuProps) => {
    const tabs = [
        { id: "reviews", label: "Reviews" },
        { id: "personalInfo", label: "Personal Info" },
        { id: "documents", label: "Documents" },
        { id: "changePassword", label: "Change Password" },
    ];

    return (
        <>
            {/* Vertical menu on md+ screens */}
            <div className="hidden md:flex flex-col items-start pl-4 space-y-2">
                {tabs.map(({ id, label }) => (
                    <button
                        key={id}
                        className={`pb-2 ${
                            activeTab === id ? "text-red-600" : "hover:text-red-700"
                        }`}
                        onClick={() => setActiveTab(id)}
                    >
                        {label}
                    </button>
                ))}
            </div>

            {/* Inline space-separated buttons on small screens */}
            <div className="flex md:hidden flex-wrap items-center gap-4 text-sm px-1">
                {tabs.map(({ id, label }) => (
                    <button
                        key={id}
                        className={`font-medium ${
                            activeTab === id ? "text-red-600" : "hover:text-red-700"
                        }`}
                        onClick={() => setActiveTab(id)}
                    >
                        {label}
                    </button>
                ))}
            </div>
        </>
    );
};
export default PersonalInfoMenu;
