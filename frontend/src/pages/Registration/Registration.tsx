import React, { useState } from "react";
import Input from "../../components/Input.tsx";
import { Button } from "../../components/Button.tsx";
import { Link, useNavigate } from "react-router";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import userData from "../../assets/JSON/users.json";
import axios from "axios";
interface FormData {
    name: string;
    surname: string;
    email: string;
    password: string;
    confirmpassword: string;
    Role: string;
}

interface Errors {
    name: string;
    surname: string;
    email: string;
    password: string;
    confirmpassword: string;
}
const Registration: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: "",
        surname: "",
        email: "",
        password: "",
        confirmpassword: "",
        Role: "Visitor",
    });

    const [errors, setErrors] = useState<Errors>({
        name: "",
        surname: "",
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
    const users = userData.registrations || [];
    const validateForm = (): boolean => {
        const regex = /^[A-Za-z]+$/;
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        // const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

        const newErrors: Errors = {
            name: "",
            surname: "",
            email: "",
            password: "",
            confirmpassword: "",
        };

        if (!formData.name) newErrors.name = "Name is required";
        else if (!regex.test(formData.name)) {
            newErrors.name = "Only Latin letters are allowed";
        }

        if (!formData.surname) newErrors.surname = "Surname is required";
        if (formData.surname && !regex.test(formData.surname)) {
            newErrors.surname = "Only Latin letters are allowed";
        }

        if (!formData.email) newErrors.email = "Email is required";
        else if (!emailRegex.test(formData.email)) {
            newErrors.email = "The email is invalid";
        }
        else if (
            users.some(
                (users) => users.email.toLowerCase() === formData.email.toLowerCase()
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
        }
        else if (formData.confirmpassword !== formData.password)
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

        if (validateForm()) {

            // const emailExists = await checkEmailExists(formData.email);
            // if (emailExists) return;

            const newUser = {
                name: formData.name,
                surname: formData.surname,
                email: formData.email,
                password: formData.password,
                Role: formData.Role,
            };
            console.log(newUser);
            // localStorage.setItem("user", JSON.stringify(newUser));
            // localStorage.setItem("accountCreated", "true"); // Set toast trigger
            axios.post("http://localhost:8000/registrations", newUser)
                .then((response) => {
                    console.log("User registered successfully:", response.data);
                    navigate("/login"); // <-- this line is commented out in your code
                })
                .catch((error) => {
                    console.error("Registration failed:", error.response || error.message);
                    alert("Registration failed. Please check the console.");
                });



            // navigate("/login");

        }
    };
    // console.log('Stored registration data:', registrationData);
    return (
        <div className="flex flex-col md:flex-row bg-[#FFFBF3] registration-page">
            {/* <div className="w-full md:w-1/2 h-[30vh] md:h-auto overflow-hidden">
        <img src={img} alt="img" className="w-full h-full object-cover" />
      </div> */}
            <div className=" w-full items-center justify-center">

                <div className=" sm:p-4 md:w-2/3 pl-6 ">
                    <div className="text-center items-center justify-center registration-header text-2xl md:text-3xl  font-semibold">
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
                        className="registration-form  gap-1  p-15"
                    >
                        <div className="uuser-name flex flex-col lg:flex-row lg:justify-between gap-3 md:gap-4">
                            <div>
                                <Input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange("name")}
                                    placeholderText="Write your name"
                                    labelText="Name"
                                    inputId="name"
                                    onFocus={handleFocus("name")}
                                    errors={errors.name}
                                    supportiveText={
                                        errors.name
                                            ? undefined
                                            : " "
                                    }
                                />
                                {/* {errors.name && (
                  <span className="error text-xs" style={{ color: "red" }}>
                    {errors.name}
                  </span>
                )} */}
                            </div>

                            <div>
                                <Input
                                    type="text"
                                    name="Surame"
                                    value={formData.surname}
                                    onChange={handleChange("surname")}
                                    placeholderText="Write your surname"
                                    labelText="Surname"
                                    inputId="Surname"
                                    onFocus={handleFocus("surname")}
                                    errors={errors.surname}
                                    supportiveText={
                                        errors.surname
                                            ? undefined
                                            : " "
                                    }
                                />
                                {/* {errors.surname && (
                  <span className="error text-xs block min-h-[18px]" style={{ color: "red" }}>
                    {errors.surname}
                  </span>
                )} */}
                            </div>
                        </div>
                        <div className="">
                            <Input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange("email")}
                                placeholderText="Write your email"
                                labelText="Email"
                                inputId="email"
                                onFocus={handleFocus("email")}
                                className="pb-1"
                                errors={errors.email}
                                supportiveText={
                                    errors.email
                                        ? undefined
                                        : <p></p>
                                }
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
                                supportiveText={
                                    errors.confirmpassword
                                        ? undefined
                                        : <p></p>
                                }
                            />
                            {/* {errors.confirmpassword && (
                <span className="error text-xs" style={{ color: "red" }}>
                  {errors.confirmpassword}
                </span>
              )} */}
                        </div>
                        <div className="btn-section flex justify-between md:pt-8 md:pb-8 gap-1 pt-4 pb-4">
                            <Button variant={"secondary-m"} className="w-[216px]" onClick={() => navigate("/")}>
                                Cancel
                            </Button>
                            <Button variant={"primary-m"} className="w-[216px]" type="submit">
                                Register
                            </Button>
                        </div>
                        <div className="pb-8">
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

