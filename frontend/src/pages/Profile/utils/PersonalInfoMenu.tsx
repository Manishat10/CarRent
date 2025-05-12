
// import { useState } from 'react';

// const PersonalInfoMenu = () => {
//     const [activeTab, setActiveTab] = useState('personalInfo');


//     return (
//         <div className="flex flex-col items-start pl-4 space-y-2">
//             <button
//                 className="focus:text-red-600 hover:text-red-700 pb-2"
//                 onClick={() => setActiveTab('reviews')}
//             >
//                 Reviews
//             </button>
//             <button
//                 className="focus:text-red-600 hover:text-red-700 pb-2"
//                 onClick={() => setActiveTab('personalInfo')}
//             >
//                 Personal Info
//             </button>
//             <button
//                 className="focus:text-red-600 hover:text-red-700 pb-2"
//                 onClick={() => setActiveTab('documents')}
//             >
//                 Documents
//             </button>
//             <button
//                 className="focus:text-red-600 hover:text-red-700 pb-2"
//                 onClick={() => setActiveTab('changePassword')}
//             >
//                 Change Password
//             </button>
//         </div>
//     );
// };

// export default PersonalInfoMenu;
interface PersonalInfoMenuProps {
  activeTab: string;
  setActiveTab: (tabId: string) => void;
}
const PersonalInfoMenu = ({ activeTab, setActiveTab }: PersonalInfoMenuProps) => {
    return (
        <div className="flex flex-col items-start pl-4 space-y-2">
            <button className={`pb-2 ${activeTab === "reviews" ? "text-red-600" : "hover:text-red-700"}`} onClick={() => setActiveTab("reviews")}>
        Reviews
            </button>
            <button className={`pb-2 ${activeTab === "personalInfo" ? "text-red-600" : "hover:text-red-700"}`} onClick={() => setActiveTab("personalInfo")}>
        Personal Info
            </button>
            <button className={`pb-2 ${activeTab === "documents" ? "text-red-600" : "hover:text-red-700"}`} onClick={() => setActiveTab("documents")}>
        Documents
            </button>
            <button className={`pb-2 ${activeTab === "changePassword" ? "text-red-600" : "hover:text-red-700"}`} onClick={() => setActiveTab("changePassword")}>
        Change Password
            </button>
        </div>
    );
};

export default PersonalInfoMenu;
