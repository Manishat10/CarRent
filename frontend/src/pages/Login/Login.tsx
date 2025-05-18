import React, { useState, useEffect } from "react";
import Input from "../../common/Input/Input";
import { Button } from "../../components/Button";
import { Link, useNavigate } from "react-router";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import Alert from "../../hooks/Alertfile";
import { loginSuccess } from "../../store/User/userSlice";
import { Loader2 } from "lucide-react";
import { ApiEndPointURL } from "../../main";

const Login: React.FC = () => {
    const dispatch = useDispatch();
    const registeredSuccess = localStorage.getItem("registerSuccess");

    useEffect(() => {
        if (registeredSuccess === "true") {
            setAlert({
                message: "Congratulations",
                sub: "You have successfully created your account",
                type: "success",
            });
            localStorage.removeItem("registerSuccess");
        }
    }, [registeredSuccess]);

    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({ email: "", password: "" });
    const [alert, setAlert] = useState<{
        type: "success" | "error";
        message: string;
        sub?: string;
    } | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const toggleShowPassword = () => setShowPassword((prev) => !prev);

    const navigate = useNavigate();

    const userDetails = useSelector((state: RootState) => state.user);

    const validateField = (fieldName: keyof typeof formData, value: string) => {
        let error = "";

        if (fieldName === "email") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!value) error = "Email is required";
            else if (!emailRegex.test(value)) error = "Invalid email format";
        }

        if (fieldName === "password") {
            if (!value) error = "Password is required";
            else if (value.length < 8) error = "Password must contain at least 8 characters";
            else {
                const missing = [];
                if (!/[A-Z]/.test(value)) missing.push("one capital letter");
                if (!/[a-z]/.test(value)) missing.push("one lowercase letter");
                if (!/\d/.test(value)) missing.push("one digit");
                if (!/[@$!%*?&]/.test(value)) missing.push("one special character (@$!%*?&)");
                if (missing.length > 0) {
                    error = `Password should contain at least ${missing.join(", ")}`;
                }
            }
        }

        setErrors((prevErrors) => ({
            ...prevErrors,
            [fieldName]: error,
        }));
    };

    const handleChange = (fieldName: keyof typeof formData) => (value: string) => {
        setFormData((prevFormData) => ({
            ...prevFormData,
            [fieldName]: value,
        }));
        validateField(fieldName, value);
    };

    const validateForm = (): boolean => {
        let isValid = true;
        (Object.keys(formData) as (keyof typeof formData)[]).forEach((fieldName) => {
            validateField(fieldName, formData[fieldName]);
            if (errors[fieldName]) isValid = false;
        });
        return isValid;
    };

    const handleFocus = (fieldName: keyof typeof formData) => () => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [fieldName]: "",
        }));
    };

    const handleBlur = (fieldName: keyof typeof formData) => () => {
        validateField(fieldName, formData[fieldName]);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        if (validateForm()) {
            try {
                const response = await axios.post(`${ApiEndPointURL}/auth/sign-in`, formData);
                const { user } = response.data;

                localStorage.setItem("token", user.idToken);
                localStorage.setItem("userName", user.username);
                localStorage.setItem("userId", user.userId);
                localStorage.setItem("userEmail", formData.email);
                localStorage.setItem("imageUrl", user.userImageUrl);
                localStorage.setItem("role", user.role);

                dispatch(
                    loginSuccess({
                        isAuth: true,
                        user: {
                            idToken: user.idToken,
                            role: user.role,
                            userId: user.userId,
                            userImageUrl: user.userImageUrl,
                            username: user.username,
                        },
                    })
                );

                // 🔍 Log Redux state after dispatch
                console.log("Redux Store (user):", {
                    isAuth: true,
                    user: {
                        idToken: user.idToken,
                        role: user.role,
                        userId: user.userId,
                        userImageUrl: user.userImageUrl,
                        username: user.username,
                    },
                });

                // Redirect based on role
                if (user.role === "Admin") navigate("/admin");
                else if (user.role === "Support") navigate("/support");
                else navigate("/");

            } catch {
                setAlert({
                    type: "error",
                    message: "Login failed",
                    sub: "Please check your credentials.",
                });
            } finally {
                setIsLoading(false);
            }
        } else {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (userDetails.isAuth) {
            const role = userDetails.user?.role;
            if (role === "Admin") navigate("/admin");
            else if (role === "Support") navigate("/support");
            else navigate("/");
        }
    }, [userDetails, navigate]);

    return (
        <div className="">
            <div className="w-full md:w-1/2 fixed items-center justify-center">
                <div className="sm:p-4 md:w-2/3">
                    <div className="fixed z-30 md:left-4/6 left-1/3">
                        {alert && (
                            <Alert
                                type={alert.type}
                                message={alert.message}
                                subMessage={alert.sub}
                                onClose={() => setAlert(null)}
                            />
                        )}
                    </div>
                </div>

                <div className="h-screen flex flex-col lg:p-26 p-8 md:p-15 items-center justify-center">
                    <h1 className="text-6xl font-bold">Log in</h1>
                    <span className="text-gray-400 text-xl pt-2">Glad to see you again</span>

                    <form onSubmit={handleSubmit} className="flex md:w-full flex-col">
                        <Input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange("email")}
                            placeholderText="Enter your email"
                            labelText="Email"
                            inputId="email"
                            onFocus={handleFocus("email")}
                            onBlur={handleBlur("email")}
                            errors={errors.email}
                            supportiveText={errors.email ? undefined : <p></p>}
                            className="w-full"
                        />
                        <Input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange("password")}
                            placeholderText="Enter your password"
                            labelText="Password"
                            inputId="password"
                            onFocus={handleFocus("password")}
                            onBlur={handleBlur("password")}
                            errors={errors.password}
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

                        <Button
                            variant="primary-s"
                            className="mt-5 p-2 flex items-center justify-center"
                            onClick={handleSubmit}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <Loader2 className="h-5 w-5 animate-spin" />
                            ) : (
                                "Login"
                            )}
                        </Button>
                    </form>

                    <span className="flex pt-3">
                        <h2 className="text-gray-400">New here? </h2>
                        <Link to="/registration" className="text-black-600 ml-2">
                            <strong> Create an account</strong>
                        </Link>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Login;
