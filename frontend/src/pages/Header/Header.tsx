// import React, { useState } from "react";
// import Menu from "./utils/Menu";
// import img from "../../assets/Logo.png";
// import profileimg from "../../assets/photo.png";
// import supportAgentsData from "../../constants/supportAgent.json";
// import adminData from "../../constants/admin.json";
// import { Link } from "react-router-dom";
// import { VscBell } from "react-icons/vsc";

// interface HeaderProps {
//   name: string | null;
//   email: string | null;
// }

// interface LanguageOption {
//   lang_code: string;
//   lang_name: string;
// }

// type UserRole = "Visitor" | "Admin" | "Support" | "Client";

// const Header: React.FC<HeaderProps> = ({ name, email }) => {
//   // Admin and support agent data
//   const admins = adminData.admin || [];
//   const supportAgents = supportAgentsData.supportAgent || [];

//   const roleType = (email: string | null): UserRole => {
//     if (!email) {
//       return "Visitor";
//     }

//     const lowerEmail = email.toLowerCase();

//     if (admins.some(admin => admin.email.toLowerCase() === lowerEmail)) {
//       return "Admin";
//     }
//     if (supportAgents.some(agent => agent.email.toLowerCase() === lowerEmail)) {
//       return "Support";
//     }
//     return "Client";
//   };

//   const [selectLanguage, setSelectLanguage] = useState<string>("EN");

//   const languages: LanguageOption[] = [
//     { lang_code: "En", lang_name: "English" },
//     { lang_code: "Es", lang_name: "Spanish" },
//     { lang_code: "Fr", lang_name: "French" },
//     { lang_code: "De", lang_name: "German" },
//     { lang_code: "Zf", lang_name: "Chinese" },
//   ];

//   const currentRole = roleType(email);

//   return (
//     <div className="">
//       <nav className="flex justify-between bg-[#fef5e3]">
//         <div className="p-3 justify-start">
//           <img src={img} alt="Logo" className="w-32 sm:w-28 xs:w-24 p-2" />
//         </div>
//         <div className="justify-center">
//           <Menu role_type={currentRole} />
//         </div>
//         <div className="hidden md:flex justify-end items-center text-sm md:text-base gap-2 p-2">
//           {currentRole !== "Visitor" && (
//             <div>
//               <img
//                 src={profileimg}
//                 alt="Profile"
//                 className="w-10 h-10 bg-gray-100 rounded-full"
//               />
//             </div>
//           )}

//           <div className="hello_user">
//             <p>
//               {currentRole === "Visitor" ? (
//                 <Link to="/login">Login</Link>
//               ) : (
//                 <>Hello, {name} ({currentRole})</>
//               )}
//             </p>
//           </div>

//           <div className="notification_bell pl-2">
//             {currentRole !== "Visitor" && <VscBell className="text-xl" />}
//           </div>

//           <div className="application_language pl-1 pr-2">
//             <select
//               className="text-md rounded-none px-2 py-1 focus:outline-none"
//               value={selectLanguage}
//               onChange={(e) => setSelectLanguage(e.target.value)}
//             >
//               {languages.map((lang) => (
//                 <option key={lang.lang_code} value={lang.lang_code}>
//                   {lang.lang_code}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//       </nav>
//     </div>
//   );
// };

// export default Header;

import React, { useState } from "react";
import Menu from "./utils/Menu";
import img from "../../assets/Logo.png";
import profileimg from "../../assets/photo.png";
import supportAgentsData from "../../constants/supportAgent.json";
import adminData from "../../constants/admin.json";
import { Link } from "react-router-dom";
import { VscBell, VscThreeBars, VscClose } from "react-icons/vsc";

interface HeaderProps {
  name: string | null;
  email: string | null;
}

interface LanguageOption {
  lang_code: string;
  lang_name: string;
}

type UserRole = "Visitor" | "Admin" | "Support" | "Client";

