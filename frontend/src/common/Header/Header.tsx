import React, { useState, useEffect } from "react";
import Menu from "./utils/Menu";
import img from "../../assets/Logo.png";
import pmg from "../../assets/photo.png";
import { Link, useNavigate } from "react-router-dom";
import { VscBell, VscThreeBars, VscClose } from "react-icons/vsc";
import { useSelector, useDispatch } from "react-redux";
import { persistor, RootState } from "../../store";
import { logout } from "../../store/User/userSlice";

interface LanguageOption {
    lang_code: string;
    lang_name: string;
}

const Header: React.FC = () => {
    const [userName, setUserName] = useState(localStorage.getItem("userName") || "Unknown User");
    const [profileimg, setProfileImg] = useState(localStorage.getItem("imageUrl") || pmg);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    useEffect(() => {
        const handleStorage = () => {
            setUserName(localStorage.getItem("userName") || "Unknown User");
            setProfileImg(localStorage.getItem("imageUrl") || pmg);
        };
        window.addEventListener("storage", handleStorage);
        window.addEventListener("profile-updated", handleStorage);
        return () => {
            window.removeEventListener("storage", handleStorage);
            window.removeEventListener("profile-updated", handleStorage);
        };
    }, []);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleMyProfile = () => {
        navigate("profile");
        setIsDropdownOpen(false);
    };

    const handleLogout = () => {
        localStorage.clear();
        setIsDropdownOpen(false);
        dispatch(logout());
        persistor.purge();
        navigate("login");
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

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const currentRole = useSelector((state: RootState) => state.user.user?.role);

    return (
        <div className="fixed w-full bg-[#fef5e3] z-50 border-b border-b-gray-light top-0">
            <nav className="flex justify-between bg-[#FFFBF3]">
                <div className="flex items-center p-3">
                    <button
                        onClick={toggleMenu}
                        className="md:hidden mr-2 text-2xl focus:outline-none"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <VscClose /> : <VscThreeBars />}
                    </button>
                    <Link to="/">
                        <img src={img} alt="Logo" className="w-32 sm:w-28 xs:w-24 p-2" />
                    </Link>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex justify-center">
                    <Menu role_type={currentRole as string} />
                </div>

                {/* Desktop User Info */}

                <div className="hidden md:flex justify-end items-center text-sm md:text-base gap-2 p-2">
                    {currentRole && currentRole !== "Visitor" && (
                        <div>
                            <img
                                src={profileimg}
                                alt="Profile"
                                className="w-10 h-10 rounded-full"
                            />
                        </div>
                    )}

                    <div className="hello_user relative">
                        <p onClick={toggleDropdown} className="cursor-pointer">
                            {!currentRole || currentRole === "Visitor" ? (
                                <Link to="/login">Login</Link>
                            ) : (
                                <>
                                    Hello, {userName.split(" ")[0]} ({currentRole})
                                </>
                            )}
                        </p>

                        {isDropdownOpen && currentRole && currentRole !== "Visitor" && (
                            <div
                                className="absolute right-0 mt-2 p-3 bg-[#FFFBF3] rounded-md shadow flex sm:w-1/6 w-1/8 flex-col space-y-2 min-w-[150px] z-50"
                                onMouseLeave={() => setIsDropdownOpen(false)}
                            >
                                <button
                                    className="text-left pt-2 px-4 pb-2 bg-transparent hover:bg-black focus:bg-black text-gray-500 hover:text-white active:text-white hover:rounded-md active:rounded-md hover:font-bold active:font-bold transition-colors duration-200"
                                    onClick={handleMyProfile}
                                >
                                    My Profile
                                </button>
                                <button
                                    className="text-left pt-2 px-4 pb-2 bg-transparent hover:bg-black focus:bg-black text-gray-500 hover:text-white active:text-white hover:rounded-md active:rounded-md hover:font-bold active:font-bold transition-colors duration-200"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </div>
                        )}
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
                className={`fixed inset-y-0 left-0 transform ${isMenuOpen ? "translate-x-0" : "-translate-x-full"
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
                            {/* {currentRole === "Visitor" ? (
                <Link
                  to="/login"
                  className="hover:underline"
                  onClick={closeMenu}
                >
                  Login
                </Link>
              ) : (
                <div>
                  <p className="font-medium">Hello, {userName}</p>
                  <p className="text-sm text-gray-600">({currentRole})</p>
                </div>
              )} */}
                            {currentRole === "Visitor" ? (
                                <Link
                                    to="/login"
                                    className="hover:underline"
                                    onClick={closeMenu}
                                >
                                    Login
                                </Link>
                            ) : (
                                <div className="relative">
                                    <div onClick={toggleDropdown} className="cursor-pointer">
                                        <p className="font-medium">Hello, {userName.split(" ")[0]}</p>
                                        <p className="text-sm text-gray-600">({currentRole})</p>
                                    </div>

                                    {isDropdownOpen && (
                                        <div
                                            className="absolute left-0 mt-2 p-3 bg-[#FFFBF3]rounded-md shadow flex flex-col space-y-2 w-full min-w-[150px] z-50 "
                                            onMouseLeave={() => setIsDropdownOpen(false)}
                                        >
                                            <button
                                                className="text-left pt-2 px-4 pb-2 bg-transparent hover:bg-black focus:bg-black text-gray-500 hover:text-white active:text-white hover:rounded-md active:rounded-md hover:font-bold active:font-bold transition-colors duration-200"
                                                onClick={() => {
                                                    handleMyProfile();
                                                    closeMenu();
                                                }}
                                            >
                                                My Profile
                                            </button>
                                            <button
                                                className="text-left pt-2 px-4 pb-2 bg-transparent hover:bg-black focus:bg-black text-gray-500 hover:text-white active:text-white hover:rounded-md active:rounded-md hover:font-bold active:font-bold transition-colors duration-200"
                                                onClick={() => {
                                                    handleLogout();
                                                    closeMenu();
                                                }}
                                            >
                                                Logout
                                            </button>
                                        </div>
                                    )}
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
                        <Menu role_type={currentRole as string} />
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