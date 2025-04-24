import { useEffect, useState } from "react";
import image from "../../assets/side-picture.png";
import Input from "../../Component/input/Input";
import { Button } from "../../Component/Button";
import Alert from "../../hooks/Alertfile";
import data from "../../assets/user.json";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import adminData from "../../constants/admin.json";
import supportAgentsData from "../../constants/supportAgent.json";

// const data = require('./user.json')
interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  registration_date: string;
}

function Login() {
  //final add by feature/EPMEDAI-16580->for successful creation
  const registeredSuccess = localStorage.getItem("accountCreated");
  useEffect(() => {
    if (registeredSuccess === "true") {
      setAlert({
        message: "Congratulations",
        sub: "You have successfully created your account",
        type: "success",
      });
    }
  }, [registeredSuccess]);
  //

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, seterror] = useState<validstionError>({});
  const [vaild, setvalid] = useState(false);
  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
    sub?: string;
  } | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const toggleShowPassword = () => setShowPassword((prev) => !prev);
  const navigate = useNavigate();

  interface validstionError {
    email?: string;
    password?: string;
  }

  //added get user type->by feature/EPMEDAI-16580
  const admins = adminData.admin || [];
  const supportAgents = supportAgentsData.supportAgent || [];
  const getUserRole = (email: string): string => {
    if (!email) {
      return "Visitor";
    } else if (admins.some((admin) => admin.email === email)) {
      return "Admin";
    } else if (supportAgents.some((agent) => agent.email === email)) {
      return "Support";
    } else {
      return "Client";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let isvalid = true;
    let validstionError: validstionError = {};
    let errorMessages: string[] = [];
    if (email === "" || email === null) {
      isvalid = false;
      validstionError.email = "Email required;";
      errorMessages.push(validstionError.email);
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      isvalid = false;
      validstionError.email = "Email is not valid;";
      errorMessages.push(validstionError.email);
    }

    if (password === "" || password === null) {
      isvalid = false;
      validstionError.password = "Please enter your details";
      errorMessages.push(validstionError.password);
    } else if (password.length < 8) {
      isvalid = false;
      validstionError.password = "password lengthis less than requied";
      errorMessages.push(validstionError.password);
    } else if (!/\d/.test(password)) {
      isvalid = false;
      validstionError.password = "Password requied altest one number ";
      errorMessages.push(validstionError.password);
    } else if (!/[A-Z]/.test(password)) {
      isvalid = false;
      validstionError.password = "Password requied altest one capital letter ";
      errorMessages.push(validstionError.password);
    }
    seterror(validstionError);
    setvalid(isvalid);

    //added by: feature/EPMEDAI-16580
    // const getNavigationPath = (role: string): string => {
    //   switch (role) {
    //     case "Admin":
    //       return "/dasboard";
    //     case "Support":
    //       return "/bookings";

    //     default:
    //       return "/";
    //   }
    // };

    //Original code

    // if (!isvalid) {
    //     setAlert({
    //         type: 'error',
    //         message: 'Validation Failed',
    //         sub: errorMessages.join(' | '),

    //     });
    //     return;
    // }

    // if (isvalid) {
    //     const unserfound = (data.registrations as User[]).find(
    //         (user) => user.email === email && user.password === password
    //     );

    //     if (unserfound) {
    //         console.log("user exist")
    //         navigate("/");
    //     }
    //     else {
    //         console.log("user does not exist")
    //         setAlert({
    //             message: 'Failed',
    //             sub: 'User not found  ',
    //             type: 'error'
    //         })
    //     }
    // }

    //modified by featuer/EPMEDAI-16580
    if (isvalid) {
      const storedName = localStorage.getItem(JSON.stringify("name"));
      console.log(storedName);
      const storedSurname = localStorage.getItem("surname");
      console.log(storedSurname);
      const storedEmail = localStorage.getItem("email");
      console.log(storedEmail);
      const storedPassword = localStorage.getItem("password");
      console.log(storedPassword);
      console.log(email);
      if (storedEmail === email && storedPassword === password) {
        console.log("Authentication successful");
        const userRole = getUserRole(storedEmail);

        // const redirectPath = getNavigationPath(userRole);
        // useNavigate(redirectPath)
        navigate('/');
      } else {
        console.log("user does not exist");
        setAlert({
          message: "Failed",
          sub: "User not found  ",
          type: "error",
        });
      }
    }
  };

  return (
    <div className="flex">
      <div className="side-picture    md:w-1/2 ">
        <img
          src={image}
          alt=""
          className="md:block  object-cover hidden h-screen w-full"
        />
      </div>
      <div className=" w-screen md:w-1/2  relative items-center justify-center">
        <div className="p-4  fixed lg:left-4/6 ">
          <div className="   z-30">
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
          <span className="text-gray-400 text-xl pt-2">
            Glad to see you again
          </span>

          <form
            onSubmit={handleSubmit}
            className="flex  md:p-9  lg:pl-38 lg:pr-30  md:w-full flex-col pb-5"
          >
            <Input
              inputId="email"
              labelText="Email"
              type="email"
              value={email}
              onChange={(value: string) => setEmail(value)}
              placeholderText=" Write your email"
              errors={error.email} // Pass email error
              supportiveText={error.email ? undefined : "          "}
            />
            {error.email && (
              <span className="error text-xs" style={{ color: "red" }}>
                {error.email}
              </span>
            )}
            {/* <input type="Email" value={email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setemail(e.target.value)} placeholder=" Write your email" className='p-2  text-gray-400 bg-white  rounded-xl  border-2 border-gray-300' /> */}

            <Input
              inputId="password"
              labelText="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(value: string) => setPassword(value)}
              placeholderText=" Write your password"
              min={8}
              errors={error.password}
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
                error.password
                  ? undefined
                  : "Minimum 8 characters with at least one capital letter and one digit"
              }
            />
            {error.password && (
              <span className="error text-xs" style={{ color: "red" }}>
                {error.password}
              </span>
            )}

            {/* <input type="password" value={password} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} placeholder="Write your password" name="" id="password" className='p-2 text-gray-400  bg-white  rounded-xl  border-2 border-gray-300' /> */}

            <Button variant="primary-m" className="p-4 mt-6">
              Login
            </Button>
          </form>
          <span className="flex ">
            <h2 className="text-gray-400">New here? </h2>
            <Link to="/registration" className="text-black-600 ml-2">
              <strong> Create an account</strong>
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}

export default Login;
