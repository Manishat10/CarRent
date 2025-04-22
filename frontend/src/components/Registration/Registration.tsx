import React, { useState } from "react";
import Input from "../../common/Input/Input.tsx";
import { Button } from "../Button.tsx";
import img from "../../assets/car_reg.png";
// import Login from "../Login/Login.tsx";
import { Link, useNavigate } from "react-router";
// import { useDispatch, UseDispatch, useSelector } from "react-redux";
// import { RootState } from "../../store/rootReducer.ts";
// import { storeRegistrationData } from "../../store/Users/userSlice.ts";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";


interface FormData {
  name: string;
  surname: string;
  email: string;
  password: string;
  confirmpassword: string;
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

    // if (!formData.surname) newErrors.surname = "Surname is required";
    if (formData.surname && !regex.test(formData.surname)) {
      newErrors.surname = "Only Latin letters are allowed";
    }

    if (!formData.email) newErrors.email = "Email is required";
    else if (!emailRegex.test(formData.email)) {
      newErrors.email = "The email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters long";
    } else {
      const missing = [];

      if (!/[A-Z]/.test(formData.password)) {
        missing.push("one uppercase letter");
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
        newErrors.password = `Password must include at least ${missing.join(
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

  // const checkEmailExists = async (email: string): Promise<boolean> => {
  //   try {
  //     const response = await fetch('http://localhost:8080/api/v1/auth/sign-up', { // Replace with your backend API endpoint
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify({ email }),
  //     });

  //     const data = await response.json();
  //     if (data.exists) {
  //       setErrors((prevErrors) => ({
  //         ...prevErrors,
  //         email: "Email is already registered",
  //       }));
  //       return true;
  //     }
  //     return false;
  //   } catch (error) {
  //     console.error("Error checking email:", error);
  //     return false;
  //   }
  // };


  const navigate=useNavigate();
  // const dispatch = useDispatch();
  // const registrationData = useSelector((state: RootState) => state.registration.user);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
      };
      localStorage.setItem("user", JSON.stringify(newUser));
      navigate("/login");
    }
  };
  // console.log('Stored registration data:', registrationData);
  return (
    <div className="flex bg-[#FFFBF3] registration-page">
      <div className="w-1/2">
        <img src={img} alt="img" />
      </div>
      <div className="w-1/2 justify-center registration-form-section">
        <div className="pt-10">
          <div className="text-center registration-header text-[56px] font-semibold">
            <h1>Create an account</h1>
          </div>
          <div>
            <p className="text-center text-[#666666] registration-belowh font-normal text-lg">
              Enter your details below to get started
            </p>
          </div>
        </div>
        <div>
          <form
            onSubmit={handleSubmit}
            className="registration-form pt-10 pl-22 pr-22 gap-2"
          >
            <div className="user-name flex justify-between gap-2 pb-5">
              <div>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange("name")}
                  placeholderText="Write your name"
                  labelText="Name"
                  inputId="name"
                  errors={errors.name}
                  supportiveText={undefined}
                />
                {errors.name && (
                  <span className="error text-xs" style={{ color: "red" }}>
                    {errors.name}
                  </span>
                )}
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
                  errors={errors.surname}
                  supportiveText={undefined}
                />
                {errors.surname && (
                  <span className="error text-xs block min-h-[18px]" style={{ color: "red" }}>
                    {errors.surname}
                  </span>
                )}
              </div>
            </div>
            <div className="pb-5">
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange("email")}
                placeholderText="Write your email"
                labelText="Email"
                inputId="email"
                className="pb-1"
                errors={errors.email}
              />
              {errors.email && (
                <span className="error text-xs" style={{ color: "red" }}>
                  {errors.email}
                </span>
              )}
            </div>
            <div className="block pb-5">
              <Input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange("password")}
                placeholderText="Create password"
                labelText="Password"
                inputId="password"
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
              {errors.password && (
                <span className="error text-xs block min-h-[18px]" style={{ color: "red" }}>
                  {errors.password}
                </span>
              )}
            </div>
            <div className="pb-5">
              <Input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmpassword"
                value={formData.confirmpassword}
                onChange={handleChange("confirmpassword")}
                placeholderText="Confirm password"
                labelText="Password"
                inputId="confirmpassword"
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
              />
              {errors.confirmpassword && (
                <span className="error text-xs" style={{ color: "red" }}>
                  {errors.confirmpassword}
                </span>
              )}
            </div>
            <div className="btn-section flex justify-between pt-6 pb-8 gap-2">
              <Button variant={"secondary-m"} className="w-[216px]" onClick={() => navigate("/mainpage")}>
                Cancel
              </Button>
              <Button variant={"primary-m"} className="w-[216px]" type="submit">
                Register
              </Button>
            </div>
            <div>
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

