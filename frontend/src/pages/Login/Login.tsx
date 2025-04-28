import { useEffect, useState } from "react";
import Input from "../../components/Input";
import { Button } from "../../components/Button";
import Alert from "../../hooks/Alertfile";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAppDispatch } from "../../store/hooks";
import { loginSuccess } from "../../store/User/userSlice";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

function Login() {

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

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<{ email?: string; password?: string }>({});
    const [alert, setAlert] = useState<{ type: "success" | "error"; message: string; sub?: string } | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const toggleShowPassword = () => setShowPassword((prev) => !prev);
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const userDetails = useSelector((state: RootState) => state.user);

    useEffect(() => {
        if (userDetails.isAuth) {
            const role = userDetails.role;
            if (role === "Admin") navigate("/admin");
            else if (role === "Support") navigate("/support");
            else navigate("/");
        }
    }, [userDetails, navigate]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        let isValid = true;
        const validationError: { email?: string; password?: string } = {};

        if (!email) {
            isValid = false;
            validationError.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            isValid = false;
            validationError.email = "Invalid email";
        }

        if (!password) {
            isValid = false;
            validationError.password = "Password is required";
        } else if (password.length < 8) {
            isValid = false;
            validationError.password = "Password must contain atleast 8 characters";
        } else if (!/\d/.test(password)) {
            isValid = false;
            validationError.password = "Password should contain atleast one digit";
        } else if (!/[A-Z]/.test(password)) {
            isValid = false;
            validationError.password = "Password should contain atleast one capital letter";
        }
        else if (!/[a-z]/.test(password)) {
            isValid = false;
            validationError.password = "Password should contain atleast one lowercase letter";
        }
        else if (!/[@$!%*?&]/.test(password)) {
            isValid = false;
            validationError.password = "Password should contain atleast one special character (@$!%*?&)";}

        setError(validationError);

        if (isValid) {
            axios.post("https://demodata-5qcb.onrender.com/api/v1/auth/sign-in", { email, password })
                .then((response) => {
                    const { user } = response.data;
                    dispatch(loginSuccess({
                        isAuth: true,
                        role: user.role,
                        user: user
                    }));
                    if (user.role === "Admin") navigate("/admin");
                    else if (user.role === "Support") navigate("/support");
                    else navigate("/");
                })
                .catch((error) => {
                    console.log("Login failed", error);
                    setAlert({
                        type: "error",
                        message: "You are not registered with us.",
                        sub: "Please sign up"
                    });
                });
        } 
    };

    return (
        <div className="p-5 w-full sm:p-2">
            <div className=" w-full md:w-1/2  fixed items-center justify-center">

            <div className=" sm:p-4 md:w-2/3   ">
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

                <div className=" h-screen flex flex-col   items-center justify-center ">

                    <h1 className="text-6xl font-bold ">Log in </h1>
                    <span className="text-gray-400 text-xl pt-2">Glad to see you again</span>


                    <form onSubmit={handleSubmit} className="flex  md:p-2  lg:pl-38 lg:pr-30  md:w-full flex-col pb-5">

                        <Input
                            inputId="email"
                            labelText="Email"
                            type=""
                            value={email}
                            onChange={(value: string) => setEmail(value)}
                            placeholderText="Enter your email"
                            className=""
                            errors={error.email} // Pass email error
                            supportiveText={
                                error.email
                                    ? undefined
                                    : "          "
                            }
                        />
                        {/* {error.email && (
                            <span className="error text-xs" style={{ color: "red" }}>{error.email}</span>
                        )} */}
                        {/* <input type="Email" value={email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setemail(e.target.value)} placeholder=" Write your email" className="p-2  text-gray-400 bg-white  rounded-xl  border-2 border-gray-300" /> */}

                        <Input
                            inputId="password"
                            labelText="Password"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(value: string) => setPassword(value)}
                            placeholderText=" Enter your password"
                            min={8}

                            errors={error.password}
                            className=""
                            icon={
                                showPassword ? (
                                    <IoMdEyeOff onClick={toggleShowPassword} className="cursor-pointer" />
                                ) : (
                                    <IoMdEye onClick={toggleShowPassword} className="cursor-pointer" />
                                )
                            }
                            supportiveText={
                                error.password
                                    ? undefined
                                    : "Minimum 8 characters with at least one capital letter and one digit"
                            }
                        />
                        {/* {error.password && (
                            <span className="error text-xs" style={{ color: "red" }}>{error.password}</span>
                        )} */}


                        {/* <input type="password" value={password} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} placeholder="Write your password" name="" id="password" className="p-2 text-gray-400  bg-white  rounded-xl  border-2 border-gray-300" /> */}

                        <Button variant="primary-s" className="mt-4 p-2" >
                            Login

                        </Button>
                    </form>
                    <span className="flex "><h2 className="text-gray-400">New here? </h2>
                        <Link to="/registration" className="text-black-600 ml-2">
                            <strong> create an account</strong>
                        </Link>

                    </span>


                </div>
            </div>
        </div>
    );
}

export default Login;
