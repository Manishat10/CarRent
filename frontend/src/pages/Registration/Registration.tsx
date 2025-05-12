import React, { useEffect, useState } from "react";
import Input from "../../common/Input/Input.tsx";
import { Button } from "../../components/Button.tsx";
import { Link, useNavigate } from "react-router";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { FormData, Errors } from "../../types/Registration/registration.ts";
import axios from "axios";
import { useSelector } from "react-redux";
import { RootState } from "../../store/index.ts";
import Alert from "../../hooks/Alertfile";
import { Loader2 } from "lucide-react";

const Registration: React.FC = () => {
    const navigate = useNavigate();
    const userDetails = useSelector((state: RootState) => state.user);

    const [formData, setFormData] = useState<FormData>({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmpassword: "",
        role: "Client",
    });

    const [errors, setErrors] = useState<Errors>({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmpassword: "",
    });

    const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
    sub?: string;
  } | null>(null);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [visitedFields, setVisitedFields] = useState<Set<string>>(new Set());

    const toggleShowPassword = () => setShowPassword((prev) => !prev);
    const toggleShowConfirmPassword = () =>
        setShowConfirmPassword((prev) => !prev);

    const handleChange = (fieldName: keyof FormData) => (value: string) => {
        setFormData((prev) => ({
            ...prev,
            [fieldName]: value,
        }));

        setErrors((prev) => {
            const newErrors = { ...prev };
            // Check error on each key press
            // if (fieldName === "firstName") {
            //   if (!value) newErrors.firstName = "Name is required";
            //   else if (/\s/.test(value))
            //     newErrors.firstName = "Blank spaces are not allowed";
            //   else if (!/^[A-Za-z]+$/.test(value.trim()))
            //     newErrors.firstName = "Only Latin letters are allowed";
            //   else newErrors.firstName = "";
            // }

            if (fieldName === "firstName") {
                if (!value.trim()) {
                    newErrors.firstName = "Name is required";
                } else if (/\s/.test(value)) {
                    newErrors.firstName = "Blank spaces are not allowed";
                } else if (!/^[A-Za-z]+$/.test(value)) {
                    newErrors.firstName = "Only Latin letters are allowed";
                } else {
                    newErrors.firstName = "";
                }
            }

            if (fieldName === "lastName") {
                if (!value.trim()) {
                    newErrors.lastName = "Name is required";
                } else if (/\s/.test(value)) {
                    newErrors.lastName = "Blank spaces are not allowed";
                } else if (!/^[A-Za-z]+$/.test(value)) {
                    newErrors.lastName = "Only Latin letters are allowed";
                } else {
                    newErrors.lastName = "";
                }
            }

            if (fieldName === "email") {
                if (!value.trim()) newErrors.email = "Email is required";
                else if (/\s/.test(value)) {
                    newErrors.email = "Blank spaces are not allowed";
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    newErrors.email = "Invalid email format";
                } else newErrors.email = "";
            }

            if (fieldName === "password") {
                if (!value) newErrors.password = "Password is required";
                else if (value.length < 8)
                    newErrors.password = "Password must be at least 8 characters long";
                else {
                    const missing = [];
                    if (!/[A-Z]/.test(value)) missing.push("one uppercase letter");
                    if (!/[a-z]/.test(value)) missing.push("one lowercase letter");
                    if (!/\d/.test(value)) missing.push("one digit");
                    if (!/[@$!%*?&]/.test(value))
                        missing.push("one special character \n(@$!%*?&)");
                    newErrors.password =
            missing.length > 0
                ? `Password must contain ${missing.join(", ")}`
                : "";
                }
            }

            if (fieldName === "confirmpassword") {
                if (!value)
                    newErrors.confirmpassword = "Password confirmation is required";
                else if (value !== formData.password)
                    newErrors.confirmpassword = "Passwords must match";
                else newErrors.confirmpassword = "";
            }

            return newErrors;
        });
    };

    const [isLoading, setIsLoading] = useState(false);

    const handleFocus = (fieldName: keyof FormData) => () => {
        setVisitedFields((prev) => new Set(prev).add(fieldName));
        setErrors((prev) => ({
            ...prev,
            [fieldName]: "",
        }));
    };

    // Modified to remove the unused parameter
    const handleBlur = () => () => {
        validateForm();
    };

    const validateForm = (): boolean => {
        const newErrors: Errors = {
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            confirmpassword: "",
        };

        const regex = /^[A-Za-z]+$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (visitedFields.has("firstName")) {
            if (!formData.firstName.trim()) newErrors.firstName = "Name is required";
            else if (/\s/.test(formData.firstName))
                newErrors.firstName = "Blank spaces are not allowed";
            else if (!regex.test(formData.firstName.trim()))
                newErrors.firstName = "Only Latin letters are allowed";
        }

        if (visitedFields.has("lastName")) {
            if (!formData.lastName.trim()) newErrors.lastName = "Surname is required";
            else if (/\s/.test(formData.lastName))
                newErrors.lastName = "Blank spaces are not allowed";
            else if (!regex.test(formData.lastName))
                newErrors.lastName = "Only Latin letters are allowed";
        }

        if (visitedFields.has("email")) {
            if (!formData.email.trim()) newErrors.email = "Email is required";
            else if (/\s/.test(formData.email))
                newErrors.email = "Blank spaces are not allowed";
            else if (!emailRegex.test(formData.email))
                newErrors.email = "Invalid email format";
        }

        if (visitedFields.has("password")) {
            if (!formData.password) newErrors.password = "Password is required";
            else if (formData.password.length < 8)
                newErrors.password = "Password must be at least 8 characters long";
            else {
                const missing = [];
                if (!/[A-Z]/.test(formData.password))
                    missing.push("one uppercase letter");
                if (!/[a-z]/.test(formData.password))
                    missing.push("one lowercase letter");
                if (!/\d/.test(formData.password)) missing.push("one digit");
                if (!/[@$!%*?&]/.test(formData.password))
                    missing.push("one special character");

                if (missing.length > 0) {
                    newErrors.password = `Password must contain ${missing.join(", ")}`;
                }
            }
        }

        if (visitedFields.has("confirmpassword")) {
            if (!formData.confirmpassword)
                newErrors.confirmpassword = "Password confirmation is required";
            else if (formData.confirmpassword !== formData.password)
                newErrors.confirmpassword = "Passwords must match";
        }

        setErrors(newErrors);

        return Object.values(newErrors).every((val) => val === "");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        if (validateForm()) {
            const newUser = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                password: formData.password,
                Role: "Client",
            };

            try {
                const response = await axios.post(
                    "https://bnrjm4j5x5.execute-api.eu-north-1.amazonaws.com/dev/auth/sign-up",
                    newUser
                );
                await new Promise((resolve) => setTimeout(resolve, 2000));
                console.log("User registered successfully:", response.data);
                localStorage.setItem("registerSuccess", "true");
                navigate("/login");
            } catch (error: unknown) {
                if (error instanceof Error) {
                    if (axios.isAxiosError(error) && error.response?.status === 409) {
                        const serverError = error.response.data.error;
                        if (serverError === "Email already in use.") {
                            setErrors((prev) => ({
                                ...prev,
                                email: "This email is already registered.",
                            }));
                        }
                    } else if (
                        axios.isAxiosError(error) &&
            error.response?.status === 400
                    ) {
                        const serverError = error.response?.data?.error;

                        setAlert({
                            message: "Registration failed",
                            sub: serverError || "Invalid input. Please try again.",
                            type: "error",
                        });
                    } else {
                        console.error("Registration failed:", error);

                        setAlert({
                            message: "Registration failed",
                            sub: "Please try again later.",
                            type: "error",
                        });
                    }
                }
            } finally {
                setIsLoading(false);
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            const formElements = Array.from(
                e.currentTarget.elements
            ) as HTMLElement[];
            const inputs = formElements.filter((el) =>
                ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)
            );
            const index = inputs.findIndex((el) => el === document.activeElement);
            if (index !== -1) {
                const next = inputs[index + 1];
                if (next && "focus" in next) (next as HTMLElement).focus();
                else handleSubmit(e as React.FormEvent);
            }
        }
    };
    const handleCancel = (e: React.MouseEvent) => {
        e.preventDefault();
        localStorage.clear();
        navigate("/");
    };
    useEffect(() => {
        if (userDetails.isAuth) {
            if (userDetails.role === "Admin") navigate("/admin");
            else if (userDetails.role === "Support") navigate("/support");
            else navigate("/");
        }
    }, [userDetails, navigate]);

    return (
        <div className=" w-full items-center justify-center bg-[#FFFBF3]">
            <div className="md:w-2/3 md:left-4/6 left-1/3  fixed z-30">
                {alert && (
                    <Alert
                        type={alert.type}
                        message={alert.message}
                        subMessage={alert.sub}
                        onClose={() => setAlert(null)}
                    />
                )}
            </div>
            <div className=" h-screen w-full flex flex-col items-center justify-center md:pl-8 md:pr-8 lg:pl-20 lg:pr-20 xl:pl-22 xl:pr-22 p-5 xl:pt-12 overflow-y-scroll no-scrollbar">
                <div className="text-center registration-header text-3xl lg:text-5xl font-semibold">
                    <h1>Create an account</h1>
                </div>
                <div>
                    <p className="text-center text-[#666666] registration-belowh font-normal text-sm md:text-lg pb-2 lg:pb-1 xl:pb-4">
            Enter your details below to get started
                    </p>
                </div>

                <div>
                    <form
                        onSubmit={handleSubmit}
                        onKeyDown={handleKeyDown}
                        className="registration-form lg:p-0"
                    >
                        <div className="flex flex-col md:flex-row md:gap-6 lg:gap-8">
                            <div className="flex-1">
                                <Input
                                    type="text"
                                    name="name"
                                    value={formData.firstName}
                                    onChange={handleChange("firstName")}
                                    placeholderText="Write your name"
                                    labelText="Name"
                                    inputId="name"
                                    onFocus={handleFocus("firstName")}
                                    onBlur={handleBlur()}
                                    errors={errors.firstName}
                                    supportiveText={errors.firstName ? undefined : " "}
                                />
                            </div>

                            <div className="flex-1">
                                <Input
                                    type="text"
                                    name="surname"
                                    value={formData.lastName}
                                    onChange={handleChange("lastName")}
                                    placeholderText="Write your surname"
                                    labelText="Surname"
                                    inputId="surname"
                                    onFocus={handleFocus("lastName")}
                                    onBlur={handleBlur()}
                                    errors={errors.lastName}
                                    supportiveText={errors.lastName ? undefined : " "}
                                />
                            </div>
                        </div>
                        <div className="">
                            <Input
                                type=""
                                name="email"
                                value={formData.email}
                                onChange={handleChange("email")}
                                placeholderText="Write your email"
                                labelText="Email"
                                inputId="email"
                                onFocus={handleFocus("email")}
                                onBlur={handleBlur()}
                                className="pb-1"
                                errors={errors.email}
                                supportiveText={errors.email ? undefined : <p></p>}
                            />
                        </div>
                        <div className="">
                            <Input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange("password")}
                                placeholderText="Create password"
                                labelText="Password"
                                inputId="password"
                                onFocus={handleFocus("password")}
                                onBlur={handleBlur()}
                                errors={errors.password}
                                supportiveText="Maximum 8 characters with at least one Capital letter and one digit"
                                className="pb-1"
                                icon={
                                    showPassword ? (
                                        <IoMdEyeOff
                                            onClick={toggleShowPassword}
                                            size={22}
                                            className="cursor-pointer"
                                        />
                                    ) : (
                                        <IoMdEye
                                            onClick={toggleShowPassword}
                                            size={22}
                                            className="cursor-pointer"
                                        />
                                    )
                                }
                            />
                        </div>
                        <div className="">
                            <Input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmpassword"
                                value={formData.confirmpassword}
                                onChange={handleChange("confirmpassword")}
                                placeholderText="Confirm password"
                                labelText="Confirm Password"
                                inputId="confirmPassword"
                                onFocus={handleFocus("confirmpassword")}
                                onBlur={handleBlur()}
                                errors={errors.confirmpassword}
                                icon={
                                    showConfirmPassword ? (
                                        <IoMdEyeOff
                                            onClick={toggleShowConfirmPassword}
                                            size={22}
                                            className="cursor-pointer"
                                        />
                                    ) : (
                                        <IoMdEye
                                            onClick={toggleShowConfirmPassword}
                                            size={22}
                                            className="cursor-pointer"
                                        />
                                    )
                                }
                            />
                        </div>

                        <div className="btn-section flex flex-row justify-center gap-4 md:gap-8 xl:gap:15 pt-4 pb-4 md:pt-2 md:pb-6">
                            <Button
                                variant={"primary-m"}
                                className="flex-1 w-full  bg-transparent text-black border border-black hover:bg-black hover:text-white"
                                onClick={(e) => handleCancel(e)}
                            >
                Cancel
                            </Button>
                            <Button
                                variant={"primary-m"}
                                className="flex flex-1 w-full focus:outline-none focus:ring-0  items-center justify-center"
                                type="submit"
                                onClick={handleSubmit}
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                ) : (
                                    "Register"
                                )}
                            </Button>
                        </div>
                        <div className="pb-4">
                            <p className="text-center">
                Already here?{" "}
                                <Link to="/login">
                                    <strong>Log in</strong>
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Registration;
