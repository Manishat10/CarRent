import React, { useState, useEffect } from "react";
import Input from "../../common/Input/Input.tsx";
import { Button } from "../../components/Button.tsx";
import { Link, useNavigate } from "react-router-dom";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { loginSuccess } from "../../store/User/userSlice.ts"; // Action to update user data in store
import { RootState } from "../../store/index.ts";
import Alert from "../../hooks/Alertfile";

const Login: React.FC = () => {
    const registeredSuccess = localStorage.getItem("registerSuccess");
    useEffect(() => {
        if (registeredSuccess === "true") {
            setAlert({
                message: "Congratulations",
                sub: "You have successfully created your account",
                type: "success"
            });
            localStorage.removeItem("registerSuccess");
        }
    }, [registeredSuccess]);



    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [errors, setErrors] = useState({
        email: "",
        password: "",
    });

    const [alert, setAlert] = useState<{
        type: "success" | "error";
        message: string;
        sub?: string;
    } | null>(null);

    const [showPassword, setShowPassword] = useState(false);
    const toggleShowPassword = () => setShowPassword((prev) => !prev);

    const [visitedFields, setVisitedFields] = useState<Set<string>>(new Set());

    const navigate = useNavigate();
    const dispatch = useDispatch(); // Add dispatch
    const userDetails = useSelector((state: RootState) => state.user);

    const validateField = (fieldName: keyof typeof formData, value: string) => {
        let error = "";

        if (fieldName === "email") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!value) {
                error = "Email is required";
            } else if (!emailRegex.test(value)) {
                error = "Invalid email format";
            }
        }

        if (fieldName === "password") {
            if (!value) {
                error = "Password is required";
            } else if (value.length < 8) {
                error = "Password must contain at least 8 characters";
            } else {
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
            if (errors[fieldName]) {
                isValid = false;
            }
        });

        return isValid;
    };

    const handleFocus = (fieldName: keyof typeof formData) => () => {
        setVisitedFields((prev) => new Set(prev).add(fieldName));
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
        if (validateForm()) {
            const loginData = {
                email: formData.email,
                password: formData.password,
            };

            axios
                .post("https://demodata-5qcb.onrender.com/api/v1/auth/sign-in", loginData)
                .then((response) => {
                    const { user } = response.data;

                    // Dispatch login success action to Redux store
                    dispatch(loginSuccess({
                        isAuth: true,
                        role: user.role,
                        user: user,
                    }));

                    // Redirect based on user role
                    if (user.role === "Admin") navigate("/admin");
                    else if (user.role === "Support") navigate("/support");
                    else navigate("/");

                })
                .catch((error) => {
                    setAlert({
                        type: "error",
                        message: "Login failed",
                        sub: "Please check your credentials.",
                    });
                });
        }
    };

    useEffect(() => {
        if (userDetails.isAuth) {
            const role = userDetails.role;
            if (role === "Admin") navigate("/admin");
            else if (role === "Support") navigate("/support");
            else navigate("/");
        }
    }, [userDetails, navigate]);


    return (
        <div className="">
            <div className=" w-full md:w-1/2  fixed items-center justify-center">
                <div className=" sm:p-4 md:w-2/3">
                    <div className=" md:left-4/6 left-1/3  fixed z-30">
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
                <div className=" h-screen p-5 flex flex-col lg:p-26 p-8 md:p-15 items-center justify-center ">
                    <h1 className="text-6xl font-bold ">Log in </h1>
                    <span className="text-gray-400 text-xl pt-2">Glad to see you again</span>

                    <form onSubmit={handleSubmit} className="flex md:w-full flex-col ">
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

                        <Button variant="primary-s" className="mt-5 p-2">
                            Login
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
