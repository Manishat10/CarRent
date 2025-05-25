/* eslint-disable indent */
import { useEffect, useState } from "react";
import PersonalInfoMenu from "./utils/PersonalInfoMenu";
import ProfileInformation from "./ProfileMenuInformation/ProfileInformation";
import PasswordInformation from "./ProfileMenuInformation/PasswordInformation";
import DocumentsInformation from "./ProfileMenuInformation/DocumentsInformation";
import { User } from "../../types/Profile/user";
import axios from "axios";
import Alert from "../../hooks/Alertfile";
import { backedURL } from "../../main";

const MyProfile: React.FC = () => {
    const [activeTab, setActiveTab] = useState("personalInfo");
    const [user, setUser] = useState<User | null>(null);
    // const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

    const [alert, setAlert] = useState<{
        type: "success" | "error";
        message: string;
        sub?: string;
    } | null>(null);

    useEffect(() => {
        const fetchUserInfo = async () => {
            const token = localStorage.getItem("token");
            const id = localStorage.getItem("userId");
            if (!token) {
                setAlert({
                    message: "Something went wrong",
                    sub: "Please try again.",
                    type: "error",
                });
                return;
            }

            setLoading(true);
            try {
                const response = await axios.get(
                    `${backedURL}/users/${id}/personal-info`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                    }
                );
                const data = response.data;
                if (!data.user) {
                    throw new Error("User data is missing");
                }
                setUser(data.user);
            } catch (err) {
                console.error("Failed to get personal info:", err); // for debugging
                // setError((err as Error).message);
                setAlert({
                    message: "Failed to get personal info",
                    sub: "Something went wrong. Please try again.",
                    type: "error",
                });
            } finally {
                setLoading(false);
            }
        };

        fetchUserInfo();
    }, []);

    const renderContent = () => {
        if (loading) {
            return (
                <div className="flex items-center pl-[270px] h-64">
                    <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-500 border-t-transparent -ml-2"></div>
                </div>
            );
        }

        switch (activeTab) {
            case "personalInfo":
                return <ProfileInformation user={user ?? ({} as User)} />; // Always pass a user object
            case "changePassword":
                return <PasswordInformation />;
            case "documents":
                return <DocumentsInformation />;
            case "reviews":
                return (
                    <div className="text-gray-500 text-xl">
                        Reviews component coming soon...
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <>
            <div className="fixed top-14 left-1/2 transform -translate-x-1/2 z-30 w-full max-w-md px-4">
                {alert && (
                    <Alert
                        type={alert.type}
                        message={alert.message}
                        subMessage={alert.sub}
                        onClose={() => setAlert(null)}
                    />
                )}
            </div>
            <div className="grid grid-cols-4 gap-2">
                <div className="col-span-4 pl-5 md:pl-10">
                    <div className="md:text-3xl text-xl font-semibold">My Profile</div>
                </div>

                <div className="md:col-span-1 col-span-4 pl-5 md:pt-16 pt-5 md:items-start justify-start">
                    <PersonalInfoMenu activeTab={activeTab} setActiveTab={setActiveTab} />
                </div>

                <div className="md:col-span-3 col-span-4 p-5">{renderContent()}</div>
            </div>
        </>
    );
};

export default MyProfile;