const Header: React.FC<HeaderProps> = ({ name, email }) => {
  // Admin and support agent data
  const admins = adminData.admin || [];
  const supportAgents = supportAgentsData.supportAgent || [];

  const roleType = (email: string | null): UserRole => {
    if (!email) {
      return "Visitor";
    }

    const lowerEmail = email.toLowerCase();

    if (admins.some((admin) => admin.email.toLowerCase() === lowerEmail)) {
      return "Admin";
    }
    if (
      supportAgents.some((agent) => agent.email.toLowerCase() === lowerEmail)
    ) {
      return "Support";
    }
    return "Client";
  };

  const [selectLanguage, setSelectLanguage] = useState<string>("EN");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const languages: LanguageOption[] = [
    { lang_code: "En", lang_name: "English" },
    { lang_code: "Es", lang_name: "Spanish" },
    { lang_code: "Fr", lang_name: "French" },
    { lang_code: "De", lang_name: "German" },
    { lang_code: "Zf", lang_name: "Chinese" },
  ];

  const currentRole = roleType(email);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="relative">
      <nav className="flex justify-between bg-[#fef5e3]">
        <div className="flex items-center p-3">
          <button
            onClick={toggleMenu}
            className="md:hidden mr-2 text-2xl focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <VscClose /> : <VscThreeBars />}
          </button>
          <img src={img} alt="Logo" className="w-32 sm:w-28 xs:w-24 p-2" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex justify-center">
          <Menu role_type={currentRole} />
        </div>

        {/* Desktop User Info */}
        <div className="hidden md:flex justify-end items-center text-sm md:text-base gap-2 p-2">
          {currentRole !== "Visitor" && (
            <div>
              <img
                src={profileimg}
                alt="Profile"
                className="w-10 h-10 bg-gray-100 rounded-full"
              />
            </div>
          )}

          <div className="hello_user">
            <p>
              {currentRole === "Visitor" ? (
                <Link to="/login">Login</Link>
              ) : (
                <>
                  Hello, {name} ({currentRole})
                </>
              )}
            </p>
          </div>

          <div className="notification_bell pl-2">
            {currentRole !== "Visitor" && <VscBell className="text-xl" />}
          </div>

          <div className="application_language pl-1 pr-2">
            <select
              className="text-md rounded-none px-2 py-1 focus:outline-none"
              value={selectLanguage}
              onChange={(e) => setSelectLanguage(e.target.value)}
            >
              {languages.map((lang) => (
                <option key={lang.lang_code} value={lang.lang_code}>
                  {lang.lang_code}
                </option>
              ))}
            </select>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 transform ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        } 
                       md:hidden transition-transform duration-300 ease-in-out z-50 w-64 bg-[#fef5e3] shadow-lg overflow-y-auto`}
      >
        <div className="p-4">
          {/* Mobile User Info */}
          <div className="flex flex-col items-center mb-6 border-b pb-4">
            <div>
              {/* close button*/}
              <div className="pl-50">
                <button
                  onClick={closeMenu}
                  className="text-xl focus:outline-none hover:text-gray-600 p-1"
                  aria-label="Close menu"
                >
                  <VscClose />
                </button>
              </div>
            </div>
            {currentRole !== "Visitor" && (
              <div className="mb-2">
                <img
                  src={profileimg}
                  alt="Profile"
                  className="w-16 h-16 bg-gray-100 rounded-full mx-auto"
                />
              </div>
            )}

            <div className="text-center mb-2">
              {currentRole === "Visitor" ? (
                <Link
                  to="/login"
                  className="hover:underline"
                  onClick={closeMenu}
                >
                  Login
                </Link>
              ) : (
                <div>
                  <p className="font-medium">Hello, {name}</p>
                  <p className="text-sm text-gray-600">({currentRole})</p>
                </div>
              )}
            </div>

            {currentRole !== "Visitor" && (
              <div className="flex items-center justify-center space-x-4">
                <button className="p-2 rounded-full hover:bg-gray-200">
                  <VscBell className="text-xl" />
                </button>

                <select
                  className="text-md rounded-none px-2 py-1 focus:outline-none bg-transparent"
                  value={selectLanguage}
                  onChange={(e) => {
                    setSelectLanguage(e.target.value);
                    closeMenu();
                  }}
                >
                  {languages.map((lang) => (
                    <option key={lang.lang_code} value={lang.lang_code}>
                      {lang.lang_code}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Mobile Menu */}
          <div onClick={closeMenu} className="flex items-start">
            <Menu role_type={currentRole} />
          </div>
        </div>
      </div>

      {/* Overlay when menu is open */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-transparent bg-opacity-50 z-40 md:hidden"
          onClick={closeMenu}
        ></div>
      )}
    </div>
  );
};

export default Header;
