import React, { useState, useEffect } from "react";
import Menu from "./Menu";
import img from "../../assets/Logo.png";
import notification_img from "../../assets/notification.png";
import supportAgentsData from "../../constants/supportAgent.json";
import adminData from "../../constants/admin.json";
import profileimg from "../../assets/photo.png";

interface HeaderProps {
  name: string;
  email: string;
}
interface LanguageOption {
  lang_code: string;
  lang_name: string;
}
const Header: React.FC<HeaderProps> = ({ name, email }) => {
  const [roleType, setRoleType] = useState<string>("");

  // Admin and support agent data
  const admins = adminData.admin || [];
  const supportAgents = supportAgentsData.supportAgent || [];

  // checks the user's role based on email
  useEffect(() => {
    // Early return if no email (Guest case)
    if (!email) {
      setRoleType("Guest");
      return;
    }
  
    // Memoize the checks if the arrays are large
    const isAdmin = admins.some(admin => admin.email === email);
    if (isAdmin) {
      setRoleType("Admin");
      return;
    }
  
    const isSupportAgent = supportAgents.some(agent => agent.email === email);
    if (isSupportAgent) {
      setRoleType("Support");
      return;
    }
  
    // Default case
    setRoleType("Client");
  }, [email, admins, supportAgents]);

  const [selectLanguage, setSelectLanguage] = useState<string>("EN");

  const languages: LanguageOption[] = [
    { lang_code: "En", lang_name: "English" },
    { lang_code: "Es", lang_name: "Spanish" },
    { lang_code: "Fr", lang_name: "French" },
    { lang_code: "De", lang_name: "German" },
    { lang_code: "Zf", lang_name: "Chinese" },
  ];

  return (
    <div>
      <nav className="flex justify-between bg-[#FFFBF3]">
        <div className="p-3 justify-start">
          <img src={img} alt="Logo" className="w-32 sm:w-28 xs:w-24 p-2" />
        </div>
        <Menu role_type={roleType} />

        <div className="hidden md:flex justify-end items-center text-sm md:text-base gap-2 p-2">
          {roleType !== "Guest" && (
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
              Hello, {name} ({roleType})
            </p>
          </div>
          <div className="notification_bell">
            <img src={notification_img} alt="notification bell" />
          </div>
          <div className="application_language">
            <select
              className="text-sm rounded-md px-2 py-1 focus:outline-none"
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
      <div className="bg-amber-100">
        hello
      </div>
    </div>
  );
};

export default Header;
