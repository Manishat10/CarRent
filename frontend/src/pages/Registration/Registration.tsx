import React, { useState } from "react";
import Input from "../../common/Input/Input.tsx";
import { Button } from "../../components/Button.tsx";
import { Link, useNavigate } from "react-router";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import data from '../../assets/JSON/db.json'
import { FormData, Errors, } from "../../types/Registration/registration.ts";
import axios from "axios";

// import { roleType } from "../../helpers/roleAssign.ts";

const Registration: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({


        email: "",
        firstName: "",
        lastName: "",
        password: "",
        confirmpassword: "",
        role: "",
    });

    const [errors, setErrors] = useState<Errors>({
        firstName: "",

        lastName: "",
        email: "",
        password: "",
        confirmpassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const toggleShowPassword = () => setShowPassword((prev) => !prev);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const toggleShowConfirmPassword = () =>
        setShowConfirmPassword((prev) => !prev);

    const handleChange = (fieldName: keyof FormData) => (value: string) => {
        setFormData({
            ...formData,
            [fieldName]: value,
        });

        setErrors({
            ...errors,
            [fieldName]: "",
        });
    };
    const handleCancel = () => {
        localStorage.clear(); // Clears all localStorage data
        navigate('/login');       // Redirects to homepage
    };

    const users = data.registrations || [];
    const validateForm = (): boolean => {
        const regex = /^[A-Za-z]+$/;
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        const newErrors: Errors = {
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            confirmpassword: "",
        };

        if (!formData.firstName) newErrors.firstName = "Name is required";
        else if (!regex.test(formData.firstName)) {
            newErrors.firstName = "Only Latin letters are allowed";
        }

        if (!formData.lastName) newErrors.lastName = "lastName is required";
        if (formData.lastName && !regex.test(formData.lastName)) {
            newErrors.lastName = "Only Latin letters are allowed";
        }

        if (!formData.email) newErrors.email = "Email is required";
        else if (!emailRegex.test(formData.email)) {
            newErrors.email = "The email is invalid";
        } else if (
            users.some(
                (user) => user.email.toLowerCase() === formData.email.toLowerCase()
            )
        ) {
            newErrors.email = "This email is already registered.";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters long";
        } else {
            const missing = [];

            if (!/[A-Z]/.test(formData.password)) {
                missing.push("one capital letter");
            }
            if (!/[a-z]/.test(formData.password)) {
                missing.push("one lowercase letter");
            }
            if (!/\d/.test(formData.password)) {
                missing.push("one digit");
            }
            if (!/[@$!%*?&]/.test(formData.password)) {
                missing.push("one special character (@$!%*?&)");
            }

            if (missing.length > 0) {
                newErrors.password = `Password should contain at least ${missing.join(
                    ", "
                )}`;
            }
        }
        if (!formData.confirmpassword) {
            newErrors.confirmpassword = "Password is required";
        } else if (formData.confirmpassword !== formData.password)
            newErrors.confirmpassword = "Passwords should match";

        setErrors(newErrors);

        return Object.values(newErrors).every((value) => value === "");
    };

    const handleFocus = (fieldName: keyof FormData) => () => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [fieldName]: "", // Reset the error when input is focused
        }));
    };

    const navigate = useNavigate();
    // const dispatch = useDispatch();
    // const registrationData = useSelector((state: RootState) => state.registration.user);
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // dispatch(storeRegistrationData(formData));
        // const role=roleType(formData.email);

        if (validateForm()) {
            const newUser = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                password: formData.password,
                Role: 'Client'
            };


            //updated Add
            localStorage.setItem("accountCreated", "true"); // Set toast trigger

            axios
                .post('https://demodata-9bjf.onrender.com/api/v1/auth/sign-up', newUser)
                .then((response) => {
                    console.log("User registered successfully:", response.data);
                    navigate("/login");
                })
                .catch((error) => {
                    console.error(
                        "Registration failed:",
                        error.response || error.message
                    );
                    alert("Registration failed. Please check the console.");
                });
        }
    };
    // console.log('Stored registration data:', registrationData);
    return (
        <div className="flex flex-col h-[100vh] max-h-max md:flex-row bg-[#FFFBF3] registration-page">
            {/* <div className="w-full h-full hidden md:block md:w-1/2 md:h-auto overflow-hidden">
        <img src={img} alt="img" className="w-full object-cover" />
      </div> */}
            <div className="w-full h-full  justify-center md:justify-center md:items-center registration-form-section">
                <div className=" pt-18 md:pt-8">
                    <div className="text-center registration-header text-3xl md:text-3xl lg:text-[56px] font-semibold">
                        <h1>Create an account</h1>
                    </div>
                    <div>
                        <p className="text-center text-[#666666] registration-belowh font-normal text-md md:text-lg">
                            Enter your details below to get started
                        </p>
                    </div>
                </div>
                <div>
                    <form
                        onSubmit={handleSubmit}
                        className="registration-form pt-6 pl-10 pr-10 gap-1  lg:pt-6 lg:pr-24 lg:pl-24"
                    >
                        <div className="gap-4 flex flex-col md:flex-row  md:gap-6 lg:gap-8">
                            <div className="flex-1">
                                <Input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange("firstName")}
                                    placeholderText="Write your firstName"
                                    labelText="Name"
                                    inputId="firstName"
                                    onFocus={handleFocus("firstName")}
                                    errors={errors.firstName}
                                    supportiveText={errors.firstName ? undefined : " "}
                                />
                                {/* {errors.firstName && (
                  <span className="error text-xs" style={{ color: "red" }}>
                    {errors.firstName}
                  </span>
                )} */}
                            </div>

                            <div className="flex-1">
                                <Input
                                    type="text"
                                    name="Surame"
                                    value={formData.lastName}
                                    onChange={handleChange("lastName")}
                                    placeholderText="Write your lastName"
                                    labelText="lastName"
                                    inputId="lastName"
                                    onFocus={handleFocus("lastName")}
                                    errors={errors.lastName}
                                    supportiveText={errors.lastName ? undefined : " "}
                                />
                                {/* {errors.lastName && (
                  <span className="error text-xs block min-h-[18px]" style={{ color: "red" }}>
                    {errors.lastName}
                  </span>
                )} */}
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
                                className="pb-1"
                                errors={errors.email}
                                supportiveText={errors.email ? undefined : <p></p>}

                            />
                            {/* {errors.email && (
                <span className="error text-xs" style={{ color: "red" }}>
                  {errors.email}
                </span>
              )} */}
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
                                errors={errors.password}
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
                                supportiveText={
                                    errors.password
                                        ? undefined
                                        : "Minimum 8 characters with at least one capital letter and one digit"
                                }
                            />
                            {/* {errors.password && (
                <span className="error text-xs block min-h-[18px]" style={{ color: "red" }}>
                  {errors.password}
                </span>
              )} */}
                        </div>
                        <div className="">
                            <Input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmpassword"
                                value={formData.confirmpassword}
                                onChange={handleChange("confirmpassword")}
                                placeholderText="Confirm password"
                                labelText="Password"
                                inputId="confirmpassword"
                                onFocus={handleFocus("confirmpassword")}
                                errors={errors.confirmpassword}
                                icon={
                                    showConfirmPassword ? (
                                        <IoMdEyeOff
                                            onClick={toggleShowConfirmPassword}
                                            className="cursor-pointer"
                                        />
                                    ) : (
                                        <IoMdEye
                                            onClick={toggleShowConfirmPassword}
                                            className="cursor-pointer"
                                        />
                                    )
                                }
                                supportiveText={errors.confirmpassword ? undefined : <p></p>}
                            />
                            {/* {errors.confirmpassword && (
                <span className="error text-xs" style={{ color: "red" }}>
                  {errors.confirmpassword}
                </span>
              )} */}
                        </div>

                        <div className="btn-section flex flex-row justify-center gap-4 md:gap-10 lg:gap:15 pt-4 pb-4 md:pt-4 md:pb-8">
                            <Button
                                variant={"secondary-m"}
                                className="flex-1 w-full"
                                onClick={handleCancel}
                            >
                                Cancel
                            </Button>
                            <Button
                                variant={"primary-m"}
                                className="flex-1 w-full"
                                type="submit"
                            >
                                Register
                            </Button>
                        </div>
                        <div className="pb-5">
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
