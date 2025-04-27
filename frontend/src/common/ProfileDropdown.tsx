// import { useState } from "react";
import { useNavigate } from "react-router";

const ProfileDropDown = () => {
    // const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const handleMyProfile = () => {
        navigate("profile"); // Fixed typo from 'progile' to 'profile'
    };

    const handleLogout = () => {
        localStorage.clear();
        // You might want to navigate to login page after logout
        navigate("/login");
    };

    return (
        <div className="p-3 bg-white rounded-md shadow flex flex-col space-y-2 min-w-[150px]">
            <button
                className=' text-left pt-2 px-4 pb-2 bg-transparent hover:bg-black focus:bg-black text-gray-500 hover:text-white active:text-white hover:rounded-md active:rounded-md hover:font-bold active:font-bold transition-colors duration-200'
                onClick={handleMyProfile}
            >
                My Profile
            </button>
            <button
                className=' text-left pt-2 px-4 pb-2 bg-transparent hover:bg-black focus:bg-black text-gray-500 hover:text-white active:text-white hover:rounded-md active:rounded-md hover:font-bold active:font-bold transition-colors duration-200'
                onClick={handleLogout}
            >
                Logout
            </button>
        </div>
    );
};

export default ProfileDropDown;