// import { useState } from "react";
// import { Button } from "../../../components/Button"
// import Input from "../../../common/Input/Input";
// import { IoMdEye, IoMdEyeOff } from "react-icons/io";

// const PasswordInformation=()=>{
//     interface userPasswordProps {
//         currentPassword: string;
//         newPassword: string;
//       }

//       const [userPassword, setUserPassword] = useState<userPasswordProps>({
//         currentPassword: "",
//         newPassword: "",
//       });

//       const handleChange = (fieldName: keyof userPasswordProps) => (value: string) => {
//         setUserPassword((prev) => ({
//           ...prev,
//           [fieldName]: value,
//         }));
//       };

//       const [showPassword, setShowPassword] = useState(false);
//       const toggleShowPassword = () => setShowPassword((prev) => !prev);

//       const [showNewPassword, setShowNewPassword] = useState(false);
//       const toggleShowNewPassword = () => setShowNewPassword((prev) => !prev);

//     return(
//         <>
//         <div className="overflow-y-scroll no-scrollbar">
//         <div className="text-3xl pb-5 font-semibold">Change Password</div>
//         <div>
//             <div className="pb-4 font-medium pt-0 mt-0">Password</div>
//         <div className="grid md:grid-cols-2 grid-rows-1 border-1 rounded-md pl-4 pr-4 pt-3 gap-2 pb-2">
//           <div className="grid-1 w-full md:col-span-1 row-span-1">
//             <Input
//               labelText={"Current Password"}
//               onChange={handleChange("currentPassword")}
//               value={userPassword.currentPassword}
//               inputId={"currentPassword"}
//               icon={
//                 showPassword ? (
//                   <IoMdEyeOff
//                     onClick={toggleShowPassword}
//                     className="cursor-pointer"
//                   />
//                 ) : (
//                   <IoMdEye
//                     onClick={toggleShowPassword}
//                     className="cursor-pointer"
//                   />
//                 )
//               }
//             />
//           </div>
//           <div className="grid-2 w-full md:col-span-1 row-span-1">
//             <Input
//               labelText={"New Password"}
//               onChange={handleChange("newPassword")}
//               value={userPassword.newPassword}
//               inputId={"newPassword"}
//               icon={
//                 showPassword ? (
//                   <IoMdEyeOff
//                     onClick={toggleShowNewPassword}
//                     className="cursor-pointer"
//                   />
//                 ) : (
//                   <IoMdEye
//                     onClick={toggleShowNewPassword}
//                     className="cursor-pointer"
//                   />
//                 )
//               }
//             />
//           </div>
//         </div>
//         </div>
//         <div className="flex justify-end pt-5 pr-2">
//             <Button variant='primary-s' className="w-1/5 py-2">Change Password</Button>
//         </div>
//         </div>
//         </>
//     )
// }
// export default PasswordInformation;

import { useState } from "react";
import { Button } from "../../../components/Button";
import Input from "../../../common/Input/Input";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { toast } from "react-toastify";
import axios from "axios";

const PasswordInformation = () => {
    interface userPasswordProps {
        currentPassword: string;
        newPassword: string;
    }

    const [userPassword, setUserPassword] = useState<userPasswordProps>({
        currentPassword: "",
        newPassword: "",
    });

    const handleChange =
        (fieldName: keyof userPasswordProps) => (value: string) => {
            setUserPassword((prev) => ({
                ...prev,
                [fieldName]: value,
            }));
        };

    const [showPassword, setShowPassword] = useState(false);
    const toggleShowPassword = () => setShowPassword((prev) => !prev);

    const [showNewPassword, setShowNewPassword] = useState(false);
    const toggleShowNewPassword = () => setShowNewPassword((prev) => !prev);

    const handleChangePassword = async () => {
        try {
            const token = localStorage.getItem("token");
            const id = localStorage.getItem("userId");

            if (!token || !id) {
                toast.error("User is not authenticated.");
                return;
            }

            const { currentPassword, newPassword } = userPassword;

            if (!currentPassword || !newPassword) {
                toast.error("Both current and new passwords are required.");
                return;
            }

            const apiUrl = `https://bnrjm4j5x5.execute-api.eu-north-1.amazonaws.com/dev/users/${id}/change-password`;

            const response = await axios.put(
                apiUrl,
                {
                    currentPassword,
                    newPassword,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            toast.success(response.data.message || "Password changed successfully.");
            setUserPassword({ currentPassword: "", newPassword: "" });
        } catch (err: any) {
            const message =
                err.response?.data?.error ||
                err.response?.data?.message ||
                "Password change failed.";
            toast.error(message);
            console.error("Password change error:", err);
        }
    };

    return (
        <>
            <div className="overflow-y-scroll no-scrollbar">
                <div className="text-3xl pb-5 font-semibold">Change Password</div>
                <div>
                    <div className="pb-4 font-medium pt-0 mt-0">Password</div>
                    <form className="grid md:grid-cols-2 grid-rows-1 border-1 rounded-md pl-4 pr-4 pt-3 gap-2 pb-2" onSubmit={handleChangePassword}>
                        <div className="grid-1 w-full md:col-span-1 row-span-1">
                            <Input
                                labelText={"Current Password"}
                                onChange={handleChange("currentPassword")}
                                value={userPassword.currentPassword}
                                inputId={"currentPassword"}
                                type={showPassword ? "text" : "password"}
                                icon={
                                    showPassword ? (
                                        <IoMdEyeOff
                                            onClick={toggleShowPassword}
                                            className="cursor-pointer"
                                        />
                                    ) : (
                                        <IoMdEye
                                            onClick={toggleShowPassword}
                                            className="cursor-pointer"
                                        />
                                    )
                                }
                            />
                        </div>
                        <div className="grid-2 w-full md:col-span-1 row-span-1">
                            <Input
                                labelText={"New Password"}
                                onChange={handleChange("newPassword")}
                                value={userPassword.newPassword}
                                inputId={"newPassword"}
                                type={showNewPassword ? "text" : "password"}
                                icon={
                                    showNewPassword ? (
                                        <IoMdEyeOff
                                            onClick={toggleShowNewPassword}
                                            className="cursor-pointer"
                                        />
                                    ) : (
                                        <IoMdEye
                                            onClick={toggleShowNewPassword}
                                            className="cursor-pointer"
                                        />
                                    )
                                }
                            />
                        </div>
                    </form>
                </div>
                <div className="flex justify-end pt-5 pr-2">
                    <Button
                        variant="primary-s"
                        className="w-1/5 py-2"
                        onClick={handleChangePassword}
                    >
                        Change Password
                    </Button>
                </div>
            </div>
        </>
    );
};

export default PasswordInformation;
