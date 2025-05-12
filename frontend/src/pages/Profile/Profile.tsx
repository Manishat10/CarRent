import { useEffect, useState } from "react";
import PersonalInfoMenu from "./utils/PersonalInfoMenu";
import ProfileInformation from "./ProfileMenuInformation/ProfileInformation";
import PasswordInformation from "./ProfileMenuInformation/PasswordInformation";
import DocumentsInformation from "./ProfileMenuInformation/DocumentsInformation";
import { User } from "../../types/Profile/user";
import axios from "axios";
import { useParams } from "react-router";

const MyProfile: React.FC = () => {
    // const { id } = useParams<{ id: string }>();
    const [activeTab, setActiveTab] = useState("personalInfo");
    const [user, setUser] = useState<User | null>(null);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        const fetchUserInfo = async () => {
            const token = localStorage.getItem("token");
            const id = localStorage.getItem("userId");
            if (!token) {
                setError("Not authenticated");
                return;
            }

            try {
                const response = await axios.get(`https://bnrjm4j5x5.execute-api.eu-north-1.amazonaws.com/dev/users/${id}/personal-info`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                });

                const data = response.data;
                if (!data.user) {
                    throw new Error("User data is missing");
                }
                setUser(data.user);
            } catch (err) {
                setError((err as Error).message);
            }
        };

        fetchUserInfo();
    }, []);

    return (
        <div className="grid grid-cols-4 gap-2">
            <div className="col-span-4 pl-5">
                <div className="text-3xl font-semibold">My Profile</div>
            </div>

            <div className="col-span-1 pl-5 pt-16 items-start">
                <PersonalInfoMenu activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>

            <div className="col-span-3 p-5">
                {activeTab === "reviews" && "Reviews"}
                {activeTab === "personalInfo" && user && <ProfileInformation user={user} />}
                {activeTab === "changePassword" && <PasswordInformation />}
                {activeTab === "documents" && <DocumentsInformation />}
                {activeTab === "reviews" && (
                    <div className="text-gray-500 text-xl">
                        Reviews component coming soon...
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyProfile;
