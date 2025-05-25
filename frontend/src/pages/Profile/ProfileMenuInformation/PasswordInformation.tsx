import { useEffect, useState } from "react";
import { Button } from "../../../components/Button";
import Input from "../../../common/Input/Input";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { toast } from "react-toastify";
import axios from "axios";
import { Loader2 } from "lucide-react";
import Alert from "../../../hooks/Alertfile";
import { backedURL } from "../../../main";

const PasswordInformation = () => {
    interface userPasswordProps {
        currentPassword: string;
        newPassword: string;
    }

    const [userPassword, setUserPassword] = useState<userPasswordProps>({
        currentPassword: "",
        newPassword: "",
    });

    const [alert, setAlert] = useState<{
        type: "success" | "error";
        message: string;
        sub?: string;
    } | null>(null);

    const [errors, setErrors] = useState<{ newPassword?: string }>({});
    const [touched, setTouched] = useState<{ newPassword: boolean }>({
        newPassword: false,
    });

    const handleChange =
        (fieldName: keyof userPasswordProps) => (value: string) => {
            setUserPassword((prev) => ({
                ...prev,
                [fieldName]: value,
            }));
        };

    const handleBlur = (field: keyof typeof touched) => {
        setTouched((prev) => ({ ...prev, [field]: true }));
    };

    const [showPassword, setShowPassword] = useState(false);
    const toggleShowPassword = () => setShowPassword((prev) => !prev);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const toggleShowNewPassword = () => setShowNewPassword((prev) => !prev);
    const [isLoading, setIsLoading] = useState(false);

    const newPassword = userPassword.newPassword;
    const currentPassword = userPassword.currentPassword;
    useEffect(() => {
        // const { newPassword } = userPassword;
        const newErrors: { currentPassword?: string; newPassword?: string } = {};

        if (!currentPassword) {
            newErrors.currentPassword = "Current Password is required";
        }
        if (!newPassword) {
            newErrors.newPassword = "Password is required";
        } else if (newPassword.length < 8) {
            newErrors.newPassword = "Password must be at least 8 characters long";
        } else {
            const missing = [];
            if (!/[A-Z]/.test(newPassword)) missing.push("one uppercase letter");
            if (!/[a-z]/.test(newPassword)) missing.push("one lowercase letter");
            if (!/\d/.test(newPassword)) missing.push("one digit");
            if (!/[@$!%*?&]/.test(newPassword)) missing.push("one special character");

            if (missing.length > 0) {
                newErrors.newPassword = `Password must contain ${missing.join(", ")}`;
            }
        }

        setErrors(newErrors);
    }, [currentPassword, newPassword]);

    const handleChangePassword = async () => {
        setTouched({ newPassword: true });

        // const hasErrors = !!errors.newPassword;

        // if (hasErrors) {
        //   setAlert({
        //     message: "Something went wrong",
        //     sub: "Please fix the errors before submitting.",
        //     type: "error",
        //   });
        //   return;
        // }

        setIsLoading(true);
        try {
            const token = localStorage.getItem("token");
            const id = localStorage.getItem("userId");

            if (!token || !id) {
                toast.error("User is not authenticated.");
                return;
            }

            const { currentPassword, newPassword } = userPassword;

            if (!currentPassword || !newPassword) {
                setAlert({
                    message: "Something went wrong",
                    sub: "Current and New Password are required.",
                    type: "error",
                });
                return;
            }

            const apiUrl = `${backedURL}/users/${id}/change-password`;

            await axios.put(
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

            setAlert({
                message: "Congratulations!",
                sub: "The password has been changed successfully.",
                type: "success",
            });
            setUserPassword({ currentPassword: "", newPassword: "" });
            setTouched({ newPassword: false });
        } catch (err) {
            console.error("Password change error:", err);
            setAlert({
                message: "Failed to change password",
                sub: "Something went wrong. Please try again.",
                type: "error",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className="">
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
                <div className="text-xl md:text-3xl pb-5 font-semibold">
                    Change Password
                </div>
                <div>
                    <div className="pb-4 font-medium pt-0 mt-0">Password</div>
                    <form
                        className="grid md:grid-cols-2 grid-rows-1 border-1 rounded-md pl-4 pr-4 pt-3 gap-2 pb-2"
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleChangePassword();
                        }}
                    >
                        <div className="grid-1 w-full md:col-span-1 row-span-1">
                            <Input
                                labelText={"Current Password"}
                                onChange={handleChange("currentPassword")}
                                value={userPassword.currentPassword}
                                inputId={"currentPassword"}
                                type={showPassword ? "text" : "password"}
                                supportiveText={
                                    touched.newPassword && errors.newPassword ? (
                                        <span className="text-red-500 text-xs">
                                            {errors.newPassword}
                                        </span>
                                    ) : (
                                        " "
                                    )
                                }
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
                                onBlur={() => handleBlur("newPassword")}
                                value={userPassword.newPassword}
                                inputId={"newPassword"}
                                type={showNewPassword ? "text" : "password"}
                                supportiveText={
                                    touched.newPassword && errors.newPassword ? (
                                        <span className="text-red-500 text-xs">
                                            {errors.newPassword}
                                        </span>
                                    ) : (
                                        " "
                                    )
                                }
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
                        variant={"primary-m"}
                        className="flex w-full md:w-1/3 lg:w-1/5 focus:outline-none focus:ring-0 items-center justify-center"
                        type="submit"
                        onClick={handleChangePassword}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                            "Change Password"
                        )}
                    </Button>
                </div>
            </div>
        </>
    );
};

export default PasswordInformation;
