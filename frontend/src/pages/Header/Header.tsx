import React, { useState } from "react";
import Menu from "./utils/Menu";
import img from "../../assets/Logo.png";
import profileimg from "../../assets/photo.png";
import supportAgentsData from "../../constants/supportAgent.json";
import adminData from "../../constants/admin.json";
import { Link } from "react-router-dom";
import { VscBell } from "react-icons/vsc";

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
    
    if (admins.some(admin => admin.email.toLowerCase() === lowerEmail)) {
      return "Admin";
    }
    if (supportAgents.some(agent => agent.email.toLowerCase() === lowerEmail)) {
      return "Support";
    }
    return "Client";
  };

  const [selectLanguage, setSelectLanguage] = useState<string>("EN");

  const languages: LanguageOption[] = [
    { lang_code: "En", lang_name: "English" },
    { lang_code: "Es", lang_name: "Spanish" },
    { lang_code: "Fr", lang_name: "French" },
    { lang_code: "De", lang_name: "German" },
    { lang_code: "Zf", lang_name: "Chinese" },
  ];

  const currentRole = roleType(email);

  return (
    <div className="">
      <nav className="flex justify-between bg-[#fef5e3]">
        <div className="p-3 justify-start">
          <img src={img} alt="Logo" className="w-32 sm:w-28 xs:w-24 p-2" />
        </div>
        <div className="justify-center">
          <Menu role_type={currentRole} />
        </div>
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
                <>Hello, {name} ({currentRole})</>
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
    </div>
  );
};

export default Header;