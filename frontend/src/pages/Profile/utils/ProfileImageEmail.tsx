import { useEffect, useState } from "react";
import profileImg from "../../../assets/user.png";
import { User } from "../../../types/Profile/user";


interface Props {
  user: User;
}

const ProfileImageandEmail: React.FC<Props> = ({user}) => {
    const username = localStorage.getItem("userName") || "Unknown User";
    const email = localStorage.getItem("userEmail") || "Unknown Email";

    const [imageUrl, setImageUrl] = useState<string>(profileImg);


    useEffect(() => {
        if (user) {
            setImageUrl(user.imageUrl || profileImg);
        }
    }, [user]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setImageUrl(url);

        }
    };


    return (
        <div className="relative grid grid-cols-8 border rounded-md p-4 h-[8em] shadow-sm">
            {/* Profile Image */}
            <div className="col-span-1 flex items-center">
                <img
                    src={imageUrl}
                    alt="Profile"
                    className="sm:w-22 sm:h-22 rounded-full w-16 h-16 object-cover"
                />
            </div>

            {/* Name & Email */}
            <div className="col-span-6 flex flex-col justify-center pl-4">
                <div className="text-lg font-medium">{username}</div>
                <div className="text-gray-600 text-sm">{email}</div>
            </div>

            {/* Upload Button */}
            <label className="col-span-1 flex items-start justify-end cursor-pointer hover:underline text-sm">
                <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleChange}
                />
        Change
            </label>
        </div>
    );
};

export default ProfileImageandEmail;
